# Vela

App para cuidarse en grupo durante una salida nocturna. Alguien crea la salida, el resto se une con un código o un QR, y todos
pueden ver cómo va el grupo hasta llegar a casa. Proyecto individual del curso de Design Thinking en la UPC (2026).

**Demo:** [vela-jade.vercel.app](https://vela-jade.vercel.app)

- **Salidas en grupo** con código de 6 caracteres o QR.
- **Radar** con la ubicación aproximada de los integrantes.
- **Modo Baño/Barra**, un temporizador que avisa al grupo.
- **Alerta de pánico** y contactos de emergencia.
- **Salida segura**, para compartir placa, aplicativo y hora estimada de llegada del taxi.
- **Bot de WhatsApp** para el regreso a casa. Es un prototipo sobre el sandbox de Twilio y guarda su estado en memoria.

**Stack:** React · TypeScript · Vite · Tailwind CSS · Supabase · PWA · Node.js y Twilio en el bot

---

## Estructura del proyecto
```
vela/
├── src/                    ← App React (PWA)
│   ├── app/
│   │   ├── screens/        ← Pantallas de la app
│   │   ├── components/     ← Layout, BottomNav, Header
│   │   └── routes.tsx
│   ├── styles/
│   │   └── theme.css       ← Tema Vela (dark mode)
│   └── main.tsx
├── public/
│   ├── manifest.json       ← PWA manifest
│   ├── sw.js               ← Service Worker
│   ├── icon-192.png        ← Ícono PWA
│   └── icon-512.png
├── bot-vela/               ← Bot de WhatsApp
│   ├── index.js
│   ├── package.json
│   └── .env.example
└── index.html              ← HTML con meta tags iOS
```

---

## 1. Correr la app
```bash
npm install
npm run dev
# Abre http://localhost:5173
```

---

## 2. Generar íconos PWA
```bash
npm install canvas  # solo una vez
node generate-icons.mjs
```

---

## 3. Instalar en iPhone (PWA)
1. Abre Safari → `http://TU-IP-LOCAL:5173`
   > Tu IP local: `ipconfig getifaddr en0` en Mac / `ipconfig` en Windows
2. Toca el botón compartir (□↑)
3. "Añadir a pantalla de inicio"
4. Listo — se instala como app nativa 🎉

---

## 4. Configurar Bot Vela (WhatsApp)

### a) Crear cuenta Twilio (gratis)
1. Ir a https://www.twilio.com/try-twilio
2. Registrarte → obtienes ~$15 USD gratis
3. Ir a **Messaging → Try it out → Send a WhatsApp message**
4. Activar el Sandbox: mandar "join [palabra]" al +1 415 523 8886

### b) Instalar dependencias del bot
```bash
cd bot-vela
npm install
cp .env.example .env
# Editar .env con tus credenciales de Twilio Console
```

### c) Correr el bot
```bash
npm run dev
# En otra terminal:
npm run tunnel
# Copia la URL que te da localtunnel (ej: https://vela-bot.loca.lt)
```

### d) Configurar webhook en Twilio
1. Ir a Twilio Console → Messaging → Sandbox Settings
2. En "When a message comes in": `https://vela-bot.loca.lt/bot`
3. Guardar

### e) Probar
Mandar al número del sandbox: `voy a casa`

---

## 5. Deploy en Vercel (para testeo desde iPhone sin estar en la misma red)
```bash
npm install -g vercel
vercel
# Sigue las instrucciones — te da URL pública gratis
```

## Autor

[Yaku Mateo Guzmán](https://github.com/yakumateo)
