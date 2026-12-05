/* Adapter only: preserve upstream data and answer keys. */
(function () {
  "use strict";
  window.SIAP_SOURCE = { units: [], readings: [], strings: Object.create(null) };
  window.LINGUAI = {
    addUnits: function (code, units) { if (code === "A1" || code === "A2" || code === "B1" || code === "B2") window.SIAP_SOURCE.units.push(...units); },
    addReadings: function (readings) { window.SIAP_SOURCE.readings.push(...readings); },
    addStrings: function (lang, map) { if (lang === "id") Object.assign(window.SIAP_SOURCE.strings, map); }
  };
})();
