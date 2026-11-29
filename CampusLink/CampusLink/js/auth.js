// Temporary browser database: accounts in localStorage; login session lasts only for this tab.
const Auth={
 async hash(p){const s='campuslink:'+p;try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return'f'+h}},
 users(){try{return JSON.parse(localStorage.getItem('cl_users'))||[]}catch{return[]}},
 save(u){localStorage.setItem('cl_users',JSON.stringify(u))},
 async init(){if(!this.users().length)this.save([{username:'student',name:'Demo Student',hash:await this.hash('student123')},{username:'admin',name:'Administrator',hash:await this.hash('admin123')}])},
 // session is kept in sessionStorage AND window.name, so it still works in browsers that don't share storage between local files
 start(x){const s={username:x.username,name:x.name};try{sessionStorage.setItem('cl_s',JSON.stringify(s))}catch{}window.name=JSON.stringify({cl:s})},
 me(){try{const s=JSON.parse(sessionStorage.getItem('cl_s'));if(s&&s.username)return s}catch{}try{const w=JSON.parse(window.name);if(w&&w.cl&&w.cl.username)return w.cl}catch{}return null},
 logout(){try{sessionStorage.removeItem('cl_s')}catch{}window.name=''},
 async login(u,p){await this.init();const x=this.users().find(a=>a.username==String(u).trim().toLowerCase());
  if(x&&x.hash==await this.hash(p||'')){this.start(x);return{ok:true}}return{error:'Wrong username or password'}},
 async register(u,p,name){await this.init();u=String(u).trim().toLowerCase();
  if(!/^[a-z0-9_]{3,20}$/.test(u))return{error:'Username: 3-20 letters/numbers'};
  if(String(p||'').length<6)return{error:'Password must be 6+ characters'};
  if(this.users().some(a=>a.username==u))return{error:'Username already taken'};
  const x={username:u,name:String(name||u).slice(0,40),hash:await this.hash(p)};this.save([...this.users(),x]);this.start(x);return{ok:true}}};
