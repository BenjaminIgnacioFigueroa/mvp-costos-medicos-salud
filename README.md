# MVP Analítica Predictiva de Costos Médicos — Aseguradora de Salud (Caso 2)

**Asignatura:** Gestión de Proyectos de Datos (SCY1102) — Sección 002V  
**Profesor:** Ricardo Aravena  
**Equipo:** Daniel Vidal · Emmanuel Chavero · Benjamín Figueroa  
**Metodología:** CRISP-DM + Control Ágil 

---

## Descripción del Proyecto
MVP analítico en modalidad **batch** con supervisión humana obligatoria (RF5) sobre el dataset `insurance.csv` (1.337 afiliados válidos, rango 18–64 años) orientado a:
1. **ON1 (RF1 - Must):** Predecir el costo médico anual (`charges` en USD).
2. **ON2 (RF2 - Should):** Segmentar afiliados en perfiles accionables para programas preventivos.
3. **ON3 (RF3 - Could):** Detectar anomalías de costo y derivarlas a revisión humana.

El tratamiento de variables sensibles (`bmi`, `smoker`) aplica seudonimización SHA-256 y validación de dominio conforme a los principios de la **Ley 21.719** (RNF2 y RNF5).

---

## Estructura del Repositorio
```text
├── notebooks/
│   └── 01_F3_F4_pipeline_modelado.ipynb   # Pipeline reproducible F3 + Modelado F4
├── data/
│   ├── raw/
│   │   └── insurance.csv                  # Dataset original (1.338 registros)
│   └── processed/
│       ├── dataset_v1_anonimizado.csv     # Entregable E3 (1.337 registros, 17 columnas)
│       └── diccionario_datos.csv          # Diccionario técnico y clasificación de privacidad
└── outputs/
    ├── metricas_modelos.csv               # Comparativa de modelos de regresión
    ├── perfiles_segmentos.csv             # Perfiles K-Means (k=4)
    ├── scoring_batch_mvp.csv              # Entregable funcional batch con flags RF5
    ├── resultados_regresion.png           # Importancia de variables y Real vs. Predicho
    └── segmentos_costos.png               # Distribución de costos por segmento
