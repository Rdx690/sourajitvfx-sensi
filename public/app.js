const DEVICE_GROUPS = [
  {brand:'Apple',tier:'FLAGSHIP',models:[['iPhone 17 Pro Max',120,5],['iPhone 17 Pro',120,5],['iPhone 17',120,5],['iPhone 16 Pro Max',120,5],['iPhone 16 Pro',120,5],['iPhone 16',60,4],['iPhone 15 Pro Max',120,5],['iPhone 15 Pro',120,5],['iPhone 15',60,4],['iPhone 14 Pro',120,4],['iPhone 14',60,3],['iPhone 13 Pro',120,4],['iPhone 13',60,3],['iPhone 12',60,3],['iPhone 11',60,2]]},
  {brand:'Samsung',tier:'FLAGSHIP',models:[['Galaxy S25 Ultra',120,5],['Galaxy S25+',120,5],['Galaxy S25',120,5],['Galaxy S24 Ultra',120,5],['Galaxy S24 FE',120,4],['Galaxy S23 Ultra',120,5],['Galaxy Z Fold6',120,5],['Galaxy A56 5G',120,4],['Galaxy A55 5G',120,4],['Galaxy A35 5G',120,3],['Galaxy A25 5G',120,3],['Galaxy A15 5G',90,2],['Galaxy A05s',90,2],['Galaxy M55 5G',120,4],['Galaxy M35 5G',120,3]]},
  {brand:'OnePlus',tier:'FLAGSHIP',models:[['OnePlus 13',120,5],['OnePlus 13R',120,5],['OnePlus 12',120,5],['OnePlus 12R',120,5],['OnePlus 11',120,5],['OnePlus Nord 4',120,4],['OnePlus Nord CE4',120,4],['OnePlus Nord 3',120,4],['OnePlus Nord CE 3 Lite',120,3]]},
  {brand:'Xiaomi',tier:'PERFORMANCE',models:[['Xiaomi 15 Ultra',120,5],['Xiaomi 15',120,5],['Xiaomi 14T Pro',144,5],['Xiaomi 14',120,5],['Redmi Note 14 Pro+ 5G',120,4],['Redmi Note 14 Pro 5G',120,4],['Redmi Note 14 5G',120,3],['Redmi Note 13 Pro+ 5G',120,4],['Redmi Note 13 Pro 5G',120,4],['Redmi 13C',90,2],['Redmi 12',90,2]]},
  {brand:'POCO',tier:'PERFORMANCE',models:[['POCO F7 Ultra',120,5],['POCO F7 Pro',120,5],['POCO F7',120,4],['POCO X7 Pro',120,5],['POCO X7',120,4],['POCO X6 Pro',120,5],['POCO X6',120,4],['POCO M7 Pro 5G',120,3],['POCO M6 Pro',120,3]]},
  {brand:'Realme',tier:'PERFORMANCE',models:[['GT 7 Pro',120,5],['GT 6',120,5],['GT 6T',120,4],['GT Neo 6',120,5],['12 Pro+ 5G',120,4],['13 Pro+ 5G',120,4],['Narzo 70 Pro 5G',120,3],['Narzo 70x 5G',120,3],['C65 5G',120,2]]},
  {brand:'Google',tier:'FLAGSHIP',models:[['Pixel 10 Pro XL',120,5],['Pixel 10 Pro',120,5],['Pixel 9 Pro XL',120,5],['Pixel 9 Pro',120,5],['Pixel 9',120,4],['Pixel 8 Pro',120,4],['Pixel 8a',120,3],['Pixel 7a',90,3]]},
  {brand:'Vivo',tier:'PERFORMANCE',models:[['X200 Pro',120,5],['X200',120,5],['V50',120,4],['V40 Pro',120,4],['V40',120,4],['T4 Ultra',120,4],['T3 Pro',120,3],['T3x',120,3]]},
  {brand:'iQOO',tier:'PERFORMANCE',models:[['iQOO 13',144,5],['iQOO Neo 10',144,5],['iQOO Neo 9 Pro',144,5],['iQOO Z10',120,4],['iQOO Z9 Turbo',144,4],['iQOO Z9',120,3]]},
  {brand:'Motorola',tier:'PERFORMANCE',models:[['Edge 60 Pro',120,4],['Edge 50 Ultra',144,5],['Edge 50 Pro',144,4],['Edge 50 Fusion',144,3],['Moto G85 5G',120,3],['Moto G64 5G',120,3]]},
  {brand:'Nothing',tier:'PERFORMANCE',models:[['Phone (3)',120,5],['Phone (2)',120,4],['Phone (2a) Plus',120,4],['Phone (2a)',120,3]]},
  {brand:'OPPO',tier:'PERFORMANCE',models:[['Find X8 Pro',120,5],['Find X8',120,5],['Reno 13 Pro 5G',120,4],['Reno 13 5G',120,4],['Reno 12 Pro 5G',120,4],['A5 Pro 5G',120,3]]},
  {brand:'Infinix',tier:'GAMING',models:[['GT 30 Pro',144,4],['GT 20 Pro',144,4],['Note 50 Pro+',144,4],['Note 40 Pro 5G',120,3],['Hot 50 Pro+',120,3]]},
  {brand:'Tecno',tier:'GAMING',models:[['Camon 40 Pro 5G',144,4],['Camon 30 Pro 5G',144,4],['Pova 6 Pro 5G',120,3],['Pova 6 Neo',120,3]]}
];
const DEVICES = DEVICE_GROUPS.flatMap(group => group.models.map(([model,hz,tier]) => ({brand:group.brand,model,display:group.brand+' '+model,hz,tier}))).sort((a,b)=>a.display.localeCompare(b.display));
const GAME_PROFILES = {
  freefire:{name:'Free Fire',scale:200,fields:[['General','general'],['Red Dot','red-dot'],['2× Scope','2x'],['4× Scope','4x'],['AWM Scope','awm'],['Free Look','free-look']]},
  bgmi:{name:'BGMI',scale:400,fields:[['TPP No Scope','tpp'],['Red Dot / Holo','red-dot'],['2× Scope','2x'],['3× Scope','3x'],['4× Scope','4x'],['6× Scope','6x'],['8× Scope','8x']]},
  codm:{name:'COD Mobile',scale:300,fields:[['Standard Sensitivity','standard'],['ADS Sensitivity','ads'],['Tactical Scope','tactical'],['Sniper Scope','sniper'],['Gyroscope','gyro']]},
  universal:{name:'Universal FPS',scale:200,fields:[['Look Sensitivity','look'],['Aim / ADS','ads'],['2× Scope','2x'],['4× Scope','4x'],['Sniper Scope','sniper'],['Gyroscope','gyro']]}
};
const STYLE_MODS={balanced:0,rush:7,precision:-8};
const BASE_VALUES={general:174,'red-dot':168,'2x':158,'3x':154,'4x':146,'6x':128,'8x':112,awm:112,'free-look':170,tpp:174,standard:166,ads:158,tactical:148,sniper:112,gyro:176,look:170};
let selectedDevice=DEVICES.find(d=>d.display==='Apple iPhone 16 Pro') || DEVICES[0];
let selectedStyle='balanced';
let currentValues={};
let baseValues={};
const $=id=>document.getElementById(id);
const search=$('device-search'),results=$('device-results');
function scoreDevice(device){return Math.min(99,86+Math.max(0,device.tier-2)*3+(device.hz>=120?3:0));}
function renderDevice(){
  $('device-name').textContent=selectedDevice.display;
  $('device-refresh').innerHTML=`${selectedDevice.hz} <small>Hz</small>`;
  $('device-tier').textContent=selectedDevice.tier>=5?'FLAGSHIP':selectedDevice.tier===4?'PERFORMANCE':selectedDevice.tier===3?'BALANCED':'ENTRY';
  $('score-value').textContent=scoreDevice(selectedDevice);
  $('rail-refresh').textContent=`${selectedDevice.hz} HZ`;
}
function normalizedQuery(value){return value.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();}
function showResults(){
  const q=normalizedQuery(search.value);
  $('device-search').setAttribute('aria-expanded','true');
  const matches=(q?DEVICES.filter(d=>normalizedQuery(d.display).includes(q)):DEVICES).slice(0,8);
  results.innerHTML='';
  if(matches.length){
    matches.forEach((device,index)=>{
      const button=document.createElement('button');button.type='button';button.className='result-option';button.setAttribute('role','option');button.setAttribute('aria-selected',String(device.display===selectedDevice.display));button.dataset.index=String(index);
      button.innerHTML=`<span>${escapeHTML(device.display)}</span><small>${device.hz} Hz · ${device.tier>=5?'FLAGSHIP':device.tier===4?'PERFORMANCE':'BALANCED'}</small>`;
      button.addEventListener('click',()=>chooseDevice(device));results.append(button);
    });
  }else if(q){
    const no=document.createElement('div');no.className='no-results';no.textContent='No exact match. You can still generate a baseline for this phone.';results.append(no);
  }else{const no=document.createElement('div');no.className='no-results';no.textContent='Start typing a phone brand or model.';results.append(no);}
  results.classList.add('open');
  const exact=DEVICES.some(d=>normalizedQuery(d.display)===q);
  $('custom-device-row').hidden=!(q.length>2&&!exact);
  $('custom-query').textContent=search.value.trim().slice(0,32);
}
function hideResults(){results.classList.remove('open');$('device-search').setAttribute('aria-expanded','false');}
function chooseDevice(device){selectedDevice=device;renderDevice();generateSettings();hideResults();search.value='';$('custom-device-row').hidden=true;}
function useCustomDevice(){
  const name=search.value.trim();if(!name)return;
  let brand='Custom';let model=name;
  const knownBrands=['Apple','iPhone','Samsung','Galaxy','OnePlus','Xiaomi','Redmi','POCO','Poco','Realme','Google','Pixel','Vivo','iQOO','Motorola','Moto','Nothing','OPPO','Oppo','Infinix','Tecno'];
  const brandMatch=knownBrands.find(b=>name.toLowerCase().startsWith(b.toLowerCase()));
  if(brandMatch){brand=brandMatch;model=name.slice(brandMatch.length).trim()||name;}
  selectedDevice={brand,model,display:name,hz:90,tier:3,custom:true};renderDevice();generateSettings();hideResults();search.value='';$('custom-device-row').hidden=true;toast('Baseline created for your phone.');
}
function getProfile(){return GAME_PROFILES[$('game-select').value]||GAME_PROFILES.freefire;}
function makeRecommendation(device,gameKey,style){
  const profile=GAME_PROFILES[gameKey];const boost=(device.hz-60)/30;const tierAdjustment=(device.tier-3)*2;const styleAdjustment=STYLE_MODS[style]||0;
  const output={};
  profile.fields.forEach(([,key],index)=>{
    const base=BASE_VALUES[key]??160;
    const scopeAdjustment=index>3?-Math.floor((index-3)*1.4):0;
    const raw=base+Math.round(boost*1.35)+tierAdjustment+styleAdjustment+scopeAdjustment;
    output[key]=Math.max(15,Math.min(profile.scale,raw));
  });
  return output;
}
function renderSettings(){
  const profile=getProfile();$('profile-title').innerHTML=`${profile.name} <span>settings</span>`;
  const list=$('settings-list');list.innerHTML='';
  profile.fields.forEach(([label,key])=>{
    const value=currentValues[key];const row=document.createElement('div');row.className='setting-row';
    const meta=document.createElement('div');meta.className='setting-meta';
    const name=document.createElement('label');name.className='setting-name';name.textContent=label;name.htmlFor=`value-${key}`;
    const input=document.createElement('input');input.type='number';input.className='setting-input';input.id=`value-${key}`;input.min='0';input.max=String(profile.scale);input.step='1';input.inputMode='numeric';input.value=String(value);input.setAttribute('aria-label',`${label}, from 0 to ${profile.scale}`);
    const slider=document.createElement('input');slider.type='range';slider.className='range';slider.min='0';slider.max=String(profile.scale);slider.step='1';slider.value=String(value);slider.setAttribute('aria-label',`${label} slider`);slider.style.setProperty('--fill',`${value/profile.scale*100}%`);
    const scale=document.createElement('div');scale.className='scale-note';scale.innerHTML=`<span>0</span><span>MAX ${profile.scale}</span>`;
    input.addEventListener('input',()=>{let n=clampInt(input.value,profile.scale);currentValues[key]=n;slider.value=String(n);slider.style.setProperty('--fill',`${n/profile.scale*100}%`);});
    input.addEventListener('change',()=>{let n=clampInt(input.value,profile.scale);currentValues[key]=n;input.value=String(n);slider.value=String(n);slider.style.setProperty('--fill',`${n/profile.scale*100}%`);});
    slider.addEventListener('input',()=>{const n=Number(slider.value);currentValues[key]=n;input.value=String(n);slider.style.setProperty('--fill',`${n/profile.scale*100}%`);});
    meta.append(name,input);row.append(meta,slider,scale);list.append(row);
  });
}
function generateSettings(){const game=$('game-select').value;baseValues=makeRecommendation(selectedDevice,game,selectedStyle);currentValues={...baseValues};renderSettings();}
function clampInt(value,max){const n=Number(value);if(!Number.isFinite(n))return 0;return Math.max(0,Math.min(max,Math.round(n)));}
function updateStyle(style,button){selectedStyle=style;document.querySelectorAll('.style-option').forEach(b=>{b.classList.toggle('active',b===button);});$('rail-style').textContent=style.toUpperCase();generateSettings();}
function escapeHTML(text){return String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
let toastTimer;
function toast(message){const el=$('toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2200);}
function makeCopyText(){const profile=getProfile();return [`SOURAJITVFX SENSI · ${profile.name}`,`Device: ${selectedDevice.display} (${selectedDevice.hz} Hz)`,`Style: ${selectedStyle}`,`Starting recommendation — adjust in-game to your feel.`,...profile.fields.map(([label,key])=>`${label}: ${currentValues[key]}`)].join('\n');}
search.addEventListener('focus',showResults);search.addEventListener('input',showResults);search.addEventListener('keydown',event=>{if(event.key==='Escape'){hideResults();search.blur();}if(event.key==='Enter'){const first=results.querySelector('.result-option');if(first){first.click();}else if(! $('custom-device-row').hidden){useCustomDevice();}}if(event.key==='ArrowDown'){results.querySelector('.result-option')?.focus();}});
$('use-custom').addEventListener('click',useCustomDevice);
$('change-device').addEventListener('click',()=>{search.focus();search.select();});
document.addEventListener('click',event=>{if(!event.target.closest('.search-wrap')&&!event.target.closest('.custom-device-row'))hideResults();});
$('game-select').addEventListener('change',generateSettings);
document.querySelectorAll('.style-option').forEach(button=>button.addEventListener('click',()=>updateStyle(button.dataset.style,button)));
$('reset-settings').addEventListener('click',()=>{currentValues={...baseValues};renderSettings();toast('Recommendations restored.');});
$('copy-settings').addEventListener('click',async()=>{const text=makeCopyText();try{await navigator.clipboard.writeText(text);toast('Settings copied to clipboard.');}catch{const area=document.createElement('textarea');area.value=text;area.style.position='fixed';area.style.opacity='0';document.body.append(area);area.select();const success=document.execCommand('copy');area.remove();toast(success?'Settings copied to clipboard.':'Copy not available — select the values to copy.');}});
document.addEventListener('keydown',event=>{if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();search.focus();search.select();}});
$('year').textContent=String(new Date().getFullYear());
renderDevice();generateSettings();

// Persisted display theme; dark remains the default visual identity.
const themeButton = $('theme-toggle');
const storedTheme = (() => { try { return localStorage.getItem('sensi-theme'); } catch { return null; } })();
function applyTheme(theme) {
  const safeTheme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = safeTheme;
  document.documentElement.style.colorScheme = safeTheme;
  const light = safeTheme === 'light';
  themeButton.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
  themeButton.title = light ? 'Switch to dark theme' : 'Switch to light theme';
  themeButton.querySelector('.theme-icon').textContent = light ? '☾' : '☼';
  themeButton.querySelector('.theme-text').textContent = light ? 'DARK' : 'LIGHT';
  document.querySelector('meta[name="theme-color"]').content = light ? '#f4f5ef' : '#10110f';
}
applyTheme(storedTheme || 'dark');
themeButton.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('sensi-theme', next); } catch { /* theme still applies for this visit */ }
});

window.getSensitivitySnapshot = () => ({
  deviceName: selectedDevice.display,
  game: $('game-select').value,
  gameName: getProfile().name,
  style: selectedStyle,
  settings: { ...currentValues }
});
