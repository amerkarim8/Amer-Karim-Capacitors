// Amer Karim Capacitors - capacitance, charge, stored energy, plates, combinations and the time constant (no DOM)
(function (root) {
  'use strict';

  var EPSILON0 = 8.854e-12;   // F/m
  var MICRO = 1e-6;

  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function positive(v, name) {
    var n = real(v, name);
    if (n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }
  function list(v, name) {
    if (!Array.isArray(v) || v.length === 0) throw new Error('لازم ' + name + ' واحدة على الأقل');
    return v.map(function (x, i) { return positive(x, name + ' رقم ' + (i + 1)); });
  }
  // Keep ten significant figures whatever the size of the number, so a capacitance of 8.854e-11 keeps its
  // digits instead of being rounded to a fixed number of decimal places.
  function tidy(x) {
    if (x === 0 || !isFinite(x)) return x;
    var factor = Math.pow(10, 9 - Math.floor(Math.log10(Math.abs(x))));
    return Math.round(x * factor) / factor;
  }

  // C = Q / V, with the charge in microcoulombs and the answer in farads.
  function capacitance(chargeMicroC, volts) {
    return tidy(positive(chargeMicroC, 'الشحنة') * MICRO / positive(volts, 'فرق الجهد'));
  }

  // Q = C V, with the capacitance in microfarads and the answer in microcoulombs.
  function charge(capacitanceMicroF, volts) {
    return tidy(positive(capacitanceMicroF, 'السعة') * positive(volts, 'فرق الجهد'));
  }

  // W = 1/2 C V^2, with the capacitance in microfarads and the answer in joules.
  function energyStored(capacitanceMicroF, volts) {
    var c = positive(capacitanceMicroF, 'السعة') * MICRO;
    var v = positive(volts, 'فرق الجهد');
    return tidy(0.5 * c * v * v);
  }

  // A parallel plate capacitor: C = epsilon0 epsilonR A / d, with the area in cm2 and the gap in mm.
  function parallelPlate(areaCm2, gapMm, relativePermittivity) {
    var a = positive(areaCm2, 'المساحة') * 1e-4;
    var d = positive(gapMm, 'المسافة بين اللوحين') * 1e-3;
    var e = relativePermittivity === undefined ? 1 : positive(relativePermittivity, 'السماحية النسبية');
    return tidy(EPSILON0 * e * a / d);
  }

  // Capacitors in series: 1/C = 1/C1 + 1/C2 + ...
  function series(capacitancesMicroF) {
    var c = list(capacitancesMicroF, 'سعة');
    var inv = 0;
    for (var i = 0; i < c.length; i++) inv += 1 / c[i];
    return tidy(1 / inv);
  }

  // Capacitors in parallel: C = C1 + C2 + ...
  function parallel(capacitancesMicroF) {
    var c = list(capacitancesMicroF, 'سعة');
    var sum = 0;
    for (var i = 0; i < c.length; i++) sum += c[i];
    return tidy(sum);
  }

  // The time constant tau = R C, with the resistance in kilo-ohms, the capacitance in microfarads
  // and the answer in seconds.
  function timeConstant(resistanceKOhm, capacitanceMicroF) {
    return tidy(positive(resistanceKOhm, 'المقاومة') * 1e3 * positive(capacitanceMicroF, 'السعة') * MICRO);
  }

  // Charging through a resistor: the charge after a time, Q = C V (1 - e^(-t / tau)), in microcoulombs.
  function chargeAfter(seconds, resistanceKOhm, capacitanceMicroF, volts) {
    var t = real(seconds, 'الزمن');
    if (t < 0) throw new Error('الزمن مينفعش يكون سالب');
    var tau = timeConstant(resistanceKOhm, capacitanceMicroF);
    var full = charge(capacitanceMicroF, volts);
    return tidy(full * (1 - Math.exp(-t / tau)));
  }

  // How many time constants a time is, which is what tells you how far the charging has got.
  function timeConstantsElapsed(seconds, resistanceKOhm, capacitanceMicroF) {
    var t = real(seconds, 'الزمن');
    if (t < 0) throw new Error('الزمن مينفعش يكون سالب');
    return tidy(t / timeConstant(resistanceKOhm, capacitanceMicroF));
  }

  var api = {
    EPSILON0: EPSILON0,
    capacitance: capacitance,
    charge: charge,
    energyStored: energyStored,
    parallelPlate: parallelPlate,
    series: series,
    parallel: parallel,
    timeConstant: timeConstant,
    chargeAfter: chargeAfter,
    timeConstantsElapsed: timeConstantsElapsed
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.Capacitors = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);