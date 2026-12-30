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

| Variable | Bedeutung |
| --- | --- |
| `DATABASE_URL` | MongoDB-Connection-String |
| `PAYLOAD_SECRET` | Secret für Payload-Tokens |
| `NEXT_PUBLIC_SERVER_URL` | Öffentliche URL der App |

## MCP

Das Payload-MCP-Plugin stellt den Endpunkt `/api/mcp` bereit. Die Cursor-Konfiguration liegt in `.cursor/mcp.json` und zeigt im Dev-Betrieb auf:

```
http://127.0.0.1:3000/api/mcp?overrideAccess=true
```

`overrideAccess=true` umgeht die Zugriffskontrolle und gehört nur in die lokale Entwicklung. Für Remote-Zugriff den Parameter entfernen und stattdessen einen Payload-Auth-Header senden.

## Deployment auf Vercel

1. Repository auf GitHub pushen und in Vercel importieren (Framework: Next.js).
2. Environment-Variablen setzen: `DATABASE_URL` (Atlas-String), `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL`.
3. In Atlas unter *Network Access* `0.0.0.0/0` freigeben, da Vercel-Functions keine festen IPs haben.

Hinweis zu Uploads: Das Dateisystem auf Vercel ist nicht beschreibbar. Für die `media`-Collection im Produktivbetrieb einen Storage-Adapter ergänzen, z. B. `@payloadcms/storage-vercel-blob` oder `@payloadcms/storage-s3`.
