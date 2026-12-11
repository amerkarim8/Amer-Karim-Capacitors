# Amer Karim - Capacitors

The capacitors part of the Thanawiya physics course as a working page: the capacitance from a charge and
a voltage, the charge a capacitor holds, the energy stored in it, the parallel plate formula, capacitors
in series and in parallel, and charging through a resistor with the time constant.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **The basics**: `C = Q/V`, `Q = C V` and `W = 1/2 C V^2`, with the charge in microcoulombs, the
  capacitance in microfarads and the energy in joules.
- **The parallel plate capacitor**: `C = epsilon0 epsilonR A / d` with the area in square centimetres
  and the gap in millimetres, so a hundred square centimetres a millimetre apart in air gives 88.54 pF
  and doubling the relative permittivity doubles it.
- **Series and parallel**: `1/C = 1/C1 + 1/C2 + ...` and `C = C1 + C2 + ...`, for any number of them.
- **Charging through a resistor**: the time constant `tau = R C` with the resistance in kilo-ohms and the
  capacitance in microfarads, the charge after a time `C V (1 - e^(-t/tau))`, and how many time constants
  have gone by, which is the number that says how far the charging has got: one reaches about 63 per
  cent and five is nearly full.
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