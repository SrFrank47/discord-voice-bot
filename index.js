require('dotenv').config();
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');

// Crear cliente de Discord con los intents necesarios
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// Configuración del bot
const TIMEZONE_OFFSET = -3; // Ajusta según tu zona horaria (UTC-3 para Argentina/Chile)
const NOTIFICATION_HOUR = 22; // 10 PM en formato 24h

// Función para obtener la hora actual en la zona horaria configurada
function getCurrentHour() {
    const now = new Date();
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const localTime = new Date(utc + (TIMEZONE_OFFSET * 3600000));
    return localTime.getHours();
}

// Función para formatear la hora actual
function getCurrentTime() {
    const now = new Date();
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const localTime = new Date(utc + (TIMEZONE_OFFSET * 3600000));
    return localTime.toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });
}

// Evento cuando el bot se conecta
client.once('ready', () => {
    console.log(`🤖 Bot conectado como ${client.user.tag}`);
    console.log(`⏰ Zona horaria configurada: UTC${TIMEZONE_OFFSET >= 0 ? '+' : ''}${TIMEZONE_OFFSET}`);
    console.log(`🔔 Notificaciones activas antes de las ${NOTIFICATION_HOUR}:00`);

    // Establecer estado del bot
    client.user.setActivity('canales de voz 👂', { type: 'WATCHING' });
});

// Evento cuando alguien cambia de estado de voz
client.on('voiceStateUpdate', async (oldState, newState) => {
    try {
        console.log('Evento voiceStateUpdate detectado');
        // Verificar si alguien se UNIÓ a un canal de voz
        if (!oldState.channel && newState.channel) {
            const user = newState.member;
            const channel = newState.channel;
            const currentHour = getCurrentHour();
            const currentTime = getCurrentTime();

            console.log(`👤 ${user.displayName} (${user.id}) se unió al canal de voz "${channel.name}" (${channel.id}) a las ${currentTime}`);
            console.log(`Hora actual: ${currentHour}, Hora límite: ${NOTIFICATION_HOUR}`);

            // Solo notificar si es antes de las 10 PM
            if (currentHour < NOTIFICATION_HOUR) {
                // Crear embed con el mensaje
                const embed = new EmbedBuilder()
                    .setColor('#FF6B6B')
                    .setTitle('🚫 Aviso Importante')
                    .setDescription(`**No se atiende wns antes de las 10 PM**`)
                    .addFields(
                        {
                            name: '👤 Usuario',
                            value: user.displayName,
                            inline: true
                        },
                        {
                            name: '🎙️ Canal',
                            value: channel.name,
                            inline: true
                        },
                        {
                            name: '⏰ Hora actual',
                            value: currentTime,
                            inline: true
                        }
                    )
                    .setFooter({
                        text: 'Horario de atención: 22:00 - 23:59',
                        iconURL: client.user.displayAvatarURL()
                    })
                    .setTimestamp();

                // PRIORIDAD 1: Intentar enviar mensaje directo (DM)
                try {
                    console.log('Intentando enviar DM...');
                    await user.send({ embeds: [embed] });
                    console.log(`📨 DM enviado exitosamente a ${user.displayName}`);
                } catch (dmError) {
                    console.log(`⚠️ No se pudo enviar DM a ${user.displayName}: ${dmError.message}`);

                    // PRIORIDAD 2: Buscar el canal específico "Voces anonimas y 💿"
                    const guild = newState.guild;
                    let textChannel = guild.channels.cache.find(ch =>
                        ch.name === 'Voces anonimas y 💿' && ch.isTextBased()
                    );
                    if (textChannel) {
                        console.log('Canal "Voces anonimas y 💿" encontrado.');
                    }
                    // PRIORIDAD 3: Buscar variaciones del nombre
                    if (!textChannel) {
                        textChannel = guild.channels.cache.find(ch =>
                            ch.name.toLowerCase().includes('voces') &&
                            ch.name.toLowerCase().includes('anonimas') &&
                            ch.isTextBased()
                        );
                        if (textChannel) {
                            console.log('Canal con nombre similar a "voces anonimas" encontrado.');
                        }
                    }
                    // PRIORIDAD 4: Buscar canales generales como respaldo
                    if (!textChannel) {
                        const commonChannelNames = ['general', 'chat', 'random', 'principal'];
                        for (const name of commonChannelNames) {
                            textChannel = guild.channels.cache.find(ch =>
                                ch.name.toLowerCase().includes(name) &&
                                ch.isTextBased()
                            );
                            if (textChannel) {
                                console.log(`Canal de respaldo "${textChannel.name}" encontrado.`);
                                break;
                            }
                        }
                    }
                    // PRIORIDAD 5: Usar el primer canal disponible
                    if (!textChannel) {
                        textChannel = guild.channels.cache.find(ch =>
                            ch.isTextBased() &&
                            ch.permissionsFor(guild.members.me).has('SendMessages')
                        );
                        if (textChannel) {
                            console.log(`Primer canal disponible: "${textChannel.name}".`);
                        }
                    }

                    if (textChannel) {
                        // Enviar el mensaje al canal con mención
                        await textChannel.send({
                            content: `<@${user.id}>`, // Mencionar al usuario
                            embeds: [embed]
                        });
                        console.log(`📨 Mensaje enviado al canal "${textChannel.name}" para ${user.displayName}`);
                    } else {
                        console.log('❌ No se pudo encontrar ningún canal de texto para enviar el mensaje');
                    }
                }
            } else {
                console.log(`✅ ${user.displayName} se unió después de las ${NOTIFICATION_HOUR}:00, no se envía notificación`);
            }
        } else {
            console.log('No es un evento de unión a canal de voz.');
        }
    } catch (error) {
        console.error('❌ Error al procesar cambio de voz:', error);
    }
});

// Manejo de errores
client.on('error', (error) => {
    console.error('❌ Error del cliente Discord:', error);
});

client.on('warn', (info) => {
    console.warn('⚠️ Advertencia:', info);
});

// Conectar el bot
client.login(process.env.DISCORD_TOKEN);
