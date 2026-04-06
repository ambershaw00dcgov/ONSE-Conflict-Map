const wardColors = {
 1: '#e84343', 2: '#1fb8a4', 4: '#8b5cf6',
 5: '#f5a623', 6: '#3b82f6', 7: '#10b981', 8: '#f97316'
};
const data = [
 {
 id: 'columbia-heights', community: 'Columbia Heights', ward: 1,
 feuds: [
 { name: 'LeDroit', aka: 'LeDriot Park', type: 'internal', fy: 'FY25' },
 { name: '17th Street, NW', aka: '1-7', type: 'internal', fy: 'FY25' },
 { name: 'Kennedy', aka: 'KDY', type: 'internal', fy: 'FY25' },
 { name: 'Florida Park', aka: '5th N-O', type: 'internal', fy: 'FY25' },
 { name: 'Brightwood (KYC St.)', aka: 'KDP', type: 'external', fy: 'FY25', update: 'As of March 2026, per the VIs, Columbia Heights are not in an active beef with Brightwood.' },
 { name: 'Individuals from diff. communities within DC', aka: 'Fox 5 Crew', type: 'internal', fy: 'FY25' },
 { name: 'Columbia Heights (Internal War)', aka: 'CHV', type: 'internal', fy: 'FY25' },
 ],
 allies: [
 { name: 'Riggs Park', aka: '16 Zips', type: 'external', fy: 'FY25' },
 { name: '35th Street, NW', aka: '3500', type: 'external', fy: 'FY25' },
 { name: 'Morton Street, NW', aka: '6-40', type: 'internal', fy: 'FY25' },
 { name: 'Rockcreek Park', aka: 'Rockcreek/Fully', type: 'internal', fy: 'FY25' },
 ]
 },
 {
 id: 'ledroit', community: 'LeDroit', ward: 1,
 feuds: [
 { name: 'Columbia Heights Village', aka: 'CHV', type: 'internal', fy: 'FY25' },
 { name: 'Riggs Park', aka: '16 Zips', type: 'external', fy: 'FY25' },
 { name: '35th Street, NW', aka: '3500', type: 'external', fy: 'FY25' },
 { name: 'Morton Street, NW', aka: '6-40', type: 'internal', fy: 'FY25' },
 { name: 'Rockcreek Park', aka: 'Rockcreek/Fully', type: 'internal', fy: 'FY25' },
 ],
 allies: []
 },
 {
 id: 'parkview', community: 'Parkview', ward: 1,
 feuds: [
 { name: 'Columbia Heights', aka: 'CHV', type: 'internal', fy: 'FY25' },
 { name: 'Riggs Park', aka: '16 Zips', type: 'external', fy: 'FY25' },
 { name: '35th Street, NW', aka: '3500', type: 'external', fy: 'FY25' },
 { name: 'Morton Street, NW', aka: '6-40', type: 'internal', fy: 'FY25', update: 'As of March 2026, per the VIs, Parkview are not in an active beef with Morton St.' },
 { name: 'Rockcreek Park', aka: 'Rockcreek/Fully', type: 'internal', fy: 'FY25' },
 ],
 allies: []
 },
 {
 id: 'shaw', community: 'Shaw', ward: 2,
 feuds: [
 { name: 'Parkview', aka: null, type: 'external', fy: 'FY25' },
 ],
 allies: []
 },
 {
 id: 'brightwood', community: 'Brightwood (KYC St.)', ward: 4,
 feuds: [
 { name: 'Petworth', aka: null, type: 'internal', fy: 'FY25' },
 { name: 'Parkview', aka: null, type: 'external', fy: 'FY25' },
 { name: 'Columbia Heights Village', aka: 'CHV', type: 'external', fy: 'FY25' },
 ],
 allies: []
 },
 {
 id: 'petworth', community: 'Petworth', ward: 4,
 feuds: [
 { name: 'Brightwood (KYC St.)', aka: 'KDP', type: 'internal', fy: 'FY25' },
 ],
 allies: []
 },
 {
 id: 'brentwood', community: 'Brentwood (Saratoga)', ward: 5,
 feuds: [
 { name: 'Edgewood', aka: null, type: 'internal', fy: 'FY25' },
 ],
 allies: [
 { name: 'Mayfair/Paradise', aka: 'Cruddy Island', type: 'external', fy: 'FY25' },
 { name: 'Simple City', aka: 'YHN, OMF', type: 'external', fy: 'FY25' },
 ]
 },
 {
 id: 'riggs-park', community: 'Riggs Park / 35th Street', ward: 5,
 feuds: [
 { name: 'LeDroit', aka: 'LeDriot Park', type: 'external', fy: 'FY25' },
 { name: 'Parkview', aka: null, type: 'external', fy: 'FY25' },
 ],
 allies: [
 { name: 'Columbia Heights', aka: 'CHV', type: 'external', fy: 'FY25' },
 { name: 'Morton Street, NW', aka: '6-40', type: 'external', fy: 'FY26', update: 'As of March 2026, per the providers, Parkview, Rock Creek, and Riggs Park are all together.' },
 { name: 'Rockcreek Park', aka: 'Rockcreek/Fully', type: 'external', fy: 'FY26' },
 { name: 'Parkview', aka: null, type: 'external', fy: 'FY26' },
 ]
 },
 {
 id: 'carver-langston', community: 'Carver/Langston (21st St. NE)', ward: 5,
 feuds: [
 { name: 'Trinidad', aka: 'Da-dad', type: 'external', fy: 'FY25', update: 'As of March 2026, no activity between the two in a while. Generational conflict. Most high-risk individuals currently incarcerated.' },
 { name: '18th & D, NE', aka: 'Sweets Gang', type: 'external', fy: 'FY25' },
 ],
 allies: []
 },
 {
 id: 'edgewood', community: 'Edgewood', ward: 5,
 feuds: [
 { name: 'Trinidad', aka: 'Da-dad', type: 'external', fy: 'FY25' },
 { name: 'Brentwood-Saratoga', aka: 'Da Toga', type: 'internal', fy: 'FY25' },
 ],
 allies: []
 },
 {
 id: 'rosedale', community: 'Rosedale', ward: 6,
 feuds: [
 { name: 'Benning Courts v. 21st St. NE', aka: null, type: 'internal', fy: 'FY25' },
 { name: 'Pinnacle Apt. v. Trinidad', aka: 'Sweetz Gang v. D-Dad', type: 'internal', fy: 'FY25', update: 'As of March 2026, most high-risk individuals currently incarcerated.' },
 { name: 'Benning Courts v. Pinnacle Apt.', aka: null, type: 'internal', fy: 'FY25' },
 { name: 'Sursum Cordas', aka: 'Da Border', type: 'external', fy: 'FY26', update: 'As of March 2026, Rosedale and Sursum Cordas aren\'t cool, but not currently in active beef.' },
 ],
 allies: [
 { name: 'Benning Courts & Sursum Cordas', aka: 'Sursum Cordas (Da Border)', type: 'internal', fy: 'FY25' },
 { name: 'Pinnacles Apt. & Azeez Bates Apt.', aka: null, type: 'internal', fy: 'FY25' },
 ]
 },
 {
 id: 'trinidad', community: 'Trinidad', ward: 6,
 feuds: [
 { name: '21st Street NE (Carver/Langston)', aka: '21st Vietnam, Da Woes, Blowgods', type: 'internal', fy: 'FY25', update: 'As of March 2026, no activity in a while. Generational conflict. Most high-risk individuals currently incarcerated.' },
 { name: 'Edgewood', aka: null, type: 'external', fy: 'FY25', update: 'As of March 2026, per the VI, there is no beef between Trinidad and Carver/Langston.' },
 { name: 'Pinnacle Apt. (Rosedale)', aka: null, type: 'internal', fy: 'FY25', update: 'As of March 2026, most high-risk individuals currently incarcerated.' },
 { name: 'Kenilworth', aka: 'KWA', type: 'external', fy: 'FY25' },
 ],
 allies: []
 },
 {
 id: 'greenleaf', community: 'Greenleaf (SW)', ward: 6,
 feuds: [
 { name: 'K Street SW', aka: 'NRA/One Stop Shop', type: 'internal', fy: 'FY25' },
 { name: 'Syphax Gardens/James Creek (SW)', aka: null, type: 'internal', fy: 'FY25' },
 ],
 allies: [
 { name: 'Potomac Gardens', aka: 'Da-G', type: 'internal', fy: 'FY25' },
 { name: '3rd Street, SE', aka: 'Fox 5', type: 'external', fy: 'FY25' },
 { name: '4th Street, SE', aka: 'Fox 5', type: 'external', fy: 'FY25' },
 { name: 'Lincoln Heights', aka: 'Fox 5, Hoggs', type: 'external', fy: 'FY25' },
 ]
 },
 {
 id: 'kenilworth', community: 'Kenilworth', ward: 7,
 feuds: [
 { name: 'Paradise', aka: 'Cruddy Island', type: 'internal', fy: 'FY25', update: 'As of March 2026, feud has died down. (Mayfair side excluded from this conflict)' },
 { name: 'Trinidad', aka: 'Da-dead', type: 'external', fy: 'FY25' },
 { name: 'Lincoln Heights', aka: 'Hoggs', type: 'internal', fy: 'FY25' },
 { name: 'Congress Park', aka: 'CP3, 1400, 1300', type: 'external', fy: 'FY26', update: 'As of March 2026, 10th Place, Kenilworth, and Shipley are not cool. Alleged rap beef.' },
 { name: 'Shipley (22nd Street SE)', aka: 'Duece-Duece', type: 'external', fy: 'FY26' },
 { name: '10th Place, SE', aka: null, type: 'external', fy: 'FY26' },
 ],
 allies: [
 { name: '32nd & Minnesota NE', aka: null, type: 'internal', fy: 'FY25' },
 { name: 'Shipley (22nd Street SE)', aka: 'Duece-Duece', type: 'external', fy: 'FY25' },
 { name: 'Stoddert Terrace', aka: '37th, Fox Gang, Breaking News Gang', type: 'internal', fy: 'FY25' },
 { name: 'Congress Park', aka: '1400, CP3', type: 'external', fy: 'FY25' },
 ]
 },
 {
 id: 'lincoln-heights', community: 'Lincoln Heights', ward: 7,
 feuds: [
 { name: 'Woodland', aka: 'Drock Gang', type: 'external', fy: 'FY25' },
 { name: 'Clay Terrace', aka: null, type: 'internal', fy: 'FY25' },
 ],
 allies: []
 },
 {
 id: 'mayfair-paradise', community: 'Mayfair / Paradise', ward: 7,
 feuds: [
 { name: 'Kenilworth', aka: 'KWA', type: 'internal', fy: 'FY25', update: 'As of March 2026, feud has died down. (Mayfair side excluded from this conflict)' },
 { name: 'Stoddert Terrace', aka: '37th, Fox Gang, Breaking News Gang', type: 'internal', fy: 'FY25', update: 'As of March 2026, feud has died down.' },
 ],
 allies: [
 { name: 'Wahler Place', aka: 'Black Box', type: 'external', fy: 'FY25' },
 ]
 },
 {
 id: 'clay-terrace', community: 'Clay Terrace', ward: 7,
 feuds: [
 { name: 'Stoddert Terrace', aka: '37th, Fox Gang, Breaking News Gang', type: 'internal', fy: 'FY25' },
 { name: 'Lincoln Heights', aka: 'Hoggs', type: 'internal', fy: 'FY25' },
 { name: 'Wellington Park', aka: 'DF', type: 'external', fy: 'FY25' },
 ],
 allies: []
 },
 {
 id: 'stoddert-terrace', community: 'Stoddert Terrace', ward: 7,
 feuds: [
 { name: 'Clay Terrace', aka: null, type: 'internal', fy: 'FY25' },
 { name: 'Paradise', aka: 'Cruddy Island', type: 'internal', fy: 'FY25', update: 'As of March 2026, feud has died down.' },
 { name: 'Simple City', aka: 'OMF', type: 'external', fy: 'FY25' },
 { name: 'Trinidad', aka: 'Da-dad', type: 'external', fy: 'FY25' },
 { name: '30th Street SE (Buena Vista Terrace)', aka: 'Big 30', type: 'external', fy: 'FY25' },
 { name: 'Sursum Cordas', aka: 'Da Border', type: 'external', fy: 'FY25' },
 ],
 allies: [
 { name: '3rd Street, SE', aka: '3rd World', type: 'external', fy: 'FY25' },
 { name: 'Kenilworth', aka: 'KWA', type: 'internal', fy: 'FY25' },
 { name: '34th & Minnesota NE', aka: null, type: 'internal', fy: 'FY25' },
 ]
 },
 {
 id: 'langston-lane', community: 'Langston Lane', ward: 8,
 feuds: [
 { name: 'Lincoln Heights', aka: 'Hoggs', type: 'external', fy: 'FY25' },
 { name: '15th Place SE, 12th Place SE, Robinson Place', aka: 'The Z', type: 'internal', fy: 'FY25' },
 { name: 'Shipley (22nd Street SE)', aka: 'Duece-Duece', type: 'internal', fy: 'FY25' },
 { name: 'Hartford Terrace', aka: null, type: 'internal', fy: 'FY25' },
 ],
 allies: []
 },
 {
 id: 'hartford-terrace', community: 'Hartford Terrace', ward: 8,
 feuds: [
 { name: 'Woodland', aka: 'Drock Gang', type: 'internal', fy: 'FY25' },
 { name: 'Langston Lane', aka: 'Da Lane', type: 'internal', fy: 'FY25' },
 ],
 allies: []
 },
 {
 id: 'shipley-terrace', community: 'Shipley Terrace', ward: 8,
 feuds: [
 { name: 'Woodland', aka: 'Drock Gang', type: 'internal', fy: 'FY25' },
 { name: 'Savannah Terrace', aka: null, type: 'internal', fy: 'FY25' },
 { name: 'Parkland', aka: null, type: 'internal', fy: 'FY25' },
 { name: '15th Place SE, 12th Place SE, Robinson Place', aka: 'The Z', type: 'internal', fy: 'FY25' },
 { name: 'Congress Park', aka: 'CP3, 1400, 1300', type: 'internal', fy: 'FY26', update: 'As of March 2026, 10th Place, Kenilworth, and Shipley are not cool. Alleged rap beef.' },
 { name: '10th Place, SE', aka: null, type: 'internal', fy: 'FY26' },
 { name: 'Kenilworth', aka: 'KWA', type: 'external', fy: 'FY26' },
 ],
 allies: [
 { name: 'Congress Park', aka: 'CP3, 1400, 1300', type: 'internal', fy: 'FY25' },
 ]
 },
 {
 id: 'savannah-terrace', community: 'Savannah Terrace', ward: 8,
 feuds: [
 { name: '10th Place, SE', aka: null, type: 'internal', fy: 'FY25' },
 { name: 'Kenilworth', aka: 'KWA', type: 'external', fy: 'FY25' },
 { name: 'Shipley (22nd Street SE)', aka: 'Duece-Duece', type: 'internal', fy: 'FY25' },
 ],
 allies: [
 { name: 'Parkland', aka: null, type: 'internal', fy: 'FY25' },
 ]
 },
 {
 id: '30th-street', community: '30th Street SE (Buena Vista Terrace)', ward: 8,
 feuds: [
 { name: 'Stoddert Terrace', aka: '37th, Fox Gang, Breaking News Gang', type: 'external', fy: 'FY25' },
 ],
 allies: []
 },
 {
 id: 'congress-park', community: 'Congress Park', ward: 8,
 feuds: [
 { name: 'MLK Ave, SE', aka: 'MLK', type: 'internal', fy: 'FY25' },
 { name: '15th Place SE, 12th Place SE, Robinson Place', aka: 'The Z', type: 'internal', fy: 'FY25', update: 'As of March 2026, per the VI, this conflict is non-existing.' },
 { name: '10th Place, SE', aka: null, type: 'internal', fy: 'FY26', update: 'As of March 2026, 10th Place, Kenilworth, and Shipley are not cool. Alleged rap beef.' },
 { name: 'Shipley (22nd Street SE)', aka: 'Duece-Duece', type: 'internal', fy: 'FY26' },
 { name: 'Kenilworth', aka: 'KWA', type: 'external', fy: 'FY26' },
 ],
 allies: [
 { name: 'Kenilworth', aka: 'KWA', type: 'external', fy: 'FY25' },
 { name: '10th Place, SE', aka: null, type: 'internal', fy: 'FY25' },
 { name: 'Shipley (22nd Street SE)', aka: 'Duece-Duece', type: 'internal', fy: 'FY25' },
 { name: 'Trinidad', aka: 'Da-dad', type: 'external', fy: 'FY25' },
 ]
 },
 {
 id: 'historic-anacostia', community: 'Historic Anacostia', ward: 8,
 feuds: [
 { name: 'Stoddert Terrace', aka: '37th, Fox Gang, Breaking News Gang', type: 'external', fy: 'FY25' },
 { name: '18th & T Street', aka: null, type: 'unknown', fy: 'FY25' },
 { name: 'Cedar/Butler Gardens', aka: null, type: 'internal', fy: 'FY25' },
 { name: '19th & Minnesota', aka: null, type: 'unknown', fy: 'FY25' },
 ],
 allies: []
 },
 {
 id: 'cedar-butler', community: 'Cedar/Butler Gardens', ward: 8,
 feuds: [
 { name: '16th Street SE, W Street SE, Green Street SE', aka: 'Choppa City', type: 'unknown', fy: 'FY25' },
 ],
 allies: []
 },
];
const wardNames = {1:'Ward 1',2:'Ward 2',4:'Ward 4',5:'Ward 5',6:'Ward 6',7:'Ward 7',8:'Ward 8'};
const wards = [...new Set(data.map(d => d.ward))].sort();
let currentFilter = 'all';
let currentRelFilter = 'all';
let currentWard = 'all';
let searchTerm = '';
function renderSidebar() {
 const sb = document.getElementById('sidebar');
 let html = `<div class="ward-item ${currentWard==='all'?'active':''}" onclick="setWard('all')">
 <span>All Wards</span><span class="ward-count">${data.length}</span></div>`;
 wards.forEach(w => {
 html += `<div class="ward-label">Ward ${w}</div>`;
 data.filter(d => d.ward === w).forEach(d => {
 html += `<div class="ward-item ${currentWard===d.id?'active':''}" onclick="setWard('${d.id}')">
 <span>${d.community}</span>
 <span class="ward-count">${d.feuds.length+d.allies.length}</span>
 </div>`;
 });
 });
 sb.innerHTML = html;
}
function renderCards() {
 const area = document.getElementById('cardArea');
 let html = '';
 let totalVisible = 0;
 let filtered = data.filter(d => {
 if (currentWard !== 'all' && d.id !== currentWard) return false;
 const term = searchTerm.toLowerCase();
 if (term) {
 const inName = d.community.toLowerCase().includes(term);
 const inFeud = d.feuds.some(f => f.name.toLowerCase().includes(term) || (f.aka||'').toLowerCase().includes(term));
 const inAlly = d.allies.some(a => a.name.toLowerCase().includes(term) || (a.aka||'').toLowerCase().includes(term));
 if (!inName && !inFeud && !inAlly) return false;
 }
 if (currentFilter === 'feud' && d.feuds.length === 0) return false;
 if (currentFilter === 'ally' && d.allies.length === 0) return false;
 if (currentFilter === 'new') {
 const hasNew = [...d.feuds, ...d.allies].some(r => r.fy === 'FY26');
 if (!hasNew) return false;
 }
 return true;
 });
 const grouped = {};
 filtered.forEach(d => {
 if (!grouped[d.ward]) grouped[d.ward] = [];
 grouped[d.ward].push(d);
 });
 Object.keys(grouped).sort().forEach(w => {
 const wNum = parseInt(w);
 const col = wardColors[wNum] || '#888';
 html += `<div class="ward-section">
 <div class="ward-section-header">
 <div class="ward-dot" style="background:${col};box-shadow:0 0 8px ${col}60"></div>
 <div class="ward-section-title" style="color:${col}">Ward ${w}</div>
 <div class="ward-pill" style="color:${col};border-color:${col}40;background:${col}12">${wardNames[wNum]}</div>
 <div style="margin-left:auto;font-family:'IBM Plex Mono',monospace;font-size:10px;color:var(--muted)">${grouped[w].length} communities</div>
 </div>
 <div class="community-grid">`;
 grouped[w].forEach((d, idx) => {
 totalVisible++;
 const feuds = currentRelFilter === 'all' ? d.feuds : d.feuds.filter(f => f.type === currentRelFilter);
 const allies = currentRelFilter === 'all' ? d.allies : d.allies.filter(a => a.type === currentRelFilter);
 const hasNew = [...d.feuds, ...d.allies].some(r => r.fy === 'FY26');
 html += `<div class="community-card" onclick="showDetail('${d.id}')" style="animation-delay:${idx*0.04}s">
 <div class="card-header">
 <div>
 <div class="card-name">${d.community}${hasNew ? ' <span style="color:var(--amber);font-size:10px">●</span>' : ''}</div>
 </div>
 <div class="card-stats">
 ${feuds.length>0 ? `<div class="stat-chip feuds"> ${feuds.length}</div>` : ''}
 ${allies.length>0 ? `<div class="stat-chip allies"> ${allies.length}</div>` : ''}
 </div>
 </div>
 <div class="card-body">`;
 if ((currentFilter === 'all' || currentFilter === 'feud' || currentFilter === 'new') && feuds.length > 0) {
 html += `<div><div class="rel-section-label feud"> Active Feuds</div><div class="rel-list">`;
 feuds.slice(0, 4).forEach(f => {
 html += `<div class="rel-item"><div class="rel-dot feud"></div><div>
 <span class="rel-name">${f.name}</span>
 ${f.aka ? `<span class="card-aka" style="display:inline;font-size:10px;margin-left:4px;color:var(--muted)">(${f.aka})</span>` : ''}
 <span class="rel-type ${f.type}">${f.type}</span>
 <span class="rel-fy ${f.fy==='FY26'?'fy26':''}">${f.fy}</span>
 </div></div>`;
 });
 if (feuds.length > 4) html += `<div class="rel-item" style="color:var(--muted);font-size:11px">+${feuds.length-4} more…</div>`;
 html += `</div></div>`;
 }
 if ((currentFilter === 'all' || currentFilter === 'ally' || currentFilter === 'new') && allies.length > 0) {
 html += `<div><div class="rel-section-label ally"> Alliances</div><div class="rel-list">`;
 allies.slice(0, 3).forEach(a => {
 html += `<div class="rel-item"><div class="rel-dot ally"></div><div>
 <span class="rel-name">${a.name}</span>
 ${a.aka ? `<span class="card-aka" style="display:inline;font-size:10px;margin-left:4px;color:var(--muted)">(${a.aka})</span>` : ''}
 <span class="rel-type ${a.type}">${a.type}</span>
 <span class="rel-fy ${a.fy==='FY26'?'fy26':''}">${a.fy}</span>
 </div></div>`;
 });
 if (allies.length > 3) html += `<div class="rel-item" style="color:var(--muted);font-size:11px">+${allies.length-3} more…</div>`;
 html += `</div></div>`;
 }
 if (feuds.length === 0 && allies.length === 0) {
 html += `<div style="color:var(--muted);font-size:12px;font-style:italic">No relationships match current filters.</div>`;
 }
 html += `</div></div>`;
 });
 html += `</div></div>`;
 });
 area.innerHTML = html;
 const noRes = document.getElementById('noResults');
 noRes.classList.toggle('show', totalVisible === 0);
 document.getElementById('resultCount').textContent = `${totalVisible} communities`;
}
function showDetail(id) {
 const d = data.find(x => x.id === id);
 if (!d) return;
 const panel = document.getElementById('detailPanel');
 const inner = document.getElementById('panelInner');
 const col = wardColors[d.ward] || '#888';
 const hasNew = [...d.feuds, ...d.allies].some(r => r.fy === 'FY26');
 let html = `<div style="position:relative">
 <button class="panel-close" onclick="closeDetail()">✕</button>
 <div class="panel-community">${d.community}</div>
 <div class="panel-ward"><span style="color:${col}">●</span> Ward ${d.ward}
 ${hasNew ? '<span class="badge badge-fy26" style="margin-left:8px">FY26 Updates</span>' : ''}
 </div>
 <div style="display:flex;gap:10px;margin-bottom:20px">
 <div style="flex:1;background:var(--red-dim);border:1px solid rgba(232,67,67,0.2);border-radius:8px;padding:12px;text-align:center">
 <div style="font-family:'IBM Plex Mono',monospace;font-size:22px;font-weight:700;color:var(--red)">${d.feuds.length}</div>
 <div style="font-size:10px;color:var(--muted);margin-top:2px">Active Feuds</div>
 </div>
 <div style="flex:1;background:var(--teal-dim);border:1px solid rgba(31,184,164,0.2);border-radius:8px;padding:12px;text-align:center">
 <div style="font-family:'IBM Plex Mono',monospace;font-size:22px;font-weight:700;color:var(--teal)">${d.allies.length}</div>
 <div style="font-size:10px;color:var(--muted);margin-top:2px">Alliances</div>
 </div>
 </div>`;
 if (d.feuds.length > 0) {
 html += `<div class="panel-section"><div class="panel-section-title feud"> Active Feuds</div>`;
 d.feuds.forEach(f => {
 html += `<div class="panel-rel feud">
 <div class="panel-rel-name">${f.name}</div>
 <div class="panel-rel-meta">
 ${f.aka ? `<span class="badge badge-fy25" style="font-size:9px">${f.aka}</span>` : ''}
 <span class="rel-type ${f.type}" style="margin-left:0">${f.type}</span>
 <span class="rel-fy ${f.fy==='FY26'?'fy26':''}">${f.fy}</span>
 </div>
 ${f.update ? `<div class="panel-rel-update">${f.update}</div>` : ''}
 </div>`;
 });
 html += `</div>`;
 }
 if (d.allies.length > 0) {
 html += `<div class="panel-section"><div class="panel-section-title ally"> Alliances</div>`;
 d.allies.forEach(a => {
 html += `<div class="panel-rel ally">
 <div class="panel-rel-name">${a.name}</div>
 <div class="panel-rel-meta">
 ${a.aka ? `<span class="badge badge-fy25" style="font-size:9px">${a.aka}</span>` : ''}
 <span class="rel-type ${a.type}" style="margin-left:0">${a.type}</span>
 <span class="rel-fy ${a.fy==='FY26'?'fy26':''}">${a.fy}</span>
 </div>
 ${a.update ? `<div class="panel-rel-update">${a.update}</div>` : ''}
 </div>`;
 });
 html += `</div>`;
 }
 html += `</div>`;
 inner.innerHTML = html;
 panel.classList.add('open');
}
function closeDetail() {
 document.getElementById('detailPanel').classList.remove('open');
}
function setFilter(f) {
 currentFilter = (currentFilter === f && f !== 'all') ? 'all' : f;
 document.querySelectorAll('.filter-btn').forEach(b => b.className = 'filter-btn');
 if (currentFilter === 'all') document.getElementById('btnAll').classList.add('active');
 if (currentFilter === 'feud') document.getElementById('btnFeud').classList.add('feud-active');
 if (currentFilter === 'ally') document.getElementById('btnAlly').classList.add('ally-active');
 if (currentFilter === 'new') document.getElementById('btnNew').classList.add('new-active');
 renderCards();
}
function setRelFilter(f) {
 currentRelFilter = currentRelFilter === f ? 'all' : f;
 document.getElementById('btnInternal').className = 'filter-btn' + (currentRelFilter === 'internal' ? ' int-active' : '');
 document.getElementById('btnExternal').className = 'filter-btn' + (currentRelFilter === 'external' ? ' ext-active' : '');
 renderCards();
}
function setWard(id) {
 currentWard = id;
 renderSidebar();
 renderCards();
 closeDetail();
}
document.getElementById('searchInput').addEventListener('input', e => {
 searchTerm = e.target.value;
 renderCards();
});
document.getElementById('btnAll').classList.add('active');
renderSidebar();
renderCards();