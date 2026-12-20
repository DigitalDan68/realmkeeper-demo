# RealmKeeper Demo

An interactive portfolio demo of RealmKeeper, a dashboard for operating a modded Minecraft server. The production project coordinates server lifecycle jobs, manages mods and client sync, and tracks backup restore points. This standalone frontend demonstrates those workflows using fictional data.

![Server operations dashboard with sample server status, players, backups, and activity](docs/screenshots/operations.png)

## Try it locally

Requires Node.js 22 or newer. The demo has zero dependencies.

```sh
npm start
```

Open [the local demo](http://127.0.0.1:4173). In **Operations**, restart the sample server and watch the activity log. In **Mods & client sync**, select mods and download the sample manifest. In **Backups**, create a simulated restore point. Refresh to reset the demo state.

The manifest illustrates which client-compatible selections would be exported. The demo runs in the browser and simulates jobs in memory. The local server only serves the demo files.

![Managed mods and client manifest preview with sample selections](docs/screenshots/mods.png)

![Backup restore points after a simulated manual backup](docs/screenshots/backups.png)

## Development

`app.mjs` renders the dashboard and handles simulated jobs. `sample-data.mjs` contains the fictional server, players, and mods, plus the client-manifest filter. Run `npm test` to verify the filtering behavior.
