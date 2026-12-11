import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const C = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("capacitance, charge and the energy stored", () => {
  close(C.capacitance(50, 10), 5e-6, 1e-15, "fifty microcoulombs at ten volts is five microfarads");
  close(C.charge(5, 10), 50, 1e-12, "and back again");
  close(C.charge(100, 12), 1200, 1e-12, "a hundred microfarads at twelve volts");
  close(C.energyStored(5, 10), 2.5e-4, 1e-15, "a half of five microfarads at ten volts");
  close(C.energyStored(100, 12), 7.2e-3, 1e-15, "and a hundred microfarads at twelve");
  assert.throws(() => C.capacitance(50, 0), /أكبر من صفر/);
  assert.throws(() => C.charge(0, 10), /أكبر من صفر/);
});

test("the parallel plate capacitor", () => {
  close(C.parallelPlate(100, 1, 1), 8.854e-11, 1e-14, "a hundred square centimetres a millimetre apart in air");
  close(C.parallelPlate(100, 1, 2), 1.7708e-10, 1e-14, "twice as much with a relative permittivity of two");
  close(C.parallelPlate(100, 2, 1), 4.427e-11, 1e-14, "twice the gap halves it");
  assert.throws(() => C.parallelPlate(0, 1), /أكبر من صفر/);
  assert.throws(() => C.parallelPlate(100, 0), /أكبر من صفر/);
});

test("capacitors in series and in parallel", () => {
  close(C.series([2, 2]), 1, 1e-12, "two equal capacitors in series give half");
  close(C.parallel([2, 2]), 4, 1e-12, "in parallel they add");
  close(C.series([6, 3]), 2, 1e-12, "six and three in series give two");
  close(C.series([2, 2, 2]), 0.666666666667, 1e-9, "three in series");
  close(C.parallel([1, 2, 3]), 6, 1e-12, "three in parallel");
  assert.throws(() => C.series([]), /واحدة على الأقل/);
  assert.throws(() => C.parallel([2, 0]), /أكبر من صفر/);
});

test("the time constant", () => {
  close(C.timeConstant(10, 100), 1, 1e-12, "ten kilo-ohms and a hundred microfarads is one second");
  close(C.timeConstant(1, 1), 1e-3, 1e-15, "one kilo-ohm and one microfarad is a millisecond");
  close(C.timeConstant(4.7, 47), 0.2209, 1e-12, "a common pair from the lab");
  assert.throws(() => C.timeConstant(0, 100), /أكبر من صفر/);
});

test("charging through a resistor", () => {
  close(C.chargeAfter(1, 10, 100, 10), 632.120558829, 1e-6, "one time constant reaches about sixty three per cent");
  close(C.chargeAfter(0, 10, 100, 10), 0, 1e-12, "nothing at the start");
  close(C.chargeAfter(5, 10, 100, 10), 993.262, 1e-3, "five time constants is nearly full");
  close(C.chargeAfter(100, 10, 100, 10), 1000, 1e-6, "and it approaches the full charge");
  close(C.timeConstantsElapsed(1, 10, 100), 1, 1e-12, "one second is one time constant here");
  assert.throws(() => C.chargeAfter(-1, 10, 100, 10), /سالب/);
});