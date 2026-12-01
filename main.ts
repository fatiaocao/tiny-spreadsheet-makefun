import*as f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const G=v=>v?.e,A0={e:'#VALUE!'},A1={e:'#N/A'},A2={e:'#REF!'},A3={e:'#NUM!'},A4={e:'#DIV/0!'},A5={e:'#NAME?'},U=a=>Math.trunc(N(Z(a)));
const r=v=>typeof v=='number'?0:typeof v=='string'?1:2,H=x=>isFinite(x)?x:A3,D=(A,l,h)=>A.length<l||A.length>h,RE=/^\$?([A-Z])\$?([1-9]\d{0,2})$/,E0=-2209161600000,j=m=>[m[1].charCodeAt()-64,+m[2]];
let S,K,p;
function N(v){if(typeof v=='number')return v;if(v===null)return 0;if(G(v))throw v;if(typeof v=='boolean')return v?1:0;let m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);if(!m)throw A0;return m[1]/(m[2]=='%'?100:1)}
function T(v){if(typeof v=='string')return v;if(v===null)return'';if(G(v))throw v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)}
function B(v){if(typeof v=='boolean')return v;if(G(v))throw v;if(v===null)return!1;if(typeof v=='number')return v!==0;let u=v.toUpperCase();if(u=='TRUE'||u=='FALSE')return u=='TRUE';throw A0}
function C(a,b){if(G(a))throw a;if(G(b))throw b;a??=typeof b=='number'?0:typeof b=='string'?'':!1;b??=typeof a=='number'?0:typeof a=='string'?'':!1;let x=r(a),y=r(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
function t(s){let o=[],i=0,m;while(i<s.length){let c=s[i],u=s.slice(i);if(c==' '){i++;continue}if(m=/^\d+(\.\d+)?/.exec(u)){o.push([0,+m[0]]);i+=m[0].length;continue}if(m=/^"(?:[^"]|"")*"/.exec(u)){o.push([1,m[0].slice(1,-1).replaceAll('""','"')]);i+=m[0].length;continue}if(m=/^[A-Za-z_$][A-Za-z0-9_.$]*/.exec(u)){o.push([3,m[0]]);i+=m[0].length;continue}if(m=/^(<>|<=|>=)/.exec(u)){o.push([4,m[0]]);i+=2;continue}o.push([4,c]);i++}return o}
const Q=x=>K[p]&&K[p][0]==4&&K[p][1]==x;
function d(){let t=K[p++];if(t[0]<2)return[0,t[1]];if(t[0]==3){let w=t[1],u=w.toUpperCase();if(Q('(')){p++;let A=[];while(!Q(')')){A.push(c(0));if(!Q(','))break;p++}p++;return[6,u,A]}if(u=='TRUE'||u=='FALSE')return[0,u=='TRUE'];let m=RE.exec(w);if(m){let a=j(m);if(Q(':')){p++;let n2=K[p],b2=n2&&n2[0]==3&&RE.exec(n2[1]);if(b2){p++;let b=j(b2);return[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}}return[1,a[0],a[1]]}return[3,u]}let x=c(0);p++;return x}
function z(){let o=Q('-')||Q('+')?K[p++][1]:0,a=o?[4,o,z()]:d();while(Q('%')){p++;a=[5,a]}return a}
const OP=['=<><=>=','&','+-','*/','^',''];
function c(l){let f=l>4?()=>z():()=>c(l+1),a=f();while(K[p]&&K[p][0]==4&&OP[l].includes(K[p][1])){let o=K[p++][1];a=[7,o,a,f()]}return a}
function P(s){K=t(s);p=0;return c(0)}
function R(a){return a[0]==2?[a[1],a[2],a[3],a[4]]:a[0]==1?[a[1],a[2],a[1],a[2]]:null}
function V(c,r){let x=S[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.g)return{e:'#CIRC!'};if(x.v===undefined){try{x.v=Z(x.a)??0}catch(e){x.v=e}}return x.v}
function L(q){let o=[],r,c;for(r=q[1];r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(V(c,r));return o}
function J(v,L,t){let f=-1,k=-1,w=r(v);for(const x of L){k++;if(x===null||G(x)||r(x)!=w)continue;let o=C(x,v);if(!t){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f}
function Y(op,a,b){if(op=='&')return T(a)+T(b);if('<=>'.includes(op[0]))return eval('C(a,b)'+(op=='='?'==':op=='<>'?'!=':op)+'0');let x=N(a),y=N(b);if(op=='/')return y===0?A4:H(x/y);if(op=='^'){if(x===0&&y===0)return A3;if(x===0&&y<0)return A4;let q=x**y;return q!==q?A3:H(q)}return H(eval(x+op+'('+y+')'))}
function Z(n){switch(n[0]){case 0:return n[1];case 1:return V(n[1],n[2]);case 2:return A0;case 3:return A5;case 4:return n[1]=='+'?Z(n[2]):-N(Z(n[2]));case 5:return N(Z(n[1]))/100;case 6:return M(n[1],n[2]);case 7:{let a=Z(n[2]);if(G(a))return a;return Y(n[1],a,Z(n[3]))}}}
function M(nm,A){let xs,s,m,n,c,v,q,o,t,k,y,d,r;switch(nm){
case'SUM':case'AVERAGE':case'MIN':case'MAX':xs=[];for(const q of A){r=R(q);if(r){for(const v of L(r)){if(G(v))throw v;if(typeof v=='number')xs.push(v)}}else xs.push(N(Z(q)))}if(nm=='SUM'||nm=='AVERAGE'){s=0;for(const x of xs)s+=x;if(nm=='SUM')return H(s);if(!xs.length)return A4;return H(s/xs.length)}m=xs.length?xs[0]:0;for(const x of xs)if(nm=='MIN'?x<m:x>m)m=x;return m;
case'COUNT':n=0;for(const q of A){r=R(q);if(r){for(const v of L(r))if(typeof v=='number')n++}else try{v=Z(q);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!G(N(v))))n++}catch(e){}}return n;
case'IF':if(D(A,2,3))return A0;c=B(Z(A[0]));return c?Z(A[1]):A.length==3?Z(A[2]):!1;
case'VLOOKUP':if(D(A,3,4))return A0;v=Z(A[0]);if(G(v))return v;if(v===null)return A1;q=R(A[1]);if(!q)return A0;o=U(A[2]);t=A.length==4?B(Z(A[3])):!0;if(o<1)return A0;if(o>q[2]-q[0]+1)return A2;k=J(v,L([q[0],q[1],q[0],q[3]]),t?1:0);if(k<0)return A1;return V(q[0]+o-1,q[1]+k);
case'INDEX':if(D(A,2,3))return A0;q=R(A[0]);if(!q)return A0;o=U(A[1]);n=1;if(A.length==3){n=U(A[2])}else if(q[1]==q[3]&&q[2]>q[0]){n=o;o=1}if(o<1||n<1)return A0;if(o>q[3]-q[1]+1||n>q[2]-q[0]+1)return A2;return V(q[0]+n-1,q[1]+o-1);
case'MATCH':if(D(A,2,3))return A0;v=Z(A[0]);if(G(v))return v;if(v===null)return A1;q=R(A[1]);if(!q)return A0;t=A.length==3?Math.sign(U(A[2])):1;if(q[1]!=q[3]&&q[0]!=q[2])return A1;k=J(v,L(q),t);return k<0?A1:k+1;
case'CONCAT':s='';for(const q of A){r=R(q);for(const v of r?L(r):[Z(q)])s+=T(v)}return s;
case'LEFT':case'RIGHT':if(D(A,1,2))return A0;t=T(Z(A[0]));n=A.length==2?U(A[1]):1;if(n<0)return A0;return nm=='LEFT'?t.slice(0,n):n==0?'':t.slice(-n);
case'LEN':if(D(A,1,1))return A0;return T(Z(A[0])).length;
case'DATE':if(D(A,3,3))return A0;y=U(A[0]);m=U(A[1]);d=U(A[2]);if(y<1900||y>9999)return A3;s=Math.round((Date.UTC(y,m-1,d)-E0)/864e5);if(s<61||s>2958465)return A3;return s;
case'YEAR':case'MONTH':case'DAY':if(D(A,1,1))return A0;n=Math.floor(N(Z(A[0])));if(n<61||n>2958465)return A3;d=new Date(E0+n*864e5);return nm=='YEAR'?d.getUTCFullYear():nm=='MONTH'?d.getUTCMonth()+1:d.getUTCDate();
default:return A5}}
function k(s){return s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s}
function y(v){return G(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':v+''}
function X(s){S={};let F=[];
for(const l of s.split('\n')){if(!l)continue;let q=l.indexOf('\t'),f=l.slice(0,q),ct=l.slice(q+1),c=f.charCodeAt()-64,r=+f.slice(1),e=ct[0]=='=',o={t:f,c,r,f:e};if(e){o.a=P(ct.slice(1));F.push(o)}else o.v=k(ct);S[r*32+c]=o}
let g={};
for(const x of F){let st=[x.a],d=new Set();while(st.length){let n=st.pop(),w=n[0];if(w==1){let b=S[n[2]*32+n[1]];if(b&&b.f)d.add(b.t)}else if(w==2){for(const b of F)if(b.c>=n[1]&&b.c<=n[3]&&b.r>=n[2]&&b.r<=n[4])d.add(b.t)}else if(w>3)st.push(...(w==6?n[2]:w==7?[n[2],n[3]]:w==5?[n[1]]:[n[2]]))}g[x.t]=d}
for(const x of F){let e=new Set(),q=[...g[x.t]];while(q.length){let b=q.pop();if(b===x.t){x.g=1;break}if(e.has(b))continue;e.add(b);q.push(...g[b])}}
return F.map(x=>x.t+'\t'+y(V(x.c,x.r))+'\n').join('')}
for(const id of f.readdirSync(I)){let d=O+'/'+id;f.mkdirSync(d,{recursive:!0});f.writeFileSync(d+'/values.txt',X(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
