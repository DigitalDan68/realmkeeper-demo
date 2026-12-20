export const sample = {
  server: { name: 'Pinewatch SMP', version: '1.21.1', loader: 'Fabric', slots: 12, uptime: '6h 24m' },
  players: ['CedarScout', 'RiverMason', 'FernPilot'],
  events: [
    ['18:42:16', 'CedarScout joined the world'],
    ['18:41:02', 'Scheduled world save completed'],
    ['18:38:54', 'RiverMason joined the world'],
    ['18:35:11', 'FernPilot joined the world'],
    ['18:00:00', 'Scheduled backup completed'],
  ],
  mods: [
    { id: 'trail-markers', name: 'Trail Markers', version: '1.4.0', scope: 'Client + server', sync: true },
    { id: 'lantern-colors', name: 'Lantern Colors', version: '2.1.0', scope: 'Client + server', sync: true },
    { id: 'world-audit', name: 'World Audit', version: '0.8.2', scope: 'Server only', sync: false },
  ],
  backups: [
    { name: 'Scheduled backup', time: 'Dec 20 · 18:00', size: '1.42 GB' },
    { name: 'Before mod update', time: 'Dec 20 · 12:10', size: '1.38 GB' },
    { name: 'Scheduled backup', time: 'Dec 19 · 18:00', size: '1.36 GB' },
  ],
};

export function clientManifest(enabledIds) {
  return {
    instance: sample.server.name,
    minecraft: sample.server.version,
    loader: sample.server.loader,
    mods: sample.mods.filter(mod => mod.sync && enabledIds.has(mod.id))
      .map(({ id, version }) => ({ id, version })),
  };
}
