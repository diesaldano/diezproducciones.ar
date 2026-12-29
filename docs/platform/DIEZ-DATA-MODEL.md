# DIEZ — Modelo de datos compartido

**Estado:** modelo conceptual; no ejecutar migraciones a partir de este documento.

## Objetivo
Conectar editorial, producción y Management sin duplicar identidad de artistas, espacios, eventos y productos.

## Entidades conceptuales
- **Organización:** DIEZ y posibles operadores futuros.
- **Person/User:** identidad, autenticación y pertenencia.
- **Role/Permission:** capacidades globales y por ámbito.
- **Artist/Project:** artista, banda, proyecto o colectivo.
- **Venue:** espacio físico o virtual.
- **Supplier:** proveedor y contacto comercial.
- **Partner/Sponsor:** organización asociada, acuerdos y vigencia.
- **Event:** evento o experiencia.
- **EventEdition:** edición/función cuando hay múltiples fechas.
- **EventParticipant:** artistas, anfitriones y participantes.
- **ProductionTask:** responsable, estado, fecha y dependencia.
- **Budget/CostItem:** estimaciones y costos con acceso restringido.
- **Article/Story:** pieza editorial.
- **Section/Category:** clasificación.
- **Author/Editor:** responsables.
- **MediaAsset:** archivo, créditos, permisos, derechos y metadatos.
- **Source/FactCheck:** fuentes y verificación.
- **Publication:** estado, canal, fecha y aprobador.
- **Product/TicketType:** producto o tipo de entrada.
- **Inventory/Allocation:** disponibilidad y cupos por evento/función.
- **Price/SalesWindow:** precio y ventana de venta.
- **Order/OrderItem:** compra y detalle.
- **PaymentEvidence/PaymentStatus:** evidencia y estado de pago.
- **Delivery/CheckIn:** entrega o validación de acceso.
- **Refund/Settlement:** devolución y liquidación si se implementan.

## Relaciones de alto nivel
Un evento puede tener funciones y múltiples artistas/espacios. Un artículo puede referenciar artistas, espacios y eventos. Un evento puede ofrecer entradas y productos. Una orden contiene ítems y cada ítem debe conservar la referencia al evento/función y el precio aplicado al momento de compra. Los recursos multimedia conservan derechos y créditos. Las publicaciones guardan historial de aprobación y versiones.

## Decisiones abiertas
1. ¿Unidad vendible: evento, función o inventario por función?
2. ¿Órdenes con productos de más de un evento?
3. ¿Eventos gratuitos, reservas y cortesías?
4. ¿Sistema maestro de artistas, venues y productos?
5. ¿Qué datos son públicos o privados?
6. ¿Política de cancelaciones, reprogramaciones y devoluciones?
7. ¿Permisos por operador y evento?

## Principios de migración
Revisar schema y datos existentes antes de tablas físicas; mantener compatibilidad histórica; no inferir asignaciones de eventos a órdenes antiguas; migraciones pequeñas, reversibles y probadas en staging; definir índices, claves únicas, borrado lógico y auditoría; minimizar datos sensibles; agentes sin acceso directo de escritura.

## Entregable siguiente
Diagrama ER contrastado con el schema real, mapping de tablas, migraciones, backfill y pruebas de regresión.