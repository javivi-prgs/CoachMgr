# 📋 BACKLOG DE AGENTES
    Tarea:[x] Modificar el archivo app.js para que funcione,tiene muhcos errores de sintaxis y no se puede ejecutar.
    Tarea:[x] El boton de "Guardar plan" de la dieta al darle al boton de "Modificar dieta" no funciona, el boton tiene que guardar la dieta en la base de datos y luego mostrarla en la lista de dietas.
- [ ] Implementar `express-rate-limit` en el servidor para mayor seguridad.
- [ ] Seguir informando de cambios en `ultimosCambios.md`.
## ✅ Completadas (16/04/2026)
- [x] Tarea 1: Extraer AuthScreen a /components (Asignado a: Arquitecto + Dev)
      → `AuthScreen.js` refactorizado con sistema de temas `getTheme()` independiente.
- [x] Tarea 2: Validar registro de usuarios en backend (Asignado a: Tester)
      → `/api/register` ahora valida email (regex), contraseña (mín. 6 chars), nombre (mín. 2 chars, trimmed). Documentado bcrypt cost factor + TODO rate limiting.
- [x] Tarea 3: Crear estilos para Dark Mode en componentes nuevos (Asignado a: Dev)
      → `AuthScreen.js` usa `getTheme(isDarkMode)` centralizado en lugar de overrides inline.

SIEMPRE QUE SE HAGA UN CAMBIO SE DEBERÁ DE INFORMAR EN EL ARCHIVO "ULTIMOSCAMBIOS.md" CON UNA EXPLICACIÓN BREVE SOBRE QUE SE HA HECHO EN EL CAMBIO.