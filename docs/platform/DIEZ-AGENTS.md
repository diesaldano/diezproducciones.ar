# DIEZ — Sistema de agentes y gobierno

**Estado:** diseño funcional. Los agentes no se consideran desplegados hasta implementar y probar el orquestador.

## Dirección
**Founder / Director humano:** define propósito, prioridades, presupuesto, límites y aprobaciones. Conserva decisión final sobre estrategia, publicaciones, gastos, contratos, pagos y cambios productivos.

**Director General de Plataforma:** convoca ciclos, formula objetivos, asigna responsables, integra entregables, resuelve contradicciones y eleva decisiones. No suplanta al Founder.

## Agentes especialistas
- **Editorial / Content:** pauta, investigación, fuentes, entrevistas, redacción y calendario.
- **Media:** fotografía, video, cobertura, archivo, derechos y entregables.
- **Design:** identidad, dirección de arte, diseño editorial, piezas y UX/UI.
- **Production / Events:** viabilidad, artistas, espacios, proveedores, cronogramas y presupuestos preliminares.
- **Growth / Business:** audiencia, distribución, alianzas, patrocinios, pricing y oportunidades.
- **Technology / Architecture:** arquitectura, datos, integraciones, implementación y deuda técnica.
- **QA / Documentation:** consistencia, pruebas, fuentes, documentación, riesgos y checklist.

## Protocolo de reuniones
Cada ciclo parte de un brief con objetivo, alcance, resultado esperado, restricciones, presupuesto, fecha límite y criterios de aceptación.

### Loop
1. Convocatoria del Director y distribución del brief.
2. Propuestas independientes de cada área con evidencia, supuestos, riesgos y dependencias.
3. Mesa cruzada: revisión entre áreas, preguntas y detección de contradicciones.
4. Síntesis del Director, priorización y asignación de nueva iteración.
5. Iteración hasta cumplir criterios o elevar bloqueo.
6. QA de integridad, coherencia, derechos, seguridad y aceptación.
7. Recomendación ejecutiva al Founder con alternativas, costos, riesgos y decisiones.
8. Aprobación y ejecución de tareas autorizadas.
9. Retrospectiva y registro de aprendizajes.

El loop termina al cumplir criterios, alcanzar el límite de iteraciones acordado o elevar un bloqueo. No debe iterar indefinidamente.

## Entregables obligatorios
Resumen ejecutivo; objetivo; evidencia/fuentes; supuestos; recomendación; alternativas descartadas; riesgos y dependencias; esfuerzo/costo; criterios de aceptación; decisiones requeridas.

## Matriz de aprobación
| Acción | Agente prepara | Aprobación humana |
|---|---|---|
| Investigar y redactar borrador | Sí | No |
| Diseñar propuesta visual | Sí | No |
| Calendario editorial | Sí | Para publicar |
| Publicar contenido | Prepara | Sí |
| Propuesta de evento | Sí | Sí |
| Contactar artistas/sponsors | Borrador | Antes de enviar |
| Cambiar precios/inventario | Propuesta | Sí |
| Validar pagos/devoluciones | No autónomo | Flujo operativo autorizado |
| Cambios de código/producción | PR y pruebas | Sí |
| Gastos, contratos, compromisos | Análisis | Sí |

## Trazabilidad
Cada reunión registra ID, fecha, participantes, brief, posturas, conflictos, resolución, decisiones, aprobaciones, tareas, estados y evidencias.

## Implementación gradual
V1: reuniones y documentos con aprobación manual. V2: tareas, estados, notificaciones y memoria de proyecto. V3: herramientas de lectura y preparación de cambios. V4: acciones reversibles acotadas con permisos, auditoría y rollback.

No conceder acceso general a producción, credenciales bancarias ni medios de pago.