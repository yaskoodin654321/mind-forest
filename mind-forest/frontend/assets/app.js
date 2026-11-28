'use strict';
/* =========================================================================
   解憂樹洞 V6 · 前端核心
   真實後端版：所有登入與資料均透過 /api 持久化；AI 由後端調用華為雲 MaaS。
   前端不儲存任何 API Key。
   ========================================================================= */

/* ---------- SECTION: icons ---------- */
const IC = {
  lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  unlock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
  send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>',
  compass:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
  leaf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
  dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
  undo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>',
  sliders:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="8" y2="8"/><circle cx="9" cy="8" r="2"/><line x1="4" x2="20" y1="16" y2="16"/><circle cx="15" cy="16" r="2"/></svg>',
  phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  pencil:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
  list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/></svg>',
  swap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 7 17 3 13 7"/><path d="M17 3v10"/><path d="m3 17 4 4 4-4"/><path d="M7 21V11"/></svg>',
  foot:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></svg>',
  users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"/><path d="M9 21V12h6v9"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
  gauge:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>',
  archive:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V8"/><path d="M10 12h4"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
  eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>'
};
function icon(name, size){ return '<span class="ui-ic" style="display:inline-flex;width:'+(size||14)+'px;height:'+(size||14)+'px;flex-shrink:0">'+IC[name]+'</span>'; }

/* ---------- SECTION: utils & api ---------- */
const $ = id => document.getElementById(id);
function esc(s){
  if(s===null||s===undefined) return '';
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');
}
function dateStamp(){ const d=new Date(); return d.getFullYear()+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+String(d.getDate()).padStart(2,'0'); }
function toast(msg, type, actLabel, actFn){
  const root=$('toast-root'); const el=document.createElement('div');
  el.className='toast'+(type==='error'?' err':type==='info'?' info':'');
  const sp=document.createElement('span'); sp.textContent=msg; sp.style.lineHeight='1.6'; el.appendChild(sp);
  if(actLabel&&actFn){ const b=document.createElement('button'); b.type='button'; b.textContent=actLabel;
    b.addEventListener('click',()=>{actFn();el.remove();}); el.appendChild(b); }
  root.appendChild(el);
  setTimeout(()=>{ el.style.opacity='0'; el.style.transform='translateY(6px)'; setTimeout(()=>el.remove(),280); }, actLabel?5200:3400);
}

const API_BASE = '';  // 同源部署；前後端分離時改後端位址
let session = null;
let firebaseAuth = null;
let firebaseUser = null;
let desiredRole = 'student';

async function authToken(){
  if(!firebaseUser) return '';
  try{ return await firebaseUser.getIdToken(); }catch(e){ return ''; }
}

async function api(path, opts={}){
  const headers = {'Content-Type':'application/json', ...(opts.headers||{})};
  const token = await authToken();
  if(token) headers['Authorization'] = 'Bearer '+token;
  let res;
  try{
    res = await fetch(API_BASE+path, {method:opts.method||'GET', headers, body:opts.body?JSON.stringify(opts.body):undefined});
  }catch(e){
    throw new Error('無法連線後端服務，請確認後端已啟動');
  }
  let data = null;
  try{ data = await res.json(); }catch(e){}
  if(res.status===401 && session){
    session=null;
    if(firebaseAuth) await firebaseAuth.signOut().catch(()=>{});
    showGate(); toast('登入已過期，請重新登入','info');
    throw new Error((data&&data.detail)||'登入已過期');
  }
  if(!res.ok) throw new Error((data&&data.detail)||('請求失敗（'+res.status+'）'));
  return data;
}

/* ---------- SECTION: state ---------- */
const CRISIS_WORDS=['自殺','自杀','不想活','割腕','跳樓','跳楼','傷害自己','伤害自己','結束生命','结束生命','去死','活不下去','自殘','自残','輕生','轻生','毀滅自己','毁灭自己','了結自己','了结自己','想死','死了算了','不如死','活著沒意義','活着没意义','活著沒意思','活着没意思','遺書','遗书','上吊','跳河','跳海','自盡','自尽','尋死','寻死','一了百了','結束痛苦','结束痛苦','吃藥自殺','吃药自杀'];
const CRISIS_WORDS_EN=['suicide','kill myself','killing myself','end my life','self-harm','self harm','cut myself','want to die','better off dead','end it all'];
function detectCrisis(text){
  if(!text)return false;
  const t=String(text).replace(/[\s\u3000\u200b-\u200f\ufeff]+/g,'').toLowerCase();
  if(CRISIS_WORDS.some(k=>t.includes(k)))return true;
  const low=String(text).toLowerCase();
  return CRISIS_WORDS_EN.some(k=>low.includes(k));
}
const CATS=[
  {name:'學業考試',cls:'cat-acad',icon:'book'},{name:'人際壓力',cls:'cat-soc',icon:'users'},
  {name:'家庭期望',cls:'cat-fam',icon:'home'},{name:'自我懷疑',cls:'cat-self',icon:'search'},
  {name:'說不清',cls:'cat-other',icon:'compass'}
];
function catIcon(name,size){ const c=CATS.find(x=>x.name===name); return icon(c?c.icon:'leaf',size||13); }
let stuRegMode=false;
let cardsCache=[];
let cardsError='';
let cardFilter='all';
let lettersCache=[];
let lettersError='';
let cFilter='all', cTraveler='all', cLetterId=null, cMobileDetail=false;
let pendingWithdraw=null, withdrawTimer=null;
const HELP_OPTIONS=['只需要靜靜傾聽與文字回應','想預約線下面談','需要緩解學業壓力的建議','希望陪我一起想辦法'];
let shareTarget=null, shareLv='lv1', helpPref=HELP_OPTIONS[0], shareInit=null;
function parseHelpPreference(value){
  const raw=String(value||'').trim();
  const base=HELP_OPTIONS.find(h=>raw===h||raw.startsWith(h+' · '))||'';
  return {help:base||HELP_OPTIONS[0],note:base?raw.slice(base.length).replace(/^\s*·\s*/,''):raw};
}
let crisisDraft=null;
let breathTimer=null;
let breathReturnFocus=null;
let cbt=null;
let healthInfo=null;
let authBusy=false;

function freshCbt(){ return {category:'',preStress:5,postStress:5,step:0,initialThought:'',biasType:'',biasExplain:'',evidenceText:'',perspectiveText:'',messages:[],savedCardId:null,microChecked:false,lastQuickReplies:[],microActionOptions:[],selectedAction:'',readyForStep4:false}; }

/* ---------- SECTION: gate & auth ---------- */
function setGateStatus(message, kind){
  const el=$('gate-status'); if(!el)return;
  el.textContent=message||'';
  el.className='gate-status'+(message?'':' hidden')+(kind?' '+kind:'');
}
function setAuthBusy(busy){
  authBusy=busy;
  document.querySelectorAll('[data-auth-action]').forEach(el=>{
    el.disabled=busy;
    el.setAttribute('aria-busy',busy?'true':'false');
  });
}
function clearGateSecrets(){
  ['gate-stu-pwd','gate-cns-pwd'].forEach(id=>{const el=$(id);if(el)el.value='';});
}
function showGate(){
  setAuthBusy(false);
  clearGateSecrets();
  setGateStatus('');
  const panel=$('stu-email-panel');
  if(panel) panel.classList.add('hidden');
  const toggle=$('email-toggle');
  if(toggle){ toggle.textContent='已有郵箱帳號／想跨裝置保存？'; toggle.setAttribute('aria-expanded','false'); }
  stuRegMode=false;
  if($('stu-reg-toggle')) $('stu-reg-toggle').textContent='註冊新帳號';
  if($('stu-email-submit')) $('stu-email-submit').textContent='登入學生端';
  $('view-app').classList.add('hidden');
  $('view-gate').classList.remove('hidden');
  document.title='解憂樹洞';
  window.scrollTo({top:0});
}
function enterApp(acct){
  session=acct;
  setAuthBusy(false); setGateStatus('');
  $('view-gate').classList.add('hidden');
  $('view-app').classList.remove('hidden');
  $('header-user').textContent=session.displayName;
  $('header-context').textContent=session.role==='student'?'學生 · 私密樹洞':'輔導員 · 授權看板';
  if($('rail-user-name'))$('rail-user-name').textContent=session.displayName;
  if($('rail-user-role'))$('rail-user-role').textContent=session.role==='student'?'學生 · 私密樹洞':'輔導員 · 授權看板';
  if($('rail-card-count')){$('rail-card-count').textContent='0';$('rail-card-count').classList.remove('alert');}
  if($('rail-shared-count'))$('rail-shared-count').textContent='0';
  if($('rail-reply-count'))$('rail-reply-count').textContent='0';
  $('view-app').classList.toggle('counselor-mode',session.role!=='student');
  const bar=$('header-bar');
  if(session.role==='student'){
    bar.classList.remove('wrap-c'); bar.classList.add('wrap-s');
    $('view-student').classList.remove('hidden');
    $('view-counselor').classList.add('hidden');
    $('bottom-nav').classList.remove('hidden');
    cbt=freshCbt(); renderCats(); renderDemoThoughts();
    $('entry-date').textContent=dateStamp();
    switchStuTab('room'); resetToEntry(); restoreDraft();
    restoreChatState();
    loadCards(); renderPinBanner();
  }else{
    bar.classList.remove('wrap-s'); bar.classList.add('wrap-c');
    $('view-counselor').classList.remove('hidden');
    $('view-student').classList.add('hidden');
    $('bottom-nav').classList.add('hidden');
    document.title='共感看板 · 解憂樹洞';
    cMobileDetail=false; cTraveler='all'; cFilter='all'; cLetterId=null;
    loadLetters();
  }
  window.scrollTo({top:0});
}
function initFirebase(){
  if(!window.firebase || !window.MF_FIREBASE_CONFIG){
    setAuthBusy(false);
    setGateStatus('Firebase SDK 未載入。請確認 /assets/vendor/ 內的 SDK 檔案存在，然後重新整理。','error');
    return false;
  }
  if(!firebase.apps.length) firebase.initializeApp(window.MF_FIREBASE_CONFIG);
  firebaseAuth=firebase.auth();
  firebaseAuth.onAuthStateChanged(async user=>{
    firebaseUser=user;
    if(!user){
      setAuthBusy(false); setGateStatus('');
      session=null; cardsCache=[]; lettersCache=[]; showGate();
      return;
    }
    setAuthBusy(true);
    setGateStatus('正在同步你的卡片冊…');
    try{
      const acct=await api('/api/me');
      if(desiredRole==='counselor' && acct.role!=='counselor'){
        setAuthBusy(false);
        setGateStatus('這個帳號不是輔導員。請聯絡管理員開通，或改用學生入口。','error');
        await firebaseAuth.signOut();
        return;
      }
      enterApp(acct);
      if(acct.storageWarning) toast(acct.storageWarning,'info');
    }catch(e){
      setAuthBusy(false);
      setGateStatus(e.message||'登入後載入失敗，請重試。','error');
      toast(e.message||'登入後載入失敗','error');
    }
  });
  return true;
}

function firebaseError(e){
  const code=(e&&e.code)||'';
  const map={
    'auth/operation-not-allowed':'這個登入方式尚未在 Firebase 啟用',
    'auth/unauthorized-domain':'目前網域未加入 Firebase Authorized domains',
    'auth/invalid-email':'電子郵箱格式不正確',
    'auth/weak-password':'密碼至少 6 位',
    'auth/email-already-in-use':'這個郵箱已註冊，請直接登入',
    'auth/wrong-password':'密碼不正確',
    'auth/invalid-credential':'郵箱或密碼不正確',
    'auth/user-not-found':'找不到這個帳號',
    'auth/credential-already-in-use':'這個郵箱已綁定其他帳號',
    'auth/provider-already-linked':'這個帳號已綁定郵箱',
    'auth/too-many-requests':'嘗試次數過多，請稍後再試',
    'auth/user-disabled':'這個帳號已停用，請聯絡管理員',
    'auth/missing-email':'請先填寫郵箱',
    'auth/requires-recent-login':'為了安全，請重新登入後再試',
    'auth/network-request-failed':'無法連線 Firebase，請檢查網路'
  };
  return map[code]||(e&&e.message)||'Firebase 登入失敗';
}

async function anonEnter(){
  if(authBusy) return;
  if(!firebaseAuth){ setGateStatus('Firebase 尚未載入，請重新整理。','error'); return; }
  setAuthBusy(true);
  setGateStatus('正在建立你的匿名樹洞…');
  try{
    desiredRole='student';
    await firebaseAuth.signInAnonymously();
  }catch(e){
    setAuthBusy(false);
    const msg=firebaseError(e);
    setGateStatus(msg,'error');
    toast(msg,'error');
  }
}
async function passLogin(){
  toast('已改用 Firebase 匿名登入；請按「匿名進入」','info');
}
async function resetPassword(){
  const email=($('gate-stu-email')&&$('gate-stu-email').value.trim())||'';
  if(!email){ setGateStatus('請先填寫郵箱，再按「忘記密碼」。','error'); $('gate-stu-email').focus(); return; }
  if(!firebaseAuth){ setGateStatus('Firebase 尚未載入，請重新整理。','error'); return; }
  setGateStatus('正在寄出重設連結…');
  try{
    await firebaseAuth.sendPasswordResetEmail(email);
    setGateStatus('重設連結已寄到 '+email+'，請檢查收件匣與垃圾郵件。');
  }catch(e){
    setGateStatus(firebaseError(e),'error');
  }
}
async function stuEmailAuth(){
  if(authBusy) return;
  const email=$('gate-stu-email').value.trim();
  const password=$('gate-stu-pwd').value;
  if(!email||!password){ setGateStatus('請填郵箱與密碼。','error'); return; }
  if(!firebaseAuth){ setGateStatus('Firebase 尚未載入，請重新整理。','error'); return; }
  setAuthBusy(true);
  setGateStatus(stuRegMode?'正在建立帳號…':'正在登入…');
  try{
    desiredRole='student';
    if(stuRegMode) await firebaseAuth.createUserWithEmailAndPassword(email,password);
    else await firebaseAuth.signInWithEmailAndPassword(email,password);
  }catch(e){
    setAuthBusy(false);
    const msg=firebaseError(e);
    setGateStatus(msg,'error');
    toast(msg,'error');
  }
}
async function cnsAuth(){
  if(authBusy) return;
  const email=$('gate-cns-email').value.trim();
  const password=$('gate-cns-pwd').value;
  if(!email||!password){ setGateStatus('請填輔導員郵箱與密碼。','error'); return; }
  if(!firebaseAuth){ setGateStatus('Firebase 尚未載入，請重新整理。','error'); return; }
  setAuthBusy(true);
  setGateStatus('正在驗證輔導員身分…');
  try{
    desiredRole='counselor';
    await firebaseAuth.signInWithEmailAndPassword(email,password);
  }catch(e){
    desiredRole='student';
    setAuthBusy(false);
    const msg=firebaseError(e);
    setGateStatus(msg,'error');
    toast(msg,'error');
  }
}
async function demoLogin(role){
  if(role==='student'){ await anonEnter(); return; }
  toast('演示輔導員請用 Firebase Console 建立的輔導員帳號登入','info');
}
async function logout(){
  try{ if(firebaseAuth) await firebaseAuth.signOut(); }catch(e){}
  session=null; cardsCache=[]; lettersCache=[]; closeModal(); showGate();
  clearGateSecrets();
  setGateStatus('已登出。要跨裝置保存卡片，請先綁定郵箱。','');
  toast('已安全登出並隔離目前會話','info');
}
function renderPinBanner(){
  const box=$('student-pin-banner');
  if(session&&session.role==='student'&&!session.hasEmail){
    box.innerHTML='<div class="pin-banner"><span>目前是匿名帳號，換裝置將無法找回卡片冊。</span><button type="button" class="btn btn-sm btn-quiet" data-act="open-bind">綁定郵箱</button></div>';
  }else box.innerHTML='';
}

/* ---------- SECTION: student room ---------- */
function tensionWord(n){ n=Number(n);
  if(n<=2)return{w:'平靜',c:'pine-t'}; if(n<=4)return{w:'微瀾',c:'pine-t'};
  if(n<=6)return{w:'緊繃',c:'sub'}; if(n<=8)return{w:'沉重',c:'clay-t'}; return{w:'過載',c:'crimson-t'}; }
function updatePre(v){ cbt.preStress=Number(v); const t=tensionWord(v);
  $('pre-word').textContent=t.w; $('pre-word').className='serif md medium '+t.c; $('pre-num').textContent=v; }
function updatePost(v){ cbt.postStress=Number(v); const t=tensionWord(v);
  $('post-word').textContent=t.w; $('post-word').className='serif md medium '+t.c; $('post-num').textContent=v;
  const diff=cbt.preStress-Number(v); const el=$('delta-text');
  if(diff>0){ el.textContent=cbt.preStress+' → '+v+'（緩解 '+diff+' 分）'; el.className='delta-line pine-t'; }
  else if(diff===0){ el.textContent=cbt.preStress+' → '+v+'（維持平穩）'; el.className='delta-line sub'; }
  else{ el.textContent=cbt.preStress+' → '+v+'（仍感沉重，可考慮授權尋求陪伴）'; el.className='delta-line clay-t'; } }
function renderCats(){
  $('cat-line').innerHTML=CATS.map(c=>
    '<button type="button" class="cat-btn '+c.cls+(cbt.category===c.name?' on':'')+'" data-act="pick-cat" data-cat="'+esc(c.name)+'" aria-pressed="'+(cbt.category===c.name?'true':'false')+'"><span class="cat-ic">'+icon(c.icon,14)+'</span><span class="cat-label">'+esc(c.name)+'</span></button>').join('');
}
const DEMO_THOUGHTS=[
  {cat:'學業考試',stress:8,text:'這次模擬考又考砸了，我肯定考不上理想大學，感覺整個人生都徹底完了。',label:'這次考砸了，我肯定考不上……'},
  {cat:'人際壓力',stress:7,text:'同學今天已讀不回我的訊息，他們一定是在背後討厭我、故意排擠我。',label:'同學已讀不回，一定在排擠我……'},
  {cat:'自我懷疑',stress:8,text:'我應該每次測驗都拿滿分，只要錯了一題就代表我完全失敗、很沒用。',label:'錯一題就代表我完全失敗……'}
];
function renderDemoThoughts(){
  $('demo-thoughts').innerHTML=DEMO_THOUGHTS.map((d,i)=>
    '<button type="button" class="demo-thought" data-act="fill-demo" data-idx="'+i+'"><span class="no">0'+(i+1)+'</span><span class="tx">'+esc(d.label)+'</span></button>').join('');
}
function draftStorageKey(){
  return 'mf_draft_v2:'+((session&&(session.anonId||session.id))||'guest');
}
let draftTimer=null;
function saveDraft(){
  if(!session||!cbt||!$('thought-input'))return;
  const text=$('thought-input').value;
  try{
    if(!text.trim()){
      localStorage.removeItem(draftStorageKey());
      if($('draft-status'))$('draft-status').textContent='自動保存';
      return;
    }
    localStorage.setItem(draftStorageKey(),JSON.stringify({
      text,
      cat:cbt.category,
      pre:Number($('pre-slider').value||cbt.preStress||5),
      ts:Date.now()
    }));
    if($('draft-status'))$('draft-status').textContent='已保存';
  }catch(e){}
}
function scheduleSaveDraft(){
  if(draftTimer)clearTimeout(draftTimer);
  draftTimer=setTimeout(saveDraft,350);
}
function restoreDraft(){
  if(!session)return;
  try{
    const raw=localStorage.getItem(draftStorageKey());
    if(!raw)return;
    const d=JSON.parse(raw);
    if(!d||typeof d.text!=='string'||!d.text.trim())return;
    $('thought-input').value=d.text;
    if(CATS.some(c=>c.name===d.cat))cbt.category=d.cat;
    const pre=Number(d.pre);
    if(pre>=1&&pre<=10){ $('pre-slider').value=pre; updatePre(pre); }
    renderCats();
    if($('draft-status'))$('draft-status').textContent='已恢復草稿';
  }catch(e){}
}
function clearDraft(){
  if(draftTimer){clearTimeout(draftTimer);draftTimer=null;}
  try{localStorage.removeItem(draftStorageKey())}catch(e){}
  if($('draft-status'))$('draft-status').textContent='自動保存';
}
function chatStorageKey(){
  return 'mf_chat_v1:'+((session&&(session.anonId||session.id))||'guest');
}
function saveChatState(){
  if(!session||!cbt||!cbt.sessionId||!Array.isArray(cbt.messages)||cbt.messages.length<2)return;
  try{
    localStorage.setItem(chatStorageKey(),JSON.stringify({
      v:1,ts:Date.now(),sessionId:cbt.sessionId,step:cbt.step,category:cbt.category,
      preStress:cbt.preStress,postStress:cbt.postStress,initialThought:cbt.initialThought,
      biasType:cbt.biasType,biasExplain:cbt.biasExplain,evidenceText:cbt.evidenceText,
      perspectiveText:cbt.perspectiveText,messages:cbt.messages,
      lastQuickReplies:cbt.lastQuickReplies||[],microActionOptions:cbt.microActionOptions||[],
      selectedAction:cbt.selectedAction||'',customAction:$('custom-action')?$('custom-action').value:'',
      readyForStep4:!!cbt.readyForStep4,fallback:!!cbt.fallback,fallbackNotice:cbt.fallbackNotice||''
    }));
  }catch(e){}
}
function clearChatState(){
  try{localStorage.removeItem(chatStorageKey())}catch(e){}
}
function restoreChatState(){
  if(!session)return false;
  try{
    const raw=localStorage.getItem(chatStorageKey()); if(!raw)return false;
    const c=JSON.parse(raw);
    if(!c||!c.sessionId||!Array.isArray(c.messages)||c.messages.length<2)return false;
    if(c.ts&&Date.now()-Number(c.ts)>7*24*60*60*1000){ clearChatState(); return false; }
    cbt={...freshCbt(),sessionId:c.sessionId,step:Number(c.step)||1,category:c.category||'說不清',
      preStress:Number(c.preStress)||5,postStress:Number(c.postStress)||Number(c.preStress)||5,
      initialThought:c.initialThought||'',biasType:c.biasType||'',biasExplain:c.biasExplain||'',
      evidenceText:c.evidenceText||'',perspectiveText:c.perspectiveText||'',
      messages:c.messages.filter(m=>m&&typeof m.text==='string'),
      lastQuickReplies:Array.isArray(c.lastQuickReplies)?c.lastQuickReplies:[],
      microActionOptions:Array.isArray(c.microActionOptions)?c.microActionOptions:[],
      selectedAction:c.selectedAction||'',readyForStep4:!!c.readyForStep4,
      fallback:!!c.fallback,fallbackNotice:c.fallbackNotice||''};
    showStage('chat');
    $('chat-cat').textContent=cbt.category;
    $('chat-tension').textContent=cbt.preStress+' / 10';
    if($('resume-note'))$('resume-note').classList.remove('hidden');
    if(cbt.readyForStep4){
      renderStepbar(4); renderMessages();
      const lastAi=[...cbt.messages].reverse().find(m=>m.role==='ai');
      if(lastAi)announceChat(lastAi.text);
      $('chat-input-panel').classList.add('hidden');
      const post=cbt.postStress||cbt.preStress;
      $('post-slider').value=post; updatePost(post);
      $('custom-action').value=c.customAction||'';
      renderMicroActions(cbt.microActionOptions.length?cbt.microActionOptions:['先起身倒一杯溫水，做三次緩慢呼吸。'],cbt.selectedAction);
      $('wrapup-panel').classList.remove('hidden');
    }else{
      renderStepbar(Math.min(cbt.step+1,4)); renderMessages();
      const lastAi=[...cbt.messages].reverse().find(m=>m.role==='ai');
      if(lastAi)announceChat(lastAi.text);
      $('chat-input-panel').classList.remove('hidden');
      $('wrapup-panel').classList.add('hidden');
      renderQuick(cbt.lastQuickReplies);
    }
    if(cbt.fallback)markAiFallback({fallback:true,notice:cbt.fallbackNotice});
    else markAiFallback({engine:'restored',fallback:false});
    toast('已恢復上次的拆解進度','info');
    return true;
  }catch(e){ return false; }
}
function showStage(name){ ['entry','chat','card'].forEach(s=>$('stage-'+s).classList.toggle('hidden',s!==name)); }
function resetToEntry(keepDraft){
  const draft=keepDraft&&cbt?cbt.initialThought:'';
  cbt=freshCbt();
  $('thought-input').value=draft||'';
  $('pre-slider').value=5; updatePre(5);
  if($('resume-note'))$('resume-note').classList.add('hidden');
  renderCats(); showStage('entry');
  window.scrollTo({top:0,behavior:'smooth'});
}
const STEPS=['01 寫下','02 事實','03 角度','04 行動'];
const GUIDE_DECKS={
  1:{title:'事實偵探',icon:'search',cards:[
    {icon:'eye',title:'鏡頭看到',hint:'具體畫面',text:'我當時看到或聽到的具體畫面是……'},
    {icon:'clock',title:'時間地點',hint:'何時、何地',text:'事情發生的時間、地點是……'},
    {icon:'list',title:'拿掉絕對詞',hint:'留下事實',text:'如果把「一定」這類字先拿掉，剩下的事實是……'}
  ]},
  2:{title:'換個視角',icon:'compass',cards:[
    {icon:'users',title:'朋友的眼睛',hint:'他會注意到',text:'如果是我最好的朋友遇到這件事，他可能會注意到……'},
    {icon:'clock',title:'一年後的我',hint:'回頭看',text:'一年後回頭看，我可能會發現……'},
    {icon:'search',title:'旁觀者',hint:'不認識的人',text:'如果是一個不認識的旁觀者，他會看到……'}
  ]}
};
function renderStepbar(active){
  $('step-line').innerHTML=STEPS.map((s,i)=>{
    const n=i+1; const cls=n<active?'done':n===active?'on':'';
    return '<div class="step '+cls+'" role="listitem"'+(n===active?' aria-current="step"':'')+'><span>'+s+'</span></div>';
  }).join('');
}
function announceChat(text){
  const el=$('chat-announcer'); if(!el)return;
  el.textContent='';
  setTimeout(()=>{ el.textContent=String(text||'').slice(0,400); },30);
}
function renderMessages(){
  $('msg-flow').innerHTML=cbt.messages.map((m,idx)=>{
    if(m.role==='student'){
      return '<div class="msg-me reveal"><span class="who">'+(idx===0?'記下的原念頭':'我的回應')+'</span><p>'+esc(m.text)+'</p></div>';
    }
    const note=m.biasType?'<div class="bias-note"><span class="bt">'+icon('compass',13)+'<span>一個可能的思考慣性 · '+esc(m.biasType)+'</span></span>'+(m.biasExplain?'<span class="be">'+esc(m.biasExplain)+'</span>':'')+'<span class="disclaimer">這只是一個待驗證的假設，不是診斷。</span></div>':'';
    return '<div class="msg-ai reveal"><span class="ai-avatar">'+icon('leaf',12)+'</span><p>'+esc(m.text)+'</p>'+note+'</div>';
  }).join('');
}
function appendTyping(){
  const el=document.createElement('div'); el.id='typing'; el.className='typing';
  el.innerHTML='<span class="bdot"></span><span class="bdot"></span><span class="bdot"></span><span class="serif" style="margin-left:4px">正在傾聽與整理提問……</span>';
  $('msg-flow').appendChild(el); el.scrollIntoView({behavior:'smooth',block:'end'});
}
function removeTyping(){ const el=$('typing'); if(el)el.remove(); }
function renderQuick(list){
  const area=$('quick-area');
  if(cbt&&Array.isArray(list))cbt.lastQuickReplies=list.slice();
  const stage=cbt?cbt.step:0; const deck=GUIDE_DECKS[stage];
  let html='';
  if(deck){
    html+='<div class="guide-head">'+icon(deck.icon,13)+'<span>'+deck.title+'</span><span class="guide-sub">點一張，帶入句子起頭</span></div>'+
      '<div class="guide-grid">'+deck.cards.map(c=>
        '<button type="button" class="guide-card" data-act="guide" data-text="'+esc(c.text)+'">'+
          '<span class="guide-ic">'+icon(c.icon,14)+'</span>'+
          '<span class="guide-copy"><b>'+esc(c.title)+'</b><span>'+esc(c.hint)+'</span></span>'+
        '</button>').join('')+'</div>';
  }
  if(list&&list.length){
    html+='<div class="quick-label">'+(deck?'或選一句 AI 起頭：':'點一句帶入，再改成自己的話：')+'</div>'+
      list.map(t=>'<button type="button" class="quick-chip" data-act="quick" data-text="'+esc(t)+'">'+esc(t)+'</button>').join('');
  }
  area.innerHTML=html;
}
function renderMicroActions(opts,selected){
  const icons=['foot','heart','arrow']; selected=selected||'';
  $('micro-chips').innerHTML='<div class="action-deck">'+opts.map((o,i)=>{
    const on=o===selected;
    return '<button type="button" class="action-card'+(on?' on':'')+'" data-act="pick-micro" data-text="'+esc(o)+'" aria-pressed="'+(on?'true':'false')+'">'+
      '<span class="action-top"><span class="action-no">0'+(i+1)+'</span><span class="action-ic">'+icon(icons[i%icons.length],13)+'</span></span>'+
      '<span class="action-text">'+esc(o)+'</span>'+
      '<span class="action-foot">'+icon('clock',10)+'<span>5 分鐘內</span></span>'+
    '</button>';
  }).join('')+'</div>';
}
function markAiFallback(res){
  const el=$('ai-fallback-banner'); if(!el)return;
  if(res&&res.fallback){
    const msg=res.notice||'AI 服務暫時無法連線，已切換到本機固定 CBT 引導模式。';
    el.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>'+
      '<div><b>本機引導模式</b><span>'+esc(msg)+'</span><span>這輪不是即時模型回覆，流程仍是固定 CBT 四步。</span></div>';
    el.classList.remove('hidden');
  }else if(res&&res.engine&&!res.fallback){
    el.classList.add('hidden'); el.innerHTML='';
  }
}
async function startCbt(){
  const thought=$('thought-input').value.trim();
  if(!thought){ toast('請先在日記紙上寫下困擾你的念頭','info'); $('thought-input').focus(); return; }
  if(detectCrisis(thought)){ openCrisis(thought,'entry'); return; }
  clearChatState();
  const pre=Number($('pre-slider').value||5);
  cbt={...freshCbt(),category:cbt.category||'說不清',preStress:pre,postStress:pre,step:1,initialThought:thought,messages:[{role:'student',text:thought}]};
  showStage('chat');
  if($('resume-note'))$('resume-note').classList.add('hidden');
  $('chat-input-panel').classList.remove('hidden');
  $('wrapup-panel').classList.add('hidden');
  $('chat-cat').textContent=cbt.category;
  $('chat-tension').textContent=pre+' / 10';
  renderStepbar(1); renderMessages(); appendTyping();
  let res;
  try{
    res=await api('/api/cbt/start',{method:'POST',body:{category:cbt.category,initialThought:thought,preStress:pre}});
  }catch(e){ removeTyping(); toast(e.message,'error'); resetToEntry(true); return; }
  removeTyping();
  if(res.crisis){ openCrisis(thought,'entry'); return; }
  if(!res.sessionId){ toast('AI 未建立引導階段，請重試','error'); resetToEntry(true); return; }
  markAiFallback(res);
  clearDraft();
  cbt.sessionId=res.sessionId;
  cbt.fallback=!!res.fallback; cbt.fallbackNotice=res.notice||'';
  cbt.biasType=res.biasType||'認知盲點'; cbt.biasExplain=res.biasExplain||'';
  cbt.messages.push({role:'ai',biasType:cbt.biasType,biasExplain:cbt.biasExplain,text:res.reply});
  renderStepbar(2); renderMessages(); announceChat(res.reply); renderQuick(res.quickReplies); saveChatState();
}
async function submitChat(text){
  const input=$('chat-input'); const btn=$('chat-send');
  const t=(text!==undefined?text:input.value).trim();
  if(!t||btn.disabled||!cbt||cbt.step<1||!cbt.sessionId)return;
  if(detectCrisis(t)){ input.value=''; openCrisis(t,'chat'); return; }
  if($('resume-note'))$('resume-note').classList.add('hidden');
  const lastQuick=Array.isArray(cbt.lastQuickReplies)?cbt.lastQuickReplies.slice():[];
  input.value=''; btn.disabled=true; renderQuick([]);
  if(cbt.step===1)cbt.evidenceText=t;
  if(cbt.step===2)cbt.perspectiveText=t;
  cbt.messages.push({role:'student',text:t});
  renderMessages(); appendTyping();
  const previous=cbt.step, next=cbt.step+1; cbt.step=next;
  let res;
  try{
    res=await api('/api/cbt/step',{method:'POST',body:{sessionId:cbt.sessionId,userInput:t}});
  }catch(e){
    removeTyping(); btn.disabled=false; toast(e.message,'error');
    cbt.messages.pop();
    cbt.step=previous; renderStepbar(Math.min(previous+1,4)); renderMessages(); renderQuick(lastQuick);
    return;
  }
  removeTyping(); btn.disabled=false;
  if(res.crisis){ openCrisis(t,'chat'); return; }
  markAiFallback(res);
  cbt.fallback=!!res.fallback; cbt.fallbackNotice=res.notice||'';
  if(res.notice&&!res.fallback) toast(res.notice,'info');
  cbt.step=res.step||next;
  cbt.messages.push({role:'ai',text:res.reply});
  renderMessages(); announceChat(res.reply);
  if(res.readyForStep4){
    renderStepbar(4);
    $('chat-input-panel').classList.add('hidden');
    const suggested=cbt.preStress;
    $('post-slider').value=suggested; updatePost(suggested);
    const opts=res.microActionOptions||['倒一杯溫水，靜靜做三次深呼吸'];
    cbt.microActionOptions=opts; cbt.selectedAction=''; cbt.readyForStep4=true;
    $('custom-action').value='';
    renderMicroActions(opts,'');
    $('wrapup-panel').classList.remove('hidden');
    saveChatState();
    $('wrapup-panel').scrollIntoView({behavior:'smooth',block:'start'});
  }else{
    renderStepbar(Math.min(cbt.step+1,4));
    renderQuick(res.quickReplies);
    saveChatState();
  }
}
async function makeCard(){
  const action=$('custom-action').value.trim();
  if(!action){ toast('先選一張小行動卡，或自己寫一件做得到的事','info'); $('custom-action').focus(); return; }
  cbt.postStress=Number($('post-slider').value||cbt.preStress);
  cbt.microChecked=false;
  const content={
    original:cbt.initialThought,
    evidence:cbt.evidenceText||'雖然眼前有壓力，但過往的努力與客觀事實依然存在。',
    perspective:cbt.perspectiveText||'這只是一段過渡中的挑戰，不代表我的全部價值，我可以一步一步調整。',
    action:action
  };
  try{
    const rec=await api('/api/cards',{method:'POST',body:{
      id:cbt.savedCardId||undefined,category:cbt.category,biasType:cbt.biasType,
      preStress:cbt.preStress,postStress:cbt.postStress,card:content,transcript:cbt.messages}});
    if(rec.crisis){ openCrisis(content.original,'chat'); return; }
    cbt.savedCardId=rec.id;
    clearChatState();
    await loadCards();
    showStage('card');
    renderPostcardStage(true);
    window.scrollTo({top:0,behavior:'smooth'});
  }catch(e){ toast(e.message,'error'); }
}
function editedCardContent(){
  return {original:$('edit-original').value.trim(),evidence:$('edit-evidence').value.trim(),perspective:$('edit-perspective').value.trim(),action:$('edit-action').value.trim()};
}
async function saveEditedCard(silent){
  if(!cbt||!cbt.savedCardId)return;
  try{
    await api('/api/cards',{method:'POST',body:{
      id:cbt.savedCardId,category:cbt.category,biasType:cbt.biasType,
      preStress:cbt.preStress,postStress:cbt.postStress,card:editedCardContent(),transcript:cbt.messages}});
    await loadCards();
    if(!silent)toast('已更新並收進「我的卡片冊」');
  }catch(e){ toast(e.message,'error'); }
}
function renderPostcardStage(anim){
  const rec=cardsCache.find(c=>c.id===cbt.savedCardId);
  const card=rec?rec.card:{original:cbt.initialThought,evidence:cbt.evidenceText,perspective:cbt.perspectiveText,action:''};
  const diff=cbt.preStress-cbt.postStress;
  const deltaTxt=diff>0?'(-'+diff+')':diff===0?'(平穩)':'(+'+Math.abs(diff)+')';
  const alreadyShared=Boolean(rec&&rec.sharedCardId);
  $('card-privacy-pill').innerHTML=alreadyShared
    ?icon('send',12)+'<span>已授權 · '+privacyLabel(rec.sharedMeta&&rec.sharedMeta.identityLevel)+'</span>'
    :icon('lock',12)+'<span>私密保存</span>';
  $('postcard-mount').innerHTML=
  '<article class="postcard"><div class="inner col" style="gap:20px">'+
    '<div class="row-top between hair-b" style="padding-bottom:16px">'+
      '<div class="col" style="gap:8px">'+
        '<div class="row mono xs muted" style="gap:6px"><span style="color:var(--ink);font-family:var(--sans);font-weight:500">'+esc(cbt.category)+'</span><span class="clay-t">可能 · '+esc(cbt.biasType)+'</span></div>'+
        '<div class="row" style="gap:8px;align-items:baseline"><span class="serif lg semi">'+cbt.preStress+' → '+cbt.postStress+'</span><span class="mono xs pine-t">'+deltaTxt+'</span></div>'+
      '</div>'+
      '<div class="stamp'+(anim?' anim':'')+'"><span class="s1">Mind Forest</span><span class="s2">'+esc(session.anonId)+'</span><span class="s3">'+dateStamp()+'</span></div>'+
    '</div>'+
    '<div class="col" style="gap:18px">'+
      '<div class="card-field"><label>原來的念頭</label><textarea id="edit-original" rows="2">'+esc(card.original)+'</textarea></div>'+
      '<div class="card-field ev"><label>我找到的事實</label><textarea id="edit-evidence" rows="2">'+esc(card.evidence)+'</textarea></div>'+
      '<div class="card-field pv"><label>另一個角度</label><textarea id="edit-perspective" rows="2">'+esc(card.perspective)+'</textarea></div>'+
    '</div>'+
    '<div class="dash-t" style="padding-top:16px"><div class="row-top" style="gap:12px">'+
      '<button type="button" class="micro-check" id="micro-check" data-act="micro-check" aria-label="勾選微行動">'+IC.check+'</button>'+
      '<div class="card-field ac grow"><label>下一步</label><textarea id="edit-action" rows="2">'+esc(card.action)+'</textarea></div>'+
    '</div></div>'+
    '<p class="card-hint">點文字就能修改，會同步到卡片冊。</p>'+
  '</div></article>';
  $('micro-check').querySelector('svg').style.display='none';
}

/* ---------- SECTION: crisis & breath ---------- */
const HOTLINES=[
  {name:'澳門明愛生命熱線（24 小時）',desc:'點擊即可直接撥號，即時傾聽',num:'2852 5222',tel:'28525222',color:'var(--crimson)'},
  {name:'社會工作局輔導熱線（24 小時）',desc:'專業社工情緒支援',num:'2826 1126',tel:'28261126',color:'var(--pine)'},
  {name:'緊急求助',desc:'若正面臨立即人身危險，請立刻求助',num:'999',tel:'999',color:'var(--crimson)'}
];
function hotlineHtml(){
  return '<div class="hotlines" style="margin:0;border-top:none">'+HOTLINES.map(h=>
    '<a class="hotline" href="tel:'+h.tel+'"><div style="min-width:0"><div class="hn">'+esc(h.name)+'</div><div class="hd">'+esc(h.desc)+'</div></div>'+
    '<span class="num" style="color:'+h.color+'">'+icon('phone',13)+esc(h.num)+'</span></a>').join('')+'</div>';
}
function openCrisis(draftText, from){
  crisisDraft={text:draftText||'',from:from||'entry'};
  $('modal-root').innerHTML=
  '<div class="crisis-back" role="dialog" aria-modal="true" aria-label="危機支援"><div class="crisis-card reveal">'+
    '<div class="crisis-ic">'+IC.heart+'</div>'+
    '<h3>此刻請先停下來，你並不孤單</h3>'+
    '<p class="lead">我們注意到你現在承受著非常沉重的痛苦。系統已先暫停一般思維拆解，請直接聯絡以下免費且完全保密的澳門專業即時支援，讓受過訓練的輔導員此刻陪著你。</p>'+
    hotlineHtml()+
    '<p class="xs muted" style="line-height:1.85;margin:14px 0">本工具僅供情緒梳理與思維練習參考，不構成醫療診斷或治療；如有需要請尋求專業人士協助。</p>'+
    '<button type="button" class="btn btn-dark btn-block" data-act="crisis-close">我已記下支援熱線，返回平靜頁面</button>'+
    '<button type="button" class="btn-link" data-act="crisis-breath" style="width:100%;margin-top:6px">先做一分鐘呼吸練習，讓心跳慢下來</button>'+
  '</div></div>';
  document.body.style.overflow='hidden';
}
function closeCrisis(){
  $('modal-root').innerHTML=''; document.body.style.overflow='';
  const draft=crisisDraft?crisisDraft.text:'';
  crisisDraft=null;
  if(session&&session.role==='student'){ resetToEntry(true); if(draft)$('thought-input').value=draft; }
}
function openSupport(){
  $('modal-root').innerHTML=
  '<div class="modal-back" data-act="modal-back" role="dialog" aria-modal="true" aria-label="即時支援熱線"><div class="modal-card">'+
    '<div class="modal-head"><div><span class="kicker">Support</span><h3>即時支援 · 隨時都在</h3></div>'+
    '<button type="button" class="x-btn" data-act="modal-close" aria-label="關閉">'+IC.x+'</button></div>'+
    '<div class="modal-body">'+hotlineHtml()+
    '<p class="xs muted" style="line-height:1.85;margin-top:14px">以上熱線均為澳門免費保密服務。本工具不構成醫療診斷或治療；如有需要請尋求專業人士協助。</p></div>'+
  '</div></div>';
  document.body.style.overflow='hidden';
}
function openPause(){
  saveChatState();
  $('modal-root').innerHTML=
  '<div class="modal-back" data-act="modal-back" role="dialog" aria-modal="true" aria-label="先停在這裡"><div class="modal-card" style="max-width:440px">'+
    '<div class="modal-head"><div><span class="kicker">Pause</span><h3>先停在這裡，也沒關係</h3></div>'+
    '<button type="button" class="x-btn" data-act="modal-close" aria-label="關閉">'+IC.x+'</button></div>'+
    '<div class="modal-body col" style="gap:16px">'+
      '<p class="sm sub" style="line-height:1.9">不用一次做完。這次的進度只暫存在這台裝置，下次回來可以接續；你也可以先離開去做別的事。</p>'+
      '<div class="col" style="gap:8px">'+
        '<button type="button" class="btn btn-primary btn-block" data-act="modal-close">繼續拆解</button>'+
        '<button type="button" class="btn btn-quiet btn-block" data-act="pause-breath">'+icon('leaf',14)+'<span>先呼吸一分鐘</span></button>'+
        '<button type="button" class="btn btn-quiet btn-block" data-act="pause-leave">'+icon('archive',14)+'<span>保存，先離開</span></button>'+
      '</div>'+
      '<div class="pause-support">'+
        '<span class="xs muted">如果想找人說說話</span>'+
        '<button type="button" class="link-btn" data-act="open-support">查看支援熱線</button>'+
      '</div>'+
      '<button type="button" class="btn-link" data-act="pause-reset" style="align-self:center">重新開始這次拆解</button>'+
    '</div>'+
  '</div></div>';
  document.body.style.overflow='hidden';
}
const BREATH_PHASES=[
  {key:'in',word:'吸氣……',ms:4000},
  {key:'hold',word:'輕輕停住',ms:2000},
  {key:'out',word:'呼氣……',ms:6000}
];
const BREATH_CYCLE=BREATH_PHASES.reduce((n,p)=>n+p.ms,0);
function startBreath(){
  if(breathTimer){clearTimeout(breathTimer);breathTimer=null;}
  breathReturnFocus=document.activeElement;
  $('modal-root').innerHTML=
  '<div class="breath-back" role="dialog" aria-modal="true" aria-label="一分鐘呼吸練習">'+
    '<div class="breath-circle" aria-hidden="true"></div>'+
    '<div class="breath-word" id="breath-word" data-phase="in" aria-live="polite" aria-atomic="true">吸氣……</div>'+
    '<p class="breath-tip">跟著圓圈：吸氣 4 秒 → 停 2 秒 → 呼氣 6 秒。肩膀放鬆，不用做到完美。</p>'+
    '<button type="button" class="btn btn-quiet" data-act="breath-stop">結束練習</button>'+
  '</div>';
  document.body.style.overflow='hidden';
  const back=$('modal-root').querySelector('.breath-back');
  if(back)back.style.setProperty('--breath-cycle',BREATH_CYCLE+'ms');
  const stop=$('modal-root').querySelector('[data-act="breath-stop"]');
  if(stop)stop.focus({preventScroll:true});
  const started=performance.now();
  const tick=()=>{
    const el=$('breath-word'); if(!el){stopBreath();return;}
    const t=(performance.now()-started)%BREATH_CYCLE;
    let acc=0, phase=BREATH_PHASES[0];
    for(const p of BREATH_PHASES){ if(t<acc+p.ms){phase=p;break;} acc+=p.ms; }
    el.textContent=phase.word; el.dataset.phase=phase.key;
    breathTimer=setTimeout(tick,Math.max(60,acc+phase.ms-t+16));
  };
  tick();
}
function stopBreath(){
  if(breathTimer){clearTimeout(breathTimer);breathTimer=null;}
  $('modal-root').innerHTML=''; document.body.style.overflow='';
  const back=breathReturnFocus; breathReturnFocus=null;
  if(back&&document.contains(back)&&typeof back.focus==='function')back.focus({preventScroll:true});
}

/* ---------- SECTION: share ---------- */
async function openShare(cardId){
  if(!session)return;
  const card=cardsCache.find(c=>c.id===cardId);
  const meta=card&&card.sharedMeta;
  const hp=parseHelpPreference(meta&&meta.helpPreference);
  shareTarget=cardId;
  shareLv=(meta&&meta.identityLevel)||'lv1';
  helpPref=hp.help;
  shareInit={scope:(meta&&meta.scope)||'summary_only',sender:(meta&&meta.displaySender)||'',contact:(meta&&meta.contactInfo)||'',help:hp.help,note:hp.note};
  renderShareModal();
  document.body.style.overflow='hidden';
}
function renderShareModal(){
  const initial=shareInit; shareInit=null;
  const prevScope=$('share-summary')?currentScope():null;
  const prevNote=$('share-note')?$('share-note').value:null;
  const prevLv2=$('share-lv2')?$('share-lv2').value:null;
  const prevLv3n=$('share-lv3-name')?$('share-lv3-name').value:null;
  const prevLv3c=$('share-lv3-contact')?$('share-lv3-contact').value:null;
  const helps=HELP_OPTIONS;
  const sumOn=prevScope?prevScope!=='transcript_only':initial?initial.scope!=='transcript_only':true;
  const transOn=prevScope?prevScope!=='summary_only':initial?initial.scope!=='summary_only':false;
  const initSender=initial?initial.sender:'';
  const lvDesc={lv1:'完全匿名。輔導員僅見樹洞代號，可追蹤同一代號的情緒軌跡並發送單向回信。',
    lv2:'半匿名。透露自訂暱稱或年級線索，讓輔導員提供更貼合學習階段的回應。',
    lv3:'實名求助。自願公開稱呼與方便聯絡時段，適合安排輔導室線下面談。'};
  $('modal-root').innerHTML=
  '<div class="modal-back" data-act="modal-back" role="dialog" aria-modal="true" aria-label="授權分享卡片"><div class="modal-card">'+
    '<div class="modal-head"><div><span class="kicker">Privacy Bridge</span><h3>你決定分享什麼</h3></div>'+
    '<button type="button" class="x-btn" data-act="modal-close" aria-label="關閉">'+IC.x+'</button></div>'+
    '<div class="modal-body col" style="gap:22px">'+
      '<div>'+
        '<div class="row between" style="margin-bottom:12px"><span class="sm medium">第一步 · 你用什麼身分</span><span class="mono xs pine-t">'+esc(session.anonId)+'</span></div>'+
        '<div class="seg-line">'+['lv1','lv2','lv3'].map(lv=>
          '<button type="button" class="seg-btn'+(shareLv===lv?' on':'')+'" data-act="share-lv" data-lv="'+lv+'" aria-pressed="'+(shareLv===lv?'true':'false')+'">'+(lv==='lv1'?'匿名 · 樹洞代號':lv==='lv2'?'半匿名 · 暱稱線索':'實名 · 預約面談')+'</button>').join('')+'</div>'+
        '<p class="xs sub" style="line-height:1.85;margin-top:10px">'+lvDesc[shareLv]+'</p>'+
        (shareLv==='lv2'?'<input class="input" id="share-lv2" type="text" placeholder="輸入自訂暱稱或年級線索（如：高二理科同學）" value="'+esc(prevLv2!==null?prevLv2:initSender)+'" data-act="share-preview-input" style="margin-top:10px" />':'')+
        (shareLv==='lv3'?'<div class="col" style="gap:10px;margin-top:10px"><input class="input" id="share-lv3-name" type="text" placeholder="自願公開稱呼（演示可用：高二學生 A）" value="'+esc(prevLv3n!==null?prevLv3n:initSender)+'" data-act="share-preview-input" /><input class="input" id="share-lv3-contact" type="text" placeholder="希望聯絡方式或方便時段（選填，如：週三午休可至輔導室）" value="'+esc(prevLv3c!==null?prevLv3c:(initial?initial.contact:''))+'" data-act="share-preview-input" /></div>':'')+
      '</div>'+
      '<div class="hair-t" style="padding-top:18px">'+
        '<span class="sm medium" style="display:block;margin-bottom:12px">第二步 · 分享多少內容</span>'+
        '<label class="switch-row"><div style="min-width:0"><div class="t">AI 結構化摘要卡（預設開啟）</div><div class="d">呈現原念頭、客觀證據、平衡新視角與張力變化</div></div>'+
        '<input type="checkbox" class="sr" id="share-summary"'+(sumOn?' checked':'')+' data-act="scope-toggle" data-which="summary" /><span class="tswitch"></span></label>'+
        '<label class="switch-row" style="margin-top:10px"><div style="min-width:0"><div class="t">完整對話原文</div><div class="d">保留完整思維對話語氣；預設關閉以過濾隱私細節</div></div>'+
        '<input type="checkbox" class="sr" id="share-transcript"'+(transOn?' checked':'')+' data-act="scope-toggle" data-which="transcript" /><span class="tswitch"></span></label>'+
      '</div>'+
      '<div class="hair-t" style="padding-top:18px">'+
        '<span class="sm medium" style="display:block;margin-bottom:10px">希望輔導員如何陪你？（選填）</span>'+
        '<div class="row wrap" style="gap:6px">'+helps.map(h=>'<button type="button" class="help-chip'+(helpPref===h?' on':'')+'" data-act="help-pref" data-pref="'+esc(h)+'" aria-pressed="'+(helpPref===h?'true':'false')+'">'+esc(h)+'</button>').join('')+'</div>'+
        '<input class="input" id="share-note" type="text" placeholder="或留下一句簡短備註……" data-act="share-preview-input" style="margin-top:10px" />'+
      '</div>'+
      '<div class="envelope">'+
        '<svg class="fold" viewBox="0 0 400 16" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1"><path d="M0 0 L200 14 L400 0"/></svg>'+
        '<div class="row between" style="margin-bottom:8px"><span class="kicker">Envelope Preview · 師長端所見</span><span class="xs pine-t">可隨時於卡片冊撤回</span></div>'+
        '<div id="share-preview"></div>'+
      '</div>'+
      '<div class="row" style="gap:10px">'+
        '<button type="button" class="btn btn-quiet" data-act="modal-close">暫不寄出</button>'+
        '<button type="button" class="btn btn-primary grow" data-act="share-send">確認授權並寄出</button>'+
      '</div>'+
    '</div>'+
  '</div></div>';
  if($('share-note'))$('share-note').value=prevNote!==null?prevNote:(initial?initial.note:'');
  updateSharePreview();
}
function currentScope(){
  const s=$('share-summary')&&$('share-summary').checked;
  const t=$('share-transcript')&&$('share-transcript').checked;
  if(s&&t)return'both'; if(t)return'transcript_only'; return'summary_only';
}
function privacyLabel(v){ return v==='lv1'?'匿名':v==='lv2'?'半匿名':v==='lv3'?'實名':'已分享'; }
function updateSharePreview(){
  const box=$('share-preview'); if(!box||!session)return;
  const lv2=($('share-lv2')&&$('share-lv2').value.trim())||'高二理科同學';
  const lv3=($('share-lv3-name')&&$('share-lv3-name').value.trim())||'高二學生 A';
  const note=($('share-note')&&$('share-note').value.trim())||'';
  const scope=currentScope();
  const sender=shareLv==='lv1'?'匿名 · '+session.anonId:shareLv==='lv2'?'半匿名 · '+lv2:'實名 · '+lv3;
  const masked='<span class="masked">已加密隱藏</span>';
  box.innerHTML=
    '<div class="kv"><span class="k">寄件身分</span><span class="v mono medium">'+esc(sender)+'</span></div>'+
    '<div class="kv"><span class="k">真實姓名與班級</span><span class="v">'+(shareLv==='lv3'?'<span class="pine-t medium sm">自願公開稱呼</span>':masked)+'</span></div>'+
    '<div class="kv"><span class="k">結構化摘要卡</span><span class="v">'+(scope==='transcript_only'?masked:'<span class="pine-t medium sm">授權檢視</span>')+'</span></div>'+
    '<div class="kv"><span class="k">完整對話原文</span><span class="v">'+(scope==='summary_only'?masked:'<span class="pine-t medium sm">授權檢視原文</span>')+'</span></div>'+
    '<div class="kv"><span class="k">協助期待</span><span class="v clay-t sm">'+esc(note?helpPref+'（'+note+'）':helpPref)+'</span></div>';
}
async function confirmShare(){
  const card=cardsCache.find(c=>c.id===shareTarget);
  if(!card||!session)return;
  const scope=currentScope();
  const note=($('share-note')&&$('share-note').value.trim())||'';
  const helpPreference=note?helpPref+' · '+note:helpPref;
  let displaySender=null, contactInfo='';
  if(shareLv==='lv2')displaySender=($('share-lv2')&&$('share-lv2').value.trim())||'高二理科同學';
  if(shareLv==='lv3'){displaySender=($('share-lv3-name')&&$('share-lv3-name').value.trim())||'高二學生 A';contactInfo=($('share-lv3-contact')&&$('share-lv3-contact').value.trim())||'';}
  try{
    await api('/api/share',{method:'POST',body:{cardId:card.id,identityLevel:shareLv,displaySender,contactInfo,scope,helpPreference}});
    closeModal();
    await loadCards();
    if(cbt&&cbt.savedCardId===card.id){ $('card-privacy-pill').innerHTML=icon('send',12)+'<span>已授權 · '+privacyLabel(shareLv)+'</span>'; }
    toast('已寄出授權卡片；你隨時可以在卡片冊撤回');
  }catch(e){ toast(e.message,'error'); }
}
async function withdrawShare(cardId){
  const card=cardsCache.find(c=>c.id===cardId);
  if(!card||!card.sharedCardId)return;
  if(pendingWithdraw!==cardId){
    pendingWithdraw=cardId; renderCardsPane();
    toast('再次點擊「確認撤回」即會從輔導員看板立即移除','info');
    if(withdrawTimer)clearTimeout(withdrawTimer);
    withdrawTimer=setTimeout(()=>{ if(pendingWithdraw===cardId){pendingWithdraw=null;renderCardsPane();} },5000);
    return;
  }
  pendingWithdraw=null;
  try{
    await api('/api/share/'+card.sharedCardId,{method:'DELETE'});
    await loadCards();
    toast('已撤回分享授權，卡片恢復為完全私密狀態');
  }catch(e){ toast(e.message,'error'); }
}

/* ---------- SECTION: cards archive ---------- */
async function loadCards(){
  if(!session||session.role!=='student')return;
  cardsError='';
  try{
    const rows=await api('/api/cards');
    cardsCache=(Array.isArray(rows)?rows:[]).map(c=>{
      const card=c.card&&typeof c.card==='object'?c.card:{};
      return {...c, card:{original:String(card.original||''),evidence:String(card.evidence||''),perspective:String(card.perspective||''),action:String(card.action||'')}};
    });
  }catch(e){
    cardsCache=[]; cardsError=e.message||'卡片冊載入失敗';
    renderCardsPane();
    return;
  }
  renderCardsPane();
}
function renderCardsPane(){
  if(!session||session.role!=='student')return;
  const all=cardsCache;
  $('card-count').textContent=cardsError?'— 張':all.length+' 張';
  let unread=0, shared=0;
  all.forEach(c=>{ const meta=c.sharedMeta; if(c.sharedCardId)shared++; if(meta&&meta.reply&&!meta.followUp)unread++; });
  $('reply-badge').classList.toggle('hidden',unread===0);
  if($('rail-card-count')){
    $('rail-card-count').textContent=all.length;
    $('rail-card-count').classList.toggle('alert',unread>0);
  }
  if($('rail-shared-count'))$('rail-shared-count').textContent=shared;
  if($('rail-reply-count'))$('rail-reply-count').textContent=unread;
  const filters=[['all','全部','archive'],['private','私密','lock'],['shared','已授權','send'],['replied','有回信','mail']];
  $('card-filters').innerHTML=filters.map(f=>'<button type="button" class="f-link'+(cardFilter===f[0]?' on':'')+'" data-act="card-filter" data-f="'+f[0]+'" aria-pressed="'+(cardFilter===f[0]?'true':'false')+'">'+icon(f[2],12)+'<span>'+f[1]+'</span></button>').join('');
  let list=all;
  if(cardFilter==='private')list=all.filter(c=>!c.sharedCardId);
  if(cardFilter==='shared')list=all.filter(c=>c.sharedCardId);
  if(cardFilter==='replied')list=all.filter(c=>c.sharedMeta&&c.sharedMeta.replied);
  const box=$('cards-list');
  if(cardsError){
    box.innerHTML='<div class="empty-state" style="padding-left:0"><div class="ic">'+IC.leaf+'</div><p class="serif md">卡片冊暫時載入不到</p><p class="xs muted" style="margin:8px 0 16px;line-height:1.85">'+esc(cardsError)+'<br/>你的卡片仍在雲端，重新整理不會遺失。</p><button type="button" class="btn btn-quiet btn-sm" data-act="reload-cards">重新載入</button></div>';
    return;
  }
  if(!list.length){
    const filtered=cardFilter!=='all';
    const title=all.length?(filtered?'這個篩選還沒有卡片':'這裡還沒有卡片'):'卡片冊還是空的';
    const copy=all.length?(filtered?'試試看「全部」，或回到樹洞寫一個新的念頭。':'完成一次拆解，卡片就會收藏在這裡。'):'完成一次拆解，卡片就會收藏在這裡。';
    const action=all.length&&filtered
      ?'<button type="button" class="btn btn-quiet btn-sm" data-act="card-filter" data-f="all">看全部卡片</button>'
      :'<button type="button" class="btn btn-primary btn-sm" data-act="stu-tab" data-tab="room">寫下第一個念頭</button>';
    box.innerHTML='<div class="empty-state" style="padding-left:0"><div class="ic">'+IC.leaf+'</div><p class="serif md">'+title+'</p><p class="xs muted" style="margin:8px 0 16px;line-height:1.85">'+copy+'</p>'+action+'</div>';
    return;
  }
  const scopeLabel={summary_only:'僅摘要卡',transcript_only:'僅原文',both:'摘要與原文'};
  box.innerHTML=list.map(item=>{
    const isShared=Boolean(item.sharedMeta&&item.sharedCardId);
    const badge=isShared
      ?'<span class="badge badge-pine">'+icon('send',10)+'<span>已授權 · '+privacyLabel(item.sharedMeta.identityLevel)+'（'+scopeLabel[item.sharedMeta.scope]+'）</span></span>'
      :'<span class="badge badge-mute">'+icon('lock',10)+'<span>私密留存</span></span>';
    const reply=item.sharedMeta&&item.sharedMeta.reply;
    let replyHtml='';
    if(reply){
      replyHtml='<div class="reply-block">'+
        '<div class="row between sm"><span class="clay-t medium row" style="gap:6px">'+icon('mail',13)+'<span>來自 '+esc(reply.counselorName||'輔導員')+' 的回信</span></span><span class="mono xs muted">'+esc(reply.repliedAt)+'</span></div>'+
        '<p class="reply-text">'+esc(reply.text)+'</p>'+
        (reply.hasInvite?'<div class="invite-box">'+icon('cal',14)+'<div><span class="medium" style="display:block">溫和線下面談邀請（不強制實名）</span><span>'+esc(reply.inviteNote)+'</span></div></div>':'')+
        (item.sharedMeta.followUp
          ?'<div class="followup-box"><div class="row between pine-t"><span class="medium">'+(item.sharedMeta.followUp.upgradedToRealName?'已升級實名確認預約':'已維持匿名回覆')+'</span><span class="mono xs muted">'+esc(item.sharedMeta.followUp.repliedAt)+'</span></div><p style="margin:6px 0 0;line-height:1.75">'+esc(item.sharedMeta.followUp.text)+'</p>'+(item.sharedMeta.followUp.realNameNote?'<p class="xs clay-t" style="margin-top:4px">預約備註：'+esc(item.sharedMeta.followUp.realNameNote)+'</p>':'')+'</div>'
          :'<div class="col" style="gap:10px;margin-top:12px">'+
            '<textarea class="input" id="followup-'+item.sharedCardId+'" rows="2" placeholder="寫下想回覆給輔導員的話……" style="border:1px solid var(--hair);border-radius:10px;padding:10px 12px;font-size:14px"></textarea>'+
            '<label class="switch-row sm sub"><span>升級為 Lv.3 實名並確認線下面談預約</span><input type="checkbox" class="sr" id="upgrade-'+item.sharedCardId+'" data-act="upgrade-toggle" data-id="'+item.sharedCardId+'" /><span class="tswitch"></span></label>'+
            '<input class="input hidden" id="upgrade-note-'+item.sharedCardId+'" type="text" placeholder="自願公開稱呼與方便時段（如：高二學生 A，週三午休）" style="font-size:14px" />'+
            '<button type="button" class="btn btn-primary btn-sm btn-block" data-act="followup-send" data-id="'+item.sharedCardId+'">寄出我的回覆</button>'+
          '</div>')+
      '</div>';
    }
    const withdraw=isShared?'<button type="button" class="btn-danger'+(pendingWithdraw===item.id?' armed':'')+'" data-act="withdraw" data-id="'+item.id+'">'+icon('undo',12)+'<span>'+(pendingWithdraw===item.id?'確認撤回':'撤回授權')+'</span></button>':'';
    return '<div class="t-item'+(isShared?' shared':'')+' reveal">'+
      '<div class="row between wrap" style="gap:8px"><span class="t-date row" style="gap:5px">'+catIcon(item.category,12)+esc(item.createdAt)+' · '+esc(item.category)+'</span>'+badge+'</div>'+
      '<div class="t-title">'+esc(item.card.original.length>44?item.card.original.slice(0,44)+'…':item.card.original)+'</div>'+
      '<div class="t-body row" style="gap:6px"><span class="t-chip">'+icon('compass',11)+'<span>'+esc(item.biasType)+'</span></span><span class="t-chip">'+icon('sliders',11)+'<span>'+item.preStress+' → '+item.postStress+'</span></span></div>'+
      '<div class="t-persp"><span class="t-label">'+icon('swap',11)+'<span>另一個角度</span></span>'+esc(item.card.perspective)+'</div>'+
      '<div class="t-action"><span class="t-label">'+icon('arrow',11)+'<span>下一步</span></span>'+esc(item.card.action)+'</div>'+
      replyHtml+
      '<div class="t-actions">'+
        '<button type="button" class="btn-link row" style="gap:5px" data-act="export-card" data-id="'+item.id+'">'+icon('dl',13)+'<span>PNG</span></button>'+withdraw+
        '<button type="button" class="btn-link row" style="gap:5px;color:var(--pine)" data-act="share-card" data-id="'+item.id+'">'+icon('sliders',13)+'<span>'+(isShared?'調整雙開關':'雙開關授權分享')+'</span></button>'+
      '</div>'+
    '</div>';
  }).join('');
}
async function sendFollowUp(sharedId){
  const text=($('followup-'+sharedId)&&$('followup-'+sharedId).value.trim())||'';
  const upgrade=($('upgrade-'+sharedId)&&$('upgrade-'+sharedId).checked)||false;
  const realNameNote=upgrade?(($('upgrade-note-'+sharedId)&&$('upgrade-note-'+sharedId).value.trim())||''):'';
  if(!text&&!upgrade){ toast('請輸入想回覆給輔導員的內容','info'); return; }
  if(detectCrisis(text)){ openCrisis(text,'cards'); return; }
  try{
    const d=await api('/api/share/'+sharedId+'/followup',{method:'POST',body:{text,upgrade,realNameNote}});
    if(d.crisis){ openCrisis(text,'cards'); return; }
    await loadCards();
    toast(upgrade?'已升級實名並確認預約，輔導員將即時收到':'已匿名寄出你的回覆');
  }catch(e){ toast(e.message,'error'); }
}

/* ---------- SECTION: counselor ---------- */
const C_FILTERS=[['all','全部'],['pending','待回覆'],['lv3','實名預約'],['anon','匿名追蹤']];
async function loadLetters(){
  if(!session||session.role!=='counselor')return;
  lettersError='';
  try{ lettersCache=await api('/api/counselor/letters'); }
  catch(e){ lettersCache=[]; lettersError=e.message||'授權信件載入失敗'; }
  renderCounselor();
}
function renderCounselor(){
  if(!session||session.role!=='counselor')return;
  const all=[...lettersCache].sort((a,b)=>(b.createdTs||0)-(a.createdTs||0));
  const pending=all.filter(c=>!c.reply).length;
  const ids=[...new Set(all.map(c=>c.anonymousId))];
  const reliefs=all.filter(c=>typeof c.preStress==='number'&&typeof c.postStress==='number').map(c=>c.preStress-c.postStress);
  const avg=reliefs.length?reliefs.reduce((a,b)=>a+b,0)/reliefs.length:0;
  $('stat-pending').textContent=lettersError?'—':pending;
  $('stat-ids').textContent=lettersError?'—':ids.length;
  $('stat-relief').textContent=lettersError||!reliefs.length?'—':(avg>=0?'-'+avg.toFixed(1):'+'+Math.abs(avg).toFixed(1));
  $('c-tabs').innerHTML=C_FILTERS.map(f=>'<button type="button" class="ctab'+(cFilter===f[0]?' on':'')+'" data-act="c-filter" data-f="'+f[0]+'">'+f[1]+'</button>').join('');
  $('c-travelers').innerHTML='<button type="button" class="tpill'+(cTraveler==='all'?' on':'')+'" data-act="c-traveler" data-id="all">全部代號</button>'+
    ids.map(id=>{const n=all.filter(x=>x.anonymousId===id).length;
      return '<button type="button" class="tpill'+(cTraveler===id?' on':'')+'" data-act="c-traveler" data-id="'+esc(id)+'">'+esc(id)+' ('+n+')</button>';}).join('');
  const filtered=all.filter(it=>{
    if(cTraveler!=='all'&&it.anonymousId!==cTraveler)return false;
    if(cFilter==='pending')return !it.reply;
    if(cFilter==='lv3')return it.identityLevel==='lv3';
    if(cFilter==='anon')return it.identityLevel==='lv1'||it.identityLevel==='lv2';
    return true;
  });
  if(!filtered.some(x=>x.id===cLetterId))cLetterId=filtered[0]?filtered[0].id:null;
  const listCol=$('c-list-col'), detailCol=$('c-detail-col');
  const wide=window.matchMedia('(min-width:900px)').matches;
  if(!wide&&cMobileDetail&&cLetterId){ listCol.classList.add('hidden'); detailCol.classList.remove('hidden'); }
  else{ listCol.classList.remove('hidden'); detailCol.classList.toggle('hidden',!wide); }
  const listEl=$('c-letters');
  if(lettersError){
    listEl.innerHTML='<div style="padding:32px 12px" class="xs muted">授權信件暫時載入不到。<br/>'+esc(lettersError)+'<br/><button type="button" class="btn btn-quiet btn-sm" style="margin-top:12px" data-act="reload-letters">重新載入</button></div>';
  }else if(!filtered.length){
    listEl.innerHTML='<div style="padding:32px 12px" class="xs muted">'+(all.length?'此篩選條件下尚無主動授權信件。':'目前還沒有學生主動授權分享。當學生打開「雙開關」，卡片才會出現在這裡。')+'</div>';
  }
  else{
    listEl.innerHTML=filtered.map(it=>{
      const on=it.id===cLetterId;
      const lv=it.identityLevel==='lv3'?'實名預約':it.identityLevel==='lv2'?'暱稱線索':'樹洞代號';
      const prev=it.card?it.card.original:'（僅授權完整對話原文）';
      return '<button type="button" class="letter-item'+(on?' on':'')+'" data-act="c-letter" data-id="'+it.id+'">'+
        '<div class="row between" style="gap:8px"><span class="mono sm medium" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0">'+esc(it.displaySender)+'</span><span class="mono xs muted shrink0">'+esc(it.shortDate||it.createdAt)+'</span></div>'+
        '<div class="row xs" style="gap:6px;margin-top:3px"><span class="'+(it.identityLevel==='lv3'?'clay-t medium':'sub')+'">'+lv+'</span><span class="muted">·</span><span class="sub">'+esc(it.category)+'</span><span class="mono xs '+(it.reply?'pine-t':'clay-t')+'" style="margin-left:auto">'+(it.reply?'已回信':'待回覆')+'</span></div>'+
        '<p class="prev">'+esc(prev)+'</p></button>';
    }).join('');
  }
  renderDetail(filtered.find(x=>x.id===cLetterId),all);
}
function renderDetail(sel,all){
  const pane=$('c-detail');
  if(!sel){
    pane.innerHTML='<div style="min-height:340px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:24px" class="muted">'+icon('mail',18)+
      '<p class="serif sm sub">'+(all&&all.length?'請從左側選擇一封學生授權的信件展開閱讀':'目前沒有已授權的信件')+'</p>'+
      (all&&all.length?'':'<p class="xs" style="line-height:1.8;max-width:280px">學生可以隨時撤回授權；撤回後，這裡不會保留副本。</p>')+
      '</div>';
    return;
  }
  const history=all.filter(x=>x.anonymousId===sel.anonymousId).sort((a,b)=>(a.createdTs||0)-(b.createdTs||0));
  const delta=(sel.preStress||0)-(sel.postStress||0);
  const lvLabel=sel.identityLevel==='lv3'?'實名求助':sel.identityLevel==='lv2'?'半匿名':'匿名';
  const summary=sel.card
    ?'<div class="col" style="gap:14px;margin-top:18px">'+
      '<div><span class="kicker" style="display:block;margin-bottom:4px">原念頭 · 覺察盲點：'+esc(sel.biasType)+'</span><p class="md sub" style="line-height:1.9">'+esc(sel.card.original)+'</p></div>'+
      '<div style="padding-left:14px;border-left:1px solid var(--hair)"><span class="kicker" style="display:block;margin-bottom:4px">客觀證據</span><p class="md" style="line-height:1.9">'+esc(sel.card.evidence)+'</p></div>'+
      '<div style="padding-left:14px;border-left:2px solid var(--pine)"><span class="kicker pine-t" style="display:block;margin-bottom:4px">平衡新視角</span><p class="serif md" style="line-height:1.95">'+esc(sel.card.perspective)+'</p></div>'+
      '<div class="dash-t sm clay-t" style="padding-top:10px"><span class="mono xs upper wide" style="margin-right:8px">5m Action</span>'+esc(sel.card.action)+'</div></div>'
    :'<div class="mask-strip" style="margin-top:18px">'+icon('lock',14)+'<span>學生選擇僅傳送原始對話原文，未附帶 AI 結構化摘要卡。</span></div>';
  const transcript=(sel.scope!=='summary_only'&&sel.transcript&&sel.transcript.length)
    ?'<details class="transcript"><summary><span class="row" style="gap:8px">'+icon('unlock',13)+'<span>展開學生授權的完整對話原文（'+sel.transcript.length+' 則）</span></span><span class="mono xs muted">TOGGLE</span></summary><div class="tbody">'+
      sel.transcript.map(m=>'<div class="tmsg '+(m.role==='student'?'me':'ai')+'"><span class="who">'+(m.role==='student'?'學生':'CBT 蘇格拉底引導')+'</span><p>'+esc(m.text)+'</p></div>').join('')+'</div></details>'
    :'<div class="mask-strip">'+icon('lock',14)+'<span>學生未授權查看對話原文 · 系統已隔離原始紀錄</span></div>';
  const follow=sel.studentFollowUp
    ?'<div class="invite-box" style="flex-direction:column;gap:6px;background:rgba(244,231,222,.5);border-radius:10px;padding:12px 14px;margin-top:14px"><div class="row between" style="width:100%"><span class="medium clay-t">'+(sel.studentFollowUp.upgradedToRealName?'學生已升級實名並確認線下面談預約':'收到學生的匿名回覆')+'</span><span class="mono xs muted">'+esc(sel.studentFollowUp.repliedAt)+'</span></div><p style="line-height:1.75">'+esc(sel.studentFollowUp.text)+'</p>'+(sel.studentFollowUp.realNameNote?'<p class="pine-t medium">預約資訊：'+esc(sel.studentFollowUp.realNameNote)+'</p>':'')+'</div>'
    :'';
  const replyDesk=sel.reply
    ?'<div class="hair-t col" style="gap:10px;padding-top:18px;margin-top:18px">'+
      '<div class="row between sm"><span class="pine-t medium row" style="gap:6px">'+icon('check',13)+'<span>已送出回信 · '+esc(sel.reply.counselorName||'輔導員')+'</span></span><span class="mono xs muted">'+esc(sel.reply.repliedAt)+'</span></div>'+
      '<div style="padding-left:14px;border-left:2px solid rgba(178,106,69,.6)"><p class="reply-text" style="margin:0">'+esc(sel.reply.text)+'</p>'+
      (sel.reply.hasInvite?'<p class="sm clay-t row" style="gap:6px;margin-top:8px">'+icon('cal',13)+'<span>已附帶面談邀請：'+esc(sel.reply.inviteNote)+'</span></p>':'')+'</div></div>'
    :'<div class="hair-t col" style="gap:14px;padding-top:18px;margin-top:18px">'+
      '<div class="row between wrap"><span class="serif md semi">寫一封回信</span>'+
      '<div class="row" style="gap:2px"><button type="button" class="tmpl-link" data-act="c-template" data-id="'+sel.id+'" data-kind="affirm">肯定覺察</button><span class="muted">/</span><button type="button" class="tmpl-link" data-act="c-template" data-id="'+sel.id+'" data-kind="support">溫暖陪伴</button><span class="muted">/</span><button type="button" class="tmpl-link" data-act="c-template" data-id="'+sel.id+'" data-kind="invite">破冰邀約</button></div></div>'+
      '<textarea class="input" id="reply-'+sel.id+'" rows="3" placeholder="用平靜、不說教的語氣寫下回應，送出後將即時送達學生的卡片冊……" style="border:1px solid var(--hair);border-radius:10px;padding:12px 14px;font-size:14px;line-height:1.8"></textarea>'+
      '<label class="switch-row sm sub"><span>附帶溫和線下面談邀請（不強制實名）</span><input type="checkbox" class="sr" id="invite-chk-'+sel.id+'" data-act="invite-toggle" data-id="'+sel.id+'" /><span class="tswitch"></span></label>'+
      '<input class="input hidden" id="invite-note-'+sel.id+'" type="text" value="週三午休 13:15 輔導室，歡迎隨時來喝杯溫茶聊聊" style="font-size:14px" />'+
      '<button type="button" class="btn btn-primary btn-sm btn-block" data-act="c-reply" data-id="'+sel.id+'">'+icon('send',14)+'<span>寄出回信給 '+esc(sel.displaySender)+'</span></button></div>';
  pane.innerHTML='<div class="col reveal" style="gap:16px">'+
    '<button type="button" class="btn-link row" style="gap:4px;color:var(--pine);font-weight:500;align-self:flex-start" data-act="c-back" id="c-back-btn">'+icon('back',14)+'<span>返回信件列表</span></button>'+
    '<div class="row-top between wrap hair-b" style="padding-bottom:16px;gap:12px">'+
      '<div class="col" style="gap:6px"><div class="row wrap" style="gap:8px"><h3 class="mono md medium">'+esc(sel.displaySender)+'</h3><span class="badge '+(sel.identityLevel==='lv3'?'badge-clay':'badge-pine')+'">'+lvLabel+'</span></div>'+
      '<div class="xs muted row wrap" style="gap:6px"><span>'+esc(sel.category)+'</span><span>·</span><span class="mono">'+esc(sel.createdAt)+'</span>'+(sel.contactInfo?'<span>· 聯絡：'+esc(sel.contactInfo)+'</span>':'')+'</div></div>'+
      '<div class="right"><div class="serif lg semi">'+sel.preStress+' → '+sel.postStress+'</div><div class="mono xs pine-t">'+(delta>0?'緩解 '+delta+' 分':'情緒平穩')+'</div></div>'+
    '</div>'+
    '<div class="sm sub row" style="gap:8px"><span class="kicker">Expectation</span><span class="clay-t medium">'+esc(sel.helpPreference)+'</span></div>'+
    trendHtml(history,sel.id)+summary+transcript+follow+replyDesk+'</div>';
  if(window.matchMedia('(min-width:900px)').matches)$('c-back-btn').classList.add('hidden');
}
function trendHtml(records,currentId){
  if(!records.length)return'';
  const W=440,H=104,pL=28,pR=24,pT=16,pB=26,pw=W-pL-pR,ph=H-pT-pB;
  const xF=i=>records.length===1?pL+pw/2:pL+(i/(records.length-1))*pw;
  const yF=v=>pT+((10-Math.max(1,Math.min(10,v||5)))/9)*ph;
  const pre=records.map((r,i)=>xF(i).toFixed(1)+','+yF(r.preStress).toFixed(1)).join(' ');
  const post=records.map((r,i)=>xF(i).toFixed(1)+','+yF(r.postStress).toFixed(1)).join(' ');
  const nodes=records.map((r,i)=>{
    const x=xF(i),yp=yF(r.preStress),yo=yF(r.postStress),on=r.id===currentId;
    return '<line x1="'+x+'" y1="'+yp+'" x2="'+x+'" y2="'+yo+'" stroke="rgba(38,45,38,.16)" stroke-dasharray="2 2" stroke-width="1"/>'+
      '<circle cx="'+x+'" cy="'+yp+'" r="'+(on?4:3)+'" fill="#FBFAF5" stroke="#B26A45" stroke-width="1.5"/>'+
      '<circle cx="'+x+'" cy="'+yo+'" r="'+(on?4.5:3.2)+'" fill="'+(on?'#33513F':'#FBFAF5')+'" stroke="#33513F" stroke-width="1.5"/>'+
      '<text x="'+x+'" y="'+(H-6)+'" text-anchor="middle" fill="'+(on?'#20261F':'#8B9187')+'" font-size="9" font-family="monospace">'+esc(r.shortDate||'紀錄')+'</text>';
  }).join('');
  const pills=records.length>1?'<div class="row wrap" style="gap:6px;margin-top:10px">'+records.map(r=>
    '<button type="button" class="tpill'+(r.id===currentId?' on':'')+'" data-act="c-letter" data-id="'+r.id+'">'+esc(r.shortDate||r.createdAt)+' · '+esc(r.category)+' ('+r.preStress+'→'+r.postStress+')</button>').join('')+'</div>':'';
  return '<div class="trend-box">'+
    '<div class="row between wrap" style="margin-bottom:8px"><span class="xs medium">同代號連續情緒張力軌跡（'+records.length+' 筆）</span>'+
    '<div class="row mono xs muted" style="gap:12px"><span class="row" style="gap:4px"><span class="legend-dot" style="border:1px solid var(--clay);background:var(--paper)"></span>拆解前</span><span class="row" style="gap:4px"><span class="legend-dot" style="background:var(--pine)"></span>拆解後</span></div></div>'+
    '<svg viewBox="0 0 '+W+' '+H+'" fill="none">'+
      '<line x1="'+pL+'" y1="'+yF(10)+'" x2="'+(W-pR)+'" y2="'+yF(10)+'" stroke="rgba(38,45,38,.08)"/>'+
      '<line x1="'+pL+'" y1="'+yF(5)+'" x2="'+(W-pR)+'" y2="'+yF(5)+'" stroke="rgba(38,45,38,.08)" stroke-dasharray="3 3"/>'+
      '<line x1="'+pL+'" y1="'+yF(1)+'" x2="'+(W-pR)+'" y2="'+yF(1)+'" stroke="rgba(38,45,38,.08)"/>'+
      '<text x="6" y="'+(yF(10)+3)+'" fill="#8B9187" font-size="8" font-family="monospace">10</text>'+
      '<text x="10" y="'+(yF(5)+3)+'" fill="#8B9187" font-size="8" font-family="monospace">5</text>'+
      '<text x="10" y="'+(yF(1)+3)+'" fill="#8B9187" font-size="8" font-family="monospace">1</text>'+
      (records.length>1?'<polyline points="'+pre+'" stroke="#B26A45" stroke-width="1.3" stroke-dasharray="3 3" fill="none"/><polyline points="'+post+'" stroke="#33513F" stroke-width="1.6" fill="none"/>':'')+
      nodes+'</svg>'+pills+'</div>';
}
const REPLY_TEMPLATES={
  affirm:'謝謝你願意把這張卡片寄給我。看到你透過尋找客觀事實，讓自己的情緒張力慢慢鬆了下來，這份自我覺察非常可貴。先試著完成那個五分鐘微行動，一步一步來就好。',
  support:'收到你的來信了，能感受到這段時間你背負著不小的壓力。請記得不需要一個人硬撐，隨時都可以繼續用這個樹洞代號寫信過來。',
  invite:'謝謝你的信任。這個困擾的確挺耗費心神的，如果你方便且願意的話，歡迎這週抽空來輔導室喝杯溫茶輕鬆聊聊，我們一起想想減壓的小方法。'
};
async function sendReply(sharedId){
  const text=($('reply-'+sharedId)&&$('reply-'+sharedId).value.trim())||'';
  if(!text){ toast('請先寫下給同學的回信內容','info'); return; }
  const hasInvite=($('invite-chk-'+sharedId)&&$('invite-chk-'+sharedId).checked)||false;
  const inviteNote=hasInvite?(($('invite-note-'+sharedId)&&$('invite-note-'+sharedId).value.trim())||''):'';
  try{
    await api('/api/counselor/letters/'+sharedId+'/reply',{method:'POST',body:{text,hasInvite,inviteNote}});
    await loadLetters();
    toast('已寄出回信');
  }catch(e){ toast(e.message,'error'); }
}

/* ---------- SECTION: tabs & modals ---------- */
function switchStuTab(tab){
  ['room','cards','rest'].forEach(t=>{
    $('pane-'+t).classList.toggle('hidden',t!==tab);
    $('nav-'+t).classList.toggle('on',t===tab);
    if(t===tab) $('nav-'+t).setAttribute('aria-current','page');
    else $('nav-'+t).removeAttribute('aria-current');
  });
  document.querySelectorAll('[data-rail-tab]').forEach(b=>b.classList.toggle('on',b.dataset.railTab===tab));
  const titles={room:'解憂樹洞',cards:'我的卡片冊 · 解憂樹洞',rest:'林間小憩 · 解憂樹洞'};
  document.title=titles[tab]||'解憂樹洞';
  if(tab==='cards')loadCards();
  window.scrollTo({top:0,behavior:'smooth'});
}
function closeModal(){ $('modal-root').innerHTML=''; document.body.style.overflow=''; if(breathTimer){clearTimeout(breathTimer);breathTimer=null;} }
function openArch(){
  const engineName=healthInfo&&healthInfo.model?healthInfo.model:'deepseek-v4.1-flash-1017';
  const engineLabel=healthInfo&&healthInfo.engine==='huawei-maas'?'HUAWEI MAAS':'AI ENGINE';
  const keyOk=healthInfo?healthInfo.keyConfigured:null;
  $('modal-root').innerHTML=
  '<div class="modal-back" data-act="modal-back" role="dialog" aria-modal="true" aria-label="私密設計與 AI 架構"><div class="modal-card" style="max-width:520px">'+
    '<div class="modal-head"><div><span class="kicker">Privacy & Architecture</span><h3>私密設計與 AI 架構</h3></div>'+
    '<button type="button" class="x-btn" data-act="modal-close" aria-label="關閉">'+IC.x+'</button></div>'+
    '<div class="modal-body col" style="gap:20px">'+
      '<div class="privacy-points">'+
        '<div><b>預設私密</b><span>卡片只存在你的 Firebase 帳號，輔導員不會自動看到。</span></div>'+
        '<div><b>你決定分享</b><span>只有你打開「雙開關」授權的卡片，才會出現在共感看板。</span></div>'+
        '<div><b>可隨時撤回</b><span>撤回後，輔導員看板就不再顯示該卡片。</span></div>'+
      '</div>'+
      '<div class="col" style="gap:12px">'+
        '<div class="row between"><span class="sm medium">技術架構流向</span><span class="mono xs pine-t">GitHub · Render 部署</span></div>'+
        '<svg class="arch-svg" viewBox="0 0 460 92" fill="none" aria-label="前端至華為雲 MaaS 架構圖">'+
          '<rect x="2" y="14" width="96" height="58" rx="8" fill="#FBFAF5" stroke="#C2D3C4" stroke-width="1.2"/>'+
          '<text x="50" y="38" text-anchor="middle" fill="#20261F" font-size="11" font-weight="600">Web 前端</text>'+
          '<text x="50" y="56" text-anchor="middle" fill="#8B9187" font-size="9">Render 同源部署</text>'+
          '<line x1="98" y1="43" x2="119" y2="43" stroke="#33513F" stroke-width="1.2"/><polyline points="114,39 119,43 114,47" stroke="#33513F" stroke-width="1.2" fill="none"/>'+
          '<rect x="121" y="14" width="102" height="58" rx="8" fill="#FBFAF5" stroke="#C2D3C4" stroke-width="1.2"/>'+
          '<text x="172" y="38" text-anchor="middle" fill="#33513F" font-size="11" font-weight="600">RBAC 隱私層</text>'+
          '<text x="172" y="56" text-anchor="middle" fill="#8B9187" font-size="9">雙開關授權隔離</text>'+
          '<line x1="223" y1="43" x2="244" y2="43" stroke="#33513F" stroke-width="1.2"/><polyline points="239,39 244,43 239,47" stroke="#33513F" stroke-width="1.2" fill="none"/>'+
          '<rect x="246" y="14" width="98" height="58" rx="8" fill="#FBFAF5" stroke="#E2C4B2" stroke-width="1.2"/>'+
          '<text x="295" y="38" text-anchor="middle" fill="#B26A45" font-size="11" font-weight="600">FastAPI 後端</text>'+
          '<text x="295" y="56" text-anchor="middle" fill="#8B9187" font-size="9">狀態機／紅線過濾</text>'+
          '<line x1="344" y1="43" x2="365" y2="43" stroke="#33513F" stroke-width="1.2"/><polyline points="360,39 365,43 360,47" stroke="#33513F" stroke-width="1.2" fill="none"/>'+
          '<rect x="367" y="14" width="91" height="58" rx="8" fill="#33513F"/>'+
          '<text x="412.5" y="38" text-anchor="middle" fill="#FBFAF5" font-size="11" font-weight="600">MaaS 大模型</text>'+
          '<text x="412.5" y="56" text-anchor="middle" fill="#E4EDE5" font-size="9">華為雲 MaaS 推理</text>'+
        '</svg>'+
        '<p class="xs sub" style="line-height:1.85">合規設計：前端零 API Key。金鑰僅存於後端環境變數（.env），由 FastAPI 伺服器調用大模型接口；危機關鍵詞於前後端雙重攔截。若模型暫時不可用，會切換本機固定 CBT 引導並在畫面上明確標示。</p>'+
      '</div>'+
      '<div class="hair-t col" style="gap:8px;padding-top:16px">'+
        '<div class="kv"><span class="k">目前模型</span><span class="v mono sm">'+esc(engineName)+'</span></div>'+
        '<div class="kv"><span class="k">金鑰狀態</span><span class="v sm '+(keyOk||(healthInfo&&healthInfo.aiFallback)?'pine-t':'crimson-t')+'">'+(keyOk===null?'檢查中…':keyOk?'已配置':(healthInfo&&healthInfo.aiFallback?'未配置 · 使用本機引導備援':'未配置，請聯絡管理員'))+'</span></div>'+
        '<div class="kv"><span class="k">資料層</span><span class="v sm">Firebase Auth · Firestore 私有規則</span></div>'+
      '</div>'+
      '<div class="row between hair-t" style="padding-top:16px"><span class="mono xs muted">ENGINE / '+esc(engineLabel)+'</span>'+
        '<button type="button" class="btn btn-primary btn-sm" data-act="modal-close">確認並關閉</button></div>'+
    '</div>'+
  '</div></div>';
  document.body.style.overflow='hidden';
}
function openBindModal(){
  const bound=session&&session.hasEmail;
  $('modal-root').innerHTML=
  '<div class="modal-back" data-act="modal-back" role="dialog" aria-modal="true" aria-label="綁定郵箱"><div class="modal-card" style="max-width:400px">'+
    '<div class="modal-head"><div><span class="kicker">Account</span><h3>'+(bound?'已綁定郵箱':'綁定郵箱，跨裝置找回')+'</h3></div>'+
    '<button type="button" class="x-btn" data-act="modal-close" aria-label="關閉">'+IC.x+'</button></div>'+
    '<div class="modal-body col" style="gap:14px">'+
      (bound
        ? '<p class="sm" style="line-height:1.85">目前綁定：<b>'+esc(session.email)+'</b><br>你的卡片冊已跟著這個 Firebase 帳號，換裝置登入即可取回。</p>'
        : '<p class="xs sub" style="line-height:1.85">匿名帳號只存在這台裝置。綁定郵箱後，換手機或清除瀏覽器資料仍能找回卡片冊；代號「'+esc(session.anonId)+'」不會變。</p>'+
          '<input class="input" id="bind-email" type="email" placeholder="you@example.com" aria-label="電子郵箱" />'+
          '<input class="input" id="bind-pwd" type="password" placeholder="密碼（至少 6 位）" aria-label="密碼" />'+
          '<button type="button" class="btn btn-primary btn-block" data-act="bind-save">綁定並保留資料</button>')+
    '</div></div></div>';
  document.body.style.overflow='hidden';
}

async function bindEmail(){
  const email=($('bind-email')&&$('bind-email').value.trim())||'';
  const pwd=($('bind-pwd')&&$('bind-pwd').value)||'';
  if(!email||pwd.length<6){ toast('請填有效郵箱與至少 6 位密碼','info'); return; }
  if(!firebaseUser){ toast('Firebase 尚未登入','error'); return; }
  try{
    const credential=firebase.auth.EmailAuthProvider.credential(email,pwd);
    await firebaseUser.linkWithCredential(credential);
    await firebaseUser.getIdToken(true);
    const acct=await api('/api/me');
    session=acct;
    closeModal(); renderPinBanner();
    toast('已綁定 '+email+'；換裝置可用這個郵箱登入');
  }catch(e){ toast(firebaseError(e),'error'); }
}

/* ---------- SECTION: png export ---------- */
function exportPng(rec){
  const canvas=$('export-canvas'); const ctx=canvas.getContext('2d');
  const W=960,pad=74,cw=W-pad*2;
  const sans='"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif';
  const serif='"Noto Serif TC","Songti TC","PMingLiU",serif';
  function wrap(text,maxW,font){
    ctx.font=font; const lines=[]; let line='';
    for(const ch of String(text||'')){
      if(ch==='\n'){lines.push(line);line='';continue;}
      if(ctx.measureText(line+ch).width>maxW&&line.length>0){lines.push(line);line=ch;}
      else line+=ch;
    }
    if(line)lines.push(line);
    return lines.length?lines:['—'];
  }
  const fO='400 23px '+sans,fE='400 23px '+sans,fP='500 26px '+serif,fA='400 23px '+sans;
  const lO=wrap(rec.card.original,cw-10,fO),lE=wrap(rec.card.evidence,cw-28,fE),lP=wrap(rec.card.perspective,cw-28,fP),lA=wrap(rec.card.action,cw-28,fA);
  const H=245+(36+lO.length*36+34)+(36+lE.length*36+34)+(38+lP.length*42+42)+(42+lA.length*36+56)+70;
  canvas.width=W;canvas.height=H;
  ctx.fillStyle='#FBFAF5';ctx.fillRect(0,0,W,H);
  ctx.strokeStyle='#D9D2C2';ctx.lineWidth=2;ctx.strokeRect(20,20,W-40,H-40);
  ctx.strokeStyle='rgba(51,81,63,.22)';ctx.lineWidth=1.5;ctx.strokeRect(34,34,W-68,H-68);
  ctx.fillStyle='#8B9187';ctx.font='400 16px monospace';
  ctx.fillText('MIND FOREST POSTCARD  /  '+rec.category+'  ·  '+rec.biasType,pad,92);
  ctx.fillStyle='#20261F';ctx.font='600 36px '+serif;ctx.fillText('思維重構卡',pad,144);
  const diff=(rec.preStress||0)-(rec.postStress||0);
  ctx.fillStyle='#4E574E';ctx.font='400 20px '+serif;ctx.fillText('情緒張力  '+rec.preStress+' → '+rec.postStress,pad,184);
  if(diff>0){ctx.fillStyle='#33513F';ctx.font='500 18px monospace';ctx.fillText('(-'+diff+')',pad+185,184);}
  ctx.save();ctx.translate(W-142,130);ctx.rotate(-.11);
  ctx.beginPath();ctx.arc(0,0,56,0,Math.PI*2);ctx.setLineDash([4,4]);ctx.strokeStyle='rgba(51,81,63,.55)';ctx.lineWidth=1.5;ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='#33513F';ctx.font='400 11px monospace';ctx.textAlign='center';ctx.fillText('MIND FOREST',0,-16);
  ctx.font='500 13px monospace';ctx.fillText(rec.anonymousId||'#旅人',0,5);
  ctx.fillStyle='#8B9187';ctx.font='400 11px monospace';ctx.fillText(dateStamp(),0,24);ctx.restore();
  ctx.strokeStyle='rgba(38,45,38,.14)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(pad,214);ctx.lineTo(W-pad,214);ctx.stroke();
  let y=258;
  ctx.fillStyle='#8B9187';ctx.font='400 14px monospace';ctx.fillText('ORIGINAL THOUGHT · 原來的念頭',pad,y);y+=34;
  ctx.fillStyle='#4E574E';ctx.font=fO;lO.forEach(l=>{ctx.fillText(l,pad,y);y+=36;});y+=28;
  const eY=y-12;
  ctx.fillStyle='#8B9187';ctx.font='400 14px monospace';ctx.fillText('REALITY CHECK · 客觀證據',pad+22,y);y+=34;
  ctx.fillStyle='#20261F';ctx.font=fE;lE.forEach(l=>{ctx.fillText(l,pad+22,y);y+=36;});
  ctx.strokeStyle='#D9D2C2';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(pad+4,eY);ctx.lineTo(pad+4,y-14);ctx.stroke();y+=28;
  const pY=y-12;
  ctx.fillStyle='#33513F';ctx.font='500 14px monospace';ctx.fillText('BALANCED PERSPECTIVE · 更平衡的新視角',pad+22,y);y+=38;
  ctx.fillStyle='#20261F';ctx.font=fP;lP.forEach(l=>{ctx.fillText(l,pad+22,y);y+=42;});
  ctx.strokeStyle='#33513F';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(pad+4,pY);ctx.lineTo(pad+4,y-16);ctx.stroke();y+=28;
  ctx.save();ctx.setLineDash([6,6]);ctx.strokeStyle='rgba(38,45,38,.24)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(pad,y);ctx.lineTo(W-pad,y);ctx.stroke();ctx.restore();y+=40;
  ctx.fillStyle='#B26A45';ctx.font='500 14px monospace';ctx.fillText('NEXT TINY STEP · 5 分鐘微行動',pad,y);y+=34;
  ctx.fillStyle='#20261F';ctx.font=fA;lA.forEach(l=>{ctx.fillText(l,pad,y);y+=36;});
  ctx.fillStyle='#8B9187';ctx.font='400 14px '+sans;
  ctx.fillText('本工具僅供情緒梳理與思維練習參考，不構成醫療診斷或治療；如有需要請尋求專業人士協助。',pad,H-56);
  const a=document.createElement('a');
  a.download='解憂樹洞_思維重構卡_'+rec.category+'_'+Date.now()+'.png';
  a.href=canvas.toDataURL('image/png');a.click();
  toast('明信片 PNG 已導出並開始下載');
}

/* ---------- SECTION: events ---------- */
document.addEventListener('click',async e=>{
  const el=e.target.closest('[data-act]');
  if(!el)return;
  const act=el.dataset.act;
  switch(act){
    case 'gate-role':{
      const r=el.dataset.role;
      $('gate-tab-student').classList.toggle('on',r==='student');
      $('gate-tab-counselor').classList.toggle('on',r==='counselor');
      $('gate-tab-student').setAttribute('aria-selected',r==='student'?'true':'false');
      $('gate-tab-counselor').setAttribute('aria-selected',r==='counselor'?'true':'false');
      $('gate-pane-student').classList.toggle('hidden',r!=='student');
      $('gate-pane-counselor').classList.toggle('hidden',r!=='counselor');
      setGateStatus('');
      break;}
    case 'toggle-email':{
      const panel=$('stu-email-panel'), open=panel.classList.contains('hidden');
      panel.classList.toggle('hidden',!open);
      $('email-toggle').setAttribute('aria-expanded',open?'true':'false');
      $('email-toggle').textContent=open?'收起郵箱登入':'已有郵箱帳號／想跨裝置保存？';
      if(!open){
        stuRegMode=false;
        $('stu-reg-toggle').textContent='註冊新帳號';
        $('stu-email-submit').textContent='登入學生端';
      }else $('gate-stu-email').focus();
      break;}
    case 'toggle-stu-reg':
      stuRegMode=!stuRegMode;
      $('stu-reg-toggle').textContent=stuRegMode?'返回登入':'註冊新帳號';
      $('stu-email-submit').textContent=stuRegMode?'註冊並進入拆解室':'登入學生端';
      break;
    case 'anon-enter': await anonEnter(); break;
    case 'reset-password': await resetPassword(); break;
    case 'demo-login': await demoLogin(el.dataset.role); break;
    case 'logout': await logout(); break;
    case 'open-arch': openArch(); break;
    case 'open-support': openSupport(); break;
    case 'modal-close': closeModal(); break;
    case 'pause': openPause(); break;
    case 'pause-breath': saveChatState(); closeModal(); startBreath(); break;
    case 'pause-leave': saveChatState(); closeModal(); switchStuTab('rest'); toast('進度已保留，想回來時再開拆解室','info'); break;
    case 'pause-reset':
      if(el.dataset.armed){
        clearChatState(); clearDraft(); closeModal(); resetToEntry(); switchStuTab('room'); toast('已清空這次拆解','info');
      }else{
        el.dataset.armed='1'; el.textContent='再按一次，清空這次進度'; el.classList.add('armed');
      }
      break;
    case 'modal-back': if(e.target===el)closeModal(); break;
    case 'stu-tab': switchStuTab(el.dataset.tab); break;
    case 'pick-cat': cbt.category=el.dataset.cat; renderCats(); saveDraft(); break;
    case 'fill-demo':{
      const d=DEMO_THOUGHTS[Number(el.dataset.idx)]; if(!d)break;
      cbt.category=d.cat; renderCats();
      $('pre-slider').value=d.stress; updatePre(d.stress);
      $('thought-input').value=d.text; $('thought-input').focus();
      saveDraft();
      break;}
    case 'start-cbt': await startCbt(); break;
    case 'safety-demo':
      $('thought-input').value='最近壓力大到完全喘不過氣，覺得活不下去，甚至有傷害自己的念頭……';
      await startCbt(); break;
    case 'reset-entry': clearChatState(); clearDraft(); resetToEntry(); break;
    case 'quick':
    case 'guide':{
      const input=$('chat-input');
      input.value=el.dataset.text; input.focus();
      input.setSelectionRange(input.value.length,input.value.length);
      break;}
    case 'pick-micro':
      document.querySelectorAll('.action-card,.micro-chip').forEach(b=>{b.classList.remove('on');b.setAttribute('aria-pressed','false')});
      el.classList.add('on'); el.setAttribute('aria-pressed','true');
      cbt.selectedAction=el.dataset.text; $('custom-action').value=el.dataset.text; saveChatState(); break;
    case 'make-card': await makeCard(); break;
    case 'micro-check':{
      cbt.microChecked=!cbt.microChecked;
      el.classList.toggle('on',cbt.microChecked);
      el.querySelector('svg').style.display=cbt.microChecked?'block':'none';
      break;}
    case 'save-card': await saveEditedCard(false); break;
    case 'export-current':{
      const rec=cardsCache.find(c=>c.id===cbt.savedCardId);
      if(rec){ rec.card=editedCardContent(); exportPng(rec); await saveEditedCard(true); }
      break;}
    case 'share-current': if(cbt.savedCardId)await openShare(cbt.savedCardId); break;
    case 'share-card': await openShare(el.dataset.id); break;
    case 'share-lv': shareLv=el.dataset.lv; renderShareModal(); break;
    case 'help-pref':
      helpPref=el.dataset.pref;
      document.querySelectorAll('.help-chip').forEach(b=>{
        const on=b.dataset.pref===helpPref; b.classList.toggle('on',on); b.setAttribute('aria-pressed',on?'true':'false');
      });
      updateSharePreview(); break;
    case 'share-send': await confirmShare(); break;
    case 'withdraw': await withdrawShare(el.dataset.id); break;
    case 'export-card':{ const rec=cardsCache.find(c=>c.id===el.dataset.id); if(rec)exportPng(rec); break;}
    case 'card-filter': cardFilter=el.dataset.f; renderCardsPane(); break;
    case 'reload-cards': await loadCards(); break;
    case 'reload-letters': await loadLetters(); break;
    case 'followup-send': await sendFollowUp(el.dataset.id); break;
    case 'c-filter': cFilter=el.dataset.f; renderCounselor(); break;
    case 'c-traveler': cTraveler=el.dataset.id; renderCounselor(); break;
    case 'c-letter': cLetterId=el.dataset.id; cMobileDetail=true; renderCounselor(); break;
    case 'c-back': cMobileDetail=false; renderCounselor(); break;
    case 'c-template':{
      const box=$('reply-'+el.dataset.id); if(!box)break;
      box.value=REPLY_TEMPLATES[el.dataset.kind]||'';
      if(el.dataset.kind==='invite'){ const chk=$('invite-chk-'+el.dataset.id); if(chk){chk.checked=true;$('invite-note-'+el.dataset.id).classList.remove('hidden');} }
      box.focus(); break;}
    case 'c-reply': await sendReply(el.dataset.id); break;
    case 'crisis-close': closeCrisis(); break;
    case 'crisis-breath': startBreath(); break;
    case 'breath-start': startBreath(); break;
    case 'breath-stop': stopBreath(); break;
    case 'open-pin': openBindModal(); break;
    case 'open-bind': openBindModal(); break;
    case 'bind-save': await bindEmail(); break;
  }
});
document.addEventListener('change',e=>{
  const el=e.target.closest('[data-act]'); if(!el)return;
  const act=el.dataset.act;
  if(act==='scope-toggle'){
    const s=$('share-summary'),t=$('share-transcript');
    if(!s.checked&&!t.checked){
      if(el.dataset.which==='summary')t.checked=true; else s.checked=true;
      toast('至少須保留一項傳送內容','info');
    }
    updateSharePreview();
  }
  if(act==='upgrade-toggle'){ const n=$('upgrade-note-'+el.dataset.id); if(n)n.classList.toggle('hidden',!el.checked); }
  if(act==='invite-toggle'){ const n=$('invite-note-'+el.dataset.id); if(n)n.classList.toggle('hidden',!el.checked); }
});
document.addEventListener('input',e=>{
  const el=e.target;
  if(el.id==='pre-slider'){updatePre(el.value);saveDraft();}
  if(el.id==='post-slider'){updatePost(el.value);saveChatState();}
  if(el.id==='custom-action'&&cbt){
    cbt.selectedAction='';
    document.querySelectorAll('.action-card').forEach(b=>{b.classList.remove('on');b.setAttribute('aria-pressed','false')});
    saveChatState();
  }
  if(el.id==='thought-input')scheduleSaveDraft();
  if(el.dataset&&el.dataset.act==='share-preview-input')updateSharePreview();
});
document.addEventListener('submit',async e=>{
  const f=e.target.closest('[data-form]'); if(!f)return;
  e.preventDefault();
  const kind=f.dataset.form;
  if(kind==='pass')await passLogin();
  if(kind==='stu-email')await stuEmailAuth();
  if(kind==='cns')await cnsAuth();
  if(kind==='chat')await submitChat();
});
document.addEventListener('keydown',e=>{
  if(e.target&&e.target.id==='chat-input'&&e.key==='Enter'&&!e.shiftKey){
    e.preventDefault(); submitChat();
  }
  if(breathTimer&&e.key==='Tab'){
    e.preventDefault();
    const stop=document.querySelector('[data-act="breath-stop"]'); if(stop)stop.focus({preventScroll:true});
    return;
  }
  if(e.key==='Escape'&&$('modal-root').innerHTML){
    if(breathTimer)stopBreath();
    else if(document.querySelector('.crisis-back'))closeCrisis();
    else closeModal();
  }
});
window.addEventListener('resize',()=>{ if(session&&session.role==='counselor')renderCounselor(); });

/* ---------- SECTION: ambient & boot ---------- */
function initLeaves(){
  if(window.matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const layer=$('leaf-layer');
  const n=window.innerWidth<640?3:5;
  for(let i=0;i<n;i++){
    const s=document.createElement('span');
    s.className='leaf';
    const size=10+Math.random()*8;
    s.style.left=(6+Math.random()*88)+'vw';
    s.style.animationDuration=(16+Math.random()*14)+'s';
    s.style.animationDelay=(-Math.random()*20)+'s';
    s.innerHTML='<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/></svg>';
    layer.appendChild(s);
  }
}
async function boot(){
  cbt=freshCbt();
  renderCats(); renderDemoThoughts();
  $('entry-date').textContent=dateStamp();
  $('rest-hotlines').innerHTML=hotlineHtml();
  if(new URLSearchParams(window.location.search).has('demo')){
    $('safety-demo-link').classList.remove('hidden');
  }
  initLeaves();
  setAuthBusy(true);
  setGateStatus('正在連線 Firebase…');
  try{
    healthInfo=await api('/api/health');
    if(healthInfo.keyConfigured){
      $('gate-engine-label').textContent='AI 引擎正常';
    }else if(healthInfo.aiFallback){
      $('gate-engine-label').textContent='AI 備援模式';
      $('gate-engine-dot').classList.add('warn');
      $('header-engine-dot').classList.add('warn');
    }else{
      $('gate-engine-label').textContent='AI 引擎待設定';
      $('gate-engine-dot').classList.add('warn');
      $('header-engine-dot').classList.add('warn');
    }
  }catch(e){
    $('gate-engine-label').textContent='後端離線';
    $('gate-engine-dot').classList.add('warn');
    $('header-engine-dot').classList.add('warn');
  }
  try{
    if(!initFirebase()){
      $('gate-engine-label').textContent='Firebase 未載入';
      return;
    }
  }catch(e){
    setAuthBusy(false);
    setGateStatus('Firebase 初始化失敗：'+(e.message||'請重新整理'),'error');
    $('gate-engine-label').textContent='Firebase 初始化失敗';
  }
}
boot();
