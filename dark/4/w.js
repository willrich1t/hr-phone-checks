/* Test 6: the same two-colour fill painted off the main thread (an input the compositor can carry) and on it (the
   native 'color' input keeps a paint worklet on the main thread in Chromium). */
const two = (x, s) => { x.fillStyle = '#F5C84C'; x.fillRect(0, 0, s.width / 2, s.height); x.fillStyle = '#2A1F63'; x.fillRect(s.width / 2, 0, s.width - s.width / 2, s.height); };
registerPaint('kt', class { static get inputProperties() { return ['--a']; } paint(x, s) { two(x, s); } });
registerPaint('km', class { static get inputProperties() { return ['--a', 'color']; } paint(x, s) { two(x, s); } });
