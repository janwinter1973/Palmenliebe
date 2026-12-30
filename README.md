# Palmenliebe

Next.js 16 + Payload CMS 3 + MongoDB, gestylt mit Tailwind CSS 4 und mit aktivem Payload-MCP-Server.

## Voraussetzungen

- Node.js 22.23.5+ (`.nvmrc` ist auf `22` gesetzt, also `nvm use`)
- Eine MongoDB – lokal oder bei MongoDB Atlas

## Lokal starten

```bash
nvm use
npm install
npm run dev
```

Danach:

- Frontend: http://localhost:3000
- Admin-Panel: http://localhost:3000/admin (beim ersten Aufruf wird der erste Benutzer angelegt)

## Umgebungsvariablen

`.env` wird mit einem generierten `PAYLOAD_SECRET` angelegt. Siehe `.env.example`:

| Variable                 | Bedeutung                 |
| ------------------------ | ------------------------- |
| `DATABASE_URL`           | MongoDB-Connection-String |
| `PAYLOAD_SECRET`         | Secret für Payload-Tokens |
| `NEXT_PUBLIC_SERVER_URL` | Öffentliche URL der App   |

## MCP

Das Payload-MCP-Plugin stellt den Endpunkt `/api/mcp` bereit. Jeder Zugriff braucht einen API-Key als Bearer-Token:

1. `npm run dev` starten und im Admin-Panel einloggen.
2. Unter **MCP → API Keys** einen Key anlegen und die gewünschten Capabilities freischalten.
3. Den generierten Key in `.cursor/mcp.json` anstelle von `MCP-USER-API-KEY` eintragen.

Welche Collections überhaupt per MCP erreichbar sind, wird in `src/payload.config.ts` unter `mcpPlugin({ collections: ... })` festgelegt – aktuell `media`. Eine Collection muss sowohl dort als auch im API-Key freigeschaltet sein.

`.cursor/mcp.json` steht in `.gitignore`, damit der Key nicht im Repository landet.

## Deployment auf Vercel

1. Repository auf GitHub pushen und in Vercel importieren (Framework: Next.js).
2. Environment-Variablen setzen: `DATABASE_URL` (Atlas-String), `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL`.
3. In Atlas unter _Network Access_ `0.0.0.0/0` freigeben, da Vercel-Functions keine festen IPs haben.

Hinweis zu Uploads: Das Dateisystem auf Vercel ist nicht beschreibbar. Für die `media`-Collection im Produktivbetrieb einen Storage-Adapter ergänzen, z. B. `@payloadcms/storage-vercel-blob` oder `@payloadcms/storage-s3`.
