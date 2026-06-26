# Últimos Cambios — Unificación Modo Oscuro y Corrección de App.js

## [2026-06-26] Migración Total a la Nube (Render.com) y Desactivación de Servidor Local
- **Desactivación de Servidor Local**: Se ha modificado `main-electron.js` para eliminar la importación de `child_process` y la función `startBackend()`. De este modo, la aplicación de escritorio ya no levantará un servidor Node/Express local ni usará la base de datos `server/db.json` en segundo plano, delegando todo el tráfico a la nube.
- **Optimización y Aligeramiento de la Aplicación**:
  - **Exclusión de backend en compilación**: Se ha modificado `package.json` para quitar `"server/**/*"` de los archivos empaquetados por Electron e incluir la exclusión `"!server/**/*"`. Esto evita meter el código y base de datos local en el instalador `.exe`.
  - **Limpieza de dependencias raíz**: Se eliminaron del `package.json` principal las librerías exclusivas de node del backend (`mongoose`, `express`, `bcryptjs`, `cors` y `dotenv`). Esto reduce considerablemente el tamaño de la carpeta local `node_modules` (se eliminaron 53 paquetes obsoletos al hacer `npm prune`).
- **Detección de Error en Guardado de Clientes**: Se identificó que Mongoose (en el servidor de la nube) requiere que `ownerId` sea un `ObjectId` válido de MongoDB de 24 caracteres hexadecimales. El error al guardar clientes ocurría porque el usuario actual estaba autenticado con un identificador de sesión local o de prueba (ej: `local_u_...` o `offline-user-123`). Para solucionarlo, el entrenador debe registrarse o iniciar sesión con una cuenta en la nube.

## [2026-06-20] Formulario de Registro Público, Modificación de Datos y Localización
- **Cuestionario Web Público (form.html)**: Creada una página web moderna y responsiva en `/public/form.html` para recopilar datos físicos (peso, altura, género, edad) y médicos/salud (lesiones, molestias, alergias, otros) de los alumnos. El formulario se asocia de forma dinámica al Coach mediante un parámetro de URL `?coachId=...`.
- **Endpoints REST**: Se ha añadido la ruta pública `POST /api/pending-clients` para el envío del cuestionario y las rutas protegidas `GET /api/pending-clients` y `DELETE /api/pending-clients/:id` para la gestión en la app por parte del Coach.
- **Base de Datos Ampliada**: El modelo de datos de `Client` se ha ampliado en MongoDB (`Client.js`) y en base de datos local JSON (`localDb.js`) para almacenar esta nueva información física y médica.
- **Modificación Manual de Datos**: Añadido el botón "Modificar Datos" en la ficha del cliente y un modal completo (`EditPhysicalDataModal`) para editar o rellenar de forma manual toda su información de salud (edad, peso, altura, género, lesiones, etc.).
- **Localización Multilingüe (Cambio de Idioma)**:
  - Definido un diccionario global (`LOCALES`) con traducciones para **Español (ES)** e **Inglés (EN)**.
  - Implementado un selector de idioma interactivo en la vista de Configuración.
  - Almacenamiento persistente de la selección del usuario a través de `AsyncStorage` (`@app_language`).
- **Mejoras Visuales**:
  - Habilitada y ajustada una barra de desplazamiento visible en el modal de datos físicos para mejorar la experiencia de usuario.
  - Implementado un estilo de scrollbars estilizados y minimalistas para toda la app en Web.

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
