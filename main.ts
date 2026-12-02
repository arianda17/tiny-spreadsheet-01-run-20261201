import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';//sheet
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const EC=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'],X=n=>({e:n});
const e=v=>v&&v.e!==undefined;
const fi=x=>isFinite(x)?x:X(5),wh=v=>e(v)?v:Math.trunc(v);
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const BP={'^':5,'*':4,'/':4,'+':3,'-':3,'&':2,'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'%':6};
function P(s){const t=[];let m,i=0;TK.lastIndex=0;while(m=TK.exec(s))t.push(m);
const ex=p=>{let a=nu();for(;BP[t[i]?.[5]]>p;){const o=t[i++][5];if(o==='%')a=[4,a];else a=[6,o,a,ex(BP[o])]}return a};
const nu=()=>{const x=t[i++];
if(x[1])return[0,+x[1]];
if(x[2])return[0,x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[p,q=p]=x[3].replaceAll('$','').split(':').map(at);return[1,[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])],p===q]}
if(x[4]){const w=x[4].toUpperCase();
if(t[i]?.[5]==='('){const a=[];for(i++;t[i]?.[5]!==')';t[i]?.[5]===','&&i++)a.push(ex(0));i++;return[5,w,a]}
return w==='TRUE'||w==='FALSE'?[0,w==='TRUE']:[2,w]}
if(x[5]==='('){const y=ex(0);i++;return y}
if(x[5]==='-'||x[5]==='+')return[3,x[5],ex(6)];
return[2,'']};
return ex(0)}
const E0=Date.UTC(1899,11,30);
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let Q;
const N=v=>typeof v=='number'?v:v===null?0:e(v)?v:typeof v=='boolean'?+v:(Q=R.exec(v))?Q[2]?+Q[1]/100:+Q[1]:X(1);
const T=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??X(1);
const rk=v=>({number:0,string:1})[typeof v]??2;
const nz=(v,o)=>v===null?({number:0,string:''})[typeof o]??false:v;
const ord=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
function W(s){const M={},Q=[],Y=[];
for(const l of s.split('\n')){if(!l)continue;const[r,c]=l.split('\t'),[a,b]=at(r),x=[a,b];
if(c[0]==='='){x.f=P(c.slice(1));Q.push(r);Y.push(x)}else x.v=c[0]==="'"?c.slice(1):({TRUE:true,FALSE:false})[c]??(/^-?\d+(\.\d+)?$/.test(c)?+c:c);M[b*32+a]=x}
const nm=(n,o)=>{if(n[0]===1)o.push(n[1]);else if(n[0]===5)for(const a of n[2])nm(a,o);else for(const a of n)if(a&&typeof a=='object')nm(a,o)};
for(const f of Y){const o=[];nm(f.f,o);f.d=Y.filter(x=>o.some(([a,b,c,d])=>x[0]>=a&&x[0]<=c&&x[1]>=b&&x[1]<=d))}
const cy=new Set();
const rc=(x,t,s)=>x.d.some(w=>w===t||!s.has(w)&&s.add(w)&&rc(w,t,s));
for(const f of Y)if(f.d.some(w=>rc(w,f,new Set([f]))))cy.add(f);
const g=(c,r)=>{const x=M[r*32+c];return!x?null:!x.f?x.v:cy.has(x)?X(6):x.v??(x.v=ev(x.f)??0)};
const R2=n=>n[0]===1?n[1]:null;
const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
const U2=a=>{const o=[];for(const n of a){const q=R2(n);if(q)for(const v of A(q)){if(e(v))return v;if(v===+v)o.push(v)}else{const v=N(ev(n));if(e(v))return v;o.push(v)}}return o};
const K=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(o*t<=0)f=k;else break}return f};
const ck=(a,l,h)=>a.length<l||a.length>h;
const S=(a,l)=>{if(ck(a,1,2))return X(1);const t=T(ev(a[0]));if(e(t))return t;const n=a[1]?wh(N(ev(a[1]))):1;if(e(n))return n;if(n<0)return X(1);return l?t.slice(0,n):t.slice(t.length-n)};
const Y2=(a,k)=>{if(ck(a,1,1))return X(1);let n=N(ev(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return X(5);return new Date(E0+n*864e5).toISOString().slice(0,10).split('-').map(Number)[k]};
const Ag=f=>a=>{const x=U2(a);return e(x)?x:f(x)};
const F={
SUM:Ag(x=>fi(x.reduce((s,y)=>s+y,0))),AVERAGE:Ag(x=>x.length?fi(x.reduce((s,y)=>s+y,0)/x.length):X(0)),
MIN:Ag(x=>x.reduce((m,y)=>y<m?y:m,x[0]??0)),MAX:Ag(x=>x.reduce((m,y)=>y>m?y:m,x[0]??0)),
COUNT:a=>{let n=0;for(const x of a){const q=R2(x);if(q)n+=A(q).filter(v=>v===+v).length;else{const v=ev(x);n+=v===+v||typeof v=='boolean'||typeof v=='string'&&!e(N(v))?1:0}}return n},
IF:a=>{if(ck(a,2,3))return X(1);const c=B(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(ck(a,3,4))return X(1);const v=ev(a[0]);if(e(v))return v;if(v===null)return X(4);const q=R2(a[1]);if(!q)return X(1);const c=wh(N(ev(a[2])));if(e(c))return c;const p=a[3]?B(ev(a[3])):true;if(e(p))return p;if(c<1)return X(1);if(c>q[2]-q[0]+1)return X(2);const k=K(v,A([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return X(4);return g(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(ck(a,2,3))return X(1);const q=R2(a[0]);if(!q)return X(1);let r=wh(N(ev(a[1])));if(e(r))return r;let c=1;if(a[2]){c=wh(N(ev(a[2])));if(e(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return X(1);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return X(2);return g(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(ck(a,2,3))return X(1);const v=ev(a[0]);if(e(v))return v;if(v===null)return X(4);const q=R2(a[1]);if(!q)return X(1);let t=1;if(a[2]){t=wh(N(ev(a[2])));if(e(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return X(4);const k=K(v,A(q),t);return k<0?X(4):k+1},
CONCAT:a=>{let s='';for(const x of a)for(const v of R2(x)?A(R2(x)):[ev(x)]){const t=T(v);if(e(t))return t;s+=t}return s},
LEFT:a=>S(a,1),RIGHT:a=>S(a,0),
LEN:a=>{if(ck(a,1,1))return X(1);const t=T(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(ck(a,3,3))return X(1);const p=a.map(x=>wh(N(ev(x)))),z=p.find(e);if(z)return z;const[y,m,d]=p;if(y<100||y>9999)return X(5);const s=(Date.UTC(y,m-1,d)-E0)/864e5;if(!isFinite(s)||s<61||s>2958465)return X(5);return s},
YEAR:a=>Y2(a,0),MONTH:a=>Y2(a,1),DAY:a=>Y2(a,2)};
function ev(n){const k=n[0];
if(k===0)return n[1];
if(k===1)return n[2]?g(n[1][0],n[1][1]):X(1);
if(k===2)return X(3);
if(k===3){const v=ev(n[2]),x=N(v);return n[1]==='+'?v:e(x)?x:-x||0}
if(k===4){const x=N(ev(n[1]));return e(x)?x:x/100}
if(k===5)return(F[n[1]]||(()=>X(3)))(n[2]);
if(k===6){const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o==='&'){const s=T(a),t=T(b);return e(s)?s:e(t)?t:s+t}
if(!'+-*/^&'.includes(o)){if(e(a))return a;if(e(b))return b;const r=ord(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}
const x=N(a),y=N(b);if(e(x))return x;if(e(y))return y;
if(o==='+'||o==='-'||o==='*')return fi(o==='+'?x+y:o==='-'?x-y:x*y);
if(o==='/')return y===0?X(0):fi(x/y);
if(x===0&&y===0)return X(5);if(x===0&&y<0)return X(0);
const p=x**y;return p!==p?X(5):fi(p)}
return X(1)}
const fm=v=>e(v)?EC[v.e]:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
return Q.map(r=>r+'\t'+fm(g(...at(r)))).join('\n')+(Q[0]?'\n':'')}
for(const id of rd(I)){const o=O+'/'+id;mk(o,{recursive:true});wf(o+'/values.txt',W(rf(I+'/'+id+'/workbook.txt','utf8')))}
