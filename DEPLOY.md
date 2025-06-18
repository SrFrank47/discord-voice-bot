# 🚀 Guía de Despliegue 24/7 GRATUITO

## 🎯 Pasos Rápidos

### 1. Crear Bot en Discord (5 minutos)

1. Ve a https://discord.com/developers/applications
2. Click "New Application" → Ponle un nombre
3. Ve a "Bot" → "Add Bot"
4. Copia el **TOKEN** (lo necesitarás después)
5. En "Privileged Gateway Intents" activa **TODO**
6. Ve a "OAuth2" → "URL Generator"
7. Selecciona "bot" y permisos: "Send Messages", "View Channels", "Connect"
8. Copia la URL generada e invita el bot a tu servidor

### 2. Subir Código a GitHub (3 minutos)

```bash
# En tu carpeta del proyecto
git init
git add .
git commit -m "Bot Discord inicial"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/discord-voice-bot.git
git push -u origin main
```

## 🌐 Opciones de Hosting GRATUITO

### ⭐ OPCIÓN 1: Railway (MÁS FÁCIL)

**✅ Ventajas:** 500 horas gratis/mes, muy fácil, sin dormirse
**❌ Límites:** Después de 500h necesitas tarjeta (pero no cobran si no excedes)

**Pasos:**

1. Ve a https://railway.app
2. "Start a New Project" → "Deploy from GitHub repo"
3. Conecta tu repositorio
4. En "Variables":
   - `DISCORD_TOKEN` = tu_token_del_bot
   - `TIMEZONE_OFFSET` = -3 (o tu zona horaria)
5. ¡Listo! Se despliega automáticamente

### 🎯 OPCIÓN 2: Render (GRATIS PARA SIEMPRE)

**✅ Ventajas:** Totalmente gratis, sin límites de tiempo
**❌ Límites:** Se "duerme" después de 15 min sin uso

**Pasos:**

1. Ve a https://render.com
2. "New" → "Web Service"
3. Conecta tu repositorio de GitHub
4. Configuración:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Variables de entorno:
   - `DISCORD_TOKEN` = tu_token_del_bot
   - `TIMEZONE_OFFSET` = -3
6. "Create Web Service"

**⚠️ Para evitar que se duerma:**

- Usa un servicio como https://uptimerobot.com
- Configura un ping cada 10 minutos a tu URL de Render

### 🔄 OPCIÓN 3: Replit (FÁCIL PERO LIMITADO)

**✅ Ventajas:** Muy fácil, editor online
**❌ Límites:** Se duerme si no pagas "Always On" ($5/mes)

**Pasos:**

1. Ve a https://replit.com
2. "Import from GitHub"
3. Pega tu repositorio
4. En "Secrets" (candado):
   - `DISCORD_TOKEN` = tu_token_del_bot
   - `TIMEZONE_OFFSET` = -3
5. Cambia el archivo principal a `bot-with-keepalive.js`
6. Click "Run"

## 🎛️ Configuración de Variables

### Variables Requeridas:

- `DISCORD_TOKEN`: Token de tu bot (OBLIGATORIO)
- `TIMEZONE_OFFSET`: Tu zona horaria (opcional, por defecto -3)

### Zonas Horarias Comunes:

- **Argentina/Chile/Uruguay:** -3
- **Colombia/Perú/Ecuador:** -5
- **México:** -6
- **España:** +1

## ✅ Verificar que Funciona

1. Ve a tu servidor de Discord
2. Únete a un canal de voz antes de las 10 PM
3. Deberías recibir el mensaje automáticamente

## 🔧 Solución de Problemas

### Bot no responde:

- ✅ Verifica que el token sea correcto
- ✅ Asegúrate que el bot tenga permisos en el servidor
- ✅ Revisa los logs del servicio de hosting

### No encuentra canal de texto:

- ✅ Crea un canal llamado "general" o "chat"
- ✅ Da permisos al bot para escribir mensajes

### Zona horaria incorrecta:

- ✅ Ajusta `TIMEZONE_OFFSET` según tu ubicación
- ✅ Verifica en los logs la hora que muestra el bot

## 💰 Costos y Límites

| Servicio | Gratis             | Límite                   | Costo Adicional  |
| -------- | ------------------ | ------------------------ | ---------------- |
| Railway  | 500h/mes           | Después requiere tarjeta | $0 si no excedes |
| Render   | ∞                  | Se duerme cada 15 min    | $0 siempre       |
| Replit   | Con interrupciones | Se duerme                | $5/mes Always On |

## 🏆 Recomendación

**Para empezar:** Usa **Render** + **UptimeRobot** (100% gratis)
**Para profesional:** Usa **Railway** (más confiable)

¿Necesitas ayuda? ¡Pregunta!
