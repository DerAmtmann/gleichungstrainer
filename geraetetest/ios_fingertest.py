"""Phase 5 – Fingertest auf einem realen iPhone/iPad: Ein Mensch tippt, der Rechner zeichnet auf.

Hintergrund: Die Safari-Fernautomation stellt keine Touch-Ereignisse zu (siehe 13_Phase-5/01_Reale_Geraete.md).
Deshalb tippt der Auftraggeber eine feste Folge; dieses Programm hängt sich über den Web-Inspektor
(nur lesend/protokollierend, KEINE Fernautomation – die würde Eingaben am Gerät sperren) an die geöffnete
Trainerseite, setzt die feste Aufgabe x+1=2 und protokolliert jedes Ereignis mit isTrusted sowie die
Feldwerte nach jedem Tastendruck. Bewertet wird automatisch.

Erwartete Folge: Feld „Äquivalenzumformung“, −, 1, Feld „neue Gleichung“, x, =, 1, „Schritt prüfen“.

Aufruf:  python -I geraetetest/ios_fingertest.py AUSGABEORDNER
"""
import asyncio, json, os, sys, time
from pymobiledevice3 import usbmux
from pymobiledevice3.lockdown import create_using_usbmux
from pymobiledevice3.services.webinspector import WebinspectorService, SAFARI

AUS = sys.argv[1]
os.makedirs(AUS, exist_ok=True)
GERAET = os.environ.get('GERAET')

REKORDER = r"""(() => {
  if (window.__ft) return 'schon aktiv';
  window.__ft = { ev: [], werte: [] };
  const name = (t) => (t.closest && t.closest('button') && (t.closest('button').dataset.taste || t.closest('button').id))
    || (t.closest && t.closest('math-field') && t.closest('math-field').id) || t.id || t.tagName;
  for (const typ of ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'click', 'focusin'])
    document.addEventListener(typ, (e) => {
      __ft.ev.push({ t: Math.round(performance.now()), typ, ziel: name(e.target), echt: e.isTrusted, art: e.pointerType || '' });
      if (typ === 'click') setTimeout(() => __ft.werte.push({ nach: name(e.target), op: document.getElementById('operation').value,
        gl: document.getElementById('nextEq').value, aktiv: trainerTest.zustand().aktiv }), 0);
    }, true);
  trainerTest.setzeAufgabe('x+1=2', 'x');
  return 'aktiv';
})()"""

STAND = "JSON.stringify({z: trainerTest.zustand(), ev: __ft.ev, werte: __ft.werte})"


async def finde_seite():
    for g in await usbmux.list_devices():
        ld = await create_using_usbmux(serial=g.serial)
        if GERAET and ld.all_values.get('DeviceClass') != GERAET:
            continue
        insp = WebinspectorService(lockdown=ld)
        await insp.connect()
        # Bevorzugt Safari; jede andere iOS-App mit Web-Inspektor (alle nutzen WebKit) wird ebenfalls angenommen
        # und im Ergebnis mit Namen vermerkt.
        seiten = sorted([p for p in await insp.get_open_application_pages(timeout=2)
                         if 'gleichungstrainer' in (p.page.web_url or '')],
                        key=lambda p: p.application.bundle != SAFARI)
        if seiten:
            return ld, insp, seiten[0]
        await insp.close()
    return None


async def main():
    ende = time.time() + 30 * 60
    gefunden = None
    while time.time() < ende and not gefunden:
        try:
            gefunden = await finde_seite()
        except Exception:
            gefunden = None
        if not gefunden:
            await asyncio.sleep(5)
    if not gefunden:
        sys.exit('Keine geöffnete Trainerseite gefunden.')
    ld, insp, seite = gefunden
    geraet = {k: ld.all_values.get(k) for k in ('ProductType', 'ProductVersion', 'DeviceClass')}
    geraet['App'] = f'{seite.application.name} ({seite.application.bundle})'
    print('Verbunden:', geraet, seite.page.web_url, flush=True)
    async with insp:
        s = await insp.inspector_session(seite.application, seite.page)
        await s.runtime_enable()
        print('Rekorder:', await s.runtime_evaluate(REKORDER, return_by_value=True), flush=True)
        stand, start = None, time.time()
        while time.time() - start < 10 * 60:
            await asyncio.sleep(1)
            stand = json.loads(await s.runtime_evaluate(STAND, return_by_value=True))
            if stand['z']['phase'] == 'geloest':
                await asyncio.sleep(1.5)
                stand = json.loads(await s.runtime_evaluate(STAND, return_by_value=True))
                break
    await insp.close()

    ev, werte, z = stand['ev'], stand['werte'], stand['z']
    tasten = [e for e in ev if e['typ'] == 'click' and e['ziel'] not in ('operation', 'nextEq', 'MATH-FIELD')]
    bewertung = {
        'geloest': z['phase'] == 'geloest',
        'alle_ereignisse_echt': all(e['echt'] for e in ev),
        'touch_ereignisse': sum(e['typ'] == 'touchstart' for e in ev),
        'pointerdown_touch': sum(e['typ'] == 'pointerdown' and e['art'] == 'touch' for e in ev),
        'clicks_auf_tasten': [e['ziel'] for e in tasten],
        'werte_nach_tasten': werte,
    }
    with open(os.path.join(AUS, 'ergebnis-geraet.json'), 'w', encoding='utf-8') as f:
        json.dump({'geraet': geraet, 'bewertung': bewertung, 'zustand': z, 'ereignisse': ev}, f, ensure_ascii=False, indent=2)
    print(json.dumps(bewertung, ensure_ascii=False, indent=1))


asyncio.run(main())
