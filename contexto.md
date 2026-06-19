# 🤖 CONTEXTO TÉCNICO - COACHMGR

Este archivo sirve como **Prompt de Contexto Avanzado** para que cualquier Inteligencia Artificial o Agente de Código entienda el proyecto al 100% y pueda trabajar sobre él de forma óptima y sin errores.

---

## 📌 1. PROPÓSITO DEL PROYECTO
**CoachMgr** es una aplicación de escritorio y web para entrenadores personales ("Coaches") que les permite gestionar clientes, rutinas de entrenamiento, dietas personalizadas y control de pagos/cuotas de sus alumnos.

---

## 💻 2. STACK TECNOLÓGICO
El proyecto está construido bajo una arquitectura híbrida:
1. **Frontend**:
   * **Framework**: React Native con **Expo** (v54.0.0).
   * **Plataformas**: Web (HTML/JS tradicional a través de `react-native-web`) y Native (Android/iOS).
   * **Estilos**: Vanilla `StyleSheet` de React Native adaptado con temas dinámicos (Modo Claro / Modo Oscuro).
2. **Entorno de Escritorio**:
   * **Framework**: **Electron** (v41.2.1).
   * **Funcionamiento**: Empaqueta la versión exportada de Expo Web (`dist/`) y levanta un subproceso hijo (`fork`) para ejecutar el servidor backend de manera local.
3. **Backend**:
   * **Framework**: Node.js con **Express** (v5.2.1) ejecutándose por defecto en el **puerto 3000**.
4. **Base de Datos**:
   * **Producción**: MongoDB Atlas (vía **Mongoose**).
   * **Desarrollo/Offline/Portable**: Base de datos local autogenerada basada en JSON en [server/db.json](file:///c:/Users/Javavivi/Desktop/aplicaciondelpueblo/server/db.json). Si `MONGO_URI` no está definido o falla la conexión, el backend conmuta automáticamente al modo local.

---

## 📂 3. ESTRUCTURA DEL PROYECTO

```text
aplicaciondelpueblo/
├── .agents/                  # Definiciones de roles para agentes IA (Architect, Developer, Tester)
├── .claude/                  # Configuraciones locales de permisos para Claude Code
├── assets/                   # Recursos estáticos (imágenes, iconos, splash screen)
├── components/               # Componentes React Native modulares extraídos de App.js
│   └── AuthScreen.js         # Vista de autenticación (Login/Registro) con temas centralizados
├── dist/                     # Carpeta de compilación generada para Expo Web / Electron
├── server/                   # Código de la API REST (Backend Express)
│   ├── models/               # Modelos/Esquemas de MongoDB
│   │   ├── Client.js         # Esquema de Mongoose para Clientes
│   │   └── User.js           # Esquema de Mongoose para Usuarios/Coaches
│   ├── .env                  # Variables de entorno del backend (MONGO_URI, etc.)
│   ├── db.json               # Base de datos local en formato JSON (Fallback offline)
│   ├── index.js              # Servidor Express (Maneja Rutas de Clientes, Rutinas, Dietas y Auth)
│   ├── localDb.js            # Lógica y helpers para interactuar con db.json de forma idéntica a Mongoose
│   └── package.json          # Dependencias y scripts exclusivos del backend
├── App.js                    # Archivo principal de la aplicación (Monolito frontend de ~3000 líneas)
├── app.json                  # Configuración del manifiesto de Expo
├── CLAUDE.md                 # Archivo de persistencia de estado de tareas del proyecto
├── contexto.md               # Este archivo (Prompt de contexto técnico para IA)
├── eslint.config.js          # Configuración del linter ESLint
├── fix-paths.js              # Script auxiliar para resolver rutas absolutas en la build web de Expo
├── index.js                  # Registro del componente raíz en Expo
├── main-electron.js          # Script principal de Electron (inicia backend y carga dist/index.html)
└── package.json              # Dependencias y scripts generales (Expo + Electron)
```

---

## ⚙️ 4. SCRIPTS Y COMANDOS DE EJECUCIÓN

* **Iniciar Servidor Backend**:
  ```bash
  node server/index.js
  ```
  *(Inicia Express en http://localhost:3000)*

* **Iniciar Aplicación Frontend (Modo Desarrollo Web/Expo)**:
  ```bash
  npm start       # Menú de Expo
  npm run web     # Levanta Expo Web directamente en el navegador
  ```

* **Iniciar Aplicación en Entorno de Escritorio (Electron - Desarrollo)**:
  ```bash
  npm run electron:dev
  ```

* **Compilar y Generar Distribución (Electron - Producción)**:
  ```bash
  npm run electron:build
  ```
  *(Ejecuta primero `build:web` de Expo, aplica `fix-paths.js` y compila el instalador para Windows)*

---

## 🔧 5. DETALLES TÉCNICOS CRÍTICOS (Para la IA)

### ⚠️ El Monolito `App.js`
* La interfaz, los estados globales y las interacciones con los modales están centralizados en `App.js`.
* **¡Cuidado con los Modales!** Existen más de 10 variables de estado `useState` controlando la visibilidad de diferentes ventanas modales. Asegúrate de cerrar/abrir los estados correctos en cada flujo.
* Posee un sistema de temas dinámico (`theme` basado en `isDarkMode`) que inyecta colores a los componentes a partir del objeto `COLORS`.

### 🔄 Comunicación Frontend-Backend e IP Local
* El frontend se comunica con el backend usando la variable `API_URL` (definida en `App.js`).
* Por defecto apunta a `http://localhost:3000/api/clients`.
* Si se despliega en un dispositivo físico para testear, se requiere cambiar `localhost` por la IP local del ordenador en la red.

### 💾 Base de Datos Dual (MongoDB + JSON)
* El backend usa un wrapper dinámico en `server/index.js`.
* Al arrancar el servidor, intenta conectarse a `process.env.MONGO_URI`.
* Si falla (o no está definida), activa la variable `useLocalDb = true` y utiliza los helpers del módulo `server/localDb.js` para realizar operaciones CRUD sobre `server/db.json`.
* **Regla de oro**: Cualquier cambio en las consultas de Mongoose en `server/index.js` debe reflejar su contraparte funcional para `localDb.js` (como se hizo con `findByIdAndDelete`).

---

## 🤖 6. INSTRUCCIONES GENERALES PARA TRABAJAR EN ESTE CÓDIGO
1. **Mantén el control de errores**: Cada endpoint y función asíncrona debe estar envuelta en un bloque `try/catch`.
2. **Arquitectura limpia**: Si creas un componente en `components/`, exporta su lógica limpiamente y úsalo de inmediato en `App.js`.
3. **Respeta los temas**: Cada elemento visual nuevo en la interfaz debe utilizar variables del objeto dinámico `theme` (ej: `theme.bg`, `theme.text`, `theme.accent`) para no romper el Modo Oscuro.
4. **Soporte Offline**: Al guardar o editar datos en el frontend (`App.js`), implementa siempre un bloque `catch` para alertar al usuario del estado offline y actualizar de forma simulada la interfaz.
