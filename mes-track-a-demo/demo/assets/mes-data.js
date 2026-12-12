/* ============================================================
   Bluemingo MES v2 — Integrated Works demo seed dataset
   Single source of truth for every demo screen. Values mirror
   the customer demo scenario (Heat H2601 -> slabs -> coil C2601,
   SMS-2 KR->BOF->ARS->LHF->RH->CCM, HSM-2, grade IS 2062 E250).
   ============================================================ */
window.MES_DATA = {

  plant: { name: 'Integrated Steel Works', shift: 'B', shiftTime: '14:00–22:00', date: '07 Jul 2026' },

  /* ---- Sales order (from SAP-SD) ---- */
  order: {
    no: 'SO-2026-04471', line: '10', customer: 'Apex Heavy Engineering',
    material: 'HRC — Hot Rolled Coil', grade: 'IS 2062 E250', qty: 5000, uom: 'MT',
    thickness: '2.50 mm', width: '1250 mm', delivery: '28 Jul 2026', source: 'SAP-SD',
    status: 'In Production', received: '07 Jul 2026 14:06'
  },

  /* ---- Order book (sales orders already in MES) ---- */
  orders: [
    { no: 'SO-2026-04455', line: '10', customer: 'Continental Motors — West',           material: 'HRC — Hot Rolled Coil', grade: 'IS 2062 E250', qty: 3200, uom: 'MT', thickness: '3.00 mm', width: '1500 mm', delivery: '24 Jul 2026', status: 'In Production', source: 'SAP-SD', received: '05 Jul 2026 09:12', po: '4500090514' },
    { no: 'SO-2026-04460', line: '20', customer: 'Zenith Auto — Manesar',       material: 'CRC — Cold Rolled Coil', grade: 'DC01',        qty: 1800, uom: 'MT', thickness: '0.80 mm', width: '1250 mm', delivery: '30 Jul 2026', status: 'Scheduled',     source: 'SAP-SD', received: '05 Jul 2026 11:40', po: '4500090547' },
    { no: 'SO-2026-04463', line: '10', customer: 'Titan Commercial — Hosur',         material: 'HRC — Hot Rolled Coil', grade: 'IS 2062 E350', qty: 2400, uom: 'MT', thickness: '5.00 mm', width: '1600 mm', delivery: '27 Jul 2026', status: 'Scheduled',     source: 'SAP-SD', received: '06 Jul 2026 07:22', po: '4500090603' },
    { no: 'SO-2026-04468', line: '10', customer: 'National Power — Trichy',                 material: 'Plate',                 grade: 'IS 2062 E350', qty: 2600, uom: 'MT', thickness: '12.0 mm', width: '2500 mm', delivery: '02 Aug 2026', status: 'Created',       source: 'SAP-SD', received: '06 Jul 2026 08:05', po: '4500090651' },
    { no: 'SO-2026-04471', line: '10', customer: 'Apex Heavy Engineering', material: 'HRC — Hot Rolled Coil', grade: 'IS 2062 E250', qty: 5000, uom: 'MT', thickness: '2.50 mm', width: '1250 mm', delivery: '28 Jul 2026', status: 'In Production', source: 'SAP-SD', received: '07 Jul 2026 14:06', po: '4500090712' },
    { no: 'SO-2026-04474', line: '10', customer: 'Meridian SAW — Nashik',           material: 'HRC — Hot Rolled Coil', grade: 'API 5L X60',   qty: 4500, uom: 'MT', thickness: '6.35 mm', width: '1650 mm', delivery: '06 Aug 2026', status: 'Created',       source: 'SAP-SD', received: '07 Jul 2026 16:31', po: '4500090778' },
    { no: 'SO-2026-04477', line: '10', customer: 'Cascade Ferrous — Pune',      material: 'Plate',                 grade: 'IS 2062 E250', qty: 2100, uom: 'MT', thickness: '16.0 mm', width: '2200 mm', delivery: '09 Aug 2026', status: 'Created',       source: 'SAP-SD', received: '08 Jul 2026 06:50', po: '4500090804' },
    { no: 'SO-2026-04480', line: '20', customer: 'Union Steel — Mumbai dealer',          material: 'HRC — Hot Rolled Coil', grade: 'SAILMA 350',   qty: 3600, uom: 'MT', thickness: '4.00 mm', width: '1250 mm', delivery: '11 Aug 2026', status: 'Created',       source: 'SAP-SD', received: '08 Jul 2026 10:18', po: '4500090839' },
    { no: 'SO-2026-04483', line: '10', customer: 'Metro Structural Traders', material: 'HRC — Hot Rolled Coil', grade: 'IS 2062 E250', qty: 2800, uom: 'MT', thickness: '4.00 mm', width: '1250 mm', delivery: '30 Jul 2026', status: 'Created',       source: 'SAP-SD', received: '08 Jul 2026 12:02', po: '4500090861' },
    { no: 'SO-2026-04485', line: '10', customer: 'Delta Steel — Kolkata',         material: 'HRC — Hot Rolled Coil', grade: 'IS 2062 E250', qty: 2200, uom: 'MT', thickness: '5.00 mm', width: '1250 mm', delivery: '01 Aug 2026', status: 'Created',       source: 'SAP-SD', received: '08 Jul 2026 13:47', po: '4500090884' },
    { no: 'SO-2026-04487', line: '10', customer: 'Sterling Forgings — Pune',          material: 'HRC — Hot Rolled Coil', grade: 'IS 2062 E350', qty: 3000, uom: 'MT', thickness: '6.00 mm', width: '1250 mm', delivery: '03 Aug 2026', status: 'Created',       source: 'SAP-SD', received: '08 Jul 2026 15:20', po: '4500090907' }
  ],

  /* ---- SAP-SD inbox — pending sales orders SAP can push into MES (pull via "Receive SO") ---- */
  sapInbox: [
    { no: 'SO-2026-04482', line: '10', customer: 'Titan Commercial — Ennore',   material: 'HRC — Hot Rolled Coil', grade: 'IS 2062 E250', qty: 4200, uom: 'MT', thickness: '3.20 mm', width: '1450 mm', delivery: '05 Aug 2026', idoc: 'ORDERS05 / 0000047821', po: '4500091277' },
    { no: 'SO-2026-04486', line: '10', customer: 'Meridian Pipes — Nashik',     material: 'HRC — Hot Rolled Coil', grade: 'API 5L X60',   qty: 6800, uom: 'MT', thickness: '6.00 mm', width: '1600 mm', delivery: '10 Aug 2026', idoc: 'ORDERS05 / 0000047835', po: '4500091302' },
    { no: 'SO-2026-04490', line: '20', customer: 'Cascade — Pune',          material: 'Plate',                 grade: 'IS 2062 E250', qty: 2100, uom: 'MT', thickness: '20.0 mm', width: '2200 mm', delivery: '12 Aug 2026', idoc: 'ORDERS05 / 0000047849', po: '4500091318' },
    { no: 'SO-2026-04495', line: '10', customer: 'Everest Thermal — Pune',            material: 'HRC — Hot Rolled Coil', grade: 'IS 2062 E250', qty: 3600, uom: 'MT', thickness: '4.00 mm', width: '1250 mm', delivery: '15 Aug 2026', idoc: 'ORDERS05 / 0000047860', po: '4500091334' },
    { no: 'SO-2026-04499', line: '10', customer: 'Summit Projects — Mumbai',    material: 'Plate',                 grade: 'IS 2062 E350', qty: 5200, uom: 'MT', thickness: '25.0 mm', width: '3000 mm', delivery: '18 Aug 2026', idoc: 'ORDERS05 / 0000047872', po: '4500091351' }
  ],

  /* ---- Grade spec / TDC (3-tier: standard vs order aim) ---- */
  grade: 'IS 2062 E250',
  spec: [
    { el: 'C',  unit: '%', stdMax: 0.220, aimMin: 0.040, aimMax: 0.090 },
    { el: 'Mn', unit: '%', stdMax: 1.500, aimMin: 0.900, aimMax: 1.400 },
    { el: 'S',  unit: '%', stdMax: 0.045, aimMin: 0.000, aimMax: 0.020 },
    { el: 'P',  unit: '%', stdMax: 0.045, aimMin: 0.000, aimMax: 0.030 },
    { el: 'Si', unit: '%', stdMax: 0.400, aimMin: 0.100, aimMax: 0.250 }
  ],

  /* ---- Typical ladle chemistry min/max per grade (linked from the scheduling heat table) ---- */
  gradeSpecs: {
    'IS 2062 E250': [ { el: 'C', min: 0.12, max: 0.22 }, { el: 'Mn', min: 0.60, max: 1.50 }, { el: 'Si', min: 0.10, max: 0.40 }, { el: 'S', min: 0, max: 0.045 }, { el: 'P', min: 0, max: 0.045 }, { el: 'CE', min: null, max: 0.42 } ],
    'IS 2062 E350': [ { el: 'C', min: 0.12, max: 0.20 }, { el: 'Mn', min: 0.80, max: 1.50 }, { el: 'Si', min: 0.15, max: 0.45 }, { el: 'S', min: 0, max: 0.045 }, { el: 'P', min: 0, max: 0.045 }, { el: 'CE', min: null, max: 0.47 } ],
    'SAILMA 350':   [ { el: 'C', min: 0.12, max: 0.20 }, { el: 'Mn', min: 0.70, max: 1.50 }, { el: 'Si', min: 0.10, max: 0.50 }, { el: 'S', min: 0, max: 0.045 }, { el: 'P', min: 0, max: 0.045 }, { el: 'CE', min: null, max: 0.44 } ],
    'API 5L X60':   [ { el: 'C', min: 0.08, max: 0.16 }, { el: 'Mn', min: 1.00, max: 1.40 }, { el: 'Si', min: 0.15, max: 0.40 }, { el: 'S', min: 0, max: 0.015 }, { el: 'P', min: 0, max: 0.020 }, { el: 'Nb+V+Ti', min: null, max: 0.15 }, { el: 'CE', min: null, max: 0.43 } ]
  },
  mechSpec: { ys: '250 MPa min', uts: '410–510 MPa', elong: '23% min' },

  /* ---- TECHNICAL DELIVERY CONDITIONS (TDC) ----
     Per-grade base TDC (the standard the grade is sold against) + per-order-line overlay
     (what this customer added on top). A real TDC is contracted per order line, not per grade:
     the base comes from the product standard, the overlay from the customer's own spec sheet.
     Rendered on click of an order line in A1.1 Order Management. */
  tdc: {
    grades: {
      'IS 2062 E250': {
        standard: 'IS 2062 : 2011', designation: 'E250 Grade BR', delivery: 'As-rolled',
        dimStd: 'IS 1852 (rolling tolerances)',
        chem: [
          { el: 'C',  unit: '%', stdMax: 0.220, aimMin: 0.040, aimMax: 0.090 },
          { el: 'Mn', unit: '%', stdMax: 1.500, aimMin: 0.900, aimMax: 1.400 },
          { el: 'S',  unit: '%', stdMax: 0.045, aimMin: 0.000, aimMax: 0.020 },
          { el: 'P',  unit: '%', stdMax: 0.045, aimMin: 0.000, aimMax: 0.030 },
          { el: 'Si', unit: '%', stdMax: 0.400, aimMin: 0.100, aimMax: 0.250 }
        ],
        ce: { formula: 'C + Mn/6', max: 0.42 },
        mech: [
          ['Yield strength', '250 MPa min'], ['Tensile strength', '410 MPa min'],
          ['Elongation', '23 % min (GL 5.65√So)'], ['Bend test', '180° / 3t — no cracking'],
          ['Impact (Charpy V)', '27 J min avg @ 0 °C']
        ],
        tol: [
          ['Thickness', '± 0.17 mm'], ['Width', '+ 15 / − 0 mm'],
          ['Camber', '0.5 % max over any 2 000 mm'], ['Flatness', '8 mm max per m']
        ],
        surface: 'Free from harmful defects per IS 2062 cl. 10. Mill-edge, de-scaled.',
        coil: [['Bore (ID)', '762 mm'], ['OD', '1 200 – 1 900 mm'], ['Coil weight', '25 MT max'], ['Edge', 'Mill edge']],
        testing: [
          { test: 'Ladle analysis', freq: '1 per heat', basis: 'IS 228' },
          { test: 'Tensile', freq: '1 per heat per 40 MT', basis: 'IS 1608' },
          { test: 'Bend', freq: '1 per heat', basis: 'IS 1599' },
          { test: 'Charpy V-notch', freq: '1 set (3 specimens) per heat', basis: 'IS 1757' }
        ],
        cert: 'EN 10204 3.1 — works test certificate', inspection: 'In-house QA · TPI waived',
        marking: 'Stencil: heat no · grade · size · coil no · works mark',
        packing: 'Strapped, no wrapping (domestic despatch)'
      },

      'IS 2062 E350': {
        standard: 'IS 2062 : 2011', designation: 'E350 Grade BR', delivery: 'As-rolled',
        dimStd: 'IS 1852 (rolling tolerances)',
        chem: [
          { el: 'C',  unit: '%', stdMax: 0.200, aimMin: 0.120, aimMax: 0.180 },
          { el: 'Mn', unit: '%', stdMax: 1.500, aimMin: 1.000, aimMax: 1.450 },
          { el: 'S',  unit: '%', stdMax: 0.045, aimMin: 0.000, aimMax: 0.020 },
          { el: 'P',  unit: '%', stdMax: 0.045, aimMin: 0.000, aimMax: 0.030 },
          { el: 'Si', unit: '%', stdMax: 0.450, aimMin: 0.150, aimMax: 0.350 }
        ],
        ce: { formula: 'C + Mn/6', max: 0.47 },
        mech: [
          ['Yield strength', '350 MPa min'], ['Tensile strength', '490 MPa min'],
          ['Elongation', '22 % min (GL 5.65√So)'], ['Bend test', '180° / 3t — no cracking'],
          ['Impact (Charpy V)', '27 J min avg @ 0 °C']
        ],
        tol: [
          ['Thickness', '± 0.3 mm (t ≤ 16 mm)'], ['Width', '+ 20 / − 0 mm'],
          ['Camber', '0.5 % max over any 2 000 mm'], ['Flatness', '8 mm max per m']
        ],
        surface: 'Free from harmful defects per IS 2062 cl. 10. Mill-edge, de-scaled.',
        coil: [['Bore (ID)', '762 mm'], ['OD', '1 200 – 1 900 mm'], ['Coil weight', '25 MT max'], ['Edge', 'Mill edge']],
        testing: [
          { test: 'Ladle analysis', freq: '1 per heat', basis: 'IS 228' },
          { test: 'Tensile', freq: '1 per heat per 40 MT', basis: 'IS 1608' },
          { test: 'Bend', freq: '1 per heat', basis: 'IS 1599' },
          { test: 'Charpy V-notch', freq: '1 set (3 specimens) per heat', basis: 'IS 1757' }
        ],
        cert: 'EN 10204 3.1 — works test certificate', inspection: 'In-house QA · TPI waived',
        marking: 'Stencil: heat no · grade · size · plate/coil no · works mark',
        packing: 'Strapped, no wrapping (domestic despatch)'
      },

      'SAILMA 350': {
        standard: 'IS 8500 : 1991', designation: 'Fe 490 (SAILMA 350 HI)', delivery: 'As-rolled',
        dimStd: 'IS 1852 (rolling tolerances)',
        chem: [
          { el: 'C',  unit: '%', stdMax: 0.200, aimMin: 0.120, aimMax: 0.170 },
          { el: 'Mn', unit: '%', stdMax: 1.500, aimMin: 0.700, aimMax: 1.400 },
          { el: 'S',  unit: '%', stdMax: 0.045, aimMin: 0.000, aimMax: 0.025 },
          { el: 'P',  unit: '%', stdMax: 0.045, aimMin: 0.000, aimMax: 0.030 },
          { el: 'Si', unit: '%', stdMax: 0.500, aimMin: 0.100, aimMax: 0.350 }
        ],
        ce: { formula: 'C + Mn/6', max: 0.44 },
        mech: [
          ['Yield strength', '350 MPa min'], ['Tensile strength', '490 – 610 MPa'],
          ['Elongation', '22 % min (GL 5.65√So)'], ['Bend test', '180° / 2t — no cracking'],
          ['Impact (Charpy V)', 'Not contracted']
        ],
        tol: [
          ['Thickness', '± 0.22 mm'], ['Width', '+ 15 / − 0 mm'],
          ['Camber', '0.5 % max over any 2 000 mm'], ['Flatness', '8 mm max per m']
        ],
        surface: 'Free from harmful defects per IS 8500 cl. 9. Mill-edge, de-scaled.',
        coil: [['Bore (ID)', '762 mm'], ['OD', '1 200 – 1 900 mm'], ['Coil weight', '25 MT max'], ['Edge', 'Mill edge']],
        testing: [
          { test: 'Ladle analysis', freq: '1 per heat', basis: 'IS 228' },
          { test: 'Tensile', freq: '1 per heat per 40 MT', basis: 'IS 1608' },
          { test: 'Bend', freq: '1 per heat', basis: 'IS 1599' }
        ],
        cert: 'EN 10204 3.1 — works test certificate', inspection: 'In-house QA · TPI waived',
        marking: 'Stencil: heat no · grade · size · coil no · works mark',
        packing: 'Strapped, no wrapping (domestic despatch)'
      },

      'API 5L X60': {
        standard: 'API 5L 46th ed. · PSL2', designation: 'X60M (L415M)', delivery: 'Thermo-mechanically rolled (TMCP)',
        dimStd: 'API 5L Table 11 (strip for welded pipe)',
        chem: [
          { el: 'C',       unit: '%', stdMax: 0.160, aimMin: 0.060, aimMax: 0.120 },
          { el: 'Mn',      unit: '%', stdMax: 1.400, aimMin: 1.000, aimMax: 1.350 },
          { el: 'S',       unit: '%', stdMax: 0.015, aimMin: 0.000, aimMax: 0.006 },
          { el: 'P',       unit: '%', stdMax: 0.020, aimMin: 0.000, aimMax: 0.015 },
          { el: 'Si',      unit: '%', stdMax: 0.400, aimMin: 0.150, aimMax: 0.350 },
          { el: 'Nb+V+Ti', unit: '%', stdMax: 0.150, aimMin: 0.040, aimMax: 0.110 }
        ],
        ce: { formula: 'Pcm (C ≤ 0.12 %)', max: 0.25 },
        mech: [
          ['Yield strength', '415 – 565 MPa'], ['Tensile strength', '520 – 760 MPa'],
          ['YS / UTS ratio', '0.93 max'], ['Elongation', 'Per API 5L eq. (2 " GL)'],
          ['Impact (Charpy V)', '40 J min avg @ 0 °C'], ['DWTT', '85 % shear min @ 0 °C']
        ],
        tol: [
          ['Thickness', '± 0.15 mm'], ['Width', '+ 10 / − 0 mm'],
          ['Camber', '0.2 % max over any 2 000 mm'], ['Flatness', '5 mm max per m']
        ],
        surface: 'No repair welding. No laps, slivers or scabs. Trimmed edge, 100 % UT of strip body.',
        coil: [['Bore (ID)', '762 mm'], ['OD', '1 400 – 1 900 mm'], ['Coil weight', '28 MT max'], ['Edge', 'Trimmed — no coil-end welds']],
        testing: [
          { test: 'Ladle + product analysis', freq: '1 per heat + 1 per coil', basis: 'API 5L / ISO 14284' },
          { test: 'Tensile (transverse)', freq: '1 per coil', basis: 'ASTM A370' },
          { test: 'Charpy V-notch', freq: '1 set per coil', basis: 'ASTM A370' },
          { test: 'DWTT', freq: '1 set per heat', basis: 'API RP 5L3' },
          { test: 'Ultrasonic — body', freq: '100 %', basis: 'ASTM A578 Lvl B' }
        ],
        cert: 'EN 10204 3.2 — countersigned by TPI', inspection: 'Third-party inspection MANDATORY · customer may witness',
        marking: 'Hard stamp + stencil: API monogram · heat · coil · PSL2 · spec level',
        packing: 'Eye-to-sky, edge-protected, VCI wrapped (export)'
      },

      'DC01': {
        standard: 'EN 10130 : 2006', designation: 'DC01 (Fe P01) · finish b, surface B', delivery: 'Cold rolled, skin-passed, annealed',
        dimStd: 'EN 10131 (CR tolerances)',
        chem: [
          { el: 'C',  unit: '%', stdMax: 0.120, aimMin: 0.020, aimMax: 0.070 },
          { el: 'Mn', unit: '%', stdMax: 0.600, aimMin: 0.150, aimMax: 0.400 },
          { el: 'S',  unit: '%', stdMax: 0.045, aimMin: 0.000, aimMax: 0.018 },
          { el: 'P',  unit: '%', stdMax: 0.045, aimMin: 0.000, aimMax: 0.020 }
        ],
        ce: { formula: 'Not contracted', max: null },
        mech: [
          ['Yield strength', '280 MPa max'], ['Tensile strength', '270 – 410 MPa'],
          ['Elongation', '28 % min (A80)'], ['r̄ value', 'Not contracted for DC01'],
          ['Hardness', '≤ 65 HRB']
        ],
        tol: [
          ['Thickness', '± 0.05 mm (EN 10131 normal)'], ['Width', '+ 4 / − 0 mm'],
          ['Camber', '2 mm max per 2 000 mm'], ['Flatness', '6 mm max per m']
        ],
        surface: 'Surface B both faces (one face free from defects impairing paint). Finish b — bright. Lightly oiled.',
        coil: [['Bore (ID)', '508 mm'], ['OD', '1 000 – 1 500 mm'], ['Coil weight', '12 MT max'], ['Edge', 'Trimmed']],
        testing: [
          { test: 'Ladle analysis', freq: '1 per heat', basis: 'EN 10130' },
          { test: 'Tensile (A80)', freq: '1 per coil', basis: 'EN ISO 6892-1' },
          { test: 'Surface roughness Ra', freq: '1 per coil', basis: 'EN 10049' }
        ],
        cert: 'EN 10204 3.1 — works test certificate', inspection: 'In-house QA · TPI waived',
        marking: 'Adhesive label: grade · finish · coil no · heat · weight',
        packing: 'Eye-to-sky, oiled, VCI paper + steel outer'
      }
    },

    /* Per-order-line overlay, keyed 'SO/line'. `tighter` rows override the grade base and are
       shown struck-through against the standard value; `extras` are added requirements. */
    orders: {
      'SO-2026-04455/10': {
        ref: 'CM-TDC-HR-0149 Rev 4', agreed: '02 Jul 2026',
        tighter: [['Carbon equivalent', '0.42 max', '0.40 max'], ['Sulphur', '0.045 % max', '0.012 % max']],
        extras: [
          'Customer witness on the first heat of the campaign (press-shop formability release).',
          'Coil weight 18 MT max — hoist limit at the customer de-coiler.',
          'Test certificate to carry the press-shop part number against each coil.'
        ]
      },
      'SO-2026-04460/20': {
        ref: 'ZA-SPEC-CR-DC01-22 Rev 2', agreed: '03 Jul 2026',
        tighter: [['Surface roughness Ra', 'Not contracted', '0.8 – 1.4 µm'], ['Thickness', '± 0.05 mm', '± 0.03 mm']],
        extras: [
          'Surface B required on BOTH faces (standard DC01 contracts one face).',
          'Oiling 0.8 – 1.5 g/m² per face — dry coils rejected at receipt.',
          'Stacked-coil storage not permitted; eye-to-sky only.'
        ]
      },
      'SO-2026-04468/10': {
        ref: 'NP-BOILER-TDC-2026-07 Rev 1', agreed: '04 Jul 2026',
        tighter: [['Impact (Charpy V)', '27 J min avg @ 0 °C', '40 J min avg @ − 20 °C'], ['Delivery condition', 'As-rolled', 'Normalised']],
        extras: [
          'Ultrasonic testing 100 % per IS 4225 — boiler-grade plate.',
          'Through-thickness tensile, 1 per plate.',
          'Simulated post-weld heat treatment coupon per heat.',
          'Third-party inspection by the customer’s nominated agency; EN 10204 3.2 certificate.'
        ]
      },
      'SO-2026-04474/10': {
        ref: 'MSW-API-X60-PSL2-03 Rev 6', agreed: '05 Jul 2026',
        tighter: [['Sulphur', '0.015 % max', '0.004 % max'], ['DWTT', '85 % shear @ 0 °C', '85 % shear @ − 10 °C']],
        extras: [
          'Sour-service screening: HIC test per NACE TM0284, 1 per heat.',
          'No coil-end welds anywhere in the delivered strip.',
          'Strip body UT 100 % plus 50 mm edge zone.',
          'TPI mandatory — certificate countersigned before despatch.'
        ]
      },
      'SO-2026-04477/10': {
        ref: 'CF-PLATE-TDC-11 Rev 2', agreed: '06 Jul 2026',
        tighter: [['Flatness', '8 mm max per m', '4 mm max per m']],
        extras: [
          'Ultrasonic testing per IS 4225, acceptance level 2 — laser-cutting application.',
          'Plates to be delivered shot-blasted and primed.'
        ]
      }
    }
  },

  /* ---- The tracked heat ---- */
  heat: {
    no: 'H2601', grade: 'IS 2062 E250', ladle: 'L-02', castStrand: 'CCM1',
    currentUnit: 'BOF1', currentStep: 'Blowing', enteredStep: '15:42', elapsed: '11 min',
    chemistryStatus: 'Pending', plannedTapWt: 165, uom: 'MT'
  },

  /* ---- BOF PRACTICE + HEAT HISTORY (PDI / PDO) ----
     PDI (Primary Data In)  = setpoints MES sends DOWN to BOF-L2 when the heat is released.
                              Exists for every heat: past, current and future.
     PDO (Primary Data Out) = actuals BOF-L2 sends BACK UP after the blow and tap.
                              Exists only once the heat has run — a future heat has none.
     Per-grade practice below; PDI for any heat is derived from it, so a new grade needs no
     new row here beyond its practice. Past heats carry their measured PDO. */
  bofPractice: {
    'IS 2062 E250': { tapTempC: 1665, turndownC: 0.055, hmPct: 90, o2Rate: 720, o2PerT: 52, blowMin: 17.5, lance: 'Pattern B · 3-step', basicity: 3.2, note: '' },
    'IS 2062 E350': { tapTempC: 1672, turndownC: 0.070, hmPct: 89, o2Rate: 735, o2PerT: 54, blowMin: 18.2, lance: 'Pattern B · 3-step', basicity: 3.3, note: '' },
    'SAILMA 350':   { tapTempC: 1668, turndownC: 0.065, hmPct: 89, o2Rate: 730, o2PerT: 53, blowMin: 18.0, lance: 'Pattern B · 3-step', basicity: 3.3, note: '' },
    'API 5L X60':   { tapTempC: 1680, turndownC: 0.040, hmPct: 93, o2Rate: 755, o2PerT: 57, blowMin: 19.4, lance: 'Pattern D · low-S', basicity: 3.8, note: 'Double-slag low-sulphur practice; de-S in KR mandatory before charge.' }
  },

  /* Heats already blown and tapped. `pdo` is what BOF-L2 actually returned. */
  heatHistory: [
    { no: 'H2595', grade: 'IS 2062 E250', ladle: 'L-01', bfTap: 'BF2-T4515', bof: 'BOF1', ccm: 'CCM1', tapAt: '11:14', shift: 'A', tonnage: 164,
      pdo: { tapTempC: 1668, tapWt: 164.2, blowMin: 17.2, o2Nm3: 8520, turndownC: 0.052, Mn: 1.02, Si: 0.19, S: 0.011, P: 0.021, reblows: 0, slabs: 6, lanceWear: 'OK' } },
    { no: 'H2596', grade: 'IS 2062 E250', ladle: 'L-03', bfTap: 'BF2-T4516', bof: 'BOF2', ccm: 'CCM2', tapAt: '12:02', shift: 'A', tonnage: 163,
      pdo: { tapTempC: 1659, tapWt: 162.1, blowMin: 18.6, o2Nm3: 8710, turndownC: 0.061, Mn: 0.97, Si: 0.21, S: 0.014, P: 0.024, reblows: 1, slabs: 6, lanceWear: 'OK',
             flag: 'Turndown temperature 1659 °C — 6 °C under aim; one reblow of 1.4 min to correct carbon.' } },
    { no: 'H2597', grade: 'IS 2062 E350', ladle: 'L-05', bfTap: 'BF3-T7801', bof: 'BOF3', ccm: 'CCM1', tapAt: '12:46', shift: 'A', tonnage: 165,
      pdo: { tapTempC: 1674, tapWt: 165.4, blowMin: 18.0, o2Nm3: 8940, turndownC: 0.072, Mn: 1.21, Si: 0.28, S: 0.013, P: 0.023, reblows: 0, slabs: 6, lanceWear: 'OK' } },
    { no: 'H2598', grade: 'API 5L X60', ladle: 'L-02', bfTap: 'BF3-T7802', bof: 'BOF1', ccm: 'CCM2', tapAt: '13:30', shift: 'A', tonnage: 166,
      pdo: { tapTempC: 1683, tapWt: 165.8, blowMin: 19.8, o2Nm3: 9480, turndownC: 0.038, Mn: 1.18, Si: 0.26, S: 0.003, P: 0.012, reblows: 0, slabs: 6, lanceWear: 'Tip erosion 62%' } },
    { no: 'H2599', grade: 'IS 2062 E250', ladle: 'L-06', bfTap: 'BF2-T4518', bof: 'BOF2', ccm: 'CCM1', tapAt: '14:16', shift: 'B', tonnage: 165,
      pdo: { tapTempC: 1666, tapWt: 164.9, blowMin: 17.4, o2Nm3: 8580, turndownC: 0.054, Mn: 1.05, Si: 0.20, S: 0.010, P: 0.020, reblows: 0, slabs: 6, lanceWear: 'OK' } },
    { no: 'H2600', grade: 'SAILMA 350', ladle: 'L-05', bfTap: 'BF3-T7804', bof: 'BOF3', ccm: 'CCM2', tapAt: '15:02', shift: 'B', tonnage: 162,
      pdo: { tapTempC: 1671, tapWt: 160.3, blowMin: 18.3, o2Nm3: 8790, turndownC: 0.068, Mn: 1.09, Si: 0.31, S: 0.015, P: 0.026, reblows: 0, slabs: 6, lanceWear: 'OK',
             flag: 'Tap weight 160.3 MT against a 162 MT aim — 1.7 MT short; skull build-up on the ladle lip flagged to LP bay.' } }
  ],

  /* What BOF-L2 has streamed back for the heat still on the furnace (partial PDO). */
  currentPdo: { tapTempC: null, tapWt: null, blowMin: 11.0, o2Nm3: 5240, turndownC: null, reblows: 0, note: 'Blow in progress — turndown sample not yet taken; tap temperature and weight return at tap.' },

  /* ---- Slab -> coil roll-down for the heats on the floor.
     One row per slab cast; a slab that has not reached the mill carries where it is
     instead of a coil. Coil width is the finished product width, not the slab width. ---- */
  slabCoils: {
    'ISWCC1H2601S001': { state: 'ROLLED',   coil: 'ISWHSM2C2601001', ref: 'C2601', wt: 25.9, gauge: 2.50, width: 1250, coiler: 'Down Coiler 2', at: '18:58', order: 'SO-2026-04471/10', note: 'Hot charged \u2014 no reheat soak' },
    'ISWCC1H2601S002': { state: 'ROLLED',   coil: 'ISWHSM2C2601002', ref: 'C2602', wt: 24.3, gauge: 3.00, width: 1250, coiler: 'Down Coiler 1', at: '19:26', order: 'SO-2026-04483/10', note: '' },
    'ISWCC1H2601S003': { state: 'ROLLING',  coil: 'ISWHSM2C2601003', ref: 'C2606', wt: null, gauge: 2.50, width: 1250, coiler: 'Down Coiler 2', at: '\u2014', order: 'SO-2026-04471/10', note: 'In the finishing mill \u2014 coil weight returns at down-coiling' },
    'ISWCC1H2601S004': { state: 'AWAITING', where: 'SYMS slab yard \u00b7 bay 4', order: 'SO-2026-04485/10', note: 'Cold \u2014 queued for RHF1 reheat' },
    'ISWCC1H2601S005': { state: 'AWAITING', where: 'SYMS slab yard \u00b7 bay 4', order: '\u2014', note: 'Cold \u2014 not yet allocated to an order line' },
    'ISWCC1H2601S006': { state: 'HOLD',     where: 'SYMS slab yard \u00b7 inspection bay', order: '\u2014', hold: 'Longitudinal surface crack found at slab inspection \u2014 scarfing decision pending', note: '' }
  },

  /* ---- SMS-2 route + heat genealogy (Torpedo -> ... -> CCM -> slabs) ---- */
  smsRoute: ['Torpedo', 'KR', 'BOF', 'ARS', 'LHF', 'RH', 'CCM'],
  units: { BOF: ['BOF1', 'BOF2', 'BOF3'], CCM: ['CCM1', 'CCM2'] },
  genealogy: [
    { unit: 'Torpedo', desc: 'Hot metal — Torpedo #TPC-14', ts: '14:35', operator: 'R. Naik',   key: 'HM 168 MT · Si 0.42%' },
    { unit: 'KR',      desc: 'Desulphurisation (KR)',        ts: '14:58', operator: 'R. Naik',   key: 'S 0.028 → 0.006%' },
    { unit: 'BOF1',    desc: 'Basic Oxygen Furnace — Blow',  ts: '15:42', operator: 'S. Kadam',  key: 'Tap 165 MT · T 1662°C' },
    { unit: 'ARS',     desc: 'Argon Rinsing Station',        ts: '—',     operator: '—',         key: 'Queued' },
    { unit: 'LHF',     desc: 'Ladle Heating Furnace',        ts: '—',     operator: '—',         key: 'Queued' },
    { unit: 'RH',      desc: 'RH Degasser',                  ts: '—',     operator: '—',         key: 'Queued' },
    { unit: 'CCM1',    desc: 'Caster strand CCM1',           ts: '—',     operator: '—',         key: '2 slabs planned' }
  ],

  /* ---- Slabs produced from the heat (14–20 char alphanumeric IDs) ---- */
  slabs: [
    { id: 'ISWCC1H2601S001', heat: 'H2601', wt: 26.4, strand: 'CCM1', grade: 'IS 2062 E250', size: '210 × 1750 × 9200 mm', status: 'Produced', hotCharge: true },
    { id: 'ISWCC1H2601S002', heat: 'H2601', wt: 24.8, strand: 'CCM1', grade: 'IS 2062 E250', size: '210 × 1750 × 8650 mm', status: 'Produced', hotCharge: false }
  ],

  /* ---- HSM-2 route + coil ---- */
  hsmRoute: ['Charging Table', 'RHF1', 'Descalar', 'Roughing Mill', 'Crop Shear', 'Finishing Mill', 'Down Coiler'],
  coil: {
    id: 'ISWHSM2C2601001', ref: 'C2601', fromSlab: 'ISWCC1H2601S001', grade: 'IS 2062 E250',
    wt: 25.9, thickness: '2.50 mm', width: '1250 mm', status: 'Produced, Pending QC',
    ys: 285, uts: 420, elong: 27, surface: 'Surface SIS — pending'
  },

  /* ---- HSM-2 slab inventory (arrived from CCM / SYMS yard) ---- */
  hsmInv: [
    { id: 'ISWCC1H2601S001', heat: 'H2601', grade: 'IS 2062 E250', thk: 210, width: 1750, len: 9200, wt: 26.4, charge: 'Hot',  surf: 842, arrived: '18:47', gauge: 2.50, coilRef: 'C2601' },
    { id: 'ISWCC1H2601S002', heat: 'H2601', grade: 'IS 2062 E250', thk: 210, width: 1750, len: 8650, wt: 24.8, charge: 'Cold', surf: 41,  arrived: '18:52', gauge: 3.00, coilRef: 'C2602' },
    { id: 'ISWCC2H2603S001', heat: 'H2603', grade: 'IS 2062 E350', thk: 210, width: 1750, len: 9000, wt: 25.9, charge: 'Cold', surf: 38,  arrived: '18:30', gauge: 4.00, coilRef: 'C2603' },
    { id: 'ISWCC2H2602S001', heat: 'H2602', grade: 'SAILMA 350',   thk: 210, width: 1750, len: 8900, wt: 25.4, charge: 'Cold', surf: 36,  arrived: '18:20', gauge: 5.00, coilRef: 'C2604' },
    { id: 'ISWCC1H2607S001', heat: 'H2607', grade: 'API 5L X60',   thk: 210, width: 1750, len: 9200, wt: 26.6, charge: 'Cold', surf: 35,  arrived: '18:12', gauge: 6.00, coilRef: 'C2605' }
  ],
  kickbackReasons: [
    { code: 'KB-SURF',   desc: 'Surface defect (scale / scratch)',  stage: 'Finishing Mill', disp: 'Re-roll' },
    { code: 'KB-GAUGE',  desc: 'Off-gauge / thickness out of tol',  stage: 'Finishing Mill', disp: 'Re-roll' },
    { code: 'KB-EDGE',   desc: 'Edge crack',                        stage: 'Roughing Mill',  disp: 'Return to yard' },
    { code: 'KB-TEMP',   desc: 'Low finishing temperature',         stage: 'RHF1',           disp: 'Return to yard' },
    { code: 'KB-COBBLE', desc: 'Cobble / mis-roll',                 stage: 'Finishing Mill', disp: 'Scrap' },
    { code: 'KB-WIDTH',  desc: 'Width out of tolerance',            stage: 'Roughing Mill',  disp: 'Re-roll' }
  ],

  /* ---- Ladle pool ---- */
  ladles: [
    { id: 'L-01', status: 'available', heatsLeft: 38, life: 60, lining: 'OK',        temp: '—' },
    { id: 'L-02', status: 'in-use',    heatsLeft: 22, life: 60, lining: 'OK',        temp: '1585°C', heat: 'H2601' },
    { id: 'L-03', status: 'cooling',   heatsLeft: 31, life: 60, lining: 'OK',        temp: '820°C' },
    { id: 'L-04', status: 'repair',    heatsLeft: 0,  life: 60, lining: 'Relining',  temp: '—' },
    { id: 'L-05', status: 'available', heatsLeft: 47, life: 60, lining: 'OK',        temp: '—' },
    { id: 'L-06', status: 'available', heatsLeft: 3,  life: 60, lining: 'Near limit', temp: '—' }
  ],

  /* ---- Sample plan per heat (~15) ---- */
  samples: [
    { point: 'Torpedo', count: 1, tests: 'HM chemistry' },
    { point: 'KR',      count: 2, tests: 'S after desulph' },
    { point: 'BOF',     count: 4, tests: 'C, Mn, S, P (turndown)' },
    { point: 'LF',      count: 5, tests: 'Full chemistry + trim' },
    { point: 'Tundish', count: 1, tests: 'Cast chemistry' },
    { point: 'CCM',     count: 2, tests: 'Product chemistry' }
  ],

  labs: ['MS Central Lab', 'Container Lab'],

  /* ---- Schedule (SMS-2, 24h horizon) — feeds the Gantt ---- */
  schedule: {
    horizonHrs: 24, bofs: 3, ccmStrands: 2,
    durations: { BOF: 40, LHF: 35, RH: 30, CCM: 88, setup: 8, buffer: 6 },
    slab: { thk: 210, width: 1750 },   // all grades cast to the same slab size this campaign — so caster setup triggers on grade change only
    heats: [
      { no: 'H2601', grade: 'IS 2062 E250', tonnage: 165, ladle: 'L-02', bfTap: 'BF2-T4521', bof: 'BOF1', ccm: 'CCM1', start: 0,   hotCharge: true  },
      { no: 'H2603', grade: 'IS 2062 E350', tonnage: 162, ladle: 'L-05', bfTap: 'BF2-T4523', bof: 'BOF2', ccm: 'CCM2', start: 44,  hotCharge: false },
      { no: 'H2602', grade: 'IS 2062 E250', tonnage: 163, ladle: 'L-01', bfTap: 'BF2-T4522', bof: 'BOF3', ccm: 'CCM1', start: 88,  hotCharge: true  },
      { no: 'H2607', grade: 'IS 2062 E350', tonnage: 165, ladle: 'L-03', bfTap: 'BF3-T7812', bof: 'BOF1', ccm: 'CCM2', start: 132, hotCharge: false },
      { no: 'H2604', grade: 'IS 2062 E250', tonnage: 166, ladle: 'L-06', bfTap: 'BF3-T7810', bof: 'BOF2', ccm: 'CCM1', start: 176, hotCharge: true  },
      { no: 'H2610', grade: 'IS 2062 E350', tonnage: 163, ladle: 'L-05', bfTap: 'BF2-T4527', bof: 'BOF3', ccm: 'CCM2', start: 220, hotCharge: false },
      { no: 'H2605', grade: 'SAILMA 350',   tonnage: 164, ladle: 'L-01', bfTap: 'BF3-T7811', bof: 'BOF1', ccm: 'CCM1', start: 264, hotCharge: false },
      { no: 'H2606', grade: 'API 5L X60',   tonnage: 166, ladle: 'L-03', bfTap: 'BF2-T4524', bof: 'BOF2', ccm: 'CCM2', start: 308, hotCharge: false },
      { no: 'H2608', grade: 'SAILMA 350',   tonnage: 161, ladle: 'L-02', bfTap: 'BF2-T4525', bof: 'BOF3', ccm: 'CCM1', start: 352, hotCharge: false },
      { no: 'H2609', grade: 'API 5L X60',   tonnage: 164, ladle: 'L-05', bfTap: 'BF2-T4526', bof: 'BOF1', ccm: 'CCM2', start: 396, hotCharge: false },
      { no: 'H2611', grade: 'SAILMA 350',   tonnage: 165, ladle: 'L-01', bfTap: 'BF3-T7814', bof: 'BOF2', ccm: 'CCM1', start: 440, hotCharge: false },
      { no: 'H2612', grade: 'API 5L X60',   tonnage: 162, ladle: 'L-03', bfTap: 'BF3-T7815', bof: 'BOF3', ccm: 'CCM2', start: 484, hotCharge: false }
    ]
  },

  /* ---- Delays ---- */
  delays: [
    { code: 'DLY-PWR',    desc: 'Power supply interruption', unit: 'RH',   type: 'Unplanned', mins: 18, heat: 'H2601' },
    { code: 'DLY-LADLE',  desc: 'Ladle not ready',           unit: 'BOF2', type: 'Planned',   mins: 12, heat: 'H2602' },
    { code: 'DLY-NOZZLE', desc: 'Nozzle / SEN change',       unit: 'CCM1', type: 'Unplanned', mins: 9,  heat: 'H2603' },
    { code: 'DLY-CHEM',   desc: 'Awaiting chemistry',        unit: 'LHF',  type: 'Unplanned', mins: 14, heat: 'H2601' }
  ],

  /* ---- Yards ---- */
  yard: {
    syms: { name: 'SYMS — Slab Yard', capacityMT: 40000, occupiedMT: 31240, rows: 6, cols: 14 },
    cyms: { name: 'CYMS — Coil Yard', capacityMT: 26000, occupiedMT: 18900, rows: 5, cols: 12 },
    rake: { name: 'Rake Yard', wagonsPlaced: 42, rakeNo: 'RK-2609' }
  },

  /* ---- Integration interfaces (health) ---- */
  interfaces: [
    { name: 'SAP-SD',            kind: 'SAP', dir: 'in',  status: 'green', last: '15:51' },
    { name: 'SAP-PP',            kind: 'SAP', dir: 'out', status: 'green', last: '15:49' },
    { name: 'SAP-QM',            kind: 'SAP', dir: 'out', status: 'green', last: '15:33' },
    { name: 'SAP-PM',            kind: 'SAP', dir: 'out', status: 'amber', last: '14:12' },
    { name: 'SAP-MM',            kind: 'SAP', dir: 'out', status: 'green', last: '15:40' },
    { name: 'BOF-L2',kind: 'L2',  dir: 'both',status: 'green', last: '15:52' },
    { name: 'CCM-L2',kind: 'L2',  dir: 'in',  status: 'green', last: '15:50' },
    { name: 'Mill-L2 (HSM-2)',   kind: 'L2',  dir: 'both',status: 'green', last: '15:48' },
    { name: 'SYMS',              kind: 'Yard',dir: 'both',status: 'green', last: '15:47' },
    { name: 'CYMS',              kind: 'Yard',dir: 'both',status: 'green', last: '15:45' },
    { name: 'MS Central Lab',    kind: 'Lab', dir: 'in',  status: 'green', last: '15:38' },
    { name: 'Container Lab',     kind: 'Lab', dir: 'in',  status: 'green', last: '15:20' },
    { name: 'Surface SIS',      kind: 'QC',  dir: 'in',  status: 'green', last: '15:44' }
  ],

  /* ---- KPIs (current shift) ---- */
  kpis: {
    heatsCast: { val: 18, plan: 20 }, slabsProduced: { val: 41, plan: 44 },
    coilsRolled: { val: 27, plan: 30 }, yieldPct: { val: 97.3, plan: 97.5 },
    oee: { val: 82.5, plan: 85.0 }, holds: { val: 3, aging: 1 }
  },

  /* ---- Track A scenario map (home page) ---- */
  scenarios: [
    { id: 'scheduling',  code: 'A1', icon: 'fa-calendar-days', href: 'scheduling.html',
      title: 'Scheduling & Order Management',
      desc: 'Sales order intake, SMS-2 heat sequencing, Time-Plan Gantt, reactive re-scheduling and ladle scheduling.',
      tags: ['Order Book', 'Heat Gantt', 'Ladle'] },
    { id: 'operations',  code: 'A2', icon: 'fa-industry', href: 'operations.html',
      title: 'Operations & Production Tracking',
      desc: 'Live heat lifecycle, full genealogy tree, manual/L2 readings, delay capture, slab & HSM-2 coil tracking.',
      tags: ['Heat Tracking', 'Genealogy', 'HSM-2 Coil'] },
    { id: 'quality',     code: 'A3', icon: 'fa-flask', href: 'quality-chemistry.html',
      title: 'Quality Management',
      desc: 'Sample plans, lab chemistry vs spec, out-of-spec holds, coil quality decision, downgrade, AUD and FG recall.',
      tags: ['Sampling', 'Chemistry', 'Coil QC'] },
    { id: 'yard',        code: 'A4', icon: 'fa-warehouse', href: 'yard.html',
      title: 'Yard Management · SYMS / CYMS',
      desc: 'Visual slab yard, slab allocation to HSM-2, coil yard and rake-wise dispatch with railway memo.',
      tags: ['SYMS', 'CYMS', 'Rake'] },
    { id: 'reports',     code: 'A5', icon: 'fa-chart-line', href: 'reports.html',
      title: 'MIS Reports & Dashboards',
      desc: 'Production dashboard vs plan, heat-wise / delay / quality-hold / order-tracking reports, mobile view.',
      tags: ['KPIs', 'OEE', 'Pareto'] },
    { id: 'integration', code: 'A6', icon: 'fa-plug', href: 'integration.html',
      title: 'System Integration',
      desc: 'SAP (SD/PP/QM/PM/MM) and L2 (BOF / CCM / Mill) message flows plus a live interface-health monitor.',
      tags: ['SAP', 'L2 PDI/PDO', 'Monitor'] },
    { id: 'security',    code: 'A7', icon: 'fa-shield-halved', href: 'security.html',
      title: 'Security & Access Control',
      desc: 'Role-based menus, AD/SSO login, plant-based segregation, non-repudiable audit trail and encryption.',
      tags: ['RBAC', 'AD/SSO', 'Audit'] }
  ]
};
