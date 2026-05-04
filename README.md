# TRINIX CRM Platform Split

The platform is now segregated by dashboard type under the `portals/` directory.

## Folder Layout

- `client/` shared frontend engine (portal-aware via env)
- `server/` shared server scaffold
- `portals/<portal-name>/client` portal-specific client entrypoint
- `portals/<portal-name>/server` portal-specific server entrypoint

Available portals:
- dashboard
- crm-sales
- marketing
- operations
- task-management
- inventory
- reports
- booking
- finance
- staff-management
- settings
- referral

## Run Commands

List portals:

```bash
npm run portals:list
```

Run any portal client:

```bash
PORTAL=inventory npm run dev:portal:client
```

Run any portal server:

```bash
PORTAL=inventory npm run dev:portal:server
```

Run client + server together for a portal:

```bash
PORTAL=inventory npm run dev:portal:full
```
