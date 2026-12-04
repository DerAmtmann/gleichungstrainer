"""Bildschirmleser-Prüfung (VoiceOver-Grundlage) auf einem REALEN iPhone/iPad, gesteuert von Windows über USB.

Was geprüft wird: die Bedienungshilfen-Eigenschaften, die WebKit auf dem Gerät für jedes Element berechnet
(Rolle, Name, ausgeblendet, Live-Bereich) – genau diese Daten liest VoiceOver vor. Abgefragt über den
Web-Inspektor von Safari (Protokollbefehl DOM.getAccessibilityPropertiesForNode), Reihenfolge = Dokument-
reihenfolge, wie VoiceOver beim Wischen nach rechts.
Was NICHT geprüft wird: die gesprochene Ausgabe selbst und VoiceOver-Gesten (lassen sich nicht fernsteuern).

Aufruf:  python -I geraetetest/ios_bedienungshilfen.py URL AUSGABEORDNER
"""
import asyncio, json, logging, os, re, sys, time
from pymobiledevice3 import usbmux
from pymobiledevice3.lockdown import create_using_usbmux
from pymobiledevice3.services.webinspector import WebinspectorService, SAFARI
from pymobiledevice3.services.web_protocol.driver import WebDriver

URL, AUS = sys.argv[1], sys.argv[2]
logging.disable(logging.ERROR)  # Protokollrauschen des Inspektors (DOM-Ereignisse) ausblenden
os.makedirs(AUS, exist_ok=True)

# Hilfen nur zum Herbeiführen der Zustände (wie ios_safari.py)
HILFEN = r"""
window.__h = {
  taste: (n) => { const b = document.querySelector(`#mathKeypad button[aria-label="${n}"]`); if (!b) throw new Error('Taste fehlt: ' + n); b.click(); },
  feld: (id) => { const f = document.getElementById(id); f.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch' })); f.focus(); },
};
return 1
"""

ergebnisse = []


def pruefe(name, ok, info=''):
    ergebnisse.append({'name': name, 'ok': bool(ok), 'info': info})
    print(('BESTANDEN ' if ok else 'FEHLGESCHLAGEN ') + name + (f' – {info}' if info else ''), flush=True)


async def main():
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    gesucht = os.environ.get('GERAET')
    lockdown = None
    for g in await usbmux.list_devices():
        kandidat = await create_using_usbmux(serial=g.serial)
        if not gesucht or kandidat.all_values.get('DeviceClass') == gesucht:
            lockdown = kandidat
            break
    if lockdown is None:
        sys.exit(f'Kein passendes Gerät angeschlossen ({gesucht or "beliebig"}).')
    geraet = {k: lockdown.all_values.get(k) for k in ('ProductType', 'ProductVersion', 'DeviceClass')}
    inspector = WebinspectorService(lockdown=lockdown)
    await inspector.connect()
    async with inspector:
        await inspector.open_app(SAFARI, 5.0)
        if True:
            # Web-Inspektor-Sitzungen sind auf ferngesteuerten Seiten gesperrt (gemessen 2026-12-04). Geprüft wird
            # deshalb ein normaler Safari-Tab, der den Trainer bereits zeigt; er wird neu geladen. Andere Tabs bleiben unberührt.
            seiten = await inspector.get_open_application_pages(timeout=2)
            ziel = [s for s in seiten if (getattr(s.page, 'web_url', '') or '').startswith(URL.rstrip('/'))]
            # Ausweichweg: ein LEERER Tab (about:blank) wird benutzt – dabei geht nichts verloren. Tabs mit anderen Seiten nie.
            leer = [s for s in seiten if (getattr(s.page, 'web_url', '') or '') in ('', 'about:blank') and not getattr(s.page, 'automation_is_paired_key', False)]
            if not ziel and not leer:
                sys.exit('Kein Safari-Tab mit dem Trainer und kein leerer Tab offen. Bitte den Trainer einmal in Safari öffnen.')
            seite = (ziel or leer)[0]
            ins = await asyncio.wait_for(inspector.inspector_session(seite.application, seite.page), 30)
            await ins.runtime_enable()

            async def js(ausdruck):
                return await asyncio.wait_for(ins.runtime_evaluate(ausdruck, return_by_value=True), 20)

            await js("location.reload()" if ziel else f"location.href = {json.dumps(URL)}")
            print('Tab:', 'Trainer neu geladen' if ziel else 'leerer Tab, Trainer geladen', flush=True)
            await asyncio.sleep(2)
            ende = time.time() + 30
            while time.time() < ende:
                try:
                    if await js("document.documentElement.dataset.bereit") == '1':
                        break
                except Exception:
                    pass
                await asyncio.sleep(0.5)
            await js(HILFEN.replace('return 1', '1'))
            print('Seite bereit:', await js("document.documentElement.dataset.bereit"), flush=True)

            async def befehl(methode, **p):
                antwort = await asyncio.wait_for(ins.send_and_receive({'method': methode, 'params': p}), 20)
                if os.environ.get('VO_DEBUG'): print('DEBUG', methode, str(antwort)[:400], flush=True)
                if 'params' in antwort and 'message' in antwort['params']:
                    antwort = json.loads(antwort['params']['message'])
                if 'error' in antwort:
                    raise RuntimeError(f"{methode}: {antwort['error']}")
                return antwort.get('result', {})

            async def baum(name):
                """Alle nicht ignorierten Elemente in Dokumentreihenfolge mit Rolle, Name und Zustand."""
                wurzel = (await befehl('DOM.getDocument'))['root']['nodeId']
                knoten = (await befehl('DOM.querySelectorAll', nodeId=wurzel, selector='body *'))['nodeIds']
                liste = []
                for nid in knoten:
                    a = (await befehl('DOM.getAccessibilityPropertiesForNode', nodeId=nid))['properties']
                    if not a.get('exists') or a.get('ignored'):
                        continue
                    attr = await befehl('DOM.getAttributes', nodeId=nid)
                    paare = attr.get('attributes', [])
                    attrs = dict(zip(paare[0::2], paare[1::2]))
                    liste.append({
                        'id': attrs.get('id'), 'klasse': attrs.get('class'), 'rolle': a.get('role'), 'name': a.get('label'),
                        'verborgen': a.get('hidden'), 'deaktiviert': a.get('disabled'), 'fokussiert': a.get('focused'),
                        'live': a.get('liveRegionStatus'), 'ueberschrift': a.get('headingLevel'),
                        'aria_label': attrs.get('aria-label'),
                    })
                with open(os.path.join(AUS, f'baum-{name}.json'), 'w', encoding='utf-8') as f:
                    json.dump(liste, f, ensure_ascii=False, indent=1)
                return liste

            def vorlesbar(b):
                return [e for e in b if not e['verborgen']]

            def nach_id(b, i):
                return next((e for e in b if e['id'] == i), None)

            def roh(b):
                """Namen mit LaTeX-Resten (würden wörtlich vorgelesen)"""
                return [e['name'] for e in vorlesbar(b) if e['name'] and re.search(r'\\[a-zA-Z]|mathbb|\{|\}', e['name'])]

            async def schritt(op_tasten, gl_tasten):
                t1 = ''.join(f"__h.taste('{t}');" for t in op_tasten)
                t2 = ''.join(f"__h.taste('{t}');" for t in gl_tasten)
                await js(f"__h.feld('operation');{t1}__h.feld('nextEq');{t2}document.getElementById('check').click();1")
                await asyncio.sleep(1.2)

            # Zustand 1: Start (Aufgabe 3x+5=11)
            await js("trainerTest.setzeAufgabe('3x+5=11','x');1")
            await asyncio.sleep(0.8)
            b = await baum('1-start')
            v = vorlesbar(b)
            tasten = [e for e in v if e['rolle'] == 'button' and (e['klasse'] or '').startswith('mathkey')]
            pruefe('B01 alle 27 Tasten als Schalter mit Namen', len(tasten) == 27 and all(e['name'] for e in tasten), f"{len(tasten)} Tasten, ohne Namen: {[e['klasse'] for e in tasten if not e['name']]}")
            unbenannt = [e for e in v if e['rolle'] == 'button' and not e['name']]
            pruefe('B02 kein Schalter ohne Namen', not unbenannt, str(unbenannt)[:200])
            op, gl = nach_id(b, 'operation'), nach_id(b, 'nextEq')
            pruefe('B03 Eingabefelder mit Rolle und Namen', op and gl and op['name'] == 'Äquivalenzumformung' and gl['name'] == 'umgeformte Gleichung' and op['rolle'] and gl['rolle'],
                   f"operation {op and (op['rolle'], op['name'])}, nextEq {gl and (gl['rolle'], gl['name'])}")
            aufgabe = [e['name'] for e in v if e['rolle'] == 'image' and 'gleich' in (e['name'] or '')]
            pruefe('B04 Aufgabe als gesprochene Gleichung lesbar', aufgabe == ['3 x plus 5 gleich 11'], repr(aufgabe))
            fb = nach_id(b, 'feedback')
            pruefe('B05 Rückmeldung ist Live-Bereich (wird automatisch angesagt)', fb and fb['rolle'] == 'status' and fb['live'] in ('polite', 'assertive'), f"{fb and (fb['rolle'], fb['live'])}")
            ueberschriften = [e['name'] for e in v if e['rolle'] == 'heading']
            pruefe('B06 Überschrift vorhanden', bool(ueberschriften), repr(ueberschriften))

            # Zustand 2: falscher Schritt
            await schritt(['minus', '5'], ['3', 'x', 'gleich', '5'])
            b = await baum('2-falsch')
            text = await js("document.getElementById('feedback').innerText")
            pruefe('B07 Fehlermeldung steht im Live-Bereich', bool(text) and nach_id(b, 'feedback')['live'] in ('polite', 'assertive'), text[:90])

            # Zustand 3: richtiger Schritt → Verlaufszeile
            await js("__h.feld('nextEq');const f=document.getElementById('nextEq');f.value='';1")
            await asyncio.sleep(0.3)
            await js("__h.taste('3');__h.taste('x');__h.taste('gleich');__h.taste('6');document.getElementById('check').click();1")
            await asyncio.sleep(1.2)
            b = await baum('3-schritt')
            gleichungen = [e['name'] for e in vorlesbar(b) if e['rolle'] == 'image' and 'gleich' in (e['name'] or '')]
            umformungen = [e['name'] for e in vorlesbar(b) if e['rolle'] == 'image' and e['name'] and 'gleich' not in e['name']]
            pruefe('B08 Verlauf lesbar: Gleichungen und Umformung gesprochen', '3 x gleich 6' in gleichungen and any('minus 5' in u for u in umformungen),
                   f"Gleichungen {gleichungen}, Umformungen {umformungen}")

            # Zustand 4: gelöst
            await schritt(['geteilt', '3'], ['x', 'gleich', '2'])
            b = await baum('4-geloest')
            text = await js("document.getElementById('feedback').innerText")
            belohnung = [(e['rolle'], e['name']) for e in vorlesbar(b) if 'reward' in (e['klasse'] or '')]
            # Die Lösung steht im Rückmeldesatz als Formelbild mit gesprochenem Namen (innerText enthält sie nicht).
            i = next(k for k, e in enumerate(b) if e['id'] == 'feedback')
            loesung = b[i + 1]['name'] if i + 1 < len(b) and b[i + 1]['rolle'] == 'image' else None
            pruefe('B09 Lösung wird im Live-Bereich angesagt (Satz und Formel)', 'gelöst' in text and loesung == 'x gleich 2' and nach_id(b, 'feedback')['live'] in ('polite', 'assertive'),
                   f"{text.strip()[:60]!r} + Formel {loesung!r}")
            benannt = [n for _, n in belohnung if n]
            pruefe('B10 Belohnung als ein Bild mit Namen, keine einzelnen Emoji', benannt == ['Belohnung für die gelöste Aufgabe'], repr(belohnung)[:200])
            pruefe('B11 kein „gelöst“-Rest in der letzten Verlaufszeile vorlesbar', not any('gelöst' in (e['name'] or '') for e in vorlesbar(b) if (e['klasse'] or '').startswith('usedop')), '')

            # Zustand 5: Lösungsmenge (unlösbar)
            await js("trainerTest.setzeAufgabe('3x+5=3x+7','x');1")
            await asyncio.sleep(0.8)
            await schritt(['minus', '3', 'x'], ['5', 'gleich', '7'])
            b = await baum('5-loesungsmenge')
            menge = nach_id(b, 'menge')
            frage = await js("document.querySelector('.mengen-frage').innerText")
            pruefe('B12 Lösungsmengenfeld mit Namen „Lösungsmenge“, Frage lesbar', menge and not menge['verborgen'] and menge['name'] == 'Lösungsmenge' and 'Lösungsmenge' in frage,
                   f"{menge and (menge['rolle'], menge['name'])}; Frage {frage!r}")
            pruefe('B13 𝕃-Zeichen nicht doppelt bzw. als LaTeX vorgelesen', not any('mathbb' in (e['name'] or '') for e in vorlesbar(b)), '')
            await js("__h.feld('menge');__h.taste('Leere Menge');document.getElementById('check').click();1")
            await asyncio.sleep(1.2)
            b2 = await baum('6-leere-menge')
            text = await js("document.getElementById('feedback').innerText")
            pruefe('B14 Ergebnis der Lösungsmenge wird angesagt', 'Richtig' in text, text[:90])
            alle_roh = roh(b) + roh(b2)
            pruefe('B15 keine LaTeX-Reste in vorgelesenen Namen', not alle_roh, repr(alle_roh)[:200])

            await js("trainerTest.setzeAufgabe('x+1=2','x');1")
    await inspector.close()
    ok = sum(e['ok'] for e in ergebnisse)
    print(f'{ok}/{len(ergebnisse)} bestanden')
    with open(os.path.join(AUS, 'ergebnis-bedienungshilfen.json'), 'w', encoding='utf-8') as f:
        json.dump({'geraet': geraet, 'url': URL, 'ergebnisse': ergebnisse}, f, ensure_ascii=False, indent=2)

asyncio.run(main())
