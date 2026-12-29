# DIEZ — Arquitectura actual y objetivo

**Estado:** arquitectura conceptual v0.1. No autoriza cambios en producción.

## Sistemas identificados
| Capa | Sistema | Función |
|---|---|---|
| Público | diesaldano/diezproducciones.ar | Landing institucional Next.js |
| Operación | diesaldano/sistema-preventa | Preventa y administración |
| Dominio público | diezproducciones.ar | Presentación institucional |
| Dominio operativo | preventa.diezproducciones.ar | Aplicación operativa |
| Hosting | Vercel | Deploy separado |

La landing figura publicada READY para el commit 57ef17dcf80704a9dc1ca139bf77d1877c22dd70. Management figura READY para el commit 578b06513892212282d40f60d765a1bfb39fbc26. Estados consultados el 29-12-2026.

## Vista inicial: decisión
La ruta raíz de diezproducciones.ar permanece como puerta de entrada pública.

Hoy contiene hero institucional, galería, Sobre nosotros, contacto, formulario y footer “Nos vemos en 2027”.

**Decisión:** conservar identidad, hero y función institucional; evolucionar gradualmente el contenido central hacia una portada editorial. No convertir la home en panel administrativo ni redirigirla a preventa.

Evolución:
- A: mantener landing estable y corregir problemas comprobados.
- B: sumar navegación editorial y contenidos destacados sin perder el mensaje institucional.
- C: incorporar agenda, historias, perfiles y archivo multimedia.
- D: integrar eventos publicados y enlaces de compra hacia Management.

La portada debe responder: qué es DIEZ, qué está pasando y cómo participar/contactar.

## Management existente
Repositorio diesaldano/sistema-preventa; proyecto Vercel preventa-diez-studio; dominio preventa.diezproducciones.ar verificado.

El repositorio contiene rutas para checkout, órdenes, carga/validación/rechazo de comprobantes, entrega/despacho, productos, inventario, administración de usuarios, analítica, exportaciones, logs de actividad y seguridad, autenticación y polling.

Stack declarado: Next.js, React, TypeScript, Prisma, Supabase/PostgreSQL y Tailwind.

## Hallazgo de dominio
En el schema Prisma inspeccionado no se identificó una entidad central Event ni relación explícita de órdenes/productos con un evento. Antes de implementar multi-evento se debe revisar schema completo, migraciones, datos productivos y flujos reales.

El diseño debe contemplar eventos/funciones, artistas, espacios, entradas y productos, cupos, precios y ventanas de venta, órdenes, conciliación, devoluciones y permisos por evento.

## Arquitectura objetivo
Módulos lógicos: identidad/acceso; catálogo de artistas, espacios y proveedores; eventos/programación; editorial/CMS; productos, entradas, inventario y precios; checkout, órdenes y pagos; despacho y atención; CRM/audiencias; analítica; agentes y aprobaciones.

No se decide aún si todos viven en un repositorio o servicios separados. Priorizar límites de dominio y contratos estables.

## Integración
En primera fase, editorial y Management pueden relacionarse por enlaces y datos publicados controlados. No es obligatorio compartir base de datos. Definir sistema maestro, permisos, consistencia y auditoría antes de sincronizar.

## Seguridad
Separar entornos; secretos fuera del repositorio; no exponer datos de clientes a agentes; proteger administración y operaciones financieras; aprobación para cambios de inventario, pagos y producción; logs, backups, retención y rollback.

## Próximas verificaciones
1. Schema Prisma completo y migraciones aplicadas.
2. Roles y límites de autorización.
3. Flujos reales de pago, validación y despacho.
4. Ambientes y backups sin exponer secretos.
5. Modelo multi-evento con casos de negocio.
6. Pruebas en staging antes de cualquier cambio productivo.