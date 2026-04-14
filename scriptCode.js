
  // ---- DATA ----
  const slots = [
    {id:'A1',zone:'A',status:'available'},{id:'A2',zone:'A',status:'available'},
    {id:'A3',zone:'A',status:'occupied'},{id:'A4',zone:'A',status:'available'},
    {id:'B1',zone:'B',status:'occupied'},{id:'B2',zone:'B',status:'reserved'},
    {id:'B3',zone:'B',status:'available'},{id:'B4',zone:'B',status:'available'},
    {id:'C1',zone:'C',status:'available'},{id:'C2',zone:'C',status:'reserved'},
    {id:'C3',zone:'C',status:'occupied'},{id:'C4',zone:'C',status:'available'},
  ];
 
  const vehicles = [
    { plate:'ABC 1234', type:'Car', color:'White', reg:'PRN-0001' }
  ];
 
  let currentLoginTab = 'student';
  let selectedSlot = null;
 
  // ---- LOGIN ----
  function setLoginTab(tab) {
    currentLoginTab = tab;
    document.querySelectorAll('.login-tab').forEach((t,i) => {
      t.classList.toggle('active', (i===0&&tab==='student')||(i===1&&tab==='admin'));
    });
    document.getElementById('login-student-form').style.display = tab==='student'?'block':'none';
    document.getElementById('login-admin-form').style.display = tab==='admin'?'block':'none';
  }
 
  function doStudentLogin() {
    const sid = document.getElementById('inp-studentid').value.trim();
    const pass = document.getElementById('inp-pass').value;
    if (!sid || !pass) { showToast('Please enter your Student ID and password.'); return; }
    document.getElementById('s-name-display').textContent = 'Juan D. Cruz';
    document.getElementById('s-id-display').textContent = sid;
    document.getElementById('s-welcome-name').textContent = 'Juan';
    switchScreen('screen-student');
    initStudentApp();
  }
 
  function doAdminLogin() {
    const em = document.getElementById('inp-admin-email').value.trim();
    const pass = document.getElementById('inp-admin-pass').value;
    if (!em || !pass) { showToast('Please fill in all fields.'); return; }
    switchScreen('screen-admin');
    initAdminApp();
  }
 
  function logout() {
    switchScreen('screen-login');
    showToast('Logged out successfully.');
  }
 
  function switchScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
  }
 
  // ---- NAV ----
  function showPage(prefix, pageId, el) {
    const container = prefix==='s' ? '#screen-student' : '#screen-admin';
    document.querySelectorAll(container+' .page').forEach(p => p.classList.remove('active'));
    document.getElementById(prefix+'-page-'+pageId).classList.add('active');
    document.querySelectorAll(container+' .nav-item').forEach(n => n.classList.remove('active'));
    if (el) el.classList.add('active');
  }
 
  // ---- STUDENT INIT ----
  function initStudentApp() {
    document.getElementById('today-date').textContent = new Date().toLocaleDateString('en-PH',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
    renderDashSlots();
    renderAllSlots();
    renderVehicleList();
    renderReserveSlots();
  }
 
  function renderDashSlots() {
    const g = document.getElementById('dash-slot-grid');
    g.innerHTML = '';
    slots.forEach(s => {
      const d = document.createElement('div');
      d.className = 'slot-btn slot-'+s.status;
      d.innerHTML = '<span class="slot-label">'+s.id+'</span><span class="slot-status">'+cap(s.status)+'</span>';
      g.appendChild(d);
    });
    document.getElementById('d-avail').textContent = slots.filter(s=>s.status==='available').length;
  }
 
  function renderAllSlots(zone='all') {
    const g = document.getElementById('all-slot-grid');
    g.innerHTML = '';
    const filtered = zone==='all' ? slots : slots.filter(s=>s.zone===zone);
    filtered.forEach(s => {
      const d = document.createElement('div');
      d.className = 'slot-btn slot-'+s.status;
      d.innerHTML = '<span class="slot-label">'+s.id+'</span><span class="slot-status">Zone '+s.zone+' · '+cap(s.status)+'</span>';
      g.appendChild(d);
    });
  }
 
  function filterZone(zone, el) {
    document.querySelectorAll('.zone-tab').forEach(t=>t.classList.remove('active'));
    el.classList.add('active');
    renderAllSlots(zone==='all'?'all':zone);
  }
 
  function renderVehicleList() {
    const list = document.getElementById('vehicle-list');
    list.innerHTML = '';
    if (vehicles.length === 0) {
      list.innerHTML = '<p style="font-size:14px;color:var(--text3);text-align:center;padding:20px;">No vehicles registered yet.</p>';
      return;
    }
    vehicles.forEach(v => {
      const d = document.createElement('div');
      d.className = 'vehicle-item';
      d.innerHTML = `<div class="vehicle-info"><div class="plate">${v.plate}</div><div class="meta">${v.type} · ${v.color}</div></div><span class="vehicle-reg">${v.reg}</span>`;
      list.appendChild(d);
    });
    document.getElementById('d-vehicles').textContent = vehicles.length;
  }
 
  function registerVehicle() {
    const plate = document.getElementById('inp-plate').value.trim().toUpperCase();
    const type = document.getElementById('inp-vtype').value;
    const color = document.getElementById('inp-color').value.trim();
    if (!plate||!type||!color) { showToast('Please fill in all vehicle details.'); return; }
    const reg = 'PRN-00' + String(vehicles.length+2).padStart(2,'0');
    vehicles.push({plate,type,color,reg});
    document.getElementById('inp-plate').value='';
    document.getElementById('inp-vtype').value='';
    document.getElementById('inp-color').value='';
    renderVehicleList();
    showToast('Vehicle '+plate+' registered successfully! ('+reg+')');
  }
 
  function renderReserveSlots() {
    const container = document.getElementById('reserve-slot-list');
    container.innerHTML = '';
    const avail = slots.filter(s=>s.status==='available');
    if (avail.length===0) {
      container.innerHTML = '<p style="font-size:14px;color:var(--red);padding:16px;text-align:center;">No available slots at the moment.</p>';
      return;
    }
    avail.forEach(s => {
      const d = document.createElement('div');
      d.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:14px 16px;background:var(--surface2);border:1px solid var(--border);border-radius:10px;';
      d.innerHTML = `
        <div>
          <span style="font-family:'DM Mono',monospace;font-size:16px;font-weight:500;color:var(--maroon);">${s.id}</span>
          <span style="font-size:13px;color:var(--text3);margin-left:10px;">Zone ${s.zone}</span>
        </div>
        <button class="btn btn-green btn-sm" onclick="openReserveModal('${s.id}')">Reserve</button>
      `;
      container.appendChild(d);
    });
  }
 
  function openReserveModal(slotId) {
    selectedSlot = slotId;
    document.getElementById('modal-slot-name').textContent = slotId;
    document.getElementById('reserve-modal').classList.add('open');
  }
 
  function closeModal() {
    document.getElementById('reserve-modal').classList.remove('open');
  }
 
  function confirmReserve() {
    if (!selectedSlot) return;
    const s = slots.find(x=>x.id===selectedSlot);
    if (s) s.status = 'reserved';
    closeModal();
    renderDashSlots();
    renderAllSlots();
    renderReserveSlots();
    document.getElementById('d-avail').textContent = slots.filter(s=>s.status==='available').length;
    showToast('Slot '+selectedSlot+' has been reserved!');
  }
 
  // ---- ADMIN INIT ----
  function initAdminApp() {
    document.getElementById('admin-date').textContent = new Date().toLocaleDateString('en-PH',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
    document.getElementById('ad-avail').textContent = slots.filter(s=>s.status==='available').length;
    renderSlotsTable();
  }
 
  let adminSlots = [
    {id:'SL-001',number:'A1',zone:'Zone A',status:'Available'},
    {id:'SL-002',number:'A2',zone:'Zone A',status:'Available'},
    {id:'SL-003',number:'B1',zone:'Zone B',status:'Occupied'},
    {id:'SL-004',number:'C1',zone:'Zone C',status:'Reserved'},
  ];
 
  function renderSlotsTable() {
    const tbody = document.getElementById('slots-tbody');
    tbody.innerHTML = '';
    adminSlots.forEach((s,i) => {
      const badge = s.status==='Available'?'badge-green':s.status==='Occupied'?'badge-red':'badge-amber';
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><span style="font-family:'DM Mono',monospace;font-size:12px;">${s.id}</span></td>
        <td><span style="font-family:'DM Mono',monospace;font-weight:500;">${s.number}</span></td>
        <td>${s.zone}</td>
        <td><span class="badge ${badge}">${s.status}</span></td>
        <td><button class="btn btn-red btn-sm" onclick="removeSlot(${i})">Remove</button></td>
      `;
      tbody.appendChild(tr);
    });
  }
 
  function addSlot() {
    const num = document.getElementById('inp-slotnum').value.trim().toUpperCase();
    const zone = document.getElementById('inp-zone').value;
    const status = document.getElementById('inp-slotstatus').value;
    if (!num) { showToast('Please enter a slot number.'); return; }
    const id = 'SL-' + String(adminSlots.length+1).padStart(3,'0');
    adminSlots.push({id,number:num,zone,status});
    document.getElementById('inp-slotnum').value='';
    renderSlotsTable();
    showToast('Slot '+num+' added successfully!');
  }
 
  function removeSlot(i) {
    const name = adminSlots[i].number;
    adminSlots.splice(i,1);
    renderSlotsTable();
    showToast('Slot '+name+' removed.');
  }
 
  function searchVehicle() {
    const q = document.getElementById('inp-search-plate').value.trim().toUpperCase();
    const res = document.getElementById('search-result');
    if (!q) { res.innerHTML=''; return; }
    const found = [{plate:'ABC 1234',type:'Car',color:'White',student:'Juan D. Cruz',sid:'2024-10045',reg:'PRN-0001',status:'Verified'},
                   {plate:'XYZ 9876',type:'Motorcycle',color:'Black',student:'Maria S. Reyes',sid:'2024-10089',reg:'PRN-0002',status:'Verified'}]
      .find(v=>v.plate.replace(/\s/g,'').includes(q.replace(/\s/g,'')));
    if (found) {
      res.innerHTML = `<div style="background:var(--green-bg);border:1px solid #b7e4c7;border-radius:10px;padding:16px;">
        <div style="font-weight:700;color:var(--green);margin-bottom:10px;">✔ Vehicle Found & Verified</div>
        <table style="width:auto;"><tbody>
          <tr><td style="color:var(--text3);padding:4px 16px 4px 0;font-size:13px;">Plate</td><td style="font-family:'DM Mono',monospace;font-weight:500;">${found.plate}</td></tr>
          <tr><td style="color:var(--text3);padding:4px 16px 4px 0;font-size:13px;">Type</td><td>${found.type} · ${found.color}</td></tr>
          <tr><td style="color:var(--text3);padding:4px 16px 4px 0;font-size:13px;">Owner</td><td>${found.student}</td></tr>
          <tr><td style="color:var(--text3);padding:4px 16px 4px 0;font-size:13px;">Student ID</td><td style="font-family:'DM Mono',monospace;">${found.sid}</td></tr>
          <tr><td style="color:var(--text3);padding:4px 16px 4px 0;font-size:13px;">Reg. No.</td><td style="font-family:'DM Mono',monospace;">${found.reg}</td></tr>
        </tbody></table></div>`;
    } else {
      res.innerHTML = `<div style="background:var(--red-bg);border:1px solid #f8b4b4;border-radius:10px;padding:16px;font-size:14px;color:var(--red);">✘ No registered vehicle found for plate "${q}". Access denied.</div>`;
    }
  }
 
  // ---- UTILS ----
  function cap(str) { return str.charAt(0).toUpperCase()+str.slice(1); }
 
  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.style.display = 'block';
    clearTimeout(t._timer);
    t._timer = setTimeout(()=>t.style.display='none', 3200);
  }
 
  document.getElementById('reserve-modal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });
