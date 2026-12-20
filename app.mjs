import { sample, clientManifest } from './sample-data.mjs';

const content = document.querySelector('#content');
const nav = [...document.querySelectorAll('nav a')];
const selected = new Set(sample.mods.filter(mod => mod.sync).map(mod => mod.id));
const backups = [...sample.backups];
const events = [...sample.events];
let serverState = 'Online';
let backupRunning = false;

const header = (title, subtitle, action = '') => `
  <div class="heading">
    <div><p class="label">${sample.server.name}</p><h1>${title}</h1><p class="muted">${subtitle}</p></div>
    ${action}
  </div>`;

function render() {
  const route = location.hash.slice(1);
  const page = route === 'mods' || route === 'backups' ? route : 'operations';
  for (const link of nav) {
    if (link.hash === '#' + page) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }

  if (page === 'mods') {
    content.innerHTML = header('Mods & client sync', 'Choose which sample mods belong in a client manifest.') + `
      <section class="panel">
        <div class="panel-title"><h2>Managed mods</h2><span class="pill">${sample.mods.length} installed</span></div>
        <table><thead><tr><th>Mod</th><th>Version</th><th>Scope</th><th>Include</th></tr></thead><tbody>
        ${sample.mods.map(mod => `<tr><th scope="row">${mod.name}</th><td>${mod.version}</td><td>${mod.scope}</td>
          <td><input type="checkbox" aria-label="Include ${mod.name}" data-mod="${mod.id}" ${selected.has(mod.id) ? 'checked' : ''} ${mod.sync ? '' : 'disabled'}></td></tr>`).join('')}
        </tbody></table>
      </section>
      <section class="panel">
        <div class="panel-title"><h2>Client manifest preview</h2><button type="button" data-action="download">Download JSON</button></div>
        <pre id="manifest"></pre>
      </section>`;
    updateManifest();
    return;
  }

  if (page === 'backups') {
    content.innerHTML = header('Backups', 'Review restore points and simulate a manual backup.',
      `<button type="button" data-action="backup" ${backupRunning ? 'disabled' : ''}>${backupRunning ? 'Creating backup…' : 'Create backup'}</button>`) + `
      <section class="panel">
        <div class="panel-title"><h2>Restore points</h2><span class="pill" role="status">${backups.length} available</span></div>
        <table><thead><tr><th>Backup</th><th>Created</th><th>Size</th><th>Status</th></tr></thead><tbody>
        ${backups.map(backup => `<tr><th scope="row">${backup.name}</th><td>${backup.time}</td><td>${backup.size}</td><td><span class="ok">Complete</span></td></tr>`).join('')}
        </tbody></table>
      </section>`;
    return;
  }

  const online = serverState === 'Online';
  content.innerHTML = header('Server operations', 'Monitor world activity and simulate a server restart.',
    `<button type="button" data-action="restart" ${online ? '' : 'disabled'}>${online ? 'Restart server' : 'Restarting…'}</button>`) + `
    <div class="metrics">
      <section class="metric"><h2>Status</h2><strong class="ok" role="status">${serverState}</strong><small>Minecraft ${sample.server.version} · ${sample.server.loader}</small></section>
      <section class="metric"><h2>Players online</h2><strong>${online ? sample.players.length : 0} <span>/ ${sample.server.slots}</span></strong><small>${online ? sample.players.join(', ') : 'Waiting for server'}</small></section>
      <section class="metric"><h2>Latest backup</h2><strong>${backups[0].size}</strong><small>${backups[0].name} · ${backups[0].time}</small></section>
    </div>
    <section class="panel">
      <div class="panel-title"><h2>Server activity</h2><span class="pill">Sample log</span></div>
      <ol class="log">${events.map(([time, event]) => `<li><time>${time}</time><span>${event}</span></li>`).join('')}</ol>
    </section>`;
}

function updateManifest() {
  document.querySelector('#manifest').textContent = JSON.stringify(clientManifest(selected), null, 2);
}

content.addEventListener('change', event => {
  const input = event.target;
  if (!input.matches('[data-mod]')) return;
  if (input.checked) selected.add(input.dataset.mod);
  else selected.delete(input.dataset.mod);
  updateManifest();
});

content.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  switch (button.dataset.action) {
    case 'restart':
      serverState = 'Restarting';
      events.unshift(['18:43:00', 'Demo restart requested']);
      render();
      setTimeout(() => {
        serverState = 'Online';
        events.unshift(['18:43:01', 'Demo restart completed']);
        render();
      }, 800);
      break;
    case 'backup':
      backupRunning = true;
      render();
      setTimeout(() => {
        backups.unshift({ name: 'Manual backup', time: 'Just now', size: '1.43 GB' });
        backupRunning = false;
        render();
      }, 800);
      break;
    case 'download': {
      const json = document.querySelector('#manifest').textContent;
      const url = URL.createObjectURL(new Blob([json + '\n'], { type: 'application/json' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'realmkeeper-demo-manifest.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      break;
    }
  }
});

window.addEventListener('hashchange', render);
render();
