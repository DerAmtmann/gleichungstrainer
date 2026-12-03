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
