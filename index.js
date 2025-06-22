require('dotenv').config();
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
const moment = require('moment-timezone');
const { joinVoiceChannel, createAudioPlayer, createAudioResource, AudioPlayerStatus } = require('@discordjs/voice');
const path = require('path');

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

// Función para obtener la hora actual en la zona horaria de Chile
function getCurrentHour() {
    return moment().tz('America/Santiago').hour();
}

// Función para formatear la hora actual
function getCurrentTime() {
    return moment().tz('America/Santiago').format('HH:mm');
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
        // Excluir al bot de sí mismo y a @srfrank.
        const EXCLUDED_USERNAMES = ['srfrank.', 'SrFrank', 'SrFrank.'];
        if (
            (newState.member && newState.member.user && newState.member.user.id === client.user.id) ||
            (newState.member && newState.member.user && EXCLUDED_USERNAMES.includes(newState.member.user.username))
        ) {
            return;
        }

        console.log('Evento voiceStateUpdate detectado');
        // Verificar si alguien se UNIÓ a un canal de voz
        if (!oldState.channel && newState.channel) {
            const user = newState.member;
            const channel = newState.channel;
            const currentHour = getCurrentHour();
            const currentTime = getCurrentTime();

            console.log(`👤 ${user.displayName} (${user.id}) se unió al canal de voz "${channel.name}" (${channel.id}) a las ${currentTime}`);
            console.log(`Hora actual: ${currentHour}, Hora límite: ${NOTIFICATION_HOUR}`);

            // NO notificar entre las 22:00 y las 02:59 (inclusive), SÍ notificar fuera de ese rango
            const isExcludedRange = (currentHour >= 22 || currentHour < 3);
            if (!isExcludedRange) {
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

                // --- REPRODUCIR AUDIO EN EL CANAL DE VOZ ---
                try {
                    const connection = joinVoiceChannel({
                        channelId: channel.id,
                        guildId: channel.guild.id,
                        adapterCreator: channel.guild.voiceAdapterCreator,
                        selfDeaf: false
                    });
                    const player = createAudioPlayer();
                    const resource = createAudioResource(path.join(__dirname, 'no_se_atiende.mp3'));
                    player.play(resource);
                    connection.subscribe(player);
                    console.log('🔊 Reproduciendo audio en el canal de voz...');
                    // Desconectar después de que termine el audio
                    player.on(AudioPlayerStatus.Idle, () => {
                        connection.destroy();
                        console.log('🔇 Audio terminado y bot desconectado del canal de voz.');
                    });
                    // Si hay error en la conexión
                    connection.on('error', (error) => {
                        console.error('❌ Error en la conexión de voz:', error);
                    });
                } catch (audioError) {
                    console.error('❌ Error al intentar reproducir audio:', audioError);
                }
            } else {
                console.log(`✅ ${user.displayName} se unió entre las 22:00 y 03:00, no se envía notificación ni audio.`);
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
