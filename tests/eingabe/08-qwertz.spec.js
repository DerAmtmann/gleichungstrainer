import { test, expect } from '../hilfen.js';

// Deutsche QWERTZ-Belegung: physische Tastencodes (code) unterscheiden sich vom erzeugten Zeichen (key).
// Nur Chromium erlaubt über CDP eine solche Belegung realistisch zu simulieren. Firefox/WebKit: übersprungen.
// Dies ist eine Simulation; ein realer Test mit physischer QWERTZ-Tastatur steht aus.
const QWERTZ = {
  z: { code: 'KeyY', vk: 89 }, y: { code: 'KeyZ', vk: 90 }, x: { code: 'KeyX', vk: 88 },
  '3': { code: 'Digit3', vk: 51 }, '4': { code: 'Digit4', vk: 52 }, '5': { code: 'Digit5', vk: 53 },
  '(': { code: 'Digit8', vk: 56, shift: true }, ')': { code: 'Digit9', vk: 57, shift: true },
  '=': { code: 'Digit0', vk: 48, shift: true }, ',': { code: 'Comma', vk: 188 },
  '-': { code: 'Slash', vk: 189 }, '+': { code: 'BracketRight', vk: 187 },
};

test('Q01 QWERTZ-Tastencodes (Chromium/CDP)', async ({ labor, page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Nur in Chromium über CDP simulierbar');
  await labor.aktiviere('b');
  const cdp = await page.context().newCDPSession(page);
  for (const ch of '3z+(4,5-z)=y') {
    const k = QWERTZ[ch];
    const modifiers = k.shift ? 8 : 0;
    if (k.shift) await cdp.send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'Shift', code: 'ShiftLeft', windowsVirtualKeyCode: 16, modifiers: 8 });
    await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: ch, code: k.code, text: ch, unmodifiedText: ch, windowsVirtualKeyCode: k.vk, modifiers });
    await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: ch, code: k.code, windowsVirtualKeyCode: k.vk, modifiers });
    if (k.shift) await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Shift', code: 'ShiftLeft', windowsVirtualKeyCode: 16 });
  }
  expect(await labor.latex('b')).toBe('3z+(4{,}5-z)=y');
});
