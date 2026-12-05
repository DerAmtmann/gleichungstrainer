"""Phase 5 – Prüfung auf einem REALEN iPhone/iPad in echtem Safari, gesteuert von Windows über USB.

Werkzeug: pymobiledevice3 (Web-Inspector-Fernautomation von Safari, öffentliches Apple-Protokoll).
Voraussetzung am Gerät: Einstellungen → Apps → Safari → Erweitert → „Web-Inspektor“ und „Fernautomation“ an,
Gerät per USB verbunden und dem Rechner vertraut.

Grenze (gemessen 2026-12-03): Ferngesteuerte Touch-Sequenzen der Fernautomation erreichen die Seite NICHT
(keine pointer-/touch-/click-Ereignisse). Bedienung erfolgt deshalb über die Seite selbst: Tasten per
element.click() (synthetisches Ereignis, dieselbe Trainerlogik wie ein Tipp), Felder per focus().
Außerdem lässt iOS ein programmatisches focus() ohne Nutzergeste nicht wirksam werden; der Feldwechsel wird
daher über ein nachgebildetes pointerdown angestoßen (wie beim ersten Ereignis eines Tipps).
Geprüft werden damit Darstellung, MathLive und Ablauf in der echten WebKit-/Safari-Umgebung des Geräts –
NICHT die Auslösung durch einen echten Finger.

Aufruf:  python -I geraetetest/ios_safari.py URL AUSGABEORDNER
"""
import asyncio, base64, json, os, sys, time
from pymobiledevice3 import usbmux
from pymobiledevice3.lockdown import create_using_usbmux
from pymobiledevice3.services.webinspector import WebinspectorService, SAFARI
from pymobiledevice3.services.web_protocol.driver import WebDriver, By

URL, AUS = sys.argv[1], sys.argv[2]
os.makedirs(AUS, exist_ok=True)

FEHLERFANG = ("window.__fehler=window.__fehler||[];if(!window.__fang){window.__fang=1;"
              "addEventListener('error',e=>__fehler.push(String(e.message)));"
              "addEventListener('unhandledrejection',e=>__fehler.push(String(e.reason)));"
              "const ce=console.error;console.error=(...a)=>{__fehler.push(a.join(' '));ce(...a)}};return 1")

HILFEN = r"""
window.__h = {
  taste: (n) => { const b = document.querySelector(`#mathKeypad button[aria-label="${n}"]`); if (!b) throw new Error('Taste fehlt: ' + n); b.click(); },
  // iOS fokussiert ohne Nutzergeste nicht programmatisch; ein Tipp löst zuerst pointerdown aus, auf das der
  // Fokusverwalter des Trainers reagiert. Dieses Ereignis wird hier nachgebildet (synthetisch).
  feld: (id) => { const f = document.getElementById(id); f.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch' })); f.focus(); },
  wert: (id) => document.getElementById(id).value,
  sichtbar: (sel) => { const e = document.querySelector(sel); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).display !== 'none'; },
  zeige: (sel) => { document.querySelector(sel).scrollIntoView({ block: 'center', behavior: 'instant' }); },
};
return 1
"""

ergebnisse = []
bildfehler = []


def pruefe(name, ok, info=''):
    ergebnisse.append({'name': name, 'ok': bool(ok), 'info': info})
    print(('BESTANDEN ' if ok else 'FEHLGESCHLAGEN ') + name + (f' – {info}' if info else ''), flush=True)


async def main():
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    # Bei mehreren angeschlossenen Geräten wählt GERAET (z. B. „iPad“ oder „iPhone“) die Geräteklasse.
    gesucht = os.environ.get('GERAET')
    lockdown = None
    for g in await usbmux.list_devices():
        kandidat = await create_using_usbmux(serial=g.serial)
        if not gesucht or kandidat.all_values.get('DeviceClass') == gesucht:
            lockdown = kandidat
            break
    if lockdown is None:
        sys.exit(f'Kein passendes Gerät angeschlossen ({gesucht or "beliebig"}).')
    geraet = {k: lockdown.all_values.get(k) for k in ('ProductType', 'ProductVersion', 'BuildVersion', 'DeviceClass')}
    inspector = WebinspectorService(lockdown=lockdown)
    await inspector.connect()
    async with inspector:
        safari = await inspector.open_app(SAFARI, 5.0)
        session = await inspector.automation_session(safari)
        d = WebDriver(session)

        async def js(code):
            return await d.execute_script(code)

        async def jsj(ausdruck):
            return json.loads(await js(f'return JSON.stringify({ausdruck})'))

        async def bild(name, sel=None):
            if sel:
                await js(f"__h.zeige({json.dumps(sel)});return 1")
                await asyncio.sleep(0.6)
            # Bildschirmfotos sind Beleg, keine Prüfung: Ein Fehler der Fernautomation wird vermerkt, bricht aber nicht ab.
            # iPadOS 18.6 liefert für das Fensterfoto „InternalError“, Elementfotos gehen: dann ganze Seite (body).
            for versuch in range(3):
                try:
                    if versuch == 0:
                        png = await d._get_screenshot_as_base64()
                    else:
                        el = await d.find_element(By.CSS_SELECTOR, 'body')
                        png = await el._get_screenshot_as_base64()
                    with open(os.path.join(AUS, f'{name}.png'), 'wb') as f:
                        f.write(base64.b64decode(png))
                    return
                except Exception as e:
                    letzter = e
                    await asyncio.sleep(1)
            print(f'Hinweis: Bildschirmfoto {name} nicht möglich ({letzter})', flush=True)
            bildfehler.append(name)

        async def warte_auf(ausdruck, s=10):
            ende = time.time() + s
            while time.time() < ende:
                if await jsj(ausdruck):
                    return True
                await asyncio.sleep(0.3)
            return False

        try:
            await d.start_session()
            await d.get(URL)
            bereit = await warte_auf("document.documentElement.dataset.bereit === '1'", 30)
            await js(FEHLERFANG)
            await js(HILFEN)
            umg = await jsj("{ua: navigator.userAgent, breite: innerWidth, hoehe: innerHeight, dpr: devicePixelRatio}")
            print('Gerät', geraet, umg, flush=True)
            pruefe('G01 Trainer lädt in echtem Safari (MathLive bereit)', bereit and await jsj("!!customElements.get('math-field')"))
            await bild('01-start')
            await bild('02-aufgabe', '#mathKeypad')

            ueberlauf = await jsj("document.documentElement.scrollWidth - innerWidth")
            pruefe('G02 kein waagrechtes Überlaufen der Seite', ueberlauf <= 0, f'Überstand {ueberlauf} px')
            tasten = await jsj("[...document.querySelectorAll('#mathKeypad button')].filter(b=>{const r=b.getBoundingClientRect();return r.width>=40&&r.height>=40}).length")
            pruefe('G03 alle 27 Tasten mindestens 40×40 CSS-Pixel', tasten == 27, f'{tasten} von 27')

            # Richtiger Lösungsweg mit Belohnung
            await js("trainerTest.setzeAufgabe('x+1=2','x');return 1")
            await asyncio.sleep(0.5)
            await js("__h.feld('operation');__h.taste('minus');__h.taste('1');return 1")
            await asyncio.sleep(0.3)
            op = await jsj("__h.wert('operation')")
            await js("__h.feld('nextEq');__h.taste('x');__h.taste('gleich');__h.taste('1');return 1")
            await asyncio.sleep(0.3)
            gl = await jsj("__h.wert('nextEq')")
            pruefe('G04 Tasteneingabe über MathLive (Operation, Gleichung)', op == '-1' and gl == 'x=1', f'Operation {op!r}, Gleichung {gl!r}')
            await js("document.getElementById('check').click();return 1")
            belohnt = await warte_auf("__h.sichtbar('#successReward')", 5)
            z = await jsj("trainerTest.zustand()")
            pruefe('G05 Aufgabe gelöst, Belohnung sichtbar', belohnt and z['phase'] == 'geloest' and z['belohnungen'] == 1, f"Phase {z['phase']}, Belohnungen {z['belohnungen']}")
            await asyncio.sleep(0.8)
            await bild('03-geloest-belohnung', '#successReward')

            # Falscher Schritt → Fehlermeldung
            await js("trainerTest.setzeAufgabe('2x=6','x');return 1")
            await asyncio.sleep(0.5)
            await js("__h.feld('operation');__h.taste('geteilt');__h.taste('2');__h.feld('nextEq');__h.taste('x');__h.taste('gleich');__h.taste('2');document.getElementById('check').click();return 1")
            await asyncio.sleep(1)
            z = await jsj("trainerTest.zustand()")
            text = await jsj("document.getElementById('feedback').innerText")
            pruefe('G06 falscher Schritt wird erkannt und gemeldet', z['feedback'] is not None and z['phase'] == 'schritt' and len(text) > 0, f"Code {z['feedback']}: {text[:80]}")
            await bild('04-fehlermeldung', '#feedback')

            # Rücktaste über MathLive
            await js("__h.feld('nextEq');document.getElementById('nextEq').executeCommand('moveToMathfieldEnd');__h.taste('Rücktaste');return 1")
            await asyncio.sleep(0.3)
            pruefe('G07 Rücktaste löscht ein Zeichen', await jsj("__h.wert('nextEq')") == 'x=', await jsj("__h.wert('nextEq')"))

            # Bruch und Lösungsmenge
            await js("trainerTest.setzeAufgabe('0x=5','x');return 1")
            await asyncio.sleep(0.5)
            await js("__h.feld('operation');__h.taste('Bruch');__h.taste('1');return 1")
            await asyncio.sleep(0.3)
            pruefe('G08 Bruchtaste setzt Bruch mit Platzhalter', '\\frac' in await jsj("__h.wert('operation')"), await jsj("__h.wert('operation')"))

            # Alle Level
            for lvl in range(1, 6):
                await js(f"document.querySelector('button.lvl[data-level=\"{lvl}\"]').click();return 1")
                await asyncio.sleep(0.6)
                z = await jsj("trainerTest.zustand()")
                pruefe(f'G09.{lvl} Level {lvl} erzeugt Aufgabe', z['level'] == lvl and bool(z['latex']), z['latex'])
                await bild(f'05-level-{lvl}', '#mathKeypad' if lvl == 5 else None)

            # Version 1.2.0: Feldname, Platz für den Fokusrahmen in allen Leveln, 𝕃, Belohnung im Bild, kein „gelöst“
            name = await jsj("[document.getElementById('nextEq').getAttribute('aria-label'), document.getElementById('nextEq').placeholder]")
            pruefe('G11 Gleichungsfeld heißt „umgeformte Gleichung“ (Name und Platzhalter)', name[0] == 'umgeformte Gleichung' and '{umgeformte Gleichung}' in (name[1] or ''), repr(name))
            abstaende = []
            for lvl in range(1, 6):
                await js(f"document.querySelector('button.lvl[data-level=\"{lvl}\"]').click();return 1")
                await asyncio.sleep(0.6)
                abstaende.append(await jsj("(()=>{const f=document.getElementById('operation'),z=f.closest('.historyline').getBoundingClientRect(),a=f.getBoundingClientRect();return Math.min(a.top-z.top,z.right-a.right,z.bottom-a.bottom,a.left-z.left)})()"))
            pruefe('G12 Platz für den Fokusrahmen rundum (≥ 4 px), Level 1–5', all(a >= 4 for a in abstaende), f'kleinster Abstand je Level {abstaende}')
            for aufgabe, ops, aussage, taste, code in [('3x+5=3x+7', ['minus', '3', 'x'], ['5', 'gleich', '7'], 'Leere Menge', 'P05'),
                                                     ('2x+1=2x+1', ['minus', '2', 'x'], ['1', 'gleich', '1'], 'Reelle Zahlen', 'P06')]:
                await js(f"trainerTest.setzeAufgabe('{aufgabe}','x');window.scrollTo(0,0);return 1")
                await asyncio.sleep(0.5)
                tasten = ''.join(f"__h.taste('{t}');" for t in ops)
                tasten2 = ''.join(f"__h.taste('{t}');" for t in aussage)
                await js(f"__h.feld('operation');{tasten}__h.feld('nextEq');{tasten2}document.getElementById('check').click();return 1")
                await asyncio.sleep(1)
                L = await jsj("(document.querySelector('.mengen-L math-field')||{}).value||null")
                await js(f"__h.feld('menge');__h.taste('{taste}');document.getElementById('check').click();return 1")
                await warte_auf("__h.sichtbar('#successReward')", 5)
                await asyncio.sleep(0.6)
                z = await jsj("trainerTest.zustand()")
                imBild = await jsj("(()=>{const r=document.querySelector('#successReward .reward-figure').getBoundingClientRect();return r.bottom>0&&r.top<innerHeight})()")
                geloestText = await jsj("document.getElementById('task').innerText.includes('gelöst')")
                pruefe(f'G13 {code}: 𝕃 als \\mathbb{{L}}, Belohnung im Bild, kein „gelöst“', L == '\\mathbb{L}=' and z['feedback'] == code and z['belohnungen'] == 1 and imBild and not geloestText,
                       f"L {L!r}, Code {z['feedback']}, Belohnungen {z['belohnungen']}, im Bild {imBild}, „gelöst“ {geloestText}")
                # Version 1.3.1: erst 𝕃-Zeile, dann Satz, darunter Belohnung, dann „Schritt prüfen“
                lage = await jsj("(()=>{const r=(i)=>document.getElementById(i).getBoundingClientRect();return [r('mengenZeile').bottom<=r('feedback').top+0.5, r('feedback').bottom<=r('successReward').top+0.5, r('successReward').bottom<=r('check').top+0.5]})()")
                pruefe(f'G18 {code}: Reihenfolge 𝕃-Zeile, Satz, Belohnung, „Schritt prüfen“ (1.3.1)', lage == [True, True, True], repr(lage))
                await bild(f'06-{code}', '#mengenZeile')
            # Version 1.2.1: −7=1x, Umformung :1, −7=x ist gelöst
            await js("trainerTest.setzeAufgabe('-7-6x=-5x','x');window.scrollTo(0,0);return 1")
            await asyncio.sleep(0.5)
            await js("__h.feld('operation');__h.taste('plus');__h.taste('6');__h.taste('x');__h.feld('nextEq');__h.taste('minus');__h.taste('7');__h.taste('gleich');__h.taste('1');__h.taste('x');document.getElementById('check').click();return 1")
            await asyncio.sleep(1)
            z1 = await jsj("trainerTest.zustand()")
            await js("__h.feld('operation');__h.taste('geteilt');__h.taste('1');__h.feld('nextEq');__h.taste('minus');__h.taste('7');__h.taste('gleich');__h.taste('x');document.getElementById('check').click();return 1")
            await warte_auf("__h.sichtbar('#successReward')", 5)
            z2 = await jsj("trainerTest.zustand()")
            pruefe('G14 −7=1x, Umformung :1, −7=x wird als Lösung bestätigt (1.2.1)', z1['feedback'] == 'L01' and z2['feedback'] == 'P03' and z2['belohnungen'] == 1,
                   f"nach +6x {z1['feedback']}, nach :1 {z2['feedback']}, Belohnungen {z2['belohnungen']}")
            await bild('07-faktor-1', '#successReward')

            # Version 1.2.6: Lösung als Bruch und Dezimalzahl
            await js("trainerTest.setzeAufgabe('2x=9','x');window.scrollTo(0,0);return 1")
            await asyncio.sleep(0.5)
            await js("__h.feld('operation');__h.taste('geteilt');__h.taste('2');__h.feld('nextEq');__h.taste('x');__h.taste('gleich');__h.taste('4');__h.taste('Komma');__h.taste('5');document.getElementById('check').click();return 1")
            await warte_auf("!!document.querySelector('#feedback math-field')", 5)
            loesung = await jsj("document.querySelector('#feedback math-field')?.value")
            pruefe('G15 Lösungsangabe als Bruch und Dezimalzahl (1.2.6)', loesung == 'x=\\frac{9}{2}=4{,}5', repr(loesung))

            # Version 1.3.0: Arbeitsblatt-Knopf allein über der Levelzeile; Druckansicht mit 20 Aufgaben und Lösungen.
            # Der echte Druckdialog lässt sich fernbedient nicht bedienen → window.print wird nur gezählt.
            await js("window.scrollTo(0,0);window.__drucke=0;window.print=()=>{window.__drucke++};return 1")
            lage = await jsj("(()=>{const a=document.getElementById('arbeitsblatt').getBoundingClientRect(),l=document.querySelector('.lvl').getBoundingClientRect();"
                             "const nachbarn=[...document.querySelectorAll('.toolbar button')].filter(b=>b.id!=='arbeitsblatt'&&Math.abs(b.getBoundingClientRect().top-a.top)<1).length;"
                             "return {ueber:a.bottom<=l.top,links:Math.abs(a.left-l.left)<1,nachbarn}})()")
            await js("document.getElementById('arbeitsblatt').click();return 1")
            await warte_auf("window.__drucke===1", 8)
            blatt = await jsj("(()=>{const b=document.getElementById('druckblatt');return {drucke:window.__drucke,"
                              "marken:[...b.querySelectorAll('.druck-aufgaben .druck-marke')].map(m=>m.textContent).join(''),"
                              "loesungen:b.querySelectorAll('.druck-loesungen li').length,"
                              "breit:[...b.querySelectorAll('math-field')].every(f=>f.getBoundingClientRect().width>0),"
                              "gedreht:getComputedStyle(b.querySelector('.druck-loesungen')).transform,titel:document.title,"
                              "druckt:document.body.classList.contains('druckt')}})()")
            await js("dispatchEvent(new Event('afterprint'));return 1")
            danach = await jsj("({druckt:document.body.classList.contains('druckt'),titel:document.title})")
            pruefe('G16 Arbeitsblatt: Knopf allein über Level 1, Klick baut 20 Aufgaben (a)–(t) mit Lösungen kopfüber, danach wieder Trainer (1.3.0)',
                   lage['ueber'] and lage['links'] and lage['nachbarn'] == 0 and blatt['drucke'] == 1 and blatt['marken'] == ''.join(f'({c})' for c in 'abcdefghijklmnopqrst')
                   and blatt['loesungen'] == 20 and blatt['breit'] and blatt['gedreht'].startswith('matrix(-1') and blatt['druckt'] and blatt['titel'].startswith('Lineare Gleichungen Level')
                   and not danach['druckt'] and not danach['titel'].startswith('Lineare Gleichungen Level'),
                   f"Lage {lage}, Blatt {dict(blatt, marken=blatt['marken'][:12] + '…')}, danach {danach}")
            await bild('08-knopfleiste', '.toolbar')

            # Version 1.3.1: Knopftext schwarz (#171717) statt Safari-Systemblau
            farben = await jsj("[...new Set([...document.querySelectorAll('#arbeitsblatt, #newTask, .lvl:not(.active), #mathKeypad .mathkey')].map(e=>getComputedStyle(e).color))]")
            pruefe('G17 Knopf- und Tastentext schwarz (#171717), nicht Systemblau (1.3.1)', farben == ['rgb(23, 23, 23)'], repr(farben))

            fehler = await jsj("window.__fehler")
            pruefe('G10 keine Seiten- oder Konsolenfehler', not fehler, '; '.join(fehler)[:300])
        finally:
            await session.stop_session()
    await inspector.close()
    with open(os.path.join(AUS, 'ergebnis-geraet.json'), 'w', encoding='utf-8') as f:
        json.dump({'geraet': geraet, 'url': URL, 'ergebnisse': ergebnisse, 'bildschirmfotos_fehlen': bildfehler}, f, ensure_ascii=False, indent=2)
    ok = sum(e['ok'] for e in ergebnisse)
    print(f'{ok}/{len(ergebnisse)} bestanden')
    sys.exit(0 if ok == len(ergebnisse) else 1)

asyncio.run(main())
