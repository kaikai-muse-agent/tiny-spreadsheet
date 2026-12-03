import fs from'fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const[D,V,R,NM,NA,NU,C]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}));
const E=v=>v&&v.e,fl=Math.floor,isN=v=>typeof v=='number',S=v=>typeof v=='string',isB=v=>typeof v=='boolean';
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+)(?::(\$?[A-Z]\$?\d+))?(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
const at=s=>{s=s.replace(/\$/g,'');return[s.charCodeAt(0)-64,+s.slice(1)]};
const DT=new Date(0);
const Y=(y,m,d)=>{DT.setUTCFullYear(y,m-1,d);return DT.getTime()/864e5+25569};
const W=n=>{DT.setTime((n-25569)*864e5);return[DT.getUTCFullYear(),DT.getUTCMonth()+1,DT.getUTCDate()]};
function ps(src){const ts=[...src.matchAll(K)];let i=0;
const op=v=>ts[i]?.[6]==v;
const bn=(n,o)=>()=>{let a=n();while(o.includes(ts[i]?.[6]))a=['b',ts[i++][6],a,n()];return a};
const pr=()=>{const t=ts[i++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replace(/""/g,'"')];if(t[3]){const a=at(t[3]),b=t[4]&&at(t[4]);return b?['g',...a,...b]:['r',...a]}if(t[5]){const w=t[5].toUpperCase();if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(f());i++;return['f',w,a]}return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['x',w]}const e=f();return i++,e};
const up=()=>{let a=op('-')||op('+')?['n',ts[i++][6],up()]:pr();for(;op('%');i++)a=['p',a];return a};
let f=up;for(const o of['^','*/','+-','&','<>=<='])f=bn(f,o);return f()}
for(const id of fs.readdirSync(I)){const p=O+'/'+id,text=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'),M=new Map();fs.mkdirSync(p,{recursive:true});
for(const line of text.split('\n').filter(Boolean)){const[ref,s]=line.split('\t'),[c,r]=at(ref),x={};if(s[0]=='='){x.a=ps(s.slice(1));x.f=ref}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(r*32+c,x)}
const rc=(n,a=n[1],b=n[2],c=n[3],d=n[4])=>n[0]=='g'?[a<c?a:c,b<d?b:d,a>c?a:c,b>d?b:d]:n[0]=='r'?[a,b,a,b]:null;
const walk=(n,o=new Set())=>{const k=n[0];if(k=='r'||k=='g'){const q=rc(n);for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const x=M.get(r*32+c);if(x&&x.a)o.add(x)}}else for(const a of k=='b'?[n[2],n[3]]:k=='n'?[n[2]]:k=='p'?[n[1]]:k=='f'?n[2]:[])walk(a,o);return o};
const L=[...M.values()].filter(x=>x.a);
const df=(v,p)=>{if(v.c||v.d)return;if(p.includes(v)){for(const x of p.slice(p.indexOf(v)))x.c=1;return}p.push(v);for(const w of walk(v.a))df(w,p);p.pop();v.d=1};
for(const f of L)df(f,[]);
const G=(c,r)=>{const x=M.get(r*32+c)||{v:null};if(!x.a)return x.v;if(x.c)return C;return x.v??(x.v=ev(x.a)??0)};
const X=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=(v,m=X.exec(v))=>isN(v)?v:v==null?0:E(v)?v:isB(v)?v?1:0:m?+m[1]/(m[2]?100:1):V;
const T=v=>S(v)?v:v==null?'':E(v)?v:isB(v)?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const B=v=>isB(v)?v:E(v)?v:v==null?false:isN(v)?v!=0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:V;
const rk=v=>isN(v)?0:S(v)?1:2;
const oc=(a,b)=>{const z=v=>isN(v)?0:S(v)?'':false;if(a==null)a=z(b);if(b==null)b=z(a);const r=rk(a),x=r-rk(b);if(x)return x;if(r==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const fin=x=>isFinite(x)?x:NU;
const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q)for(const v of al(q)){if(E(v))return v;isN(v)&&o.push(v)}else{const v=N(ev(n));if(E(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||E(x)||rk(x)!=rk(v))continue;const o=oc(x,v);if(t==0){if(o==0)return k}else if(o*t<=0)f=k;else break}return f};
const Z=n=>{const v=N(ev(n));return E(v)?v:Math.trunc(v)};
function sd(a,l){if(!a.length||a.length>2)return V;const t=T(ev(a[0]));if(E(t))return t;const n=a.length==2?Z(a[1]):1;if(E(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(a,k){if(a.length!=1)return V;let n=N(ev(a[0]));if(E(n))return n;n=fl(n);if(n<61||n>2958465)return NU;return W(n)[k]}
const ag=(a,g)=>{const x=ns(a);return E(x)?x:g(x)};
const F={SUM:a=>ag(a,x=>fin(x.reduce((s,v)=>s+v,0))),AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):D),MIN:a=>ag(a,x=>x.length?Math.min(...x):0),MAX:a=>ag(a,x=>x.length?Math.max(...x):0),COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)for(const v of al(q))isN(v)&&n++;else{const v=ev(x);isN(v)?n++:isB(v)||S(v)&&!E(N(v))?n++:0}}return n},IF:a=>{if(a.length<2||a.length>3)return V;const c=B(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},VLOOKUP:a=>{if(a.length<3||a.length>4)return V;const v=ev(a[0]);if(E(v))return v;if(v==null)return NA;const q=rc(a[1]);if(!q)return V;const c=Z(a[2]);if(E(c))return c;const p=a.length==4?B(ev(a[3])):true;if(E(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=lk(v,al([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?NA:G(q[0]+c-1,q[1]+k)},INDEX:a=>{if(a.length<2||a.length>3)return V;const q=rc(a[0]);if(!q)return V;let r=Z(a[1]);if(E(r))return r;let c=1;if(a.length==3){c=Z(a[2]);if(E(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return G(q[0]+c-1,q[1]+r-1)},MATCH:a=>{if(a.length<2||a.length>3)return V;const v=ev(a[0]);if(E(v))return v;if(v==null)return NA;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length==3){t=Z(a[2]);if(E(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return NA;const k=lk(v,al(q),t);return k<0?NA:k+1},CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?al(q):[ev(x)]){const t=T(v);if(E(t))return t;s+=t}}return s},LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{if(a.length!=1)return V;const t=T(ev(a[0]));return E(t)?t:t.length},DATE:a=>{if(a.length!=3)return V;const p=a.map(Z),e=p.find(E);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return NU;const mo=y*12+m-1,yy=fl(mo/12),s=Y(yy,mo-yy*12+1,1)+d-1;return s<61||s>2958465?NU:fin(s)},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){
case 'l':return n[1];
case 'r':return G(n[1],n[2]);
case 'g':return V;
case 'x':return NM;
case 'n':{const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return E(x)?x:-x}
case 'p':{const x=N(ev(n[1]));return E(x)?x:x/100}
case 'f':{const f=F[n[1]];return f?f(n[2]):NM}
default:{const op=n[1],a=ev(n[2]),b=ev(n[3]);if(op=='&'){const s=T(a);if(E(s))return s;const t=T(b);return E(t)?t:s+t}if('=<>'.includes(op[0])){if(E(a))return a;if(E(b))return b;const o=oc(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}const x=N(a);if(E(x))return x;const y=N(b);if(E(y))return y;if(op=='/')return y==0?D:fin(x/y);if(op=='^'){if(x==0&&y==0)return NU;if(x==0&&y<0)return D;const p=x**y;return p!=p?NU:fin(p)}return fin(op=='+'?x+y:op=='-'?x-y:x*y)}}}
const fm=v=>E(v)?v.e:isB(v)?v?'TRUE':'FALSE':S(v)?JSON.stringify(v):''+v;
fs.writeFileSync(p+'/values.txt',L.map(x=>x.f+'\t'+fm(G(...at(x.f)))+'\n').join(''))}
