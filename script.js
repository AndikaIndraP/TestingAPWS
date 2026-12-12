const $=s=>document.querySelector(s);
const ld=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const RPT={all:'Setiap hari',wk:'Senin–Jumat',mwf:'Sen, Rab, Jum',we:'Sabtu–Minggu'};
const DAYS={all:[0,1,2,3,4,5,6],wk:[1,2,3,4,5],mwf:[1,3,5],we:[0,6]};
const T={dash:'Dashboard',ctrl:'Kontrol penyiraman',sched:'Ambang & jadwal',addS:'Tambah jadwal',dev:'Perangkat & tanaman',addD:'Tambah perangkat',hist:'Riwayat',notif:'Notifikasi'};
const NAV=[
 ['dash','<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z"/></svg>','Beranda'],
 ['ctrl','<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="4" x2="6" y2="20"/><line x1="3.5" y1="14" x2="8.5" y2="14"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="9.5" y1="9" x2="14.5" y2="9"/><line x1="18" y1="4" x2="18" y2="20"/><line x1="15.5" y1="15" x2="20.5" y2="15"/></svg>','Kontrol'],
 ['sched','<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>','Jadwal'],
 ['hist','<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 20 9 4 6 12 2 12"/></svg>','Riwayat'],
 ['dev','<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><line x1="9" y1="2" x2="9" y2="5"/><line x1="15" y1="2" x2="15" y2="5"/><line x1="9" y1="19" x2="9" y2="22"/><line x1="15" y1="19" x2="15" y2="22"/><line x1="2" y1="9" x2="5" y2="9"/><line x1="2" y1="15" x2="5" y2="15"/><line x1="19" y1="9" x2="22" y2="9"/><line x1="19" y1="15" x2="22" y2="15"/></svg>','Perangkat'],
 ['notif','<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>','Notif']
];
const nm=s=>({addS:'sched',addD:'dev'}[s]||s);
const fmt=t=>new Date(t).toLocaleString('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
const nd=(id,name,plant,loc,on,m)=>({id,name,plant,loc,online:on,m,t:29,h:68,min:40,max:70,water:100,pump:null,series:Array(48).fill(m)});
const mk=()=>({sel:'APWS-01',mode:0,dur:30,rng:'Jam',dev:[nd('APWS-01','Tomat Teater Terbuka','Tomat','Teater Terbuka',true,35),nd('APWS-02','Cabai Gedung D','Cabai','Gedung D',false,52)],
 sched:[{id:1,name:'Pagi',dev:'APWS-01',time:'06:00',dur:30,rpt:'all',on:true},{id:2,name:'Sore',dev:'APWS-01',time:'17:00',dur:20,rpt:'mwf',on:true}],hist:[],notif:[]});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ICO_MOON='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
const ICO_SUN='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
const ICO_OUT='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>';
let U=ld('apws_users',[]),ses=ld('apws_ses',null),S=null,scr='login',err='',tm,tk=0,thm=ld('apws_theme','light');
document.documentElement.dataset.theme=thm;
const D=()=>S.dev.find(d=>d.id==S.sel)||S.dev[0];
const save=()=>{if(ses)sv('apws_d_'+ses,S)};
const load=()=>{S=ld('apws_d_'+ses,null)||mk()};
if(ses&&U.find(u=>u.email==ses)){load();scr='dash'}else ses=null;
function toast(m){const t=$('#toast');t.textContent=m;t.className='toast show';clearTimeout(tm);tm=setTimeout(()=>t.className='toast',2400)}
const note=(c,t,d)=>S.notif.unshift({c,t,d,ts:Date.now()});

/* ===== LOGIKA PENYIRAMAN ===== */
function start(d,dur,src,quiet){
 if(!d.online){quiet||toast('Perangkat offline, tidak bisa menyiram');return false}
 if(d.pump){quiet||toast('Pompa sedang menyala');return false}
 if(d.water<=0){quiet||toast('Tangki air habis, isi ulang dulu');if(!d.warn){d.warn=1;note('r','Tangki air habis',d.name+' tidak bisa menyiram')}return false}
 if(d.m>=d.max||Math.round(d.m)>=d.max){quiet||toast('Kelembapan sudah mencapai ambang batas ('+d.max+'%)');return false}
 if(d.m>=100){quiet||toast('Tanah sudah jenuh (100%)');return false}
 d.pump={until:Date.now()+dur*1000,src,from:d.m,at:Date.now(),dur};
 quiet||toast('Penyiraman dimulai');return true}
function stop(d,why){
 const p=d.pump;if(!p)return;d.pump=null;
 const secs=Math.max(1,Math.round((Date.now()-p.at)/1000));
 S.hist.unshift({ts:p.at,dev:d.id,src:p.src,dur:secs,from:Math.round(p.from),to:Math.round(d.m)});
 note('g','Penyiraman selesai',d.name+' · '+Math.round(p.from)+'% → '+Math.round(d.m)+'% ('+secs+' detik)');
 if(why=='max'&&d.id==S.sel&&['dash','ctrl'].includes(scr))toast('Penyiraman berhenti: mencapai ambang batas ('+d.max+'%)');
 save()}
function updateLive(){
 if(!S)return;const d=D(),p=d.pump;
 const nb=$('#nav-notif');if(nb)nb.innerHTML=`<b>${NAV[5][1]}${S.notif.length?'<i class="nb-dot"></i>':''}</b>Notif`;
 if(scr=='dash'){
  const dot=$('#live-dot'),m=$('#live-m'),t=$('#live-t'),h=$('#live-h'),w=$('#live-w'),pm=$('#live-p'),ch=$('#live-chart');
  if(dot)dot.style.background=`var(--${d.online?'g':'r'})`;
  if(m){m.textContent=Math.round(d.m)+'%';m.className='big '+(d.m<d.min?'red':'grn')}
  if(t)t.textContent=d.t.toFixed(0)+' °C';
  if(h)h.textContent=d.h+'%';
  if(w){w.textContent=lvl(d.water);w.className='big '+(d.water>20?'grn':'red')}
  if(pm){pm.textContent=p?'Menyala · '+Math.max(0,Math.ceil((p.until-Date.now())/1000))+' dtk':'Mati';pm.className=p?'grn':''}
  if(ch)ch.innerHTML=chart(d.series.slice(-24),d.min);
 }else if(scr=='ctrl'){
  const st=$('#live-ctrl-st'),wb=$('#live-water-btn');
  if(st)st.textContent=`● ${d.name} - ${d.online?'Online':'Offline'} · Tanah ${Math.round(d.m)}%`;
  if(wb){wb.textContent=p?'Menyiram… '+Math.max(0,Math.ceil((p.until-Date.now())/1000))+' dtk':'Siram sekarang';wb.style.opacity=p?'.5':''}
 }
}
function tick(){
 if(!S)return;const now=new Date(),hm=now.toTimeString().slice(0,5),key=now.toDateString()+hm;let dirty=false;
 S.dev.forEach(d=>{
  if(d.online){
   if(d.pump){
    if(d.m>=d.max||Math.round(d.m)>=d.max||d.m>=100||d.water<=0){stop(d,(d.m>=d.max||Math.round(d.m)>=d.max)?'max':'');dirty=true}
    else{
     d.m=Math.min(d.max,100,d.m+0.5);d.water=Math.max(0,d.water-0.15);
     if(Math.round(d.m)>=d.max&&d.m<d.max)d.m=d.max;
     if(Date.now()>=d.pump.until||d.m>=d.max||d.m>=100||d.water<=0){stop(d,d.m>=d.max?'max':'');dirty=true}
    }
   }else{
    d.m=Math.max(0,d.m-0.03);d.warn=d.water<=0?d.warn:0;
    if(S.mode==0&&d.m<d.min){if(start(d,S.dur,'Otomatis',1))dirty=true}
    if(S.mode==1)S.sched.forEach(s=>{if(s.on&&s.dev==d.id&&s.time==hm&&DAYS[s.rpt].includes(now.getDay())&&s.last!=key){s.last=key;if(start(d,s.dur,'Terjadwal',1))dirty=true}})
   }
   d.t=Math.round((d.t+(Math.random()-.5)*.2)*10)/10;d.h=Math.min(95,Math.max(40,Math.round(d.h+(Math.random()-.5))));
   if(Math.random()<.2){d.series.push(Math.round(d.m*10)/10);d.series.shift()}}});
 if(['dash','ctrl'].includes(scr))updateLive();
 else if(dirty&&['hist','notif'].includes(scr))render();
 if(dirty||++tk%5==0)save()}
setInterval(tick,1000);

/* ===== TAMPILAN ===== */
const tg=(on,a,id)=>`<div class="tg ${on?'on':''}" data-a="${a}" data-id="${id}"></div>`;
const chart=(a,v)=>{const n=a.length,p=a.map((x,i)=>`${24+i*292/(n-1)},${85-x*.75}`).join(' '),l=a[n-1];
 return `<svg viewBox="0 0 320 90" width="100%"><g stroke="var(--bd)">${[10,47,85].map(y=>`<line x1="24" x2="316" y1="${y}" y2="${y}"/>`).join('')}</g><polyline fill="none" stroke="var(--g)" stroke-width="1.5" points="${p}"/><circle cx="316" cy="${85-l*.75}" r="2.5" fill="var(--${l<v?'r':'g'})"/><g fill="var(--mut)" font-size="7"><text x="0" y="12">100</text><text x="0" y="49">50</text><text x="0" y="87">0</text></g></svg>`};
const lvl=w=>w>50?'Cukup':w>20?'Rendah':w>0?'Hampir habis':'Habis';
const E=m=>m?`<div class="err">${m}</div>`:'';
const V={
login:()=>`<div class="body"><div class="logo">APWS</div><h3 class="ctr" style="font-size:15px">Selamat datang</h3><div class="card" style="margin-top:14px"><label>Email</label><input id="em" type="email" placeholder="nama@email.com"><label>Kata sandi</label><input id="pw" type="password" placeholder="Masukkan kata sandi">${E(err)}<button class="btn bg" data-a="login">Masuk</button></div><p class="ctr sm" style="margin-top:240px">Belum punya akun? <b class="grn link" data-go="reg">Daftar</b></p></div>`,
reg:()=>`<div class="body"><div class="logo" style="margin-top:14px">APWS</div><h3 class="ctr" style="font-size:15px">Buat akun</h3><div class="card" style="margin-top:14px"><label>Nama lengkap</label><input id="rn" placeholder="Nama kamu"><label>Email</label><input id="em" type="email" placeholder="nama@email.com"><label>Kata sandi</label><input id="pw" type="password" placeholder="Minimal 6 karakter"><label>Konfirmasi kata sandi</label><input id="pw2" type="password" placeholder="Ulangi kata sandi">${E(err)}<button class="btn bg" data-a="reg">Daftar</button></div><p class="ctr sm" style="margin-top:20px">Sudah punya akun? <b class="grn link" data-go="login">Masuk</b></p></div>`,
dash:()=>{const d=D(),low=d.m<d.min,p=d.pump;return `<div class="body"><div class="prof-bar"><i id="live-dot" style="background:var(--${d.online?'g':'r'})"></i><select id="dashDev" class="prof-sel" aria-label="Pilih profil tanaman">${S.dev.map(x=>`<option value="${esc(x.id)}" ${x.id==d.id?'selected':''}>${esc(x.name)} - ${x.online?'Online':'Offline'}</option>`).join('')}</select></div><div class="grid"><div class="card"><div class="lb">Kelembapan tanah</div><div id="live-m" class="big ${low?'red':'grn'}">${Math.round(d.m)}%</div><div class="sm">Min ${d.min}% · Maks ${d.max}%</div></div><div class="card"><div class="lb">Suhu</div><div id="live-t" class="big" style="font-size:18px;margin-top:10px">${d.t.toFixed(0)} °C</div></div><div class="card"><div class="lb">Kelembapan udara</div><div id="live-h" class="big" style="font-size:18px">${d.h}%</div></div><div class="card"><div class="lb">Level Penyimpanan Air</div><div id="live-w" class="big ${d.water>20?'grn':'red'}" style="font-size:16px">${lvl(d.water)}</div><div class="sm link grn" data-a="refill">Isi ulang tangki</div></div></div><div class="card row"><span>Pompa</span><b id="live-p" class="${p?'grn':''}">${p?'Menyala · '+Math.max(0,Math.ceil((p.until-Date.now())/1000))+' dtk':'Mati'}</b></div><div class="card"><b style="font-size:11px">Kelembapan tanah (24 jam)</b><div id="live-chart">${chart(d.series.slice(-24),d.min)}</div></div></div>`},
ctrl:()=>{const d=D(),p=d.pump;return `<div class="body"><div id="live-ctrl-st" class="sm" style="margin-bottom:8px">● ${esc(d.name)} - ${d.online?'Online':'Offline'} · Tanah ${Math.round(d.m)}%</div><div class="card"><label style="margin-top:0">Mode operasi</label><div class="seg">${['Otomatis','Terjadwal','Manual'].map((m,i)=>`<div class="${S.mode==i?'on':''}" data-a="mode" data-id="${i}">${m}</div>`).join('')}</div><label>Durasi penyiraman manual</label><div class="step"><span data-a="dur" data-id="-5">−</span><b>${S.dur} detik</b><span data-a="dur" data-id="5">+</span></div><div class="ctr sm">Maksimum 60 detik</div></div><button id="live-water-btn" class="btn bg" data-a="water" ${p?'style="opacity:.5"':''}>${p?'Menyiram… '+Math.max(0,Math.ceil((p.until-Date.now())/1000))+' dtk':'Siram sekarang'}</button><button class="btn br" data-a="stop">Berhenti</button><button class="btn brl" data-a="kill">Matikan pompa darurat</button></div>`},
sched:()=>{const d=D();return `<div class="body"><div class="card"><label style="margin-top:0">Ambang kelembapan tanah</label><div class="row"><span>Minimum</span><b class="grn" id="v-min">${d.min}%</b></div><input type="range" min="5" max="95" value="${d.min}" data-r="min"><div class="row" style="margin-top:8px"><span>Maksimum</span><b class="grn" id="v-max">${d.max}%</b></div><input type="range" min="5" max="100" value="${d.max}" data-r="max"></div><label>Jadwal penyiraman</label>${S.sched.filter(s=>s.dev==d.id).map(s=>`<div class="card row"><div><b>${esc(s.name)} · ${RPT[s.rpt]} ${s.time}</b><div class="sm">${s.dur} detik · <span class="link red" data-a="delS" data-id="${s.id}">Hapus</span></div></div>${tg(s.on,'tgS',s.id)}</div>`).join('')||'<p class="note ctr">Belum ada jadwal</p>'}<div class="note">Jadwal berjalan saat mode <b>Terjadwal</b> aktif.</div><button class="btn bo" data-go="addS">+ Tambah jadwal</button></div>`},
addS:()=>`<div class="body"><p class="note">Atur waktu dan durasi penyiraman untuk perangkat tanaman.</p><div class="card"><label style="margin-top:0">Nama jadwal</label><input id="sn" placeholder="Penyiraman pagi"><label>Perangkat</label><select id="sd">${S.dev.map(d=>`<option value="${esc(d.id)}" ${d.id==S.sel?'selected':''}>${esc(d.name)}</option>`).join('')}</select><div class="grid" style="margin:0"><div><label>Waktu</label><input id="st" type="time" value="06:00"></div><div><label>Durasi (detik)</label><input id="su" type="number" min="5" max="60" value="30"></div></div><label>Ulangi</label><select id="sr">${Object.entries(RPT).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select>${E(err)}</div><button class="btn bd" data-a="saveS">Simpan jadwal</button><button class="btn bt" data-go="sched">Batal</button></div>`,
dev:()=>{const d=D();return `<div class="body"><div class="card">${S.dev.map(x=>`<div class="dev link" data-a="selDev" data-id="${esc(x.id)}" style="${x.id==d.id?'font-weight:700':''}"><i style="background:var(--${x.online?'g':'r'})"></i>${esc(x.name)} - ${x.online?'Online':'Offline'}<em data-a="delDev" data-id="${esc(x.id)}">Hapus</em></div>`).join('')}</div><button class="btn bo" style="margin:0 0 10px" data-go="addD">+ Tambah perangkat</button><div class="card"><label style="margin-top:0">Profil tanaman</label><label>Nama tanaman</label><input id="pn" value="${esc(d.plant)}"><label>Lokasi</label><input id="pl" value="${esc(d.loc)}"><button class="btn bg" data-a="saveP">Simpan profil</button><button class="btn bt" data-a="toggleOn">Jadikan ${d.online?'offline':'online'} (simulasi)</button></div></div>`},
addD:()=>`<div class="body"><p class="note">Tambahkan identitas perangkat untuk menyiapkan profil tanaman yang akan dipantau.</p><div class="card"><label style="margin-top:0">Nama perangkat</label><input id="dn" placeholder="Kangkung Kebun Barat"><label>ID perangkat</label><input id="di" placeholder="APWS-03"><label>Nama tanaman</label><input id="dp" placeholder="Kangkung"><label>Lokasi</label><input id="dl" placeholder="Kebun Barat">${E(err)}</div><div class="card sm">ID perangkat dapat ditemukan pada stiker di badan perangkat.</div><button class="btn bd" data-a="saveD">Tambahkan perangkat</button><button class="btn bt" data-go="dev">Batal</button></div>`,
hist:()=>{const d=D(),n={Jam:12,Hari:24,Minggu:48}[S.rng],h=S.hist.filter(x=>x.dev==d.id);return `<div class="body"><div class="seg">${['Jam','Hari','Minggu'].map(r=>`<div class="${S.rng==r?'on':''}" data-a="rng" data-id="${r}">${r}</div>`).join('')}</div><div class="card"><b style="font-size:11px">Kelembapan tanah (%)</b>${chart(d.series.slice(-n),d.min)}</div>${h.length?`<div class="card ctr sm">Rentang: ${fmt(h[h.length-1].ts)} - ${fmt(h[0].ts)}</div>`:''}${h.map(e=>`<div class="card row"><div><b>${fmt(e.ts)}</b><div class="sm">${e.src} · ${e.dur} detik</div></div><b class="grn">${e.from}% → ${e.to}%</b></div>`).join('')||'<p class="note ctr">Belum ada riwayat penyiraman</p>'}</div>`},
notif:()=>`<div class="body">${S.notif.map(n=>`<div class="nt"><i style="background:var(--${n.c})"></i><div><b style="font-size:11px">${esc(n.t)}</b><div class="sm">${fmt(n.ts)} · ${esc(n.d)}</div></div></div>`).join('')||'<p class="note ctr">Belum ada notifikasi</p>'}${S.notif.length?'<p class="ctr sm link" data-a="clrN">Hapus semua</p>':''}</div>`
};
function render(){
 const a=$('#app');
 if(!['login','reg'].includes(scr)&&!ses){scr='login'}
 const au=scr=='login'||scr=='reg';
 const thmBtn=`<button type="button" id="themeBtn" class="hd-thm" data-a="theme" title="${thm=='dark'?'Mode terang':'Mode gelap'}" aria-label="Ubah mode tema">${thm=='dark'?ICO_SUN:ICO_MOON}</button>`;
 const outBtn=`<button type="button" class="hd-out" data-a="logout" title="Logout">${ICO_OUT}<span>Logout</span></button>`;
 const hd=au?`<div class="hd">APWS<div class="hd-act">${thmBtn}</div></div>`:`<div class="hd">${['addS','addD'].includes(scr)?`<span class="bk" data-go="${nm(scr)}">←</span>`:''}${T[scr]}<div class="hd-act">${thmBtn}${outBtn}</div></div>`;
 const nv=au?'':`<div class="nav">${NAV.map(n=>`<div ${n[0]=='notif'?'id="nav-notif" ':''}class="${nm(scr)==n[0]?'on':''}" data-go="${n[0]}"><b>${n[1]}${n[0]=='notif'&&S.notif.length?'<i class="nb-dot"></i>':''}</b>${n[2]}</div>`).join('')}</div>`;
 a.innerHTML=hd+V[scr]()+nv}
const val=id=>($('#'+id)||{}).value||'';
const go=s=>{scr=s;err='';render()};
const A={
 login(){const e=val('em').trim().toLowerCase(),p=val('pw');
  if(!e||!p){err='Email dan kata sandi wajib diisi.';return}
  const u=U.find(x=>x.email==e);if(!u||u.pw!=btoa(unescape(encodeURIComponent(p)))){err='Email atau kata sandi salah.';return}
  ses=e;sv('apws_ses',ses);load();go('dash')},
 reg(){const n=val('rn').trim(),e=val('em').trim().toLowerCase(),p=val('pw');
  if(!n||!e||!p||!val('pw2')){err='Semua kolom wajib diisi.';return}
  if(!/^\S+@\S+\.\S+$/.test(e)){err='Format email tidak valid.';return}
  if(p.length<6){err='Kata sandi minimal 6 karakter.';return}
  if(p!=val('pw2')){err='Konfirmasi kata sandi tidak sama.';return}
  if(U.find(x=>x.email==e)){err='Email sudah terdaftar. Silakan masuk.';return}
  U.push({name:n,email:e,pw:btoa(unescape(encodeURIComponent(p)))});sv('apws_users',U);ses=e;sv('apws_ses',ses);S=mk();save();toast('Akun berhasil dibuat');go('dash')},
 logout(){save();ses=null;S=null;sv('apws_ses',null);toast('Berhasil logout');go('login')},
 mode(id){S.mode=+id},dur(id){S.dur=Math.min(60,Math.max(5,S.dur+ +id))},
 water(){start(D(),S.dur,'Manual')},
 stop(){const d=D();if(d.pump){stop(d);toast('Penyiraman dihentikan')}else toast('Pompa sedang mati')},
 kill(){const d=D();if(d.pump)stop(d);S.mode=2;toast('Pompa dimatikan, mode diubah ke Manual')},
 refill(){D().water=100;D().warn=0;toast('Tangki terisi penuh')},
 tgS(id){const s=S.sched.find(x=>x.id==id);s.on=!s.on},
 delS(id){S.sched=S.sched.filter(x=>x.id!=id)},
 saveS(){const n=val('sn').trim(),u=+val('su');if(!n||!val('st')){err='Nama jadwal dan waktu wajib diisi.';return render()}
  if(!(u>=5&&u<=60)){err='Durasi harus 5–60 detik.';return render()}
  S.sched.push({id:Date.now(),name:n,dev:val('sd'),time:val('st'),dur:u,rpt:val('sr'),on:true});toast('Jadwal disimpan');scr='sched'},
 selDev(id){S.sel=id},
 delDev(id){if(S.dev.length<2)return toast('Minimal harus ada satu perangkat');if(!confirm('Hapus perangkat ini?'))return;
  S.dev=S.dev.filter(x=>x.id!=id);S.sched=S.sched.filter(x=>x.dev!=id);S.hist=S.hist.filter(x=>x.dev!=id);if(S.sel==id)S.sel=S.dev[0].id},
 saveP(){const d=D(),pn=val('pn').trim(),pl=val('pl').trim();if(!pn||!pl)return toast('Nama tanaman dan lokasi wajib diisi');d.plant=pn;d.loc=pl;d.name=pn+' '+pl;toast('Profil disimpan')},
 toggleOn(){const d=D();if(d.pump)stop(d);d.online=!d.online},
 saveD(){const n=val('dn').trim(),i=val('di').trim().toUpperCase(),p=val('dp').trim(),l=val('dl').trim();
  if(!n||!i||!p||!l){err='Semua kolom wajib diisi.';return render()}
  if(S.dev.find(x=>x.id==i)){err='ID perangkat sudah terdaftar.';return render()}
  S.dev.push(nd(i,n,p,l,true,50));S.sel=i;toast('Perangkat ditambahkan');scr='dev'},
 rng(id){S.rng=id},clrN(){S.notif=[]}
};
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-go],[data-a]');if(!t)return;
 if(t.dataset.a=='theme'){thm=thm=='dark'?'light':'dark';document.documentElement.dataset.theme=thm;sv('apws_theme',thm);const b=$('#themeBtn');if(b){b.innerHTML=thm=='dark'?ICO_SUN:ICO_MOON;b.title=thm=='dark'?'Mode terang':'Mode gelap'}return}
 if(t.dataset.go)return go(t.dataset.go);
 A[t.dataset.a](t.dataset.id);err=scr=='login'||scr=='reg'||scr.startsWith('add')?err:'';save();render()});
document.addEventListener('keydown',e=>{
 if(e.key!='Enter')return;
 if(scr=='login'&&['em','pw'].includes(e.target.id)){A.login();save();render()}
 else if(scr=='reg'&&['rn','em','pw','pw2'].includes(e.target.id)){A.reg();save();render()}});
document.addEventListener('input',e=>{const r=e.target.dataset.r;if(r)$('#v-'+r).textContent=e.target.value+'%'});
document.addEventListener('change',e=>{
 if(e.target.id=='dashDev'){S.sel=e.target.value;save();render();return}
 const r=e.target.dataset.r;if(!r)return;const d=D(),v=+e.target.value;
 if(r=='min'&&v>=d.max-4){toast('Minimum harus lebih kecil dari maksimum')}
 else if(r=='max'&&v<=d.min+4){toast('Maksimum harus lebih besar dari minimum')}
 else{d[r]=v;if(r=='max'&&d.pump&&(d.m>=d.max||Math.round(d.m)>=d.max)){stop(d,'max');toast('Penyiraman dihentikan: mencapai ambang batas ('+d.max+'%)')}}
 save();render()});
render();
