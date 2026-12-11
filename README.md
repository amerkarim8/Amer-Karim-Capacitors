# Amer Karim - Capacitors

The capacitor work that the basics do not cover, as a working page: the parallel plate formula, the time
constant of a capacitor charging through a resistor, and the charging curve with the charge after each
time constant. The plain capacitance, charge, energy and series and parallel formulas are kept as a short
recap, because they have a fuller page of their own.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **The parallel plate capacitor**: `C = epsilon0 epsilonR A / d` with the area in square centimetres and
  the gap in millimetres, so a hundred square centimetres a millimetre apart in air gives 88.54 pF, and
  the page shows what doubling the gap does to it.
- **The time constant**: `tau = R C` with the resistance in kilo-ohms and the capacitance in
  microfarads, which multiplies straight out to seconds.
- **The charging curve**: the charge after one, two, three, four and five time constants as a table with
  the percentage beside each, so 63 per cent at one and nearly all of it at five is visible rather than
  asserted, plus the charge at any time you ask for.
- **A short recap** of the capacitance, the energy stored and the series and parallel combinations, with a
  link to
  [Amer-Karim-Electricity-Calculator](https://amerkarim996.github.io/Amer-Karim-Electricity-Calculator/)
  for the fuller treatment of those.
- **Digits kept whatever the size**: numbers are rounded to ten significant figures rather than to a
  fixed number of decimal places, so a capacitance of 8.854e-11 F keeps its digits instead of rounding to
  8.9e-11.
- Refusals: a charge, capacitance, voltage, area, gap, resistance or relative permittivity of zero or
  less, an empty list of capacitors, and a negative time.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/capacitors.test.mjs` - the suite.

## License

MIT, Amer Karim.