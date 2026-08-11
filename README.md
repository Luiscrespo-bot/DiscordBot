# DiscordBot

Un bot de Discord escrito en JavaScript (Node.js) para gestionar comandos, moderación y automatizaciones en servidores de Discord. Fácil de configurar y extender.

## Características
- Responde a comandos personalizados.
- Gestión básica de moderación (kick/ban/warn).
- Respuestas automáticas y mensajes de bienvenida.
- Soporte para comandos basados en prefijo y/o slash commands.
- Configuración mediante variables de entorno.

## Estado
Lenguaje principal: JavaScript  
Última actualización: 2026-08-11

## Requisitos
- Node.js >= 18
- npm o yarn
- Una cuenta de bot en Discord y su token
- (Opcional) Docker si prefieres desplegar en contenedor

## Instalación (local)
1. Clona el repositorio:
   git clone https://github.com/Luiscrespo-bot/DiscordBot.git
2. Entra al directorio del proyecto:
   cd DiscordBot
3. Instala dependencias:
   npm install
   # o
   yarn install

## Configuración
Crea un archivo `.env` en la raíz con las variables necesarias. Ejemplo:

```
DISCORD_TOKEN=tu_token_de_discord
CLIENT_ID=tu_client_id
GUILD_ID=opcional_guild_id_para_registrar_commands
PREFIX=!
NODE_ENV=production
```

- DISCORD_TOKEN: Token del bot (obligatorio).
- CLIENT_ID: ID de la aplicación/bot (recomendado para registrar slash commands).
- GUILD_ID: ID de tu servidor para registros de comandos en desarrollo (opcional).
- PREFIX: Prefijo para comandos estilo texto (ej: `!`).

## Uso
- Levantar en modo desarrollo:
  npm run dev
  # o
  node ./src/index.js

- Levantar en producción:
  npm start

(Ajusta los comandos si tu proyecto usa otra estructura o scripts package.json.)

## Comandos comunes
- !help — Muestra la lista de comandos.
- !ping — Comprueba latencia.
- !kick <@usuario> [razón] — Expulsa a un usuario (permiso requerido).
- !ban <@usuario> [razón] — Banea a un usuario (permiso requerido).
- !warn <@usuario> [razón] — Añade una advertencia.

(Actualiza esta sección según los comandos reales que implemente tu bot.)

## Estructura del proyecto (ejemplo)
- src/
  - commands/   — archivos de comandos
  - events/     — manejadores de eventos de Discord
  - utils/      — utilidades y helpers
  - index.js    — punto de entrada
- .env
- package.json
- README.md

## Registro de Slash Commands
Si implementas slash commands con la API de Discord, añade un script o función para registrarlos:
- Registrar por guild (rápido para desarrollo)
- Registrar global (tarda en propagarse)

Ejemplo corto (pseudo):
```js
const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);
// register commands using rest.put(Routes.applicationGuildCommands(...)) o Routes.applicationCommands(...)
```

## Despliegue
Opciones:
- Heroku / Railway / Fly.io: configura variables de entorno y ejecuta `npm start`.
- Docker:
  - Crea un `Dockerfile` que instale Node y copie el proyecto.
  - Construye y ejecuta:
    docker build -t discordbot .
    docker run -d --env-file .env --name discordbot discordbot

## Logs y monitoreo
- Usa PM2 para mantener el bot en ejecución:
  npm i -g pm2
  pm2 start npm --name "discordbot" -- start
- Envía logs a un servicio externo si manejas varios bots/servidores.

## Contribuciones
¡Contribuciones bienvenidas! Abre un issue para proponer características o reportar errores, y envía pull requests siguiendo este flujo:
1. Crea un fork.
2. Crea una rama feature/nombre-descriptivo.
3. Añade tests/explicaciones cuando sea pertinente.
4. Abre PR apuntando a la rama principal.

## Licencia
MIT © LUIS CRESPO

## Agradecimientos
- Discord.js (u otra librería que uses)
- Documentación de Discord API
