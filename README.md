# Bot de Discord - Notificador de Canales de Voz 🤖

Bot que notifica automáticamente a los usuarios que entran a canales de voz antes de las 10 PM con el mensaje "No se atiende wns antes de las 10pm".

## 🚀 Características

- ✅ Detecta cuando usuarios entran a canales de voz
- ⏰ Solo notifica antes de las 10 PM
- 📱 **Envía DM directo al usuario** (mensaje privado)
- 💬 Si no puede enviar DM, usa el canal "Voces anonimas y 💿"
- 🔄 Sistema de respaldo para otros canales
- 🌍 Soporte para diferentes zonas horarias
- 🔄 Funcionamiento 24/7

## 📋 Requisitos

- Node.js 16 o superior
- Una aplicación de Discord creada
- Permisos de bot en tu servidor

## ⚙️ Configuración

### 1. Crear el Bot en Discord

1. Ve a [Discord Developer Portal](https://discord.com/developers/applications)
2. Crea una nueva aplicación
3. Ve a la sección "Bot"
4. Crea un bot y copia el token
5. En "Privileged Gateway Intents", habilita:
   - Presence Intent
   - Server Members Intent
   - Message Content Intent

### 2. Invitar el Bot a tu Servidor

Usa este enlace (reemplaza CLIENT_ID con tu ID de aplicación):

```
https://discord.com/api/oauth2/authorize?client_id=CLIENT_ID&permissions=3072&scope=bot
```

**Permisos necesarios:**

- Ver canales
- Enviar mensajes
- Ver estado de voz

### 3. Configurar Variables de Entorno

1. Copia `.env.example` a `.env`:

   ```bash
   cp .env.example .env
   ```

2. Edita `.env` y configura:
   ```
   DISCORD_TOKEN=tu_token_del_bot_aqui
   TIMEZONE_OFFSET=-3
   ```

### 4. Instalar y Ejecutar

```bash
# Instalar dependencias
npm install

# Ejecutar el bot
npm start
```

## 🌐 Hosting Gratuito 24/7

### Opción 1: Railway (Recomendado)

1. Sube tu código a GitHub
2. Ve a [Railway.app](https://railway.app)
3. Conecta tu repositorio
4. Configura las variables de entorno
5. ¡Despliega automáticamente!

### Opción 2: Render

1. Sube tu código a GitHub
2. Ve a [Render.com](https://render.com)
3. Crea un nuevo "Web Service"
4. Conecta tu repositorio
5. Configura las variables de entorno

### Opción 3: Replit

1. Ve a [Replit.com](https://replit.com)
2. Importa desde GitHub
3. Configura las variables en "Secrets"
4. Usa "Always On" para 24/7

## 🔧 Personalización

### Cambiar Zona Horaria

Modifica `TIMEZONE_OFFSET` en tu `.env`:

- Argentina/Chile: `-3`
- Colombia/Perú: `-5`
- México: `-6`

### Cambiar Hora Límite

En `index.js`, modifica:

```javascript
const NOTIFICATION_HOUR = 22; // 22 = 10 PM
```

### Personalizar Mensaje

En `index.js`, busca y modifica:

```javascript
.setDescription(`**No se atiende wns antes de las 10 PM**`)
```

## 📊 Logs

El bot registra en consola:

- ✅ Conexiones exitosas
- 👤 Usuarios que entran a canales
- 📨 Mensajes enviados
- ❌ Errores

## 💬 Comportamiento de Mensajes

El bot sigue esta **prioridad** al enviar notificaciones:

1. **🔒 Mensaje Directo (DM)** - Intenta enviar primero un mensaje privado al usuario
2. **💿 Canal Específico** - Si no puede enviar DM, busca el canal "Voces anonimas y 💿"
3. **🔍 Búsqueda Flexible** - Busca canales que contengan "voces" y "anonimas"
4. **📢 Canales Generales** - Como respaldo, usa "general", "chat", "random", etc.
5. **📝 Primer Disponible** - Usa el primer canal de texto con permisos

**¿Por qué no recibo DM?**

- El usuario tiene DMs desactivados
- El bot no comparte servidor con el usuario
- Configuración de privacidad del usuario

## 🛠️ Desarrollo

```bash
# Modo desarrollo
npm run dev
```

## 📝 Licencia

MIT - Puedes usar, modificar y distribuir libremente.

---

¿Necesitas ayuda? Crea un issue en el repositorio o contacta al desarrollador.
