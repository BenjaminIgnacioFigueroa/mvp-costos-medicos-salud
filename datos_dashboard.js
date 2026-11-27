/* =============================================================================
   DATOS DEL DASHBOARD — MVP Costos Médicos Salud (SCY1102)
   -----------------------------------------------------------------------------
   ⚠️ GUARDAR ESTE ARCHIVO COMO UTF-8 (mantiene las tildes).
   Reglas de edición:
   - Las cifras van como NÚMEROS JAVASCRIPT con punto decimal: 58.3, no "58,3".
     La coma se aplica sola al renderizar (formato es-CL).
   - Los textos van entre comillas simples 'así' o dobles "así".
   - Para agregar/quitar elementos basta editar las listas [ ... ].
   - Este archivo debe viajar SIEMPRE junto a dashboard_proyecto.html.
   ============================================================================= */

window.DASHBOARD_DATA = {

  /* ---- Meta: título, subtítulo y fuente temporal única del dashboard -------- */
  meta: {
    titulo: 'Dashboard ejecutivo',
    caso: 'Gestión de Proyectos de Datos ',
    etiquetaCaso: 'SCY1102 · CRISP-DM',
    moneda: 'UF',
    semanaCorte: 14,          // semana del corte de seguimiento (línea vertical en Gantt/curvas)
    semanaInicio: 1,          // primera semana del plan
    semanaFin: 24,            // semana de entrega (Hito M6)
    chipAvance: 'Avance: 58,3% (S14/24) · 4/6 fases CRISP-DM · Hito M4',
    subtituloCorte: 'Corte de seguimiento: semana 14 de 24 planificadas · actualización posterior a incidentes',
  },

  /* ---- Vista 1 · KPIs superiores (cardinalidad libre: agregar/quitar a gusto) --
     tono: 'ok' (verde) · 'warn' (ámbar) · 'bad' (rojo) · 'neutral' (teal)        */
  kpis: [
    { etiqueta: 'AVANCE REAL',        valor: 58.3, unidad: '%',    detalle: '= 58,3% planificado (0 pp)',  tono: 'ok'      },
    { etiqueta: 'DESVIACIÓN',         valor: 0,    unidad: ' pp',  detalle: 'calidad técnica en ámbar (RP6)', tono: 'warn'  },
    { etiqueta: 'ATRASO PROYECTADO',  valor: 0,    unidad: ' sem', detalle: 'entrega se mantiene en S24',  tono: 'ok'      },
    { etiqueta: 'COSTO EJECUTADO',    valor: 79,   unidad: ' UF',  detalle: '~58,1% de 136 UF presupuestadas', tono: 'neutral' },
  ],

  /* ---- Vista 1 · Curva de avance acumulado -----------------------------------
     p = porcentaje acumulado 0–100 · s = semana. Los ejes escalan a meta.semanaFin */
  curvaAvance: {
    plan:       [ { s: 0, p: 0 }, { s: 14, p: 58.3 }, { s: 24, p: 100 } ],
    real:       [ { s: 0, p: 0 }, { s: 14, p: 58.3 } ],
    proyeccion: [ { s: 14, p: 58.3 }, { s: 24, p: 100 } ],
    leyenda:    { plan: 'Plan (prorrata temporal)', real: 'Real (verificado S14)', proyeccion: 'Real + proyección' },
  },

  /* ---- Vista 1 · Semáforo de entregables (avance en %) -----------------------
     Color según umbrales de abajo: >= ok → verde · >= warn → ámbar · resto → rojo */
  umbrales: { ok: 80, warn: 40 },

  entregables: [
    { nombre: '1.1 Gestión transversal',                avance: 58  },
    { nombre: 'F1–F2 Comprensión negocio y datos',      avance: 100 },
    { nombre: 'F3 Preparación de datos',                avance: 100 },
    { nombre: 'F4 Modelado (timebox M4)',               avance: 100 },
    { nombre: 'F5 Evaluación y Go/No-Go',               avance: 0   },
    { nombre: 'F6 Despliegue y cierre',                 avance: 0   },
  ],

  /* ---- Vista 1 · Resumen para la reunión de control -------------------------- */
  resumen: [
    { n: '01', titulo: 'Situación',        texto: '58,3% real = 58,3% planificado (0 pp de brecha); plazo S24 y 136 UF preservados tras 3 eventos controlados.' },
    { n: '02', titulo: 'Causa principal',  texto: 'Desviación D1/RP6: RMSE USD 4.269,96 sobre la meta USD 2.654 por ausencia de datos clínicos; calidad técnica en ámbar.' },
    { n: '03', titulo: 'Acción correctiva',texto: 'Aprobación condicionada M4→F5: recalibrar criterio (R² > 0,85 · MAE < USD 2.500), auditoría de equidad y Compliance en M5; foco preventivo en RP3 y RP9.' },
  ],

  /* ---- Vista 2 · Gantt comparativo -------------------------------------------
     Rangos [inicio, fin] en semanas dentro de meta.semanaInicio..semanaFin       */
  gantt: {
    filas: [
      { nombre: '1.1 Gestión transversal',                original: [1, 24], reprogramado: [1, 24] },
      { nombre: '1.2 F1 Comprensión del negocio',         original: [1, 2],  reprogramado: [1, 2]  },
      { nombre: '1.3 F2 Comprensión de datos',            original: [3, 4],  reprogramado: [3, 4]  },
      { nombre: '1.4 F3 Preparación de datos',            original: [5, 8],  reprogramado: [5, 9]  },
      { nombre: '1.5 F4 Modelado',                        original: [9, 14], reprogramado: [10, 14]},
      { nombre: '1.6 F5 Evaluación y Go/No-Go',           original: [15, 18],reprogramado: [15, 18]},
      { nombre: '1.7 F6 Despliegue y cierre',             original: [19, 24],reprogramado: [19, 24]},
    ],
    leyenda: { original: 'Plan EV2', reprogramado: 'Real / reprogramado', corte: 'Corte S14' },
  },

  /* ---- Vista 2 · Hitos (marcadores ◆ sobre el Gantt) -------------------------- */
  hitos: [
    { semana: 2,  nombre: 'M1 Alcance aprobado (E1)' },
    { semana: 4,  nombre: 'M2 EDA y perfilado (E2)' },
    { semana: 9,  nombre: 'M3 Dataset v1.0 (E3)' },
    { semana: 14, nombre: 'M4 Scoring batch MVP (E4)' },
    { semana: 18, nombre: 'M5 Go / No-Go' },
    { semana: 24, nombre: 'M6 Cierre (E5+E6)' },
  ],

  /* ---- Vista 2 · Registro de eventos y consecuencias -------------------------- */
  eventos: [
    { semana: 'S8',  nombre: 'D3: Seudonimización Ley 21.719 y exceso de outliers IQR (10,4%)', impacto: '+1 semana en F3 · 0 UF · absorbida con fast-tracking' },
    { semana: 'S12', nombre: 'D2: Silhouette K-Means insuficiente (0,3660 < 0,40)', impacto: '+1 día interno · 0 UF · Silhouette = 0,6653' },
    { semana: 'S14', nombre: 'D1: Brecha de RMSE (USD 4.269,96 vs. 2.654; RP6)', impacto: '0 semanas (timebox) · calidad en ámbar · fallback en comité M5' },
  ],

  /* ---- Vista 2 · Cadena de impacto del riesgo --------------------------------- */
  cadenaImpacto: [
    { paso: 'EVENTO',      texto: 'Ausencia de variables clínicas: casos no fumadores con costos extremos (RP6)' },
    { paso: 'EFECTO',      texto: 'RMSE USD 4.269,96 sobre la meta de negocio USD 2.654' },
    { paso: 'DEPENDENCIA', texto: 'Iteración F4→F3 (smoker_x_bmi + GridSearchCV): RMSE −28,3% vs. baseline USD 5.956,34' },
    { paso: 'RESULTADO',   texto: 'Fallback EV2: criterio R² > 0,85 · MAE < USD 2.500 al comité M5; entrega S24 preservada' },
  ],

  /* ---- Vista 3 · Finanzas ------------------------------------------------------
     sobrecosto = suma de composicion (calculado) · cierre = base + sobrecosto      */
  finanzas: {
    base:       { etiqueta: 'PRESUPUESTO BASE', valor: 136, unidad: 'UF', detalle: 'Línea base EV2 aprobada' },
    ejecutado:  { etiqueta: 'EJECUTADO AL CORTE', valor: 79, unidad: 'UF', detalle: '~58,1% devengado · saldo ~57 UF para F5–F6' },
    sobrecosto: { etiqueta: 'SOBRECOSTO',       unidad: 'UF', detalle: 'Sensibilidad máx.: +5,5 UF (+4,0%) si F5 exige +1 semana · umbral RP4 = 10%' },
    cierre:     { etiqueta: 'COSTO AL CIERRE',  unidad: 'UF', detalle: 'Proyección 136 UF (escenario determinista, sin ruta crítica probabilística)' },

    /* Componentes del sobrecosto — el total se calcula solo */
    composicion: [
      { nombre: 'D3 Desfase F3 seudonimización (absorbido)',   valor: 0 },
      { nombre: 'D2 Corrección clustering (absorbida)',        valor: 0 },
      { nombre: 'D1 Desviación RMSE/RP6 (calidad, sin costo)', valor: 0 },
      { nombre: 'Escenario sensibilidad +1 semana en F5 (no devengado — referencia)', valor: 0 },
    ],

    /* Curva de costo acumulado: v = UF acumuladas · s = semana
       Los incidentes S8–S14 tuvieron costo 0 UF (absorbidos) → ambas curvas coinciden */
    curvaCosto: {
      base:           [ { s: 0, v: 0 }, { s: 14, v: 79 }, { s: 24, v: 136 } ],
      conIncidentes:  [ { s: 0, v: 0 }, { s: 14, v: 79 }, { s: 24, v: 136 } ],
      leyenda:        { base: 'Base', conIncidentes: 'Con incidentes' },
    },
  },

  /* ---- Vista 3 · Decisiones de gestión ----------------------------------------- */
  decisiones: [
    { letra: 'A', titulo: 'Cierre técnico de F4 (Hito M4)',    texto: 'Repositorio GitHub reproducible, Dataset v1.0 anonimizado y scoring_batch_mvp.csv verificado.' },
    { letra: 'B', titulo: 'Ajuste de criterio RF1',            texto: 'RMSE → R²/MAE: documentar el límite sin variables clínicas; mantener R² > 0,85 y MAE < USD 2.500.' },
    { letra: 'C', titulo: 'Aprobación Go/No-Go (Hito M5)',     texto: 'Auditoría disparate impact aprobada y flujo 100% revisión humana (RF5) validado por Compliance.' },
  ],

  /* Pie del dashboard */
  pie: 'Actividad: compare costo, plazo, alcance y riesgo; justifique una alternativa con indicadores. Fuente: Informe Integral EP3 (corte S14) · datos_dashboard.js',
};
