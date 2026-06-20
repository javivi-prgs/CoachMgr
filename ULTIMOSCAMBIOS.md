# Últimos Cambios — Unificación Modo Oscuro y Corrección de App.js

## [2026-06-20] Formulario de Registro Público e Importación de Clientes
- **Cuestionario Web Público (form.html)**: Creada una página web moderna y responsiva en `/public/form.html` para recopilar datos físicos (peso, altura, género, edad) y médicos/salud (lesiones, molestias, alergias, otros) de los alumnos. El formulario se asocia de forma dinámica al Coach mediante un parámetro de URL `?coachId=...`.
- **Endpoints REST**: Se ha añadido la ruta pública `POST /api/pending-clients` para el envío del cuestionario y las rutas protegidas `GET /api/pending-clients` y `DELETE /api/pending-clients/:id` para la gestión en la app por parte del Coach.
- **Base de Datos Ampliada**: El modelo de datos de `Client` se ha ampliado en MongoDB (`Client.js`) y en base de datos local JSON (`localDb.js`) para almacenar esta nueva información física y médica.
- **Panel de Control (App.js)**:
  - Añadida una nueva sección "Solicitudes" en el menú lateral de la app con un badge numérico dinámico que lista las solicitudes pendientes, permitiendo al Coach revisar todos los datos físicos y de salud e importarlos como clientes con un solo clic.
  - Añadida una tarjeta dedicada "Datos Físicos y de Salud" en la ficha del cliente seleccionado para mostrar toda su información médica de forma integrada.
  - Implementada una sección en "Configuración" para copiar fácilmente el enlace personalizado del cuestionario para los alumnos.

## [2026-06-14] Base de datos local JSON y corrección de rutas de actualización
- **Base de datos local JSON (db.json)**: Ante fallos de conexión con MongoDB Atlas (ej. por dominio no existente / problemas de DNS), el backend ahora conmuta automáticamente a un almacenamiento local JSON (`server/db.json`) para que el inicio de sesión y registro sigan funcionando sin internet/configuración adicional.
- **Implementación de Ruta PUT**: Se ha creado la ruta de actualización `/api/clients/:id` en el Express server (`server/index.js`) para soportar correctamente el guardado de rutinas, dietas y pagos desde la aplicación móvil.

## [2026-04-16] Correccion Crítica de Sintaxis y Funcionalidad (App.js)

Se han corregido errores graves de edición que impedían la ejecución de la aplicación y el guardado de datos.

### 🐛 Correcciones de Ejecución
- **Restauración de Código Corrompido**: Se reparó la línea 1059 que tenía código truncado, bloqueando la estructura del componente `App`.
- **Eliminación de Etiquetas HTML**: Se sustituyeron las etiquetas `div` (incompatibles con React Native) por componentes `View`.
- **Limpieza de JSX**: Se normalizaron etiquetas `Modal` mal formadas para evitar errores del bundler.

### 🥗 Corrección en Gestor de Dieta (Task [2])
- Se restauró la lógica de la función `handleUpdateDiet`. 
- Se eliminó un comentario de marcador de posición que interrumpía el flujo de guardado hacia la base de datos (MongoDB/Backend).
- Verificado el uso de `fetch` con el endpoint `API_URL` para persistir cambios en clientes específicos.

## [2026-04-16] Unificación Modo Oscuro

Se ha realizado una limpieza integral del sistema de Modo Oscuro para garantizar una experiencia premium y legible en toda la aplicación.

### 🎨 Sistema de Temas
- Se ha implementado un objeto `COLORS` centralizado con tokens para `light` y `dark`.
- Se introdujo la variable `theme` reactiva que simplifica el estilo de los componentes, eliminando la necesidad de lógica inline repetitiva.

### 🖼️ Mejoras en Componentes
- **Dashboard**: Corregido el fondo global, las tarjetas de estadísticas (`StatCards`) y el saludo inicial.
- **Sidebar**: Ajustado el contraste de la barra lateral, el buscador (`SearchBox`) y los menús de navegación.
- **Tarjetas de Cliente**:
  - **Pagos**: Ahora usa el color de acento del tema.
  - **Entrenamiento**: Fondo azul profundo elegante en modo oscuro (evita el deslumbramiento).
  - **Dieta**: Fondo verde bosque profundo en modo oscuro.

### 🏢 Overhaul de Modales (Corrección Crítica)
Se han actualizado **todos** los modales de la aplicación para que sean 100% compatibles con el Modo Oscuro:
- **Gestores (Rutina/Dieta)**: Cabeceras oscuras, tarjetas de ítems legibles y botones de acción con contraste.
- **Formularios (Crear Cliente/Editar Comida)**: Inputs con fondo oscuro, placeholders visibles y etiquetas claras.
- **Carga de Plantillas**: Corregido el deslumbramiento en las listas de plantillas.
- **Pago**: Unificado con el resto del sistema de diseño.

### 🛠️ Correcciones Técnicas
- Eliminados múltiples bloques de estilos "hardcodeados" que causaban invisibilidad de texto.
- Corregido error de sintaxis en el modal de cliente.
- Asegurada la persistencia del tema mediante `AsyncStorage` (ya existente, ahora mejor aprovechada).

---
*Nota: Estos cambios completan la tarea de "Arreglar inconsistencias del modo oscuro" en App.js.*
