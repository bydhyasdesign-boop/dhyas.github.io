/* DHYAS Miauversário: contingência local, sem credenciais ou dados pessoais.
   Não representa validação do servidor. O atendimento confirma o benefício. */
(()=>{
 const MIN=2, MAX=10, KEY='dhyas_miau_local_v1', OFFICIAL_KEY='dhyas_miau_official_year_v1', SESSION='dhyas_miau_cupom';
 const memory=new Map();
 function get(k){for(const storage of ['localStorage','sessionStorage'])try{const v=globalThis[storage].getItem(k);if(v)return v}catch{}return memory.get(k)||null}
 function set(k,v){memory.set(k,v);for(const storage of ['localStorage','sessionStorage'])try{globalThis[storage].setItem(k,v)}catch{}}
 const normalize=v=>String(v??'').trim().toUpperCase();
 const official=v=>/^MIAU-[A-F0-9]{16}$/.test(normalize(v));
 const day=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Fortaleza',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).filter(x=>x.type!=='literal').map(x=>[x.type,x.value]).reduce((a,[k,v])=>(a[k]=v,a),{});
 const today=()=>{const d=day();return d.year+d.month+d.day};
 const dayNumber=s=>{if(!/^\d{8}$/.test(s))return NaN;const d=new Date(Date.UTC(+s.slice(0,4),+s.slice(4,6)-1,+s.slice(6,8)));return d.toISOString().slice(0,10).replace(/-/g,'')===s?Math.floor(+d/86400000):NaN};
 function monthEnd(issued){if(!Number.isFinite(dayNumber(issued)))return null;const y=+issued.slice(0,4),m=+issued.slice(4,6),d=+issued.slice(6,8);const last=new Date(Date.UTC(y,m+1,0)).getUTCDate();return new Date(Date.UTC(y,m,Math.min(d,last))).toISOString().slice(0,10).replace(/-/g,'')}
 function localRecord(v){const code=normalize(v),m=/^MIAU-LOCAL-(\d{2})-(\d{8})-([A-F0-9]{8})$/.exec(code);if(!m||+m[1]<MIN||+m[1]>MAX)return null;const issued=m[2],end=monthEnd(issued);if(!end||dayNumber(today())<dayNumber(issued))return null;return {code,percent:+m[1],manual:true,year:Number(issued.slice(0,4)),expires:end.slice(6,8)+'/'+end.slice(4,6)+'/'+end.slice(0,4),end}}
 function parse(v){const c=localRecord(v);return c&&dayNumber(today())<dayNumber(c.end)?c:null}
 function existingLocal(){return parse(get(KEY))}
 function localIssuedThisYear(){const c=localRecord(get(KEY));return !!c&&String(c.year)===today().slice(0,4)}
 function randomBytes(n){const b=new Uint8Array(n);if(globalThis.crypto?.getRandomValues)globalThis.crypto.getRandomValues(b);else for(let i=0;i<n;i++)b[i]=Math.floor(Math.random()*256);return b}
 function randomPercent(){let b;do{b=randomBytes(1)[0]}while(b>=252);return MIN+b%(MAX-MIN+1)}
 function issue(){const stored=existingLocal();if(stored)return stored;if(localIssuedThisYear()||officialIssuedThisYear()||existingOfficial())return null;const pct=randomPercent(),code='MIAU-LOCAL-'+String(pct).padStart(2,'0')+'-'+today()+'-'+Array.from(randomBytes(4),n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();set(KEY,code);return parse(code)}
 function rememberOfficial(code,percent,validity,referenceYear){if(!official(code)||!Number.isFinite(percent)||percent<MIN||percent>MAX||!Number.isFinite(Date.parse(validity))||Date.parse(validity)<=Date.now())return;const old=officialRecord(),year=/^\d{4}$/.test(String(referenceYear))?String(referenceYear):old?.code===normalize(code)?old.year:today().slice(0,4);set(OFFICIAL_KEY,JSON.stringify({code:normalize(code),percent,validity,year}))}
 function officialRecord(){try{const c=JSON.parse(get(OFFICIAL_KEY)||'null');return c&&official(c.code)&&Number.isFinite(c.percent)&&c.percent>=MIN&&c.percent<=MAX&&/^\d{4}$/.test(String(c.year))&&Number.isFinite(Date.parse(c.validity))?c:null}catch{return null}}
 function existingOfficial(){const c=officialRecord();return c&&Date.parse(c.validity)>Date.now()?c:null}
 function officialIssuedThisYear(){const c=officialRecord();return !!c&&String(c.year)===today().slice(0,4)}
 function incoming(){try{const q=new URLSearchParams(location.search).get('cupom');const code=normalize(q===null?sessionStorage.getItem(SESSION):q);if(official(code)||parse(code)){if(q!==null)remember(code);return code}return ''}catch{return ''}}
 function remember(code){try{if(official(code)||parse(code))sessionStorage.setItem(SESSION,normalize(code));else {sessionStorage.removeItem(SESSION);const u=new URL(location.href);if(u.searchParams.has('cupom')){u.searchParams.delete('cupom');history.replaceState(history.state,'',u.href)}}}catch{}}
 function failure(err){return err?.name==='TypeError'||err?.name==='AbortError'||err?.name==='TimeoutError'||err?.miauUnavailable===true}
 function unavailable(status){return status===408||status===502||status===503||status===504||status===500||status===521||status===522||status===523||status===524}
 async function request(url,opts){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),4500);try{const response=await fetch(url,{...opts,signal:controller.signal});return response}finally{clearTimeout(timer)}}
 function pendingMessage(code){const c=parse(code);return c?'Miau! Presente de '+c.percent+'% informado. O benefício será confirmado no atendimento.':'Cupom informado; validação a confirmar no atendimento.'}
 window.DhyasMiau={normalize,official,parse,issue,existingLocal,existingOfficial,localIssuedThisYear,officialIssuedThisYear,rememberOfficial,monthEnd,incoming,remember,failure,unavailable,request,pendingMessage};
})();
