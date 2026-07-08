# Jurado de Votación — versión Vercel

Esta versión usa **funciones serverless** (carpeta `/api`) en vez de un servidor
Express tradicional, y **Vercel Postgres** en vez de un archivo SQLite local,
porque Vercel no mantiene procesos encendidos ni archivos persistentes entre
peticiones.

## Estructura

```
/
├── api/
│   ├── _db.js            → conexión a la base de datos + creación de tabla
│   ├── login.js           → POST /api/login
│   └── usuarios/
│       ├── index.js        → GET y POST /api/usuarios
│       └── [id].js          → DELETE /api/usuarios/:id
├── login.html             → pantalla de inicio de sesión
├── admin.html              → pantalla para agregar/eliminar cuentas
├── school-bg.png            → foto de fondo
├── package.json
└── vercel.json              → hace que "/" abra login.html
```

## Pasos para desplegar

### 1. Sube el proyecto a GitHub (o usa la CLI de Vercel directamente)

Si prefieres no usar GitHub, puedes instalar la CLI y desplegar directo desde tu
carpeta:

```bash
npm install -g vercel
vercel
```

### 2. Conecta una base de datos Postgres

Desde el **dashboard de Vercel**, dentro de tu proyecto:

1. Ve a la pestaña **Storage**.
2. Haz clic en **Create Database** → elige **Postgres**.
3. Al conectarla al proyecto, Vercel agrega automáticamente las variables de
   entorno (`POSTGRES_URL`, etc.) que usa `@vercel/postgres`. No necesitas
   copiar ninguna credencial a mano.

### 3. Despliega

Si conectaste el repositorio de GitHub, cada `git push` despliega solo. Si usas
la CLI:

```bash
vercel --prod
```

### 4. Primer uso

La base de datos empieza vacía. Abre primero:

```
https://tu-proyecto.vercel.app/admin.html
```

y crea tu primera cuenta. Luego entra a:

```
https://tu-proyecto.vercel.app/
```

(la raíz del sitio te lleva directo a `login.html`).

## Probarlo en tu computador antes de subirlo (opcional)

```bash
npm install -g vercel
npm install
vercel link          # conecta esta carpeta con tu proyecto de Vercel
vercel env pull .env.local   # trae las credenciales reales de la base de datos
vercel dev            # levanta todo localmente en http://localhost:3000
```

## Notas de seguridad

- Las contraseñas se guardan encriptadas (bcrypt), nunca en texto plano.
- `admin.html` no tiene su propio login. Si vas a dejar el sitio público en
  internet (no solo para pruebas), dime y le agrego autenticación para
  proteger esa página.
