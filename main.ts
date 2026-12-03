import{readdirSync as B,readFileSync as H,writeFileSync as K,mkdirSync as X}from'node:fs';
let F=c=>({e:c}),E=v=>v&&v.e,D='#DIV/0!',V='#VALUE!',R='#REF!',N='#NAME?',A='#N/A',U='#NUM!',C='#CIRC!',EP=-2209161600000,NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,Y={TRUE:true,FALSE:false},T,I,P,S,at,m,{MAKEFUN_INPUT_DIR:J='/input',MAKEFUN_OUTPUT_DIR:Q='/output'}=process.env,fin=x=>isFinite(x)?x:F(U),rk=v=>v===+v?0:S_(v)?1:2,ra=a=>Array.isArray(a)?L(a)==2?[...a,...a]:a:null,gi=(a,i)=>{let v=tn(df(a[i]));if(E(v))throw v;return v-(v%1||0)},nz=(v,w)=>v===null?(N_(w)?0:S_(w)?'':false):v,G=(x,y,f)=>a=>L(a)<x||L(a)>y?F(V):f(a),M=Math,N_=v=>typeof v=='number',S_=v=>typeof v=='string',B_=v=>typeof v=='boolean',L=a=>a.length;
let df=v=>Array.isArray(v)?L(v)==2?cv(v[0],v[1]):F(V):v,
cv=(c,r)=>{let x=at[r*32+c];if(!x)return null;if(!x.f||x.y)return x.f?F(C):x.v;return x.v??=df(run(x.p))??0},
tn=v=>N_(v)||v===null?v||0:E(v)?v:B_(v)?+v:(m=NT.exec(v))?+m[1]/(m[2]?100:1):F(V),
tx=v=>S_(v)||v===null?v||'':E(v)?v:B_(v)?v?'TRUE':'FALSE':''+ +v.toPrecision(15),
tb=v=>B_(v)?v:E(v)?v:v===null||N_(v)?!!v:Y[v.toUpperCase()]??F(V),
od=(a,b)=>{a=nz(a,b);b=nz(b,a);let x=rk(a),y=rk(b);if(x-y)return x-y;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)},
lk=(v,A,t)=>{if(v===null||E(v))return-1;let f=-1;for(let[k,x]of A.entries()){if(x===null||E(x)||rk(x)-rk(v))continue;let o=od(x,v);if(t==0){if(o==0)return k;continue}if(t==1?o<=0:o>=0)f=k;else break}return f},
cs=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o},
nm=a=>{let o=[];for(let x of a){let q=ra(x);if(q){for(let v of cs(q)){if(E(v))throw v;if(N_(v))o.push(v)}}else{let v=tn(df(x));if(E(v))throw v;o.push(v)}}return o},
bi=(o,a,b)=>{a=df(a);b=df(b);if(o=='&'){let s=tx(a),t=tx(b);return E(s)?s:E(t)?t:s+t}if('+-*/^'.includes(o)){let x=tn(a),y=tn(b);if(E(x))return x;if(E(y))return y;if('+-*'.includes(o))return fin(eval('x'+o+'y'));if(o=='/')return y==0?F(D):fin(x/y);if(x==0&&(y==0||y<0))return F(y?D:U);return fin(x**y)}if(E(a))return a;if(E(b))return b;let x=od(a,b);return eval('x'+(o=='='?'==':o=='<>'?'!=':o)+'0')},
sd=(a,l)=>{let t=tx(df(a[0]));if(E(t))return t;let n=L(a)==2?gi(a,1):1;return n<0?F(V):l?t.slice(0,n):n?t.slice(-n):''},
pt=(a,k)=>{let n=tn(df(a[0]));return E(n)?n:(n|=0)<61||n>2958465?F(U):+new Date(EP+n*864e5).toISOString().slice(0,10).split('-')[k]},
gs=(a,d)=>{let x=nm(a);if(d&&!L(x))return F(D);let s=0;for(let v of x)s+=v;return fin(d?s/L(x):s)},
mm=(a,g)=>{let x=nm(a);return L(x)?M[g?'max':'min'](...x):0},
vv=a=>{let v=df(a[0]);if(v===null)throw F(A);return v},
FN={SUM:a=>gs(a,0),AVERAGE:a=>gs(a,1),MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(let x of a){let q=ra(x);for(let v of q?cs(q):[df(x)])if(N_(v)||!q&&(B_(v)||S_(v)&&!E(tn(v))))n++}return n},
VLOOKUP:G(3,4,a=>{let v=vv(a),q=ra(a[1]);if(!q)return F(V);let c=gi(a,2),p=L(a)==4?tb(df(a[3])):true;if(E(p))return p;if(c<1||c>q[2]-q[0]+1)return F(c<1?V:R);let k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?F(A):cv(q[0]+c-1,q[1]+k)}),
INDEX:G(2,3,a=>{let q=ra(a[0]);if(!q)return F(V);let r=gi(a,1),c=1;if(L(a)==3){c=gi(a,2)}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return F(r<1||c<1?V:R);return cv(q[0]+c-1,q[1]+r-1)}),
MATCH:G(2,3,a=>{let v=vv(a),q=ra(a[1]);if(!q)return F(V);let t=L(a)==3?gi(a,2):1;t=M.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return F(A);let k=lk(v,cs(q),t);return k<0?F(A):k+1}),
CONCAT:a=>{let s='';for(let x of a){let q=ra(x);for(let v of q?cs(q):[df(x)]){let t=tx(v);if(E(t))return t;s+=t}}return s},
LEFT:G(1,2,a=>sd(a,1)),RIGHT:G(1,2,a=>sd(a,0)),
LEN:G(1,1,a=>{let t=tx(df(a[0]));return E(t)?t:t.length}),
DATE:G(3,3,a=>{let y=gi(a,0),m=gi(a,1),d=gi(a,2);if(y<1900||y>9999)return F(U);let o=y*12+m-1,s=(Date.UTC(o/12|0,o%12,d)-EP)/864e5;return s<61||s>2958465?F(U):s}),
YEAR:G(1,1,a=>pt(a,0)),MONTH:G(1,1,a=>pt(a,1)),DAY:G(1,1,a=>pt(a,2))};
let run=P=>{let s=[],pc=0,u=v=>s.push(v),o=()=>s.pop(),H=[,n=>u(n[1]),,,n=>{let v=df(o());if(n[1]=='+'||n[1]=='d')u(v);else{v=tn(v);u(E(v)?v:n[1]=='%'?v/100:v&&-v)}},,n=>{let b=o();u(bi(n[1],o(),b))},n=>{try{u(n[1](s.splice(-n[2]||9e9)))}catch(e){u(e)}},n=>{let v=tb(df(o()));if(E(v))u(v),pc+=n[2];else if(!v)pc+=n[1]},n=>pc+=n[1]];while(pc<L(P))H[P[pc][0]](P[pc++]);return o()},
tk=s=>{let o=[];let a=0;while(a<L(s)){if(!s.slice(a).trim())break;TR.lastIndex=a;let m=TR.exec(s);a=TR.lastIndex;let k=0;while(m[++k]===undefined);o.push([k-1,m[k]])}return o},
isO=v=>T[I]?.[1]==v&&T[I][0]==4,
OP=['<=><>=','&','+-','*/','^'],
e=()=>{if(!isO(')'))throw 0;I++},
lv=n=>{if(n==5)return pe();lv(n+1);let o=OP[n],t;while((t=T[I])&&o.includes(t[1])){I++;lv(n+1);P.push([6,t[1]])}},
pr=()=>{let t=T[I++];
if(t[0]<2)return P.push([1,t[0]?t[1].slice(1,-1).replaceAll('""','"'):+t[1]]);
if(t[0]==2){let z=t[1].replaceAll('$','').split(':'),cc=s=>[s.charCodeAt(0)-64,+s.slice(1)],x=cc(z[0]),y=z[1]?cc(z[1]):x,q=[M.min(x[0],y[0]),M.min(x[1],y[1]),M.max(x[0],y[0]),M.max(x[1],y[1])];S.push(q);return P.push([1,q.slice(0,z[1]?4:2)])}
if(t[0]==3){if(isO('(')){I++;let nm=t[1].toUpperCase();
if(nm=='IF'){let as=[];if(!isO(')'))for(;;){let o=P;P=[];lv(0);as.push(P);P=o;if(!isO(','))break;I++}e();if(L(as)<2||L(as)>3)return P.push([1,F(V)]);P.push(...as[0]);let j=L(P);P.push([8,0,0],...as[1]);let k=L(P);P.push([9,0]);P[j][1]=L(P)-j-1;P.push(...(as[2]||[[1,false]]));P[j][2]=L(P)-j-1;P[k][1]=L(P)-k-1;P.push([4,'d']);return}
let k=0;if(!isO(')'))for(;;){lv(0);k++;if(!isO(','))break;I++}e();return P.push(FN[nm]?[7,FN[nm],k]:[1,F(N)])}
return P.push([1,Y[t[1].toUpperCase()]??F(N)])}
if(t[1]=='('){lv(0);e();return}
throw 0},
pe=()=>{if(isO('-')||isO('+')){let o=T[I++][1];pe();P.push([4,o])}else pr();for(;isO('%');I++)P.push([4,'%'])},
pf=(s,e)=>{T=tk(s);I=0;P=[];S=[];lv(0);if(I<L(T))throw 0;e.p=P;e.s=S},
cn=s=>s[0]=="'"?s.slice(1):Y[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s),
fm=v=>E(v)?v.e:B_(v)?v?'TRUE':'FALSE':S_(v)?JSON.stringify(v):''+(v||0);
for(let id of B(J)){at={};let fs=[],wb=H(J+'/'+id+'/workbook.txt','utf8');
for(let ln of wb.split('\n')){if(!ln)continue;let[rf,ct]=ln.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1),f=ct[0]=='=',e={c,r,f,ref:rf};if(f){pf(ct.slice(1),e);fs.push(e)}else e.v=cn(ct);at[r*32+c]=e}
let nb=(w,st)=>{for(let[a,b,c,d]of w.s)for(let g of fs)if(!(g.c<a||g.c>c||g.r<b||g.r>d))st.push(g)};
for(let v of fs){let st=[];nb(v,st);let w;while(w=st.pop()){if(w===v){v.y=true;break}if(w.m!=v){w.m=v;nb(w,st)}}}
X(Q+'/'+id,{recursive:true});K(Q+'/'+id+'/values.txt',fs.map(x=>x.ref+'\t'+fm(cv(x.c,x.r))+'\n').join(''))}
