var Gs=Object.defineProperty;var qs=(o,e)=>{for(var t in e)Gs(o,t,{get:e[t],enumerable:!0})};import{BufferGeometry as Fa}from"three";import{BufferAttribute as En,Box3 as lo,FrontSide as ao}from"three";var xi=Math.pow(2,-24),mt=Symbol("SKIP_GENERATION");import{BufferAttribute as $s}from"three";function Tr(o){return o.index?o.index.count:o.attributes.position.count}function Z(o){return Tr(o)/3}function wr(o,e=ArrayBuffer){return o>65535?new Uint32Array(new e(4*o)):new Uint16Array(new e(2*o))}function yi(o,e){if(!o.index){let t=o.attributes.position.count,r=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=wr(t,r);o.setIndex(new $s(s,1));for(let n=0;n<t;n++)s[n]=n}}function _r(o,e){let t=Z(o),r=e||o.drawRange,s=r.start/3,n=(r.start+r.count)/3,i=Math.max(0,s),c=Math.min(t,n)-i;return[{offset:Math.floor(i),count:Math.floor(c)}]}function Sr(o,e){if(!o.groups||!o.groups.length)return _r(o,e);let t=[],r=new Set,s=e||o.drawRange,n=s.start/3,i=(s.start+s.count)/3;for(let l of o.groups){let m=l.start/3,f=(l.start+l.count)/3;r.add(Math.max(n,m)),r.add(Math.min(i,f))}let c=Array.from(r.values()).sort((l,m)=>l-m);for(let l=0;l<c.length-1;l++){let m=c[l],f=c[l+1];t.push({offset:Math.floor(m),count:Math.floor(f-m)})}return t}function bi(o,e){let t=Z(o),r=Sr(o,e).sort((i,c)=>i.offset-c.offset),s=r[r.length-1];s.count=Math.min(t-s.offset,s.count);let n=0;return r.forEach(({count:i})=>n+=i),t!==n}function ht(o,e,t,r,s){let n=1/0,i=1/0,c=1/0,l=-1/0,m=-1/0,f=-1/0,u=1/0,a=1/0,d=1/0,v=-1/0,y=-1/0,h=-1/0;for(let p=e*6,g=(e+t)*6;p<g;p+=6){let x=o[p+0],T=o[p+1],b=x-T,w=x+T;b<n&&(n=b),w>l&&(l=w),x<u&&(u=x),x>v&&(v=x);let _=o[p+2],S=o[p+3],A=_-S,R=_+S;A<i&&(i=A),R>m&&(m=R),_<a&&(a=_),_>y&&(y=_);let F=o[p+4],I=o[p+5],M=F-I,P=F+I;M<c&&(c=M),P>f&&(f=P),F<d&&(d=F),F>h&&(h=F)}r[0]=n,r[1]=i,r[2]=c,r[3]=l,r[4]=m,r[5]=f,s[0]=u,s[1]=a,s[2]=d,s[3]=v,s[4]=y,s[5]=h}function Ti(o,e=null,t=null,r=null){let s=o.attributes.position,n=o.index?o.index.array:null,i=Z(o),c=s.normalized,l;e===null?(l=new Float32Array(i*6),t=0,r=i):(l=e,t=t||0,r=r||i);let m=s.array,f=s.offset||0,u=3;s.isInterleavedBufferAttribute&&(u=s.data.stride);let a=["getX","getY","getZ"];for(let d=t;d<t+r;d++){let v=d*3,y=d*6,h=v+0,p=v+1,g=v+2;n&&(h=n[h],p=n[p],g=n[g]),c||(h=h*u+f,p=p*u+f,g=g*u+f);for(let x=0;x<3;x++){let T,b,w;c?(T=s[a[x]](h),b=s[a[x]](p),w=s[a[x]](g)):(T=m[h+x],b=m[p+x],w=m[g+x]);let _=T;b<_&&(_=b),w<_&&(_=w);let S=T;b>S&&(S=b),w>S&&(S=w);let A=(S-_)/2,R=x*2;l[y+R+0]=_+A,l[y+R+1]=A+(Math.abs(_)+A)*xi}}return l}function B(o,e,t){return t.min.x=e[o],t.min.y=e[o+1],t.min.z=e[o+2],t.max.x=e[o+3],t.max.y=e[o+4],t.max.z=e[o+5],t}function Ar(o){let e=-1,t=-1/0;for(let r=0;r<3;r++){let s=o[r+3]-o[r];s>t&&(t=s,e=r)}return e}function Ir(o,e){e.set(o)}function Rr(o,e,t){let r,s;for(let n=0;n<3;n++){let i=n+3;r=o[n],s=e[n],t[n]=r<s?r:s,r=o[i],s=e[i],t[i]=r>s?r:s}}function qe(o,e,t){for(let r=0;r<3;r++){let s=e[o+2*r],n=e[o+2*r+1],i=s-n,c=s+n;i<t[r]&&(t[r]=i),c>t[r+3]&&(t[r+3]=c)}}function Se(o){let e=o[3]-o[0],t=o[4]-o[1],r=o[5]-o[2];return 2*(e*t+t*r+r*e)}var te=32,Ys=(o,e)=>o.candidate-e.candidate,ie=new Array(te).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),dt=new Float32Array(6);function Ai(o,e,t,r,s,n){let i=-1,c=0;if(n===0)i=Ar(e),i!==-1&&(c=(e[i]+e[i+3])/2);else if(n===1)i=Ar(o),i!==-1&&(c=Xs(t,r,s,i));else if(n===2){let l=Se(o),m=1.25*s,f=r*6,u=(r+s)*6;for(let a=0;a<3;a++){let d=e[a],h=(e[a+3]-d)/te;if(s<te/4){let p=[...ie];p.length=s;let g=0;for(let T=f;T<u;T+=6,g++){let b=p[g];b.candidate=t[T+2*a],b.count=0;let{bounds:w,leftCacheBounds:_,rightCacheBounds:S}=b;for(let A=0;A<3;A++)S[A]=1/0,S[A+3]=-1/0,_[A]=1/0,_[A+3]=-1/0,w[A]=1/0,w[A+3]=-1/0;qe(T,t,w)}p.sort(Ys);let x=s;for(let T=0;T<x;T++){let b=p[T];for(;T+1<x&&p[T+1].candidate===b.candidate;)p.splice(T+1,1),x--}for(let T=f;T<u;T+=6){let b=t[T+2*a];for(let w=0;w<x;w++){let _=p[w];b>=_.candidate?qe(T,t,_.rightCacheBounds):(qe(T,t,_.leftCacheBounds),_.count++)}}for(let T=0;T<x;T++){let b=p[T],w=b.count,_=s-b.count,S=b.leftCacheBounds,A=b.rightCacheBounds,R=0;w!==0&&(R=Se(S)/l);let F=0;_!==0&&(F=Se(A)/l);let I=1+1.25*(R*w+F*_);I<m&&(i=a,m=I,c=b.candidate)}}else{for(let x=0;x<te;x++){let T=ie[x];T.count=0,T.candidate=d+h+x*h;let b=T.bounds;for(let w=0;w<3;w++)b[w]=1/0,b[w+3]=-1/0}for(let x=f;x<u;x+=6){let w=~~((t[x+2*a]-d)/h);w>=te&&(w=te-1);let _=ie[w];_.count++,qe(x,t,_.bounds)}let p=ie[te-1];Ir(p.bounds,p.rightCacheBounds);for(let x=te-2;x>=0;x--){let T=ie[x],b=ie[x+1];Rr(T.bounds,b.rightCacheBounds,T.rightCacheBounds)}let g=0;for(let x=0;x<te-1;x++){let T=ie[x],b=T.count,w=T.bounds,S=ie[x+1].rightCacheBounds;b!==0&&(g===0?Ir(w,dt):Rr(w,dt,dt)),g+=b;let A=0,R=0;g!==0&&(A=Se(dt)/l);let F=s-g;F!==0&&(R=Se(S)/l);let I=1+1.25*(A*g+R*F);I<m&&(i=a,m=I,c=T.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${n} used.`);return{axis:i,pos:c}}function Xs(o,e,t,r){let s=0;for(let n=e,i=e+t;n<i;n++)s+=o[n*6+r*2];return s/t}var Ae=class{constructor(){this.boundingData=new Float32Array(6)}};function Ii(o,e,t,r,s,n){let i=r,c=r+s-1,l=n.pos,m=n.axis*2;for(;;){for(;i<=c&&t[i*6+m]<l;)i++;for(;i<=c&&t[c*6+m]>=l;)c--;if(i<c){for(let f=0;f<3;f++){let u=e[i*3+f];e[i*3+f]=e[c*3+f],e[c*3+f]=u}for(let f=0;f<6;f++){let u=t[i*6+f];t[i*6+f]=t[c*6+f],t[c*6+f]=u}i++,c--}else return i}}function Ri(o,e,t,r,s,n){let i=r,c=r+s-1,l=n.pos,m=n.axis*2;for(;;){for(;i<=c&&t[i*6+m]<l;)i++;for(;i<=c&&t[c*6+m]>=l;)c--;if(i<c){let f=o[i];o[i]=o[c],o[c]=f;for(let u=0;u<6;u++){let a=t[i*6+u];t[i*6+u]=t[c*6+u],t[c*6+u]=a}i++,c--}else return i}}function L(o,e){return e[o+15]===65535}function O(o,e){return e[o+6]}function k(o,e){return e[o+14]}function U(o){return o+8}function H(o,e){return e[o+6]}function Ie(o,e){return e[o+7]}var Fi,$e,pt,Mi,Qs=Math.pow(2,32);function gt(o){return"count"in o?1:1+gt(o.left)+gt(o.right)}function Pi(o,e,t){return Fi=new Float32Array(t),$e=new Uint32Array(t),pt=new Uint16Array(t),Mi=new Uint8Array(t),Fr(o,e)}function Fr(o,e){let t=o/4,r=o/2,s="count"in e,n=e.boundingData;for(let i=0;i<6;i++)Fi[t+i]=n[i];if(s)if(e.buffer){let i=e.buffer;Mi.set(new Uint8Array(i),o);for(let c=o,l=o+i.byteLength;c<l;c+=32){let m=c/2;L(m,pt)||($e[c/4+6]+=t)}return o+i.byteLength}else{let i=e.offset,c=e.count;return $e[t+6]=i,pt[r+14]=c,pt[r+15]=65535,o+32}else{let i=e.left,c=e.right,l=e.splitAxis,m;if(m=Fr(o+32,i),m/4>Qs)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return $e[t+6]=m/4,m=Fr(m,c),$e[t+7]=l,m}}function Ks(o,e){let t=(o.index?o.index.count:o.attributes.position.count)/3,r=t>2**16,s=r?4:2,n=e?new SharedArrayBuffer(t*s):new ArrayBuffer(t*s),i=r?new Uint32Array(n):new Uint16Array(n);for(let c=0,l=i.length;c<l;c++)i[c]=c;return i}function Zs(o,e,t,r,s){let{maxDepth:n,verbose:i,maxLeafTris:c,strategy:l,onProgress:m,indirect:f}=s,u=o._indirectBuffer,a=o.geometry,d=a.index?a.index.array:null,v=f?Ri:Ii,y=Z(a),h=new Float32Array(6),p=!1,g=new Ae;return ht(e,t,r,g.boundingData,h),T(g,t,r,h),g;function x(b){m&&m(b/y)}function T(b,w,_,S=null,A=0){if(!p&&A>=n&&(p=!0,i&&(console.warn(`MeshBVH: Max depth of ${n} reached when generating BVH. Consider increasing maxDepth.`),console.warn(a))),_<=c||A>=n)return x(w+_),b.offset=w,b.count=_,b;let R=Ai(b.boundingData,S,e,w,_,l);if(R.axis===-1)return x(w+_),b.offset=w,b.count=_,b;let F=v(u,d,e,w,_,R);if(F===w||F===w+_)x(w+_),b.offset=w,b.count=_;else{b.splitAxis=R.axis;let I=new Ae,M=w,P=F-w;b.left=I,ht(e,M,P,I.boundingData,h),T(I,M,P,h,A+1);let C=new Ae,N=F,K=_-P;b.right=C,ht(e,N,K,C.boundingData,h),T(C,N,K,h,A+1)}return b}}function Ci(o,e){let t=o.geometry;e.indirect&&(o._indirectBuffer=Ks(t,e.useSharedArrayBuffer),bi(t,e.range)&&!e.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),o._indirectBuffer||yi(t,e);let r=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=Ti(t),n=e.indirect?_r(t,e.range):Sr(t,e.range);o._roots=n.map(i=>{let c=Zs(o,s,i.offset,i.count,e),l=gt(c),m=new r(32*l);return Pi(0,c,m),m})}import{Vector3 as se,Matrix4 as Bi,Line3 as Ei}from"three";import{Vector3 as Js}from"three";var q=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let r=1/0,s=-1/0;for(let n=0,i=e.length;n<i;n++){let l=e[n][t];r=l<r?l:r,s=l>s?l:s}this.min=r,this.max=s}setFromPoints(e,t){let r=1/0,s=-1/0;for(let n=0,i=t.length;n<i;n++){let c=t[n],l=e.dot(c);r=l<r?l:r,s=l>s?l:s}this.min=r,this.max=s}isSeparated(e){return this.min>e.max||e.min>this.max}};q.prototype.setFromBox=(function(){let o=new Js;return function(t,r){let s=r.min,n=r.max,i=1/0,c=-1/0;for(let l=0;l<=1;l++)for(let m=0;m<=1;m++)for(let f=0;f<=1;f++){o.x=s.x*l+n.x*(1-l),o.y=s.y*m+n.y*(1-m),o.z=s.z*f+n.z*(1-f);let u=t.dot(o);i=Math.min(u,i),c=Math.max(u,c)}this.min=i,this.max=c}})();var Ul=(function(){let o=new q;return function(t,r){let s=t.points,n=t.satAxes,i=t.satBounds,c=r.points,l=r.satAxes,m=r.satBounds;for(let f=0;f<3;f++){let u=i[f],a=n[f];if(o.setFromPoints(a,c),u.isSeparated(o))return!1}for(let f=0;f<3;f++){let u=m[f],a=l[f];if(o.setFromPoints(a,s),u.isSeparated(o))return!1}}})();import{Triangle as sn,Vector3 as j,Line3 as Re,Sphere as nn,Plane as an}from"three";import{Vector3 as me,Vector2 as en,Plane as tn,Line3 as rn}from"three";var on=(function(){let o=new me,e=new me,t=new me;return function(s,n,i){let c=s.start,l=o,m=n.start,f=e;t.subVectors(c,m),o.subVectors(s.end,s.start),e.subVectors(n.end,n.start);let u=t.dot(f),a=f.dot(l),d=f.dot(f),v=t.dot(l),h=l.dot(l)*d-a*a,p,g;h!==0?p=(u*a-v*d)/h:p=0,g=(u+p*a)/d,i.x=p,i.y=g}})(),je=(function(){let o=new en,e=new me,t=new me;return function(s,n,i,c){on(s,n,o);let l=o.x,m=o.y;if(l>=0&&l<=1&&m>=0&&m<=1){s.at(l,i),n.at(m,c);return}else if(l>=0&&l<=1){m<0?n.at(0,c):n.at(1,c),s.closestPointToPoint(c,!0,i);return}else if(m>=0&&m<=1){l<0?s.at(0,i):s.at(1,i),n.closestPointToPoint(i,!0,c);return}else{let f;l<0?f=s.start:f=s.end;let u;m<0?u=n.start:u=n.end;let a=e,d=t;if(s.closestPointToPoint(u,!0,e),n.closestPointToPoint(f,!0,t),a.distanceToSquared(u)<=d.distanceToSquared(f)){i.copy(a),c.copy(u);return}else{i.copy(f),c.copy(d);return}}}})(),Di=(function(){let o=new me,e=new me,t=new tn,r=new rn;return function(n,i){let{radius:c,center:l}=n,{a:m,b:f,c:u}=i;if(r.start=m,r.end=f,r.closestPointToPoint(l,!0,o).distanceTo(l)<=c||(r.start=m,r.end=u,r.closestPointToPoint(l,!0,o).distanceTo(l)<=c)||(r.start=f,r.end=u,r.closestPointToPoint(l,!0,o).distanceTo(l)<=c))return!0;let y=i.getPlane(t);if(Math.abs(y.distanceToPoint(l))<=c){let p=y.projectPoint(l,e);if(i.containsPoint(p))return!0}return!1}})();var cn=1e-15;function Mr(o){return Math.abs(o)<cn}var W=class extends sn{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new j),this.satBounds=new Array(4).fill().map(()=>new q),this.points=[this.a,this.b,this.c],this.sphere=new nn,this.plane=new an,this.needsUpdate=!0}intersectsSphere(e){return Di(e,this)}update(){let e=this.a,t=this.b,r=this.c,s=this.points,n=this.satAxes,i=this.satBounds,c=n[0],l=i[0];this.getNormal(c),l.setFromPoints(c,s);let m=n[1],f=i[1];m.subVectors(e,t),f.setFromPoints(m,s);let u=n[2],a=i[2];u.subVectors(t,r),a.setFromPoints(u,s);let d=n[3],v=i[3];d.subVectors(r,e),v.setFromPoints(d,s),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(c,e),this.needsUpdate=!1}};W.prototype.closestPointToSegment=(function(){let o=new j,e=new j,t=new Re;return function(s,n=null,i=null){let{start:c,end:l}=s,m=this.points,f,u=1/0;for(let a=0;a<3;a++){let d=(a+1)%3;t.start.copy(m[a]),t.end.copy(m[d]),je(t,s,o,e),f=o.distanceToSquared(e),f<u&&(u=f,n&&n.copy(o),i&&i.copy(e))}return this.closestPointToPoint(c,o),f=c.distanceToSquared(o),f<u&&(u=f,n&&n.copy(o),i&&i.copy(c)),this.closestPointToPoint(l,o),f=l.distanceToSquared(o),f<u&&(u=f,n&&n.copy(o),i&&i.copy(l)),Math.sqrt(u)}})();W.prototype.intersectsTriangle=(function(){let o=new W,e=new Array(3),t=new Array(3),r=new q,s=new q,n=new j,i=new j,c=new j,l=new j,m=new j,f=new Re,u=new Re,a=new Re,d=new j;function v(y,h,p){let g=y.points,x=0,T=-1;for(let b=0;b<3;b++){let{start:w,end:_}=f;w.copy(g[b]),_.copy(g[(b+1)%3]),f.delta(i);let S=Mr(h.distanceToPoint(w));if(Mr(h.normal.dot(i))&&S){p.copy(f),x=2;break}let A=h.intersectLine(f,d);if(!A&&S&&d.copy(w),(A||S)&&!Mr(d.distanceTo(_))){if(x<=1)(x===1?p.start:p.end).copy(d),S&&(T=x);else if(x>=2){(T===1?p.start:p.end).copy(d),x=2;break}if(x++,x===2&&T===-1)break}}return x}return function(h,p=null,g=!1){this.needsUpdate&&this.update(),h.isExtendedTriangle?h.needsUpdate&&h.update():(o.copy(h),o.update(),h=o);let x=this.plane,T=h.plane;if(Math.abs(x.normal.dot(T.normal))>1-1e-10){let b=this.satBounds,w=this.satAxes;t[0]=h.a,t[1]=h.b,t[2]=h.c;for(let A=0;A<4;A++){let R=b[A],F=w[A];if(r.setFromPoints(F,t),R.isSeparated(r))return!1}let _=h.satBounds,S=h.satAxes;e[0]=this.a,e[1]=this.b,e[2]=this.c;for(let A=0;A<4;A++){let R=_[A],F=S[A];if(r.setFromPoints(F,e),R.isSeparated(r))return!1}for(let A=0;A<4;A++){let R=w[A];for(let F=0;F<4;F++){let I=S[F];if(n.crossVectors(R,I),r.setFromPoints(n,e),s.setFromPoints(n,t),r.isSeparated(s))return!1}}return p&&(g||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),p.start.set(0,0,0),p.end.set(0,0,0)),!0}else{let b=v(this,T,u);if(b===1&&h.containsPoint(u.end))return p&&(p.start.copy(u.end),p.end.copy(u.end)),!0;if(b!==2)return!1;let w=v(h,x,a);if(w===1&&this.containsPoint(a.end))return p&&(p.start.copy(a.end),p.end.copy(a.end)),!0;if(w!==2)return!1;if(u.delta(c),a.delta(l),c.dot(l)<0){let M=a.start;a.start=a.end,a.end=M}let _=u.start.dot(c),S=u.end.dot(c),A=a.start.dot(c),R=a.end.dot(c),F=S<A,I=_<R;return _!==R&&A!==S&&F===I?!1:(p&&(m.subVectors(u.start,a.start),m.dot(c)>0?p.start.copy(u.start):p.start.copy(a.start),m.subVectors(u.end,a.end),m.dot(c)<0?p.end.copy(u.end):p.end.copy(a.end)),!0)}}})();W.prototype.distanceToPoint=(function(){let o=new j;return function(t){return this.closestPointToPoint(t,o),t.distanceTo(o)}})();W.prototype.distanceToTriangle=(function(){let o=new j,e=new j,t=["a","b","c"],r=new Re,s=new Re;return function(i,c=null,l=null){let m=c||l?r:null;if(this.intersectsTriangle(i,m))return(c||l)&&(c&&m.getCenter(c),l&&m.getCenter(l)),0;let f=1/0;for(let u=0;u<3;u++){let a,d=t[u],v=i[d];this.closestPointToPoint(v,o),a=v.distanceToSquared(o),a<f&&(f=a,c&&c.copy(o),l&&l.copy(v));let y=this[d];i.closestPointToPoint(y,o),a=y.distanceToSquared(o),a<f&&(f=a,c&&c.copy(y),l&&l.copy(o))}for(let u=0;u<3;u++){let a=t[u],d=t[(u+1)%3];r.set(this[a],this[d]);for(let v=0;v<3;v++){let y=t[v],h=t[(v+1)%3];s.set(i[y],i[h]),je(r,s,o,e);let p=o.distanceToSquared(e);p<f&&(f=p,c&&c.copy(o),l&&l.copy(e))}}return Math.sqrt(f)}})();var z=class{constructor(e,t,r){this.isOrientedBox=!0,this.min=new se,this.max=new se,this.matrix=new Bi,this.invMatrix=new Bi,this.points=new Array(8).fill().map(()=>new se),this.satAxes=new Array(3).fill().map(()=>new se),this.satBounds=new Array(3).fill().map(()=>new q),this.alignedSatBounds=new Array(3).fill().map(()=>new q),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),r&&this.matrix.copy(r)}set(e,t,r){this.min.copy(e),this.max.copy(t),this.matrix.copy(r),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};z.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,r=this.max,s=this.points;for(let m=0;m<=1;m++)for(let f=0;f<=1;f++)for(let u=0;u<=1;u++){let a=1*m|2*f|4*u,d=s[a];d.x=m?r.x:t.x,d.y=f?r.y:t.y,d.z=u?r.z:t.z,d.applyMatrix4(e)}let n=this.satBounds,i=this.satAxes,c=s[0];for(let m=0;m<3;m++){let f=i[m],u=n[m],a=1<<m,d=s[a];f.subVectors(c,d),u.setFromPoints(f,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();z.prototype.intersectsBox=(function(){let o=new q;return function(t){this.needsUpdate&&this.update();let r=t.min,s=t.max,n=this.satBounds,i=this.satAxes,c=this.alignedSatBounds;if(o.min=r.x,o.max=s.x,c[0].isSeparated(o)||(o.min=r.y,o.max=s.y,c[1].isSeparated(o))||(o.min=r.z,o.max=s.z,c[2].isSeparated(o)))return!1;for(let l=0;l<3;l++){let m=i[l],f=n[l];if(o.setFromBox(m,t),f.isSeparated(o))return!1}return!0}})();z.prototype.intersectsTriangle=(function(){let o=new W,e=new Array(3),t=new q,r=new q,s=new se;return function(i){this.needsUpdate&&this.update(),i.isExtendedTriangle?i.needsUpdate&&i.update():(o.copy(i),o.update(),i=o);let c=this.satBounds,l=this.satAxes;e[0]=i.a,e[1]=i.b,e[2]=i.c;for(let a=0;a<3;a++){let d=c[a],v=l[a];if(t.setFromPoints(v,e),d.isSeparated(t))return!1}let m=i.satBounds,f=i.satAxes,u=this.points;for(let a=0;a<3;a++){let d=m[a],v=f[a];if(t.setFromPoints(v,u),d.isSeparated(t))return!1}for(let a=0;a<3;a++){let d=l[a];for(let v=0;v<4;v++){let y=f[v];if(s.crossVectors(d,y),t.setFromPoints(s,e),r.setFromPoints(s,u),t.isSeparated(r))return!1}}return!0}})();z.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();z.prototype.distanceToPoint=(function(){let o=new se;return function(t){return this.closestPointToPoint(t,o),t.distanceTo(o)}})();z.prototype.distanceToBox=(function(){let o=["x","y","z"],e=new Array(12).fill().map(()=>new Ei),t=new Array(12).fill().map(()=>new Ei),r=new se,s=new se;return function(i,c=0,l=null,m=null){if(this.needsUpdate&&this.update(),this.intersectsBox(i))return(l||m)&&(i.getCenter(s),this.closestPointToPoint(s,r),i.closestPointToPoint(r,s),l&&l.copy(r),m&&m.copy(s)),0;let f=c*c,u=i.min,a=i.max,d=this.points,v=1/0;for(let h=0;h<8;h++){let p=d[h];s.copy(p).clamp(u,a);let g=p.distanceToSquared(s);if(g<v&&(v=g,l&&l.copy(p),m&&m.copy(s),g<f))return Math.sqrt(g)}let y=0;for(let h=0;h<3;h++)for(let p=0;p<=1;p++)for(let g=0;g<=1;g++){let x=(h+1)%3,T=(h+2)%3,b=p<<x|g<<T,w=1<<h|p<<x|g<<T,_=d[b],S=d[w];e[y].set(_,S);let R=o[h],F=o[x],I=o[T],M=t[y],P=M.start,C=M.end;P[R]=u[R],P[F]=p?u[F]:a[F],P[I]=g?u[I]:a[F],C[R]=a[R],C[F]=p?u[F]:a[F],C[I]=g?u[I]:a[F],y++}for(let h=0;h<=1;h++)for(let p=0;p<=1;p++)for(let g=0;g<=1;g++){s.x=h?a.x:u.x,s.y=p?a.y:u.y,s.z=g?a.z:u.z,this.closestPointToPoint(s,r);let x=s.distanceToSquared(r);if(x<v&&(v=x,l&&l.copy(r),m&&m.copy(s),x<f))return Math.sqrt(x)}for(let h=0;h<12;h++){let p=e[h];for(let g=0;g<12;g++){let x=t[g];je(p,x,r,s);let T=r.distanceToSquared(s);if(T<v&&(v=T,l&&l.copy(r),m&&m.copy(s),T<f))return Math.sqrt(T)}}return Math.sqrt(v)}})();var ne=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var Pr=class extends ne{constructor(){super(()=>new W)}},G=new Pr;import{Box3 as un}from"three";var Cr=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=r=>{t&&e.push(t),t=r,this.float32Array=new Float32Array(r),this.uint16Array=new Uint16Array(r),this.uint32Array=new Uint32Array(r)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},D=new Cr;var ae,Me,Fe=[],xt=new ne(()=>new un);function Li(o,e,t,r,s,n){ae=xt.getPrimitive(),Me=xt.getPrimitive(),Fe.push(ae,Me),D.setBuffer(o._roots[e]);let i=Dr(0,o.geometry,t,r,s,n);D.clearBuffer(),xt.releasePrimitive(ae),xt.releasePrimitive(Me),Fe.pop(),Fe.pop();let c=Fe.length;return c>0&&(Me=Fe[c-1],ae=Fe[c-2]),i}function Dr(o,e,t,r,s=null,n=0,i=0){let{float32Array:c,uint16Array:l,uint32Array:m}=D,f=o*2;if(L(f,l)){let a=O(o,m),d=k(f,l);return B(o,c,ae),r(a,d,!1,i,n+o,ae)}else{let R=function(I){let{uint16Array:M,uint32Array:P}=D,C=I*2;for(;!L(C,M);)I=U(I),C=I*2;return O(I,P)},F=function(I){let{uint16Array:M,uint32Array:P}=D,C=I*2;for(;!L(C,M);)I=H(I,P),C=I*2;return O(I,P)+k(C,M)},a=U(o),d=H(o,m),v=a,y=d,h,p,g,x;if(s&&(g=ae,x=Me,B(v,c,g),B(y,c,x),h=s(g),p=s(x),p<h)){v=d,y=a;let I=h;h=p,p=I,g=x}g||(g=ae,B(v,c,g));let T=L(v*2,l),b=t(g,T,h,i+1,n+v),w;if(b===2){let I=R(v),P=F(v)-I;w=r(I,P,!0,i+1,n+v,g)}else w=b&&Dr(v,e,t,r,s,n,i+1);if(w)return!0;x=Me,B(y,c,x);let _=L(y*2,l),S=t(x,_,p,i+1,n+y),A;if(S===2){let I=R(y),P=F(y)-I;A=r(I,P,!0,i+1,n+y,x)}else A=S&&Dr(y,e,t,r,s,n,i+1);return!!A}}import{Vector3 as Ni}from"three";var Ye=new Ni,Br=new Ni;function Oi(o,e,t={},r=0,s=1/0){let n=r*r,i=s*s,c=1/0,l=null;if(o.shapecast({boundsTraverseOrder:f=>(Ye.copy(e).clamp(f.min,f.max),Ye.distanceToSquared(e)),intersectsBounds:(f,u,a)=>a<c&&a<i,intersectsTriangle:(f,u)=>{f.closestPointToPoint(e,Ye);let a=e.distanceToSquared(Ye);return a<c&&(Br.copy(Ye),c=a,l=u),a<n}}),c===1/0)return null;let m=Math.sqrt(c);return t.point?t.point.copy(Br):t.point=Br.clone(),t.distance=m,t.faceIndex=l,t}import{Vector3 as J,Vector2 as Ke,Triangle as Xe,DoubleSide as fn,BackSide as mn,REVISION as hn}from"three";var dn=parseInt(hn)>=169,he=new J,de=new J,pe=new J,bt=new Ke,Tt=new Ke,wt=new Ke,ki=new J,zi=new J,Hi=new J,Qe=new J;function pn(o,e,t,r,s,n,i,c){let l;if(n===mn?l=o.intersectTriangle(r,t,e,!0,s):l=o.intersectTriangle(e,t,r,n!==fn,s),l===null)return null;let m=o.origin.distanceTo(s);return m<i||m>c?null:{distance:m,point:s.clone()}}function gn(o,e,t,r,s,n,i,c,l,m,f){he.fromBufferAttribute(e,n),de.fromBufferAttribute(e,i),pe.fromBufferAttribute(e,c);let u=pn(o,he,de,pe,Qe,l,m,f);if(u){let a=new J;Xe.getBarycoord(Qe,he,de,pe,a),r&&(bt.fromBufferAttribute(r,n),Tt.fromBufferAttribute(r,i),wt.fromBufferAttribute(r,c),u.uv=Xe.getInterpolation(Qe,he,de,pe,bt,Tt,wt,new Ke)),s&&(bt.fromBufferAttribute(s,n),Tt.fromBufferAttribute(s,i),wt.fromBufferAttribute(s,c),u.uv1=Xe.getInterpolation(Qe,he,de,pe,bt,Tt,wt,new Ke)),t&&(ki.fromBufferAttribute(t,n),zi.fromBufferAttribute(t,i),Hi.fromBufferAttribute(t,c),u.normal=Xe.getInterpolation(Qe,he,de,pe,ki,zi,Hi,new J),u.normal.dot(o.direction)>0&&u.normal.multiplyScalar(-1));let d={a:n,b:i,c,normal:new J,materialIndex:0};Xe.getNormal(he,de,pe,d.normal),u.face=d,u.faceIndex=n,dn&&(u.barycoord=a)}return u}function Pe(o,e,t,r,s,n,i){let c=r*3,l=c+0,m=c+1,f=c+2,u=o.index;o.index&&(l=u.getX(l),m=u.getX(m),f=u.getX(f));let{position:a,normal:d,uv:v,uv1:y}=o.attributes,h=gn(t,a,d,v,y,l,m,f,e,n,i);return h?(h.faceIndex=r,s&&s.push(h),h):null}import{Vector2 as gu,Vector3 as vu,Triangle as xu}from"three";function E(o,e,t,r){let s=o.a,n=o.b,i=o.c,c=e,l=e+1,m=e+2;t&&(c=t.getX(c),l=t.getX(l),m=t.getX(m)),s.x=r.getX(c),s.y=r.getY(c),s.z=r.getZ(c),n.x=r.getX(l),n.y=r.getY(l),n.z=r.getZ(l),i.x=r.getX(m),i.y=r.getY(m),i.z=r.getZ(m)}function Ui(o,e,t,r,s,n,i,c){let{geometry:l,_indirectBuffer:m}=o;for(let f=r,u=r+s;f<u;f++)Pe(l,e,t,f,n,i,c)}function Wi(o,e,t,r,s,n,i){let{geometry:c,_indirectBuffer:l}=o,m=1/0,f=null;for(let u=r,a=r+s;u<a;u++){let d;d=Pe(c,e,t,u,null,n,i),d&&d.distance<m&&(f=d,m=d.distance)}return f}function Vi(o,e,t,r,s,n,i){let{geometry:c}=t,{index:l}=c,m=c.attributes.position;for(let f=o,u=e+o;f<u;f++){let a;if(a=f,E(i,a*3,l,m),i.needsUpdate=!0,r(i,a,s,n))return!0}return!1}function Gi(o,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=o.geometry,r=t.index?t.index.array:null,s=t.attributes.position,n,i,c,l,m=0,f=o._roots;for(let a=0,d=f.length;a<d;a++)n=f[a],i=new Uint32Array(n),c=new Uint16Array(n),l=new Float32Array(n),u(0,m),m+=n.byteLength;function u(a,d,v=!1){let y=a*2;if(c[y+15]===65535){let p=i[a+6],g=c[y+14],x=1/0,T=1/0,b=1/0,w=-1/0,_=-1/0,S=-1/0;for(let A=3*p,R=3*(p+g);A<R;A++){let F=r[A],I=s.getX(F),M=s.getY(F),P=s.getZ(F);I<x&&(x=I),I>w&&(w=I),M<T&&(T=M),M>_&&(_=M),P<b&&(b=P),P>S&&(S=P)}return l[a+0]!==x||l[a+1]!==T||l[a+2]!==b||l[a+3]!==w||l[a+4]!==_||l[a+5]!==S?(l[a+0]=x,l[a+1]=T,l[a+2]=b,l[a+3]=w,l[a+4]=_,l[a+5]=S,!0):!1}else{let p=a+8,g=i[a+6],x=p+d,T=g+d,b=v,w=!1,_=!1;e?b||(w=e.has(x),_=e.has(T),b=!w&&!_):(w=!0,_=!0);let S=b||w,A=b||_,R=!1;S&&(R=u(p,d,b));let F=!1;A&&(F=u(g,d,b));let I=R||F;if(I)for(let M=0;M<3;M++){let P=p+M,C=g+M,N=l[P],K=l[P+3],ee=l[C],re=l[C+3];l[a+M]=N<ee?N:ee,l[a+M+3]=K>re?K:re}return I}}}function Y(o,e,t,r,s){let n,i,c,l,m,f,u=1/t.direction.x,a=1/t.direction.y,d=1/t.direction.z,v=t.origin.x,y=t.origin.y,h=t.origin.z,p=e[o],g=e[o+3],x=e[o+1],T=e[o+3+1],b=e[o+2],w=e[o+3+2];return u>=0?(n=(p-v)*u,i=(g-v)*u):(n=(g-v)*u,i=(p-v)*u),a>=0?(c=(x-y)*a,l=(T-y)*a):(c=(T-y)*a,l=(x-y)*a),n>l||c>i||((c>n||isNaN(n))&&(n=c),(l<i||isNaN(i))&&(i=l),d>=0?(m=(b-h)*d,f=(w-h)*d):(m=(w-h)*d,f=(b-h)*d),n>f||m>i)?!1:((m>n||n!==n)&&(n=m),(f<i||i!==i)&&(i=f),n<=s&&i>=r)}function qi(o,e,t,r,s,n,i,c){let{geometry:l,_indirectBuffer:m}=o;for(let f=r,u=r+s;f<u;f++){let a=m?m[f]:f;Pe(l,e,t,a,n,i,c)}}function $i(o,e,t,r,s,n,i){let{geometry:c,_indirectBuffer:l}=o,m=1/0,f=null;for(let u=r,a=r+s;u<a;u++){let d;d=Pe(c,e,t,l?l[u]:u,null,n,i),d&&d.distance<m&&(f=d,m=d.distance)}return f}function ji(o,e,t,r,s,n,i){let{geometry:c}=t,{index:l}=c,m=c.attributes.position;for(let f=o,u=e+o;f<u;f++){let a;if(a=t.resolveTriangleIndex(f),E(i,a*3,l,m),i.needsUpdate=!0,r(i,a,s,n))return!0}return!1}function Yi(o,e,t,r,s,n,i){D.setBuffer(o._roots[e]),Er(0,o,t,r,s,n,i),D.clearBuffer()}function Er(o,e,t,r,s,n,i){let{float32Array:c,uint16Array:l,uint32Array:m}=D,f=o*2;if(L(f,l)){let a=O(o,m),d=k(f,l);Ui(e,t,r,a,d,s,n,i)}else{let a=U(o);Y(a,c,r,n,i)&&Er(a,e,t,r,s,n,i);let d=H(o,m);Y(d,c,r,n,i)&&Er(d,e,t,r,s,n,i)}}var vn=["x","y","z"];function Xi(o,e,t,r,s,n){D.setBuffer(o._roots[e]);let i=Lr(0,o,t,r,s,n);return D.clearBuffer(),i}function Lr(o,e,t,r,s,n){let{float32Array:i,uint16Array:c,uint32Array:l}=D,m=o*2;if(L(m,c)){let u=O(o,l),a=k(m,c);return Wi(e,t,r,u,a,s,n)}else{let u=Ie(o,l),a=vn[u],v=r.direction[a]>=0,y,h;v?(y=U(o),h=H(o,l)):(y=H(o,l),h=U(o));let g=Y(y,i,r,s,n)?Lr(y,e,t,r,s,n):null;if(g){let b=g.point[a];if(v?b<=i[h+u]:b>=i[h+u+3])return g}let T=Y(h,i,r,s,n)?Lr(h,e,t,r,s,n):null;return g&&T?g.distance<=T.distance?g:T:g||T||null}}import{Box3 as xn,Matrix4 as yn}from"three";var _t=new xn,Ce=new W,De=new W,Ze=new yn,Qi=new z,St=new z;function Ki(o,e,t,r){D.setBuffer(o._roots[e]);let s=Nr(0,o,t,r);return D.clearBuffer(),s}function Nr(o,e,t,r,s=null){let{float32Array:n,uint16Array:i,uint32Array:c}=D,l=o*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),Qi.set(t.boundingBox.min,t.boundingBox.max,r),s=Qi),L(l,i)){let f=e.geometry,u=f.index,a=f.attributes.position,d=t.index,v=t.attributes.position,y=O(o,c),h=k(l,i);if(Ze.copy(r).invert(),t.boundsTree)return B(o,n,St),St.matrix.copy(Ze),St.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:g=>St.intersectsBox(g),intersectsTriangle:g=>{g.a.applyMatrix4(r),g.b.applyMatrix4(r),g.c.applyMatrix4(r),g.needsUpdate=!0;for(let x=y*3,T=(h+y)*3;x<T;x+=3)if(E(De,x,u,a),De.needsUpdate=!0,g.intersectsTriangle(De))return!0;return!1}});for(let p=y*3,g=(h+y)*3;p<g;p+=3){E(Ce,p,u,a),Ce.a.applyMatrix4(Ze),Ce.b.applyMatrix4(Ze),Ce.c.applyMatrix4(Ze),Ce.needsUpdate=!0;for(let x=0,T=d.count;x<T;x+=3)if(E(De,x,d,v),De.needsUpdate=!0,Ce.intersectsTriangle(De))return!0}}else{let f=o+8,u=c[o+6];return B(f,n,_t),!!(s.intersectsBox(_t)&&Nr(f,e,t,r,s)||(B(u,n,_t),s.intersectsBox(_t)&&Nr(u,e,t,r,s)))}}import{Matrix4 as bn,Vector3 as It}from"three";var At=new bn,Or=new z,Je=new z,Tn=new It,wn=new It,_n=new It,Sn=new It;function Zi(o,e,t,r={},s={},n=0,i=1/0){e.boundingBox||e.computeBoundingBox(),Or.set(e.boundingBox.min,e.boundingBox.max,t),Or.needsUpdate=!0;let c=o.geometry,l=c.attributes.position,m=c.index,f=e.attributes.position,u=e.index,a=G.getPrimitive(),d=G.getPrimitive(),v=Tn,y=wn,h=null,p=null;s&&(h=_n,p=Sn);let g=1/0,x=null,T=null;return At.copy(t).invert(),Je.matrix.copy(At),o.shapecast({boundsTraverseOrder:b=>Or.distanceToBox(b),intersectsBounds:(b,w,_)=>_<g&&_<i?(w&&(Je.min.copy(b.min),Je.max.copy(b.max),Je.needsUpdate=!0),!0):!1,intersectsRange:(b,w)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:S=>Je.distanceToBox(S),intersectsBounds:(S,A,R)=>R<g&&R<i,intersectsRange:(S,A)=>{for(let R=S,F=S+A;R<F;R++){E(d,3*R,u,f),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let I=b,M=b+w;I<M;I++){E(a,3*I,m,l),a.needsUpdate=!0;let P=a.distanceToTriangle(d,v,h);if(P<g&&(y.copy(v),p&&p.copy(h),g=P,x=I,T=R),P<n)return!0}}}});{let _=Z(e);for(let S=0,A=_;S<A;S++){E(d,3*S,u,f),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let R=b,F=b+w;R<F;R++){E(a,3*R,m,l),a.needsUpdate=!0;let I=a.distanceToTriangle(d,v,h);if(I<g&&(y.copy(v),p&&p.copy(h),g=I,x=R,T=S),I<n)return!0}}}}}),G.releasePrimitive(a),G.releasePrimitive(d),g===1/0?null:(r.point?r.point.copy(y):r.point=y.clone(),r.distance=g,r.faceIndex=x,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(At),y.applyMatrix4(At),s.distance=y.sub(s.point).length(),s.faceIndex=T),r)}function Ji(o,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=o.geometry,r=t.index?t.index.array:null,s=t.attributes.position,n,i,c,l,m=0,f=o._roots;for(let a=0,d=f.length;a<d;a++)n=f[a],i=new Uint32Array(n),c=new Uint16Array(n),l=new Float32Array(n),u(0,m),m+=n.byteLength;function u(a,d,v=!1){let y=a*2;if(c[y+15]===65535){let p=i[a+6],g=c[y+14],x=1/0,T=1/0,b=1/0,w=-1/0,_=-1/0,S=-1/0;for(let A=p,R=p+g;A<R;A++){let F=3*o.resolveTriangleIndex(A);for(let I=0;I<3;I++){let M=F+I;M=r?r[M]:M;let P=s.getX(M),C=s.getY(M),N=s.getZ(M);P<x&&(x=P),P>w&&(w=P),C<T&&(T=C),C>_&&(_=C),N<b&&(b=N),N>S&&(S=N)}}return l[a+0]!==x||l[a+1]!==T||l[a+2]!==b||l[a+3]!==w||l[a+4]!==_||l[a+5]!==S?(l[a+0]=x,l[a+1]=T,l[a+2]=b,l[a+3]=w,l[a+4]=_,l[a+5]=S,!0):!1}else{let p=a+8,g=i[a+6],x=p+d,T=g+d,b=v,w=!1,_=!1;e?b||(w=e.has(x),_=e.has(T),b=!w&&!_):(w=!0,_=!0);let S=b||w,A=b||_,R=!1;S&&(R=u(p,d,b));let F=!1;A&&(F=u(g,d,b));let I=R||F;if(I)for(let M=0;M<3;M++){let P=p+M,C=g+M,N=l[P],K=l[P+3],ee=l[C],re=l[C+3];l[a+M]=N<ee?N:ee,l[a+M+3]=K>re?K:re}return I}}}function eo(o,e,t,r,s,n,i){D.setBuffer(o._roots[e]),kr(0,o,t,r,s,n,i),D.clearBuffer()}function kr(o,e,t,r,s,n,i){let{float32Array:c,uint16Array:l,uint32Array:m}=D,f=o*2;if(L(f,l)){let a=O(o,m),d=k(f,l);qi(e,t,r,a,d,s,n,i)}else{let a=U(o);Y(a,c,r,n,i)&&kr(a,e,t,r,s,n,i);let d=H(o,m);Y(d,c,r,n,i)&&kr(d,e,t,r,s,n,i)}}var An=["x","y","z"];function to(o,e,t,r,s,n){D.setBuffer(o._roots[e]);let i=zr(0,o,t,r,s,n);return D.clearBuffer(),i}function zr(o,e,t,r,s,n){let{float32Array:i,uint16Array:c,uint32Array:l}=D,m=o*2;if(L(m,c)){let u=O(o,l),a=k(m,c);return $i(e,t,r,u,a,s,n)}else{let u=Ie(o,l),a=An[u],v=r.direction[a]>=0,y,h;v?(y=U(o),h=H(o,l)):(y=H(o,l),h=U(o));let g=Y(y,i,r,s,n)?zr(y,e,t,r,s,n):null;if(g){let b=g.point[a];if(v?b<=i[h+u]:b>=i[h+u+3])return g}let T=Y(h,i,r,s,n)?zr(h,e,t,r,s,n):null;return g&&T?g.distance<=T.distance?g:T:g||T||null}}import{Box3 as In,Matrix4 as Rn}from"three";var Rt=new In,Be=new W,Ee=new W,et=new Rn,ro=new z,Ft=new z;function io(o,e,t,r){D.setBuffer(o._roots[e]);let s=Hr(0,o,t,r);return D.clearBuffer(),s}function Hr(o,e,t,r,s=null){let{float32Array:n,uint16Array:i,uint32Array:c}=D,l=o*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),ro.set(t.boundingBox.min,t.boundingBox.max,r),s=ro),L(l,i)){let f=e.geometry,u=f.index,a=f.attributes.position,d=t.index,v=t.attributes.position,y=O(o,c),h=k(l,i);if(et.copy(r).invert(),t.boundsTree)return B(o,n,Ft),Ft.matrix.copy(et),Ft.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:g=>Ft.intersectsBox(g),intersectsTriangle:g=>{g.a.applyMatrix4(r),g.b.applyMatrix4(r),g.c.applyMatrix4(r),g.needsUpdate=!0;for(let x=y,T=h+y;x<T;x++)if(E(Ee,3*e.resolveTriangleIndex(x),u,a),Ee.needsUpdate=!0,g.intersectsTriangle(Ee))return!0;return!1}});for(let p=y,g=h+y;p<g;p++){let x=e.resolveTriangleIndex(p);E(Be,3*x,u,a),Be.a.applyMatrix4(et),Be.b.applyMatrix4(et),Be.c.applyMatrix4(et),Be.needsUpdate=!0;for(let T=0,b=d.count;T<b;T+=3)if(E(Ee,T,d,v),Ee.needsUpdate=!0,Be.intersectsTriangle(Ee))return!0}}else{let f=o+8,u=c[o+6];return B(f,n,Rt),!!(s.intersectsBox(Rt)&&Hr(f,e,t,r,s)||(B(u,n,Rt),s.intersectsBox(Rt)&&Hr(u,e,t,r,s)))}}import{Matrix4 as Fn,Vector3 as Pt}from"three";var Mt=new Fn,Ur=new z,tt=new z,Mn=new Pt,Pn=new Pt,Cn=new Pt,Dn=new Pt;function oo(o,e,t,r={},s={},n=0,i=1/0){e.boundingBox||e.computeBoundingBox(),Ur.set(e.boundingBox.min,e.boundingBox.max,t),Ur.needsUpdate=!0;let c=o.geometry,l=c.attributes.position,m=c.index,f=e.attributes.position,u=e.index,a=G.getPrimitive(),d=G.getPrimitive(),v=Mn,y=Pn,h=null,p=null;s&&(h=Cn,p=Dn);let g=1/0,x=null,T=null;return Mt.copy(t).invert(),tt.matrix.copy(Mt),o.shapecast({boundsTraverseOrder:b=>Ur.distanceToBox(b),intersectsBounds:(b,w,_)=>_<g&&_<i?(w&&(tt.min.copy(b.min),tt.max.copy(b.max),tt.needsUpdate=!0),!0):!1,intersectsRange:(b,w)=>{if(e.boundsTree){let _=e.boundsTree;return _.shapecast({boundsTraverseOrder:S=>tt.distanceToBox(S),intersectsBounds:(S,A,R)=>R<g&&R<i,intersectsRange:(S,A)=>{for(let R=S,F=S+A;R<F;R++){let I=_.resolveTriangleIndex(R);E(d,3*I,u,f),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let M=b,P=b+w;M<P;M++){let C=o.resolveTriangleIndex(M);E(a,3*C,m,l),a.needsUpdate=!0;let N=a.distanceToTriangle(d,v,h);if(N<g&&(y.copy(v),p&&p.copy(h),g=N,x=M,T=R),N<n)return!0}}}})}else{let _=Z(e);for(let S=0,A=_;S<A;S++){E(d,3*S,u,f),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let R=b,F=b+w;R<F;R++){let I=o.resolveTriangleIndex(R);E(a,3*I,m,l),a.needsUpdate=!0;let M=a.distanceToTriangle(d,v,h);if(M<g&&(y.copy(v),p&&p.copy(h),g=M,x=R,T=S),M<n)return!0}}}}}),G.releasePrimitive(a),G.releasePrimitive(d),g===1/0?null:(r.point?r.point.copy(y):r.point=y.clone(),r.distance=g,r.faceIndex=x,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(Mt),y.applyMatrix4(Mt),s.distance=y.sub(s.point).length(),s.faceIndex=T),r)}function so(){return typeof SharedArrayBuffer<"u"}import{Box3 as it,Matrix4 as Bn}from"three";var rt=new D.constructor,Ct=new D.constructor,ce=new ne(()=>new it),Le=new it,Ne=new it,Wr=new it,Vr=new it,Gr=!1;function no(o,e,t,r){if(Gr)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Gr=!0;let s=o._roots,n=e._roots,i,c=0,l=0,m=new Bn().copy(t).invert();for(let f=0,u=s.length;f<u;f++){rt.setBuffer(s[f]),l=0;let a=ce.getPrimitive();B(0,rt.float32Array,a),a.applyMatrix4(m);for(let d=0,v=n.length;d<v&&(Ct.setBuffer(n[d]),i=X(0,0,t,m,r,c,l,0,0,a),Ct.clearBuffer(),l+=n[d].length,!i);d++);if(ce.releasePrimitive(a),rt.clearBuffer(),c+=s[f].length,i)break}return Gr=!1,i}function X(o,e,t,r,s,n=0,i=0,c=0,l=0,m=null,f=!1){let u,a;f?(u=Ct,a=rt):(u=rt,a=Ct);let d=u.float32Array,v=u.uint32Array,y=u.uint16Array,h=a.float32Array,p=a.uint32Array,g=a.uint16Array,x=o*2,T=e*2,b=L(x,y),w=L(T,g),_=!1;if(w&&b)f?_=s(O(e,p),k(e*2,g),O(o,v),k(o*2,y),l,i+e,c,n+o):_=s(O(o,v),k(o*2,y),O(e,p),k(e*2,g),c,n+o,l,i+e);else if(w){let S=ce.getPrimitive();B(e,h,S),S.applyMatrix4(t);let A=U(o),R=H(o,v);B(A,d,Le),B(R,d,Ne);let F=S.intersectsBox(Le),I=S.intersectsBox(Ne);_=F&&X(e,A,r,t,s,i,n,l,c+1,S,!f)||I&&X(e,R,r,t,s,i,n,l,c+1,S,!f),ce.releasePrimitive(S)}else{let S=U(e),A=H(e,p);B(S,h,Wr),B(A,h,Vr);let R=m.intersectsBox(Wr),F=m.intersectsBox(Vr);if(R&&F)_=X(o,S,t,r,s,n,i,c,l+1,m,f)||X(o,A,t,r,s,n,i,c,l+1,m,f);else if(R)if(b)_=X(o,S,t,r,s,n,i,c,l+1,m,f);else{let I=ce.getPrimitive();I.copy(Wr).applyMatrix4(t);let M=U(o),P=H(o,v);B(M,d,Le),B(P,d,Ne);let C=I.intersectsBox(Le),N=I.intersectsBox(Ne);_=C&&X(S,M,r,t,s,i,n,l,c+1,I,!f)||N&&X(S,P,r,t,s,i,n,l,c+1,I,!f),ce.releasePrimitive(I)}else if(F)if(b)_=X(o,A,t,r,s,n,i,c,l+1,m,f);else{let I=ce.getPrimitive();I.copy(Vr).applyMatrix4(t);let M=U(o),P=H(o,v);B(M,d,Le),B(P,d,Ne);let C=I.intersectsBox(Le),N=I.intersectsBox(Ne);_=C&&X(A,M,r,t,s,i,n,l,c+1,I,!f)||N&&X(A,P,r,t,s,i,n,l,c+1,I,!f),ce.releasePrimitive(I)}}return _}var Dt=new z,co=new lo,Ln={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},ge=class o{static serialize(e,t={}){t={cloneBuffers:!0,...t};let r=e.geometry,s=e._roots,n=e._indirectBuffer,i=r.getIndex(),c;return t.cloneBuffers?c={roots:s.map(l=>l.slice()),index:i?i.array.slice():null,indirectBuffer:n?n.slice():null}:c={roots:s,index:i?i.array:null,indirectBuffer:n},c}static deserialize(e,t,r={}){r={setIndex:!0,indirect:!!e.indirectBuffer,...r};let{index:s,roots:n,indirectBuffer:i}=e,c=new o(t,{...r,[mt]:!0});if(c._roots=n,c._indirectBuffer=i||null,r.setIndex){let l=t.getIndex();if(l===null){let m=new En(e.index,1,!1);t.setIndex(m)}else l.array!==s&&(l.array.set(s),l.needsUpdate=!0)}return c}get indirect(){return!!this._indirectBuffer}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(t=Object.assign({...Ln,[mt]:!1},t),t.useSharedArrayBuffer&&!so())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=e,this._roots=null,this._indirectBuffer=null,t[mt]||(Ci(this,t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new lo))),this.resolveTriangleIndex=t.indirect?r=>this._indirectBuffer[r]:r=>r}refit(e=null){return(this.indirect?Ji:Gi)(this,e)}traverse(e,t=0){let r=this._roots[t],s=new Uint32Array(r),n=new Uint16Array(r);i(0);function i(c,l=0){let m=c*2,f=n[m+15]===65535;if(f){let u=s[c+6],a=n[m+14];e(l,f,new Float32Array(r,c*4,6),u,a)}else{let u=c+32/4,a=s[c+6],d=s[c+7];e(l,f,new Float32Array(r,c*4,6),d)||(i(u,l+1),i(a,l+1))}}}raycast(e,t=ao,r=0,s=1/0){let n=this._roots,i=this.geometry,c=[],l=t.isMaterial,m=Array.isArray(t),f=i.groups,u=l?t.side:t,a=this.indirect?eo:Yi;for(let d=0,v=n.length;d<v;d++){let y=m?t[f[d].materialIndex].side:u,h=c.length;if(a(this,d,y,e,c,r,s),m){let p=f[d].materialIndex;for(let g=h,x=c.length;g<x;g++)c[g].face.materialIndex=p}}return c}raycastFirst(e,t=ao,r=0,s=1/0){let n=this._roots,i=this.geometry,c=t.isMaterial,l=Array.isArray(t),m=null,f=i.groups,u=c?t.side:t,a=this.indirect?to:Xi;for(let d=0,v=n.length;d<v;d++){let y=l?t[f[d].materialIndex].side:u,h=a(this,d,y,e,r,s);h!=null&&(m==null||h.distance<m.distance)&&(m=h,l&&(h.face.materialIndex=f[d].materialIndex))}return m}intersectsGeometry(e,t){let r=!1,s=this._roots,n=this.indirect?io:Ki;for(let i=0,c=s.length;i<c&&(r=n(this,i,e,t),!r);i++);return r}shapecast(e){let t=G.getPrimitive(),r=this.indirect?ji:Vi,{boundsTraverseOrder:s,intersectsBounds:n,intersectsRange:i,intersectsTriangle:c}=e;if(i&&c){let u=i;i=(a,d,v,y,h)=>u(a,d,v,y,h)?!0:r(a,d,this,c,v,y,t)}else i||(c?i=(u,a,d,v)=>r(u,a,this,c,d,v,t):i=(u,a,d)=>d);let l=!1,m=0,f=this._roots;for(let u=0,a=f.length;u<a;u++){let d=f[u];if(l=Li(this,u,n,i,s,m),l)break;m+=d.byteLength}return G.releasePrimitive(t),l}bvhcast(e,t,r){let{intersectsRanges:s,intersectsTriangles:n}=r,i=G.getPrimitive(),c=this.geometry.index,l=this.geometry.attributes.position,m=this.indirect?v=>{let y=this.resolveTriangleIndex(v);E(i,y*3,c,l)}:v=>{E(i,v*3,c,l)},f=G.getPrimitive(),u=e.geometry.index,a=e.geometry.attributes.position,d=e.indirect?v=>{let y=e.resolveTriangleIndex(v);E(f,y*3,u,a)}:v=>{E(f,v*3,u,a)};if(n){let v=(y,h,p,g,x,T,b,w)=>{for(let _=p,S=p+g;_<S;_++){d(_),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let A=y,R=y+h;A<R;A++)if(m(A),i.needsUpdate=!0,n(i,f,A,_,x,T,b,w))return!0}return!1};if(s){let y=s;s=function(h,p,g,x,T,b,w,_){return y(h,p,g,x,T,b,w,_)?!0:v(h,p,g,x,T,b,w,_)}}else s=v}return no(this,e,t,s)}intersectsBox(e,t){return Dt.set(e.min,e.max,t),Dt.needsUpdate=!0,this.shapecast({intersectsBounds:r=>Dt.intersectsBox(r),intersectsTriangle:r=>Dt.intersectsTriangle(r)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,r={},s={},n=0,i=1/0){return(this.indirect?oo:Zi)(this,e,t,r,s,n,i)}closestPointToPoint(e,t={},r=0,s=1/0){return Oi(this,e,t,r,s)}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(r=>{B(0,new Float32Array(r),co),e.union(co)}),e}};import{Ray as Nn,Matrix4 as On,Mesh as ho,Vector3 as po,Sphere as kn,BatchedMesh as zn,REVISION as Hn}from"three";function qr(o,e,t){return o===null?null:(o.point.applyMatrix4(e.matrixWorld),o.distance=o.point.distanceTo(t.ray.origin),o.object=e,o)}var sm=parseInt(Hn)>=166,Bt=new Nn,uo=new po,fo=new On,Un=ho.prototype.raycast,Wn=zn.prototype.raycast,mo=new po,V=new ho,Et=[];function Vn(o,e){this.isBatchedMesh?Gn.call(this,o,e):qn.call(this,o,e)}function Gn(o,e){if(this.boundsTrees){let t=this.boundsTrees,r=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,n=this.matrixWorld;V.material=this.material,V.geometry=this.geometry;let i=V.geometry.boundsTree,c=V.geometry.drawRange;V.geometry.boundingSphere===null&&(V.geometry.boundingSphere=new kn);for(let l=0,m=r.length;l<m;l++){if(!this.getVisibleAt(l))continue;let f=r[l].geometryIndex;if(V.geometry.boundsTree=t[f],this.getMatrixAt(l,V.matrixWorld).premultiply(n),!V.geometry.boundsTree){this.getBoundingBoxAt(f,V.geometry.boundingBox),this.getBoundingSphereAt(f,V.geometry.boundingSphere);let u=s[f];V.geometry.setDrawRange(u.start,u.count)}V.raycast(o,Et);for(let u=0,a=Et.length;u<a;u++){let d=Et[u];d.object=this,d.batchId=l,e.push(d)}Et.length=0}V.geometry.boundsTree=i,V.geometry.drawRange=c,V.material=null,V.geometry=null}else Wn.call(this,o,e)}function qn(o,e){if(this.geometry.boundsTree){if(this.material===void 0)return;fo.copy(this.matrixWorld).invert(),Bt.copy(o.ray).applyMatrix4(fo),mo.setFromMatrixScale(this.matrixWorld),uo.copy(Bt.direction).multiply(mo);let t=uo.length(),r=o.near/t,s=o.far/t,n=this.geometry.boundsTree;if(o.firstHitOnly===!0){let i=qr(n.raycastFirst(Bt,this.material,r,s),this,o);i&&e.push(i)}else{let i=n.raycast(Bt,this.material,r,s);for(let c=0,l=i.length;c<l;c++){let m=qr(i[c],this,o);m&&e.push(m)}}}else Un.call(this,o,e)}function $n(o={}){return this.boundsTree=new ge(this,o),this.boundsTree}function jn(){this.boundsTree=null}import{DataTexture as bo,FloatType as ia,UnsignedIntType as oa,RGBAFormat as sa,RGIntegerFormat as na,NearestFilter as kt,BufferAttribute as aa}from"three";import{DataTexture as Yn,FloatType as Lt,IntType as $r,UnsignedIntType as Nt,ByteType as go,UnsignedByteType as vo,ShortType as Xn,UnsignedShortType as Qn,RedFormat as Kn,RGFormat as Zn,RGBAFormat as jr,RedIntegerFormat as Jn,RGIntegerFormat as ea,RGBAIntegerFormat as Yr,NearestFilter as xo}from"three";function ta(o){switch(o){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function ra(o){switch(o){case 1:return Kn;case 2:return Zn;case 3:return jr;case 4:return jr}}function yo(o){switch(o){case 1:return Jn;case 2:return ea;case 3:return Yr;case 4:return Yr}}var Ot=class extends Yn{constructor(){super(),this.minFilter=xo,this.magFilter=xo,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(e){let t=this.overrideItemSize,r=e.itemSize,s=e.count;if(t!==null){if(r*s%t!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");e.itemSize=t,e.count=s*r/t}let n=e.itemSize,i=e.count,c=e.normalized,l=e.array.constructor,m=l.BYTES_PER_ELEMENT,f=this._forcedType,u=n;if(f===null)switch(l){case Float32Array:f=Lt;break;case Uint8Array:case Uint16Array:case Uint32Array:f=Nt;break;case Int8Array:case Int16Array:case Int32Array:f=$r;break}let a,d,v,y,h=ta(n);switch(f){case Lt:v=1,d=ra(n),c&&m===1?(y=l,h+="8",l===Uint8Array?a=vo:(a=go,h+="_SNORM")):(y=Float32Array,h+="32F",a=Lt);break;case $r:h+=m*8+"I",v=c?Math.pow(2,l.BYTES_PER_ELEMENT*8-1):1,d=yo(n),m===1?(y=Int8Array,a=go):m===2?(y=Int16Array,a=Xn):(y=Int32Array,a=$r);break;case Nt:h+=m*8+"UI",v=c?Math.pow(2,l.BYTES_PER_ELEMENT*8-1):1,d=yo(n),m===1?(y=Uint8Array,a=vo):m===2?(y=Uint16Array,a=Qn):(y=Uint32Array,a=Nt);break}u===3&&(d===jr||d===Yr)&&(u=4);let p=Math.ceil(Math.sqrt(i))||1,g=u*p*p,x=new y(g),T=e.normalized;e.normalized=!1;for(let b=0;b<i;b++){let w=u*b;x[w]=e.getX(b)/v,n>=2&&(x[w+1]=e.getY(b)/v),n>=3&&(x[w+2]=e.getZ(b)/v,u===4&&(x[w+3]=1)),n>=4&&(x[w+3]=e.getW(b)/v)}e.normalized=T,this.internalFormat=h,this.format=d,this.type=a,this.image.width=p,this.image.height=p,this.image.data=x,this.needsUpdate=!0,this.dispose(),e.itemSize=r,e.count=s}},Oe=class extends Ot{constructor(){super(),this._forcedType=Nt}};var ke=class extends Ot{constructor(){super(),this._forcedType=Lt}};var zt=class{constructor(){this.index=new Oe,this.position=new ke,this.bvhBounds=new bo,this.bvhContents=new bo,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(e){let{geometry:t}=e;if(la(e,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),e.indirect){let r=e._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==r.length)if(t.index)this._cachedIndexAttr=t.index.clone();else{let s=wr(Tr(t));this._cachedIndexAttr=new aa(s,1,!1)}ca(t,r,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){let{index:e,position:t,bvhBounds:r,bvhContents:s}=this;e&&e.dispose(),t&&t.dispose(),r&&r.dispose(),s&&s.dispose()}};function ca(o,e,t){let r=t.array,s=o.index?o.index.array:null;for(let n=0,i=e.length;n<i;n++){let c=3*n,l=3*e[n];for(let m=0;m<3;m++)r[c+m]=s?s[l+m]:l+m}}function la(o,e,t){let r=o._roots;if(r.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");let s=r[0],n=new Uint16Array(s),i=new Uint32Array(s),c=new Float32Array(s),l=s.byteLength/32,m=2*Math.ceil(Math.sqrt(l/2)),f=new Float32Array(4*m*m),u=Math.ceil(Math.sqrt(l)),a=new Uint32Array(2*u*u);for(let d=0;d<l;d++){let v=d*32/4,y=v*2,h=v;for(let p=0;p<3;p++)f[8*d+0+p]=c[h+0+p],f[8*d+4+p]=c[h+3+p];if(L(y,n)){let p=k(y,n),g=O(v,i),x=4294901760|p;a[d*2+0]=x,a[d*2+1]=g}else{let p=4*H(v,i)/32,g=Ie(v,i);a[d*2+0]=g,a[d*2+1]=p}}e.image.data=f,e.image.width=m,e.image.height=m,e.format=sa,e.type=ia,e.internalFormat="RGBA32F",e.minFilter=kt,e.magFilter=kt,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose(),t.image.data=a,t.image.width=u,t.image.height=u,t.format=na,t.type=oa,t.internalFormat="RG32UI",t.minFilter=kt,t.magFilter=kt,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose()}var ve={};qs(ve,{bvh_distance_functions:()=>To,bvh_ray_functions:()=>Qr,bvh_struct_definitions:()=>wo,common_functions:()=>Xr});var Xr=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var To=`

float dot2( vec3 v ) {

	return dot( v, v );

}

// https://www.shadertoy.com/view/ttfGWl
vec3 closestPointToTriangle( vec3 p, vec3 v0, vec3 v1, vec3 v2, out vec3 barycoord ) {

    vec3 v10 = v1 - v0;
    vec3 v21 = v2 - v1;
    vec3 v02 = v0 - v2;

	vec3 p0 = p - v0;
	vec3 p1 = p - v1;
	vec3 p2 = p - v2;

    vec3 nor = cross( v10, v02 );

    // method 2, in barycentric space
    vec3  q = cross( nor, p0 );
    float d = 1.0 / dot2( nor );
    float u = d * dot( q, v02 );
    float v = d * dot( q, v10 );
    float w = 1.0 - u - v;

	if( u < 0.0 ) {

		w = clamp( dot( p2, v02 ) / dot2( v02 ), 0.0, 1.0 );
		u = 0.0;
		v = 1.0 - w;

	} else if( v < 0.0 ) {

		u = clamp( dot( p0, v10 ) / dot2( v10 ), 0.0, 1.0 );
		v = 0.0;
		w = 1.0 - u;

	} else if( w < 0.0 ) {

		v = clamp( dot( p1, v21 ) / dot2( v21 ), 0.0, 1.0 );
		w = 0.0;
		u = 1.0-v;

	}

	barycoord = vec3( u, v, w );
    return u * v1 + v * v2 + w * v0;

}

float distanceToTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// point and cut off range
	vec3 point, float closestDistanceSquared,

	// outputs
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord, inout float side, inout vec3 outPoint
) {

	bool found = false;
	vec3 localBarycoord;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		// get the closest point and barycoord
		vec3 closestPoint = closestPointToTriangle( point, a, b, c, localBarycoord );
		vec3 delta = point - closestPoint;
		float sqDist = dot2( delta );
		if ( sqDist < closestDistanceSquared ) {

			// set the output results
			closestDistanceSquared = sqDist;
			faceIndices = uvec4( indices.xyz, i );
			faceNormal = normalize( cross( a - b, b - c ) );
			barycoord = localBarycoord;
			outPoint = closestPoint;
			side = sign( dot( faceNormal, delta ) );

		}

	}

	return closestDistanceSquared;

}

float distanceSqToBounds( vec3 point, vec3 boundsMin, vec3 boundsMax ) {

	vec3 clampedPoint = clamp( point, boundsMin, boundsMax );
	vec3 delta = point - clampedPoint;
	return dot( delta, delta );

}

float distanceSqToBVHNodeBoundsPoint( vec3 point, sampler2D bvhBounds, uint currNodeIndex ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return distanceSqToBounds( point, boundsMin, boundsMax );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhClosestPointToPoint(		bvh,		point, faceIndices, faceNormal, barycoord, side, outPoint	)	_bvhClosestPointToPoint(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		point, faceIndices, faceNormal, barycoord, side, outPoint	)

float _bvhClosestPointToPoint(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// point to check
	vec3 point,

	// output variables
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout vec3 outPoint
 ) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float closestDistanceSquared = pow( 100000.0, 2.0 );
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, currNodeIndex );
		if ( boundsHitDistance > closestDistanceSquared ) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );
		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;
			closestDistanceSquared = distanceToTriangles(
				bvh_position, bvh_index, offset, count, point, closestDistanceSquared,

				// outputs
				faceIndices, faceNormal, barycoord, side, outPoint
			);

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;
			bool leftToRight = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, leftIndex ) < distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, rightIndex );//rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;
			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return sqrt( closestDistanceSquared );

}
`;var Qr=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`;var wo=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;var wm=`
	${Xr}
	${Qr}
`;import{BufferAttribute as No,BufferGeometry as Lo,Mesh as _a,MeshBasicMaterial as Sa}from"three";import{BufferAttribute as fa,BufferGeometry as ma}from"three";import{BufferAttribute as ua}from"three";function Ht(o,e,t=0){if(o.isInterleavedBufferAttribute){let r=o.itemSize;for(let s=0,n=o.count;s<n;s++){let i=s+t;e.setX(i,o.getX(s)),r>=2&&e.setY(i,o.getY(s)),r>=3&&e.setZ(i,o.getZ(s)),r>=4&&e.setW(i,o.getW(s))}}else{let r=e.array,s=r.constructor,n=r.BYTES_PER_ELEMENT*o.itemSize*t;new s(r.buffer,n,o.array.length).set(o.array)}}function xe(o,e=null){let t=o.array.constructor,r=o.normalized,s=o.itemSize,n=e===null?o.count:e;return new ua(new t(s*n),s,r)}function le(o,e){if(!o&&!e)return!0;if(!!o!=!!e)return!1;let t=o.count===e.count,r=o.normalized===e.normalized,s=o.array.constructor===e.array.constructor,n=o.itemSize===e.itemSize;return!(!t||!r||!s||!n)}function ha(o){let e=o[0].index!==null,t=new Set(Object.keys(o[0].attributes));if(!o[0].getAttribute("position"))throw new Error("StaticGeometryGenerator: position attribute is required.");for(let r=0;r<o.length;++r){let s=o[r],n=0;if(e!==(s.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(let i in s.attributes){if(!t.has(i))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+i+'" attribute exists among all geometries, or in none of them.');n++}if(n!==t.size)throw new Error("StaticGeometryGenerator: All geometries must have the same number of attributes.")}}function da(o){let e=0;for(let t=0,r=o.length;t<r;t++)e+=o[t].getIndex().count;return e}function pa(o){let e=0;for(let t=0,r=o.length;t<r;t++)e+=o[t].getAttribute("position").count;return e}function ga(o,e,t){o.index&&o.index.count!==e&&o.setIndex(null);let r=o.attributes;for(let s in r)r[s].count!==t&&o.deleteAttribute(s)}function _o(o,e={},t=new ma){let{useGroups:r=!1,forceUpdate:s=!1,skipAssigningAttributes:n=[],overwriteIndex:i=!0}=e;ha(o);let c=o[0].index!==null,l=c?da(o):-1,m=pa(o);if(ga(t,l,m),r){let u=0;for(let a=0,d=o.length;a<d;a++){let v=o[a],y;c?y=v.getIndex().count:y=v.getAttribute("position").count,t.addGroup(u,y,a),u+=y}}if(c){let u=!1;if(t.index||(t.setIndex(new fa(new Uint32Array(l),1,!1)),u=!0),u||i){let a=0,d=0,v=t.getIndex();for(let y=0,h=o.length;y<h;y++){let p=o[y],g=p.getIndex();if(!(!s&&!u&&n[y]))for(let T=0;T<g.count;++T)v.setX(a+T,g.getX(T)+d);a+=g.count,d+=p.getAttribute("position").count}}}let f=Object.keys(o[0].attributes);for(let u=0,a=f.length;u<a;u++){let d=!1,v=f[u];if(!t.getAttribute(v)){let p=o[0].getAttribute(v);t.setAttribute(v,xe(p,m)),d=!0}let y=0,h=t.getAttribute(v);for(let p=0,g=o.length;p<g;p++){let x=o[p],T=!s&&!d&&n[p],b=x.getAttribute(v);T||Ht(b,h,y),y+=b.count}}}import{BufferAttribute as ot}from"three";function So(o,e,t){let r=o.index,n=o.attributes.position.count,i=r?r.count:n,c=o.groups;c.length===0&&(c=[{count:i,start:0,materialIndex:0}]);let l=o.getAttribute("materialIndex");if(!l||l.count!==n){let f;t.length<=255?f=new Uint8Array(n):f=new Uint16Array(n),l=new ot(f,1,!1),o.deleteAttribute("materialIndex"),o.setAttribute("materialIndex",l)}let m=l.array;for(let f=0;f<c.length;f++){let u=c[f],a=u.start,d=u.count,v=Math.min(d,i-a),y=Array.isArray(e)?e[u.materialIndex]:e,h=t.indexOf(y);for(let p=0;p<v;p++){let g=a+p;r&&(g=r.getX(g)),m[g]=h}}}function Ao(o,e){if(!o.index){let t=o.attributes.position.count,r=new Array(t);for(let s=0;s<t;s++)r[s]=s;o.setIndex(r)}if(!o.attributes.normal&&e&&e.includes("normal")&&o.computeVertexNormals(),!o.attributes.uv&&e&&e.includes("uv")){let t=o.attributes.position.count;o.setAttribute("uv",new ot(new Float32Array(t*2),2,!1))}if(!o.attributes.uv2&&e&&e.includes("uv2")){let t=o.attributes.position.count;o.setAttribute("uv2",new ot(new Float32Array(t*2),2,!1))}if(!o.attributes.tangent&&e&&e.includes("tangent"))if(o.attributes.uv&&o.attributes.normal)o.computeTangents();else{let t=o.attributes.position.count;o.setAttribute("tangent",new ot(new Float32Array(t*4),4,!1))}if(!o.attributes.color&&e&&e.includes("color")){let t=o.attributes.position.count,r=new Float32Array(t*4);r.fill(1),o.setAttribute("color",new ot(r,4))}}import{BufferGeometry as wa}from"three";import{Matrix4 as va}from"three";function ze(o){let e=0;if(o.byteLength!==0){let t=new Uint8Array(o);for(let r=0;r<o.byteLength;r++){let s=t[r];e=(e<<5)-e+s,e|=0}}return e}function Io(o){let e=o.uuid,t=Object.values(o.attributes);o.index&&(t.push(o.index),e+=`index|${o.index.version}`);let r=Object.keys(t).sort();for(let s of r){let n=t[s];e+=`${s}_${n.version}|`}return e}function Ro(o){let e=o.skeleton;return e?(e.boneTexture||e.computeBoneTexture(),`${ze(e.boneTexture.image.data.buffer)}_${e.boneTexture.uuid}`):null}var Ut=class{constructor(e=null){this.matrixWorld=new va,this.geometryHash=null,this.skeletonHash=null,this.primitiveCount=-1,e!==null&&this.updateFrom(e)}updateFrom(e){let t=e.geometry,r=(t.index?t.index.count:t.attributes.position.count)/3;this.matrixWorld.copy(e.matrixWorld),this.geometryHash=Io(t),this.primitiveCount=r,this.skeletonHash=Ro(e)}didChange(e){let t=e.geometry,r=(t.index?t.index.count:t.attributes.position.count)/3;return!(this.matrixWorld.equals(e.matrixWorld)&&this.geometryHash===Io(t)&&this.skeletonHash===Ro(e)&&this.primitiveCount===r)}};import{BufferGeometry as xa,Matrix3 as ya,Matrix4 as Bo,Vector3 as st,Vector4 as Jr}from"three";var ye=new st,be=new st,Te=new st,Fo=new Jr,Wt=new st,Kr=new st,Mo=new Jr,Po=new Jr,Vt=new Bo,Co=new Bo;function Do(o,e,t){let r=o.skeleton,s=o.geometry,n=r.bones,i=r.boneInverses;Mo.fromBufferAttribute(s.attributes.skinIndex,e),Po.fromBufferAttribute(s.attributes.skinWeight,e),Vt.elements.fill(0);for(let c=0;c<4;c++){let l=Po.getComponent(c);if(l!==0){let m=Mo.getComponent(c);Co.multiplyMatrices(n[m].matrixWorld,i[m]),ba(Vt,Co,l)}}return Vt.multiply(o.bindMatrix).premultiply(o.bindMatrixInverse),t.transformDirection(Vt),t}function Zr(o,e,t,r,s){Wt.set(0,0,0);for(let n=0,i=o.length;n<i;n++){let c=e[n],l=o[n];c!==0&&(Kr.fromBufferAttribute(l,r),t?Wt.addScaledVector(Kr,c):Wt.addScaledVector(Kr.sub(s),c))}s.add(Wt)}function ba(o,e,t){let r=o.elements,s=e.elements;for(let n=0,i=s.length;n<i;n++)r[n]+=s[n]*t}function Ta(o){let{index:e,attributes:t}=o;if(e)for(let r=0,s=e.count;r<s;r+=3){let n=e.getX(r),i=e.getX(r+2);e.setX(r,i),e.setX(r+2,n)}else for(let r in t){let s=t[r],n=s.itemSize;for(let i=0,c=s.count;i<c;i+=3)for(let l=0;l<n;l++){let m=s.getComponent(i,l),f=s.getComponent(i+2,l);s.setComponent(i,l,f),s.setComponent(i+2,l,m)}}return o}function Eo(o,e={},t=new xa){e={applyWorldTransforms:!0,attributes:[],...e};let r=o.geometry,s=e.applyWorldTransforms,n=e.attributes.includes("normal"),i=e.attributes.includes("tangent"),c=r.attributes,l=t.attributes;for(let g in t.attributes)(!e.attributes.includes(g)||!(g in r.attributes))&&t.deleteAttribute(g);!t.index&&r.index&&(t.index=r.index.clone()),l.position||t.setAttribute("position",xe(c.position)),n&&!l.normal&&c.normal&&t.setAttribute("normal",xe(c.normal)),i&&!l.tangent&&c.tangent&&t.setAttribute("tangent",xe(c.tangent)),le(r.index,t.index),le(c.position,l.position),n&&le(c.normal,l.normal),i&&le(c.tangent,l.tangent);let m=c.position,f=n?c.normal:null,u=i?c.tangent:null,a=r.morphAttributes.position,d=r.morphAttributes.normal,v=r.morphAttributes.tangent,y=r.morphTargetsRelative,h=o.morphTargetInfluences,p=new ya;p.getNormalMatrix(o.matrixWorld),r.index&&t.index.array.set(r.index.array);for(let g=0,x=c.position.count;g<x;g++)ye.fromBufferAttribute(m,g),f&&be.fromBufferAttribute(f,g),u&&(Fo.fromBufferAttribute(u,g),Te.fromBufferAttribute(u,g)),h&&(a&&Zr(a,h,y,g,ye),d&&Zr(d,h,y,g,be),v&&Zr(v,h,y,g,Te)),o.isSkinnedMesh&&(o.applyBoneTransform(g,ye),f&&Do(o,g,be),u&&Do(o,g,Te)),s&&ye.applyMatrix4(o.matrixWorld),l.position.setXYZ(g,ye.x,ye.y,ye.z),f&&(s&&be.applyNormalMatrix(p),l.normal.setXYZ(g,be.x,be.y,be.z)),u&&(s&&Te.transformDirection(o.matrixWorld),l.tangent.setXYZW(g,Te.x,Te.y,Te.z,Fo.w));for(let g in e.attributes){let x=e.attributes[g];x==="position"||x==="tangent"||x==="normal"||!(x in c)||(l[x]||t.setAttribute(x,xe(c[x])),le(c[x],l[x]),Ht(c[x],l[x]))}return o.matrixWorld.determinant()<0&&Ta(t),t}var Gt=class extends wa{constructor(){super(),this.version=0,this.hash=null,this._diff=new Ut}isCompatible(e,t){let r=e.geometry;for(let s=0;s<t.length;s++){let n=t[s],i=r.attributes[n],c=this.attributes[n];if(i&&!le(i,c))return!1}return!0}updateFrom(e,t){let r=this._diff;return r.didChange(e)?(Eo(e,t,this),r.updateFrom(e),this.version++,this.hash=`${this.uuid}_${this.version}`,!0):!1}};var $t=0,ei=1,ti=2;function Aa(o,e){for(let t=0,r=o.length;t<r;t++)o[t].traverseVisible(n=>{n.isMesh&&e(n)})}function Ia(o){let e=[];for(let t=0,r=o.length;t<r;t++){let s=o[t];Array.isArray(s.material)?e.push(...s.material):e.push(s.material)}return e}function Ra(o,e,t){if(o.length===0){e.setIndex(null);let r=e.attributes;for(let s in r)e.deleteAttribute(s);for(let s in t.attributes)e.setAttribute(t.attributes[s],new No(new Float32Array(0),4,!1))}else _o(o,t,e);for(let r in e.attributes)e.attributes[r].needsUpdate=!0}var qt=class{constructor(e){this.objects=null,this.useGroups=!0,this.applyWorldTransforms=!0,this.generateMissingAttributes=!0,this.overwriteIndex=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Map,this._geometryMergeSets=new WeakMap,this._mergeOrder=[],this._dummyMesh=null,this.setObjects(e||[])}_getDummyMesh(){if(!this._dummyMesh){let e=new Sa,t=new Lo;t.setAttribute("position",new No(new Float32Array(9),3)),this._dummyMesh=new _a(t,e)}return this._dummyMesh}_getMeshes(){let e=[];return Aa(this.objects,t=>{e.push(t)}),e.sort((t,r)=>t.uuid>r.uuid?1:t.uuid<r.uuid?-1:0),e.length===0&&e.push(this._getDummyMesh()),e}_updateIntermediateGeometries(){let{_intermediateGeometry:e}=this,t=this._getMeshes(),r=new Set(e.keys()),s={attributes:this.attributes,applyWorldTransforms:this.applyWorldTransforms};for(let n=0,i=t.length;n<i;n++){let c=t[n],l=c.uuid;r.delete(l);let m=e.get(l);(!m||!m.isCompatible(c,this.attributes))&&(m&&m.dispose(),m=new Gt,e.set(l,m)),m.updateFrom(c,s)&&this.generateMissingAttributes&&Ao(m,this.attributes)}r.forEach(n=>{e.delete(n)})}setObjects(e){Array.isArray(e)?this.objects=[...e]:this.objects=[e]}generate(e=new Lo){let{useGroups:t,overwriteIndex:r,_intermediateGeometry:s,_geometryMergeSets:n}=this,i=this._getMeshes(),c=[],l=[],m=n.get(e)||[];this._updateIntermediateGeometries();let f=!1;i.length!==m.length&&(f=!0);for(let a=0,d=i.length;a<d;a++){let v=i[a],y=s.get(v.uuid);l.push(y);let h=m[a];!h||h.uuid!==y.uuid?(c.push(!1),f=!0):h.version!==y.version?c.push(!1):c.push(!0)}Ra(l,e,{useGroups:t,forceUpdate:f,skipAssigningAttributes:c,overwriteIndex:r}),f&&e.dispose(),n.set(e,l.map(a=>({version:a.version,uuid:a.uuid})));let u=$t;return f?u=ti:c.includes(!1)&&(u=ei),{changeType:u,materials:Ia(i),geometry:e}}};function Ma(o){let e=new Set;for(let t=0,r=o.length;t<r;t++){let s=o[t];for(let n in s){let i=s[n];i&&i.isTexture&&e.add(i)}}return Array.from(e)}function Pa(o){let e=[],t=new Set;for(let s=0,n=o.length;s<n;s++)o[s].traverse(i=>{i.visible&&(i.isRectAreaLight||i.isSpotLight||i.isPointLight||i.isDirectionalLight)&&(e.push(i),i.iesMap&&t.add(i.iesMap))});let r=Array.from(t).sort((s,n)=>s.uuid<n.uuid?1:s.uuid>n.uuid?-1:0);return{lights:e,iesTextures:r}}var jt=class{get initialized(){return!!this.bvh}constructor(e){this.bvhOptions={},this.attributes=["position","normal","tangent","color","uv","uv2"],this.generateBVH=!0,this.bvh=null,this.geometry=new Fa,this.staticGeometryGenerator=new qt(e),this._bvhWorker=null,this._pendingGenerate=null,this._buildAsync=!1}setObjects(e){this.staticGeometryGenerator.setObjects(e)}setBVHWorker(e){this._bvhWorker=e}async generateAsync(e=null){if(!this._bvhWorker)throw new Error('PathTracingSceneGenerator: "setBVHWorker" must be called before "generateAsync" can be called.');if(this.bvh instanceof Promise)return this._pendingGenerate||(this._pendingGenerate=new Promise(async()=>(await this.bvh,this._pendingGenerate=null,this.generateAsync(e)))),this._pendingGenerate;{this._buildAsync=!0;let t=this.generate(e);return this._buildAsync=!1,t.bvh=this.bvh=await t.bvh,t}}generate(e=null){let{staticGeometryGenerator:t,geometry:r,attributes:s}=this,n=t.objects;t.attributes=s,n.forEach(u=>{u.traverse(a=>{a.isSkinnedMesh&&a.skeleton&&a.skeleton.update()})});let i=t.generate(r),c=i.materials,l=Ma(c),{lights:m,iesTextures:f}=Pa(n);if(i.changeType!==$t&&So(r,c,c),this.generateBVH){if(this.bvh instanceof Promise)throw new Error("PathTracingSceneGenerator: BVH is already building asynchronously.");if(i.changeType===ti){let u={strategy:2,maxLeafTris:1,indirect:!0,onProgress:e,...this.bvhOptions};this._buildAsync?this.bvh=this._bvhWorker.generate(r,u):this.bvh=new ge(r,u)}else i.changeType===ei&&this.bvh.refit()}return{bvhChanged:i.changeType!==$t,bvh:this.bvh,lights:m,iesTextures:f,geometry:r,materials:c,textures:l,objects:n}}};import{PerspectiveCamera as cl,Scene as ll,Vector2 as Vs,Clock as ul,NormalBlending as fl,NoBlending as Ws,AdditiveBlending as ml}from"three";import{RGBAFormat as fi,FloatType as mi,Color as Nc,Vector2 as Oc,WebGLRenderTarget as hi,NoBlending as kc,NormalBlending as zc,Vector4 as di,NearestFilter as Ve}from"three";import{FullScreenQuad as Es}from"three/examples/jsm/postprocessing/Pass.js";import{NoBlending as Da}from"three";import{ShaderMaterial as Ca}from"three";var ue=class extends Ca{set needsUpdate(e){super.needsUpdate=!0,this.dispatchEvent({type:"recompilation"})}constructor(e){super(e);for(let t in this.uniforms)Object.defineProperty(this,t,{get(){return this.uniforms[t].value},set(r){this.uniforms[t].value=r}})}setDefine(e,t=void 0){if(t==null){if(e in this.defines)return delete this.defines[e],this.needsUpdate=!0,!0}else if(this.defines[e]!==t)return this.defines[e]=t,this.needsUpdate=!0,!0;return!1}};var Yt=class extends ue{constructor(e){super({blending:Da,uniforms:{target1:{value:null},target2:{value:null},opacity:{value:1}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				uniform float opacity;

				uniform sampler2D target1;
				uniform sampler2D target2;

				varying vec2 vUv;

				void main() {

					vec4 color1 = texture2D( target1, vUv );
					vec4 color2 = texture2D( target2, vUv );

					float invOpacity = 1.0 - opacity;
					float totalAlpha = color1.a * invOpacity + color2.a * opacity;

					if ( color1.a != 0.0 || color2.a != 0.0 ) {

						gl_FragColor.rgb = color1.rgb * ( invOpacity * color1.a / totalAlpha ) + color2.rgb * ( opacity * color2.a / totalAlpha );
						gl_FragColor.a = totalAlpha;

					} else {

						gl_FragColor = vec4( 0.0 );

					}

				}`}),this.setValues(e)}};import{FloatType as Ba,NearestFilter as zo,NoBlending as Ea,RGBAFormat as La,Vector2 as Na,WebGLRenderTarget as Oa}from"three";import{FullScreenQuad as ka}from"three/examples/jsm/postprocessing/Pass.js";function Xt(o=1){let e="uint";return o>1&&(e="uvec"+o),`
		${e} sobolReverseBits( ${e} x ) {

			x = ( ( ( x & 0xaaaaaaaau ) >> 1 ) | ( ( x & 0x55555555u ) << 1 ) );
			x = ( ( ( x & 0xccccccccu ) >> 2 ) | ( ( x & 0x33333333u ) << 2 ) );
			x = ( ( ( x & 0xf0f0f0f0u ) >> 4 ) | ( ( x & 0x0f0f0f0fu ) << 4 ) );
			x = ( ( ( x & 0xff00ff00u ) >> 8 ) | ( ( x & 0x00ff00ffu ) << 8 ) );
			return ( ( x >> 16 ) | ( x << 16 ) );

		}

		${e} sobolHashCombine( uint seed, ${e} v ) {

			return seed ^ ( v + ${e}( ( seed << 6 ) + ( seed >> 2 ) ) );

		}

		${e} sobolLaineKarrasPermutation( ${e} x, ${e} seed ) {

			x += seed;
			x ^= x * 0x6c50b47cu;
			x ^= x * 0xb82f1e52u;
			x ^= x * 0xc7afe638u;
			x ^= x * 0x8d22f6e6u;
			return x;

		}

		${e} nestedUniformScrambleBase2( ${e} x, ${e} seed ) {

			x = sobolLaineKarrasPermutation( x, seed );
			x = sobolReverseBits( x );
			return x;

		}
	`}function Qt(o=1){let e="uint",t="float",r="",s=".r",n="1u";return o>1&&(e="uvec"+o,t="vec"+o,r=o+"",o===2?(s=".rg",n="uvec2( 1u, 2u )"):o===3?(s=".rgb",n="uvec3( 1u, 2u, 3u )"):(s="",n="uvec4( 1u, 2u, 3u, 4u )")),`

		${t} sobol${r}( int effect ) {

			uint seed = sobolGetSeed( sobolBounceIndex, uint( effect ) );
			uint index = sobolPathIndex;

			uint shuffle_seed = sobolHashCombine( seed, 0u );
			uint shuffled_index = nestedUniformScrambleBase2( sobolReverseBits( index ), shuffle_seed );
			${t} sobol_pt = sobolGetTexturePoint( shuffled_index )${s};
			${e} result = ${e}( sobol_pt * 16777216.0 );

			${e} seed2 = sobolHashCombine( seed, ${n} );
			result = nestedUniformScrambleBase2( result, seed2 );

			return SOBOL_FACTOR * ${t}( result >> 8 );

		}
	`}var Kt=`

	// Utils
	const float SOBOL_FACTOR = 1.0 / 16777216.0;
	const uint SOBOL_MAX_POINTS = 256u * 256u;

	${Xt(1)}
	${Xt(2)}
	${Xt(3)}
	${Xt(4)}

	uint sobolHash( uint x ) {

		// finalizer from murmurhash3
		x ^= x >> 16;
		x *= 0x85ebca6bu;
		x ^= x >> 13;
		x *= 0xc2b2ae35u;
		x ^= x >> 16;
		return x;

	}

`,Oo=`

	const uint SOBOL_DIRECTIONS_1[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0xa0000000u, 0xf0000000u,
		0x88000000u, 0xcc000000u, 0xaa000000u, 0xff000000u,
		0x80800000u, 0xc0c00000u, 0xa0a00000u, 0xf0f00000u,
		0x88880000u, 0xcccc0000u, 0xaaaa0000u, 0xffff0000u,
		0x80008000u, 0xc000c000u, 0xa000a000u, 0xf000f000u,
		0x88008800u, 0xcc00cc00u, 0xaa00aa00u, 0xff00ff00u,
		0x80808080u, 0xc0c0c0c0u, 0xa0a0a0a0u, 0xf0f0f0f0u,
		0x88888888u, 0xccccccccu, 0xaaaaaaaau, 0xffffffffu
	);

	const uint SOBOL_DIRECTIONS_2[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0x60000000u, 0x90000000u,
		0xe8000000u, 0x5c000000u, 0x8e000000u, 0xc5000000u,
		0x68800000u, 0x9cc00000u, 0xee600000u, 0x55900000u,
		0x80680000u, 0xc09c0000u, 0x60ee0000u, 0x90550000u,
		0xe8808000u, 0x5cc0c000u, 0x8e606000u, 0xc5909000u,
		0x6868e800u, 0x9c9c5c00u, 0xeeee8e00u, 0x5555c500u,
		0x8000e880u, 0xc0005cc0u, 0x60008e60u, 0x9000c590u,
		0xe8006868u, 0x5c009c9cu, 0x8e00eeeeu, 0xc5005555u
	);

	const uint SOBOL_DIRECTIONS_3[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0x20000000u, 0x50000000u,
		0xf8000000u, 0x74000000u, 0xa2000000u, 0x93000000u,
		0xd8800000u, 0x25400000u, 0x59e00000u, 0xe6d00000u,
		0x78080000u, 0xb40c0000u, 0x82020000u, 0xc3050000u,
		0x208f8000u, 0x51474000u, 0xfbea2000u, 0x75d93000u,
		0xa0858800u, 0x914e5400u, 0xdbe79e00u, 0x25db6d00u,
		0x58800080u, 0xe54000c0u, 0x79e00020u, 0xb6d00050u,
		0x800800f8u, 0xc00c0074u, 0x200200a2u, 0x50050093u
	);

	const uint SOBOL_DIRECTIONS_4[ 32 ] = uint[ 32 ](
		0x80000000u, 0x40000000u, 0x20000000u, 0xb0000000u,
		0xf8000000u, 0xdc000000u, 0x7a000000u, 0x9d000000u,
		0x5a800000u, 0x2fc00000u, 0xa1600000u, 0xf0b00000u,
		0xda880000u, 0x6fc40000u, 0x81620000u, 0x40bb0000u,
		0x22878000u, 0xb3c9c000u, 0xfb65a000u, 0xddb2d000u,
		0x78022800u, 0x9c0b3c00u, 0x5a0fb600u, 0x2d0ddb00u,
		0xa2878080u, 0xf3c9c040u, 0xdb65a020u, 0x6db2d0b0u,
		0x800228f8u, 0x400b3cdcu, 0x200fb67au, 0xb00ddb9du
	);

	uint getMaskedSobol( uint index, uint directions[ 32 ] ) {

		uint X = 0u;
		for ( int bit = 0; bit < 32; bit ++ ) {

			uint mask = ( index >> bit ) & 1u;
			X ^= mask * directions[ bit ];

		}
		return X;

	}

	vec4 generateSobolPoint( uint index ) {

		if ( index >= SOBOL_MAX_POINTS ) {

			return vec4( 0.0 );

		}

		// NOTE: this sobol "direction" is also available but we can't write out 5 components
		// uint x = index & 0x00ffffffu;
		uint x = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_1 ) ) & 0x00ffffffu;
		uint y = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_2 ) ) & 0x00ffffffu;
		uint z = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_3 ) ) & 0x00ffffffu;
		uint w = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_4 ) ) & 0x00ffffffu;

		return vec4( x, y, z, w ) * SOBOL_FACTOR;

	}

`,ko=`

	// Seeds
	uniform sampler2D sobolTexture;
	uint sobolPixelIndex = 0u;
	uint sobolPathIndex = 0u;
	uint sobolBounceIndex = 0u;

	uint sobolGetSeed( uint bounce, uint effect ) {

		return sobolHash(
			sobolHashCombine(
				sobolHashCombine(
					sobolHash( bounce ),
					sobolPixelIndex
				),
				effect
			)
		);

	}

	vec4 sobolGetTexturePoint( uint index ) {

		if ( index >= SOBOL_MAX_POINTS ) {

			index = index % SOBOL_MAX_POINTS;

		}

		uvec2 dim = uvec2( textureSize( sobolTexture, 0 ).xy );
		uint y = index / dim.x;
		uint x = index - y * dim.x;
		vec2 uv = vec2( x, y ) / vec2( dim );
		return texture( sobolTexture, uv );

	}

	${Qt(1)}
	${Qt(2)}
	${Qt(3)}
	${Qt(4)}

`;var ri=class extends ue{constructor(){super({blending:Ea,uniforms:{resolution:{value:new Na}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`

				${Kt}
				${Oo}

				varying vec2 vUv;
				uniform vec2 resolution;
				void main() {

					uint index = uint( gl_FragCoord.y ) * uint( resolution.x ) + uint( gl_FragCoord.x );
					gl_FragColor = generateSobolPoint( index );

				}
			`})}},Zt=class{generate(e,t=256){let r=new Oa(t,t,{type:Ba,format:La,minFilter:zo,magFilter:zo,generateMipmaps:!1}),s=e.getRenderTarget();e.setRenderTarget(r);let n=new ka(new ri);return n.material.resolution.set(t,t),n.render(e),e.setRenderTarget(s),n.dispose(),r}};import{ClampToEdgeWrapping as Bs,HalfFloatType as Ec,Matrix4 as dr,Vector2 as Lc}from"three";import{PerspectiveCamera as za}from"three";var Jt=class extends za{set bokehSize(e){this.fStop=this.getFocalLength()/e}get bokehSize(){return this.getFocalLength()/this.fStop}constructor(...e){super(...e),this.fStop=1.4,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=25,this.anamorphicRatio=1}copy(e,t){return super.copy(e,t),this.fStop=e.fStop,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio,this}};var er=class{constructor(){this.bokehSize=0,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=10,this.anamorphicRatio=1}updateFrom(e){e instanceof Jt?(this.bokehSize=e.bokehSize,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio):(this.bokehSize=0,this.apertureRotation=0,this.apertureBlades=0,this.focusDistance=10,this.anamorphicRatio=1)}};import{DataTexture as ii,RedFormat as Ho,LinearFilter as He,DataUtils as we,HalfFloatType as fe,Source as Ua,RepeatWrapping as oi,RGBAFormat as Wa,FloatType as Va,ClampToEdgeWrapping as Ga}from"three";import{DataUtils as Ha}from"three";function tr(o){let e=new Uint16Array(o.length);for(let t=0,r=o.length;t<r;++t)e[t]=Ha.toHalfFloat(o[t]);return e}function Uo(o,e,t=0,r=o.length){let s=t,n=t+r-1;for(;s<n;){let i=s+n>>1;o[i]<e?s=i+1:n=i}return s-t}function qa(o,e,t){return .2126*o+.7152*e+.0722*t}function $a(o,e=fe){let t=o.clone();t.source=new Ua({...t.image});let{width:r,height:s,data:n}=t.image,i=n;if(t.type!==e){e===fe?i=new Uint16Array(n.length):i=new Float32Array(n.length);let c;n instanceof Int8Array||n instanceof Int16Array||n instanceof Int32Array?c=2**(8*n.BYTES_PER_ELEMENT-1)-1:c=2**(8*n.BYTES_PER_ELEMENT)-1;for(let l=0,m=n.length;l<m;l++){let f=n[l];t.type===fe&&(f=we.fromHalfFloat(n[l])),t.type!==Va&&t.type!==fe&&(f/=c),e===fe&&(i[l]=we.toHalfFloat(f))}t.image.data=i,t.type=e}if(t.flipY){let c=i;i=i.slice();for(let l=0;l<s;l++)for(let m=0;m<r;m++){let f=s-l-1,u=4*(l*r+m),a=4*(f*r+m);i[a+0]=c[u+0],i[a+1]=c[u+1],i[a+2]=c[u+2],i[a+3]=c[u+3]}t.flipY=!1,t.image.data=i}return t}var rr=class{constructor(){let e=new ii(tr(new Float32Array([0,0,0,0])),1,1);e.type=fe,e.format=Wa,e.minFilter=He,e.magFilter=He,e.wrapS=oi,e.wrapT=oi,e.generateMipmaps=!1,e.needsUpdate=!0;let t=new ii(tr(new Float32Array([0,1])),1,2);t.type=fe,t.format=Ho,t.minFilter=He,t.magFilter=He,t.generateMipmaps=!1,t.needsUpdate=!0;let r=new ii(tr(new Float32Array([0,0,1,1])),2,2);r.type=fe,r.format=Ho,r.minFilter=He,r.magFilter=He,r.generateMipmaps=!1,r.needsUpdate=!0,this.map=e,this.marginalWeights=t,this.conditionalWeights=r,this.totalSum=0}dispose(){this.marginalWeights.dispose(),this.conditionalWeights.dispose(),this.map.dispose()}updateFrom(e){let t=$a(e);t.wrapS=oi,t.wrapT=Ga;let{width:r,height:s,data:n}=t.image,i=new Float32Array(r*s),c=new Float32Array(r*s),l=new Float32Array(s),m=new Float32Array(s),f=0,u=0;for(let h=0;h<s;h++){let p=0;for(let g=0;g<r;g++){let x=h*r+g,T=we.fromHalfFloat(n[4*x+0]),b=we.fromHalfFloat(n[4*x+1]),w=we.fromHalfFloat(n[4*x+2]),_=qa(T,b,w);p+=_,f+=_,i[x]=_,c[x]=p}if(p!==0)for(let g=h*r,x=h*r+r;g<x;g++)i[g]/=p,c[g]/=p;u+=p,l[h]=p,m[h]=u}if(u!==0)for(let h=0,p=l.length;h<p;h++)l[h]/=u,m[h]/=u;let a=new Uint16Array(s),d=new Uint16Array(r*s);for(let h=0;h<s;h++){let p=(h+1)/s,g=Uo(m,p);a[h]=we.toHalfFloat((g+.5)/s)}for(let h=0;h<s;h++)for(let p=0;p<r;p++){let g=h*r+p,x=(p+1)/r,T=Uo(c,x,h*r,r);d[g]=we.toHalfFloat((T+.5)/r)}this.dispose();let{marginalWeights:v,conditionalWeights:y}=this;v.image={width:s,height:1,data:a},v.needsUpdate=!0,y.image={width:r,height:s,data:d},y.needsUpdate=!0,this.totalSum=f,this.map=t}};import{DataTexture as ja,RGBAFormat as Ya,ClampToEdgeWrapping as Wo,FloatType as Xa,Vector3 as nt,Quaternion as Qa,Matrix4 as Ka,NearestFilter as Vo}from"three";var si=6,Za=0,Ja=1,ec=2,tc=3,rc=4,Q=new nt,$=new nt,Go=new Ka,Ue=new Qa,qo=new nt,We=new nt,ic=new nt(0,1,0),ir=class{constructor(){let e=new ja(new Float32Array(4),1,1);e.format=Ya,e.type=Xa,e.wrapS=Wo,e.wrapT=Wo,e.generateMipmaps=!1,e.minFilter=Vo,e.magFilter=Vo,this.tex=e,this.count=0}updateFrom(e,t=[]){let r=this.tex,s=Math.max(e.length*si,1),n=Math.ceil(Math.sqrt(s));r.image.width!==n&&(r.dispose(),r.image.data=new Float32Array(n*n*4),r.image.width=n,r.image.height=n);let i=r.image.data;for(let l=0,m=e.length;l<m;l++){let f=e[l],u=l*si*4,a=0;for(let v=0;v<si*4;v++)i[u+v]=0;f.getWorldPosition($),i[u+a++]=$.x,i[u+a++]=$.y,i[u+a++]=$.z;let d=Za;if(f.isRectAreaLight&&f.isCircular?d=Ja:f.isSpotLight?d=ec:f.isDirectionalLight?d=tc:f.isPointLight&&(d=rc),i[u+a++]=d,i[u+a++]=f.color.r,i[u+a++]=f.color.g,i[u+a++]=f.color.b,i[u+a++]=f.intensity,f.getWorldQuaternion(Ue),f.isRectAreaLight)Q.set(f.width,0,0).applyQuaternion(Ue),i[u+a++]=Q.x,i[u+a++]=Q.y,i[u+a++]=Q.z,a++,$.set(0,f.height,0).applyQuaternion(Ue),i[u+a++]=$.x,i[u+a++]=$.y,i[u+a++]=$.z,i[u+a++]=Q.cross($).length()*(f.isCircular?Math.PI/4:1);else if(f.isSpotLight){let v=f.radius||0;qo.setFromMatrixPosition(f.matrixWorld),We.setFromMatrixPosition(f.target.matrixWorld),Go.lookAt(qo,We,ic),Ue.setFromRotationMatrix(Go),Q.set(1,0,0).applyQuaternion(Ue),i[u+a++]=Q.x,i[u+a++]=Q.y,i[u+a++]=Q.z,a++,$.set(0,1,0).applyQuaternion(Ue),i[u+a++]=$.x,i[u+a++]=$.y,i[u+a++]=$.z,i[u+a++]=Math.PI*v*v,i[u+a++]=v,i[u+a++]=f.decay,i[u+a++]=f.distance,i[u+a++]=Math.cos(f.angle),i[u+a++]=Math.cos(f.angle*(1-f.penumbra)),i[u+a++]=f.iesMap?t.indexOf(f.iesMap):-1}else if(f.isPointLight){let v=Q.setFromMatrixPosition(f.matrixWorld);i[u+a++]=v.x,i[u+a++]=v.y,i[u+a++]=v.z,a++,a+=4,a+=1,i[u+a++]=f.decay,i[u+a++]=f.distance}else if(f.isDirectionalLight){let v=Q.setFromMatrixPosition(f.matrixWorld),y=$.setFromMatrixPosition(f.target.matrixWorld);We.subVectors(v,y).normalize(),i[u+a++]=We.x,i[u+a++]=We.y,i[u+a++]=We.z}}this.count=e.length;let c=ze(i.buffer);return this.hash!==c?(this.hash=c,r.needsUpdate=!0,!0):!1}};import{DataArrayTexture as oc,FloatType as sc,RGBAFormat as nc}from"three";function $o(o,e,t,r,s){if(e>r)throw new Error;let n=o.length/e,i=o.constructor.BYTES_PER_ELEMENT*8,c=1;switch(o.constructor){case Uint8Array:case Uint16Array:case Uint32Array:c=2**i-1;break;case Int8Array:case Int16Array:case Int32Array:c=2**(i-1)-1;break}for(let l=0;l<n;l++){let m=4*l,f=e*l;for(let u=0;u<r;u++)t[s+m+u]=e>=u+1?o[f+u]/c:0}}var or=class extends oc{constructor(){super(),this._textures=[],this.type=sc,this.format=nc,this.internalFormat="RGBA32F"}updateAttribute(e,t){let r=this._textures[e];r.updateFrom(t);let s=r.image,n=this.image;if(s.width!==n.width||s.height!==n.height)throw new Error("FloatAttributeTextureArray: Attribute must be the same dimensions when updating single layer.");let{width:i,height:c,data:l}=n,f=i*c*4*e,u=t.itemSize;u===3&&(u=4),$o(r.image.data,u,l,4,f),this.dispose(),this.needsUpdate=!0}setAttributes(e){let t=e[0].count,r=e.length;for(let u=0,a=r;u<a;u++)if(e[u].count!==t)throw new Error("FloatAttributeTextureArray: All attributes must have the same item count.");let s=this._textures;for(;s.length<r;){let u=new ke;s.push(u)}for(;s.length>r;)s.pop();for(let u=0,a=r;u<a;u++)s[u].updateFrom(e[u]);let i=s[0].image,c=this.image;(i.width!==c.width||i.height!==c.height||i.depth!==r)&&(c.width=i.width,c.height=i.height,c.depth=r,c.data=new Float32Array(c.width*c.height*c.depth*4));let{data:l,width:m,height:f}=c;for(let u=0,a=r;u<a;u++){let d=s[u],y=m*f*4*u,h=e[u].itemSize;h===3&&(h=4),$o(d.image.data,h,l,4,y)}this.dispose(),this.needsUpdate=!0}};var sr=class extends or{updateNormalAttribute(e){this.updateAttribute(0,e)}updateTangentAttribute(e){this.updateAttribute(1,e)}updateUvAttribute(e){this.updateAttribute(2,e)}updateColorAttribute(e){this.updateAttribute(3,e)}updateFrom(e,t,r,s){this.setAttributes([e,t,r,s])}};import{DataTexture as cc,RGBAFormat as lc,ClampToEdgeWrapping as Qo,FloatType as uc,FrontSide as fc,BackSide as mc,DoubleSide as hc,NearestFilter as Ko}from"three";function ni(o,e){return o.uuid<e.uuid?1:o.uuid>e.uuid?-1:0}function nr(o){return`${o.source.uuid}:${o.colorSpace}`}function ac(o){let e=new Set,t=[];for(let r=0,s=o.length;r<s;r++){let n=o[r],i=nr(n);e.has(i)||(e.add(i),t.push(n))}return t}function jo(o){let e=o.map(r=>r.iesMap||null).filter(r=>r),t=new Set(e);return Array.from(t).sort(ni)}function Yo(o){let e=new Set;for(let r=0,s=o.length;r<s;r++){let n=o[r];for(let i in n){let c=n[i];c&&c.isTexture&&e.add(c)}}let t=Array.from(e);return ac(t).sort(ni)}function Xo(o){let e=[];return o.traverse(t=>{t.visible&&(t.isRectAreaLight||t.isSpotLight||t.isPointLight||t.isDirectionalLight)&&e.push(t)}),e.sort(ni)}var Jo=45,Zo=Jo*4,ai=class{constructor(){this._features={}}isUsed(e){return e in this._features}setUsed(e,t=!0){t===!1?delete this._features[e]:this._features[e]=!0}reset(){this._features={}}},ar=class extends cc{constructor(){super(new Float32Array(4),1,1),this.format=lc,this.type=uc,this.wrapS=Qo,this.wrapT=Qo,this.minFilter=Ko,this.magFilter=Ko,this.generateMipmaps=!1,this.features=new ai}updateFrom(e,t){function r(v,y,h=-1){if(y in v&&v[y]){let p=nr(v[y]);return u[p]}else return h}function s(v,y,h){return y in v?v[y]:h}function n(v,y,h,p){let g=v[y]&&v[y].isTexture?v[y]:null;if(g){g.matrixAutoUpdate&&g.updateMatrix();let x=g.matrix.elements,T=0;h[p+T++]=x[0],h[p+T++]=x[3],h[p+T++]=x[6],T++,h[p+T++]=x[1],h[p+T++]=x[4],h[p+T++]=x[7],T++}return 8}let i=0,c=e.length*Jo,l=Math.ceil(Math.sqrt(c))||1,{image:m,features:f}=this,u={};for(let v=0,y=t.length;v<y;v++)u[nr(t[v])]=v;m.width!==l&&(this.dispose(),m.data=new Float32Array(l*l*4),m.width=l,m.height=l);let a=m.data;f.reset();for(let v=0,y=e.length;v<y;v++){let h=e[v];if(h.isFogVolumeMaterial){f.setUsed("FOG");for(let x=0;x<Zo;x++)a[i+x]=0;a[i+0+0]=h.color.r,a[i+0+1]=h.color.g,a[i+0+2]=h.color.b,a[i+8+3]=s(h,"emissiveIntensity",0),a[i+12+0]=h.emissive.r,a[i+12+1]=h.emissive.g,a[i+12+2]=h.emissive.b,a[i+52+1]=h.density,a[i+52+3]=0,a[i+56+2]=4,i+=Zo;continue}a[i++]=h.color.r,a[i++]=h.color.g,a[i++]=h.color.b,a[i++]=r(h,"map"),a[i++]=s(h,"metalness",0),a[i++]=r(h,"metalnessMap"),a[i++]=s(h,"roughness",0),a[i++]=r(h,"roughnessMap"),a[i++]=s(h,"ior",1.5),a[i++]=s(h,"transmission",0),a[i++]=r(h,"transmissionMap"),a[i++]=s(h,"emissiveIntensity",0),"emissive"in h?(a[i++]=h.emissive.r,a[i++]=h.emissive.g,a[i++]=h.emissive.b):(a[i++]=0,a[i++]=0,a[i++]=0),a[i++]=r(h,"emissiveMap"),a[i++]=r(h,"normalMap"),"normalScale"in h?(a[i++]=h.normalScale.x,a[i++]=h.normalScale.y):(a[i++]=1,a[i++]=1),a[i++]=s(h,"clearcoat",0),a[i++]=r(h,"clearcoatMap"),a[i++]=s(h,"clearcoatRoughness",0),a[i++]=r(h,"clearcoatRoughnessMap"),a[i++]=r(h,"clearcoatNormalMap"),"clearcoatNormalScale"in h?(a[i++]=h.clearcoatNormalScale.x,a[i++]=h.clearcoatNormalScale.y):(a[i++]=1,a[i++]=1),i++,a[i++]=s(h,"sheen",0),"sheenColor"in h?(a[i++]=h.sheenColor.r,a[i++]=h.sheenColor.g,a[i++]=h.sheenColor.b):(a[i++]=0,a[i++]=0,a[i++]=0),a[i++]=r(h,"sheenColorMap"),a[i++]=s(h,"sheenRoughness",0),a[i++]=r(h,"sheenRoughnessMap"),a[i++]=r(h,"iridescenceMap"),a[i++]=r(h,"iridescenceThicknessMap"),a[i++]=s(h,"iridescence",0),a[i++]=s(h,"iridescenceIOR",1.3);let p=s(h,"iridescenceThicknessRange",[100,400]);a[i++]=p[0],a[i++]=p[1],"specularColor"in h?(a[i++]=h.specularColor.r,a[i++]=h.specularColor.g,a[i++]=h.specularColor.b):(a[i++]=1,a[i++]=1,a[i++]=1),a[i++]=r(h,"specularColorMap"),a[i++]=s(h,"specularIntensity",1),a[i++]=r(h,"specularIntensityMap");let g=s(h,"thickness",0)===0&&s(h,"attenuationDistance",1/0)===1/0;if(a[i++]=Number(g),i++,"attenuationColor"in h?(a[i++]=h.attenuationColor.r,a[i++]=h.attenuationColor.g,a[i++]=h.attenuationColor.b):(a[i++]=1,a[i++]=1,a[i++]=1),a[i++]=s(h,"attenuationDistance",1/0),a[i++]=r(h,"alphaMap"),a[i++]=h.opacity,a[i++]=h.alphaTest,!g&&h.transmission>0)a[i++]=0;else switch(h.side){case fc:a[i++]=1;break;case mc:a[i++]=-1;break;case hc:a[i++]=0;break}a[i++]=Number(s(h,"matte",!1)),a[i++]=Number(s(h,"castShadow",!0)),a[i++]=Number(h.vertexColors)|Number(h.flatShading)<<1,a[i++]=Number(h.transparent),i+=n(h,"map",a,i),i+=n(h,"metalnessMap",a,i),i+=n(h,"roughnessMap",a,i),i+=n(h,"transmissionMap",a,i),i+=n(h,"emissiveMap",a,i),i+=n(h,"normalMap",a,i),i+=n(h,"clearcoatMap",a,i),i+=n(h,"clearcoatNormalMap",a,i),i+=n(h,"clearcoatRoughnessMap",a,i),i+=n(h,"sheenColorMap",a,i),i+=n(h,"sheenRoughnessMap",a,i),i+=n(h,"iridescenceMap",a,i),i+=n(h,"iridescenceThicknessMap",a,i),i+=n(h,"specularColorMap",a,i),i+=n(h,"specularIntensityMap",a,i)}let d=ze(a.buffer);return this.hash!==d?(this.hash=d,this.needsUpdate=!0,!0):!1}};import{WebGLArrayRenderTarget as dc,RGBAFormat as pc,UnsignedByteType as gc,Color as vc,RepeatWrapping as es,LinearFilter as ts,NoToneMapping as xc,ShaderMaterial as yc}from"three";import{FullScreenQuad as bc}from"three/examples/jsm/postprocessing/Pass.js";var rs=new vc;function Tc(o){return o?`${o.uuid}:${o.version}`:null}function wc(o,e){for(let t in e)t in o&&(o[t]=e[t])}var at=class extends dc{constructor(e,t,r){let s={format:pc,type:gc,minFilter:ts,magFilter:ts,wrapS:es,wrapT:es,generateMipmaps:!1,...r};super(e,t,1,s),wc(this.texture,s),this.texture.setTextures=(...i)=>{this.setTextures(...i)},this.hashes=[null];let n=new bc(new ci);this.fsQuad=n}setTextures(e,t,r=this.width,s=this.height){let n=e.getRenderTarget(),i=e.toneMapping,c=e.getClearAlpha();e.getClearColor(rs);let l=t.length||1;(r!==this.width||s!==this.height||this.depth!==l)&&(this.setSize(r,s,l),this.hashes=new Array(l).fill(null)),e.setClearColor(0,0),e.toneMapping=xc;let m=this.fsQuad,f=this.hashes,u=!1;for(let a=0,d=l;a<d;a++){let v=t[a],y=Tc(v);v&&(f[a]!==y||v.isWebGLRenderTarget)&&(v.matrixAutoUpdate=!1,v.matrix.identity(),m.material.map=v,e.setRenderTarget(this,a),m.render(e),v.updateMatrix(),v.matrixAutoUpdate=!0,f[a]=y,u=!0)}return m.material.map=null,e.setClearColor(rs,c),e.setRenderTarget(n),e.toneMapping=i,u}dispose(){super.dispose(),this.fsQuad.dispose()}},ci=class extends yc{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}constructor(){super({uniforms:{map:{value:null}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`
				uniform sampler2D map;
				varying vec2 vUv;
				void main() {

					gl_FragColor = texture2D( map, vUv );

				}
			`})}};import{DataTexture as Sc,FloatType as Ac,NearestFilter as is,RGBAFormat as Ic}from"three";function _c(o,e=Math.random()){for(let t=o.length-1;t>0;t--){let r=Math.floor(e()*(t+1)),s=o[t];o[t]=o[r],o[r]=s}return o}var cr=class{constructor(e,t,r=Math.random){let s=e**t,n=new Uint16Array(s),i=s;for(let c=0;c<s;c++)n[c]=c;this.samples=new Float32Array(t),this.strataCount=e,this.reset=function(){for(let c=0;c<s;c++)n[c]=c;i=0},this.reshuffle=function(){i=0},this.next=function(){let{samples:c}=this;i>=n.length&&(_c(n,r),this.reshuffle());let l=n[i++];for(let m=0;m<t;m++)c[m]=(l%e+r())/e,l=Math.floor(l/e);return c}}};var lr=class{constructor(e,t,r=Math.random){let s=0;for(let l of t)s+=l;let n=new Float32Array(s),i=[],c=0;for(let l of t){let m=new cr(e,l,r);m.samples=new Float32Array(n.buffer,c,m.samples.length),c+=m.samples.length*4,i.push(m)}this.samples=n,this.strataCount=e,this.next=function(){for(let l of i)l.next();return n},this.reshuffle=function(){for(let l of i)l.reshuffle()},this.reset=function(){for(let l of i)l.reset()}}};var li=class{constructor(e=0){this.m=2147483648,this.a=1103515245,this.c=12345,this.seed=e}nextInt(){return this.seed=(this.a*this.seed+this.c)%this.m,this.seed}nextFloat(){return this.nextInt()/(this.m-1)}},ur=class extends Sc{constructor(e=1,t=1,r=8){super(new Float32Array(1),1,1,Ic,Ac),this.minFilter=is,this.magFilter=is,this.strata=r,this.sampler=null,this.generator=new li,this.stableNoise=!1,this.random=()=>this.stableNoise?this.generator.nextFloat():Math.random(),this.init(e,t,r)}init(e=this.image.height,t=this.image.width,r=this.strata){let{image:s}=this;if(s.width===t&&s.height===e&&this.sampler!==null)return;let n=new Array(e*t).fill(4),i=new lr(r,n,this.random);s.width=t,s.height=e,s.data=i.samples,this.sampler=i,this.dispose(),this.next()}next(){this.sampler.next(),this.needsUpdate=!0}reset(){this.sampler.reset(),this.generator.seed=0}};import{DataTexture as Rc,FloatType as Fc,NearestFilter as ns,RGBAFormat as as,RGFormat as Mc,RedFormat as Pc}from"three";function os(o,e=Math.random){for(let t=o.length-1;t>0;t--){let r=~~((e()-1e-6)*t),s=o[t];o[t]=o[r],o[r]=s}}function ss(o,e){o.fill(0);for(let t=0;t<e;t++)o[t]=1}var ct=class{constructor(e){this.count=0,this.size=-1,this.sigma=-1,this.radius=-1,this.lookupTable=null,this.score=null,this.binaryPattern=null,this.resize(e),this.setSigma(1.5)}findVoid(){let{score:e,binaryPattern:t}=this,r=1/0,s=-1;for(let n=0,i=t.length;n<i;n++){if(t[n]!==0)continue;let c=e[n];c<r&&(r=c,s=n)}return s}findCluster(){let{score:e,binaryPattern:t}=this,r=-1/0,s=-1;for(let n=0,i=t.length;n<i;n++){if(t[n]!==1)continue;let c=e[n];c>r&&(r=c,s=n)}return s}setSigma(e){if(e===this.sigma)return;let t=~~(Math.sqrt(20*e**2)+1),r=2*t+1,s=new Float32Array(r*r),n=e*e;for(let i=-t;i<=t;i++)for(let c=-t;c<=t;c++){let l=(t+c)*r+i+t,m=i*i+c*c;s[l]=Math.E**(-m/(2*n))}this.lookupTable=s,this.sigma=e,this.radius=t}resize(e){this.size!==e&&(this.size=e,this.score=new Float32Array(e*e),this.binaryPattern=new Uint8Array(e*e))}invert(){let{binaryPattern:e,score:t,size:r}=this;t.fill(0);for(let s=0,n=e.length;s<n;s++)if(e[s]===0){let i=~~(s/r),c=s-i*r;this.updateScore(c,i,1),e[s]=1}else e[s]=0}updateScore(e,t,r){let{size:s,score:n,lookupTable:i}=this,c=this.radius,l=2*c+1;for(let m=-c;m<=c;m++)for(let f=-c;f<=c;f++){let u=(c+f)*l+m+c,a=i[u],d=e+m;d=d<0?s+d:d%s;let v=t+f;v=v<0?s+v:v%s;let y=v*s+d;n[y]+=r*a}}addPointIndex(e){this.binaryPattern[e]=1;let t=this.size,r=~~(e/t),s=e-r*t;this.updateScore(s,r,1),this.count++}removePointIndex(e){this.binaryPattern[e]=0;let t=this.size,r=~~(e/t),s=e-r*t;this.updateScore(s,r,-1),this.count--}copy(e){this.resize(e.size),this.score.set(e.score),this.binaryPattern.set(e.binaryPattern),this.setSigma(e.sigma),this.count=e.count}};var fr=class{constructor(){this.random=Math.random,this.sigma=1.5,this.size=64,this.majorityPointsRatio=.1,this.samples=new ct(1),this.savedSamples=new ct(1)}generate(){let{samples:e,savedSamples:t,sigma:r,majorityPointsRatio:s,size:n}=this;e.resize(n),e.setSigma(r);let i=Math.floor(n*n*s),c=e.binaryPattern;ss(c,i),os(c,this.random);for(let u=0,a=c.length;u<a;u++)c[u]===1&&e.addPointIndex(u);for(;;){let u=e.findCluster();e.removePointIndex(u);let a=e.findVoid();if(u===a){e.addPointIndex(u);break}e.addPointIndex(a)}let l=new Uint32Array(n*n);t.copy(e);let m;for(m=e.count-1;m>=0;){let u=e.findCluster();e.removePointIndex(u),l[u]=m,m--}let f=n*n;for(m=t.count;m<f/2;){let u=t.findVoid();t.addPointIndex(u),l[u]=m,m++}for(t.invert();m<f;){let u=t.findCluster();t.removePointIndex(u),l[u]=m,m++}return{data:l,maxValue:f}}};function Cc(o){return o>=3?4:o}function Dc(o){switch(o){case 1:return Pc;case 2:return Mc;default:return as}}var mr=class extends Rc{constructor(e=64,t=1){super(new Float32Array(4),1,1,as,Fc),this.minFilter=ns,this.magFilter=ns,this.size=e,this.channels=t,this.update()}update(){let e=this.channels,t=this.size,r=new fr;r.channels=e,r.size=t;let s=Cc(e),n=Dc(s);(this.image.width!==t||n!==this.format)&&(this.image.width=t,this.image.height=t,this.image.data=new Float32Array(t**2*s),this.format=n,this.dispose());let i=this.image.data;for(let c=0,l=e;c<l;c++){let m=r.generate(),f=m.data,u=m.maxValue;for(let a=0,d=f.length;a<d;a++){let v=f[a]/u;i[a*s+c]=v}}this.needsUpdate=!0}};var cs=`

	struct PhysicalCamera {

		float focusDistance;
		float anamorphicRatio;
		float bokehSize;
		int apertureBlades;
		float apertureRotation;

	};

`;var ls=`

	struct EquirectHdrInfo {

		sampler2D marginalWeights;
		sampler2D conditionalWeights;
		sampler2D map;

		float totalSum;

	};

`;var us=`

	#define RECT_AREA_LIGHT_TYPE 0
	#define CIRC_AREA_LIGHT_TYPE 1
	#define SPOT_LIGHT_TYPE 2
	#define DIR_LIGHT_TYPE 3
	#define POINT_LIGHT_TYPE 4

	struct LightsInfo {

		sampler2D tex;
		uint count;

	};

	struct Light {

		vec3 position;
		int type;

		vec3 color;
		float intensity;

		vec3 u;
		vec3 v;
		float area;

		// spot light fields
		float radius;
		float near;
		float decay;
		float distance;
		float coneCos;
		float penumbraCos;
		int iesProfile;

	};

	Light readLightInfo( sampler2D tex, uint index ) {

		uint i = index * 6u;

		vec4 s0 = texelFetch1D( tex, i + 0u );
		vec4 s1 = texelFetch1D( tex, i + 1u );
		vec4 s2 = texelFetch1D( tex, i + 2u );
		vec4 s3 = texelFetch1D( tex, i + 3u );

		Light l;
		l.position = s0.rgb;
		l.type = int( round( s0.a ) );

		l.color = s1.rgb;
		l.intensity = s1.a;

		l.u = s2.rgb;
		l.v = s3.rgb;
		l.area = s3.a;

		if ( l.type == SPOT_LIGHT_TYPE || l.type == POINT_LIGHT_TYPE ) {

			vec4 s4 = texelFetch1D( tex, i + 4u );
			vec4 s5 = texelFetch1D( tex, i + 5u );
			l.radius = s4.r;
			l.decay = s4.g;
			l.distance = s4.b;
			l.coneCos = s4.a;

			l.penumbraCos = s5.r;
			l.iesProfile = int( round( s5.g ) );

		} else {

			l.radius = 0.0;
			l.decay = 0.0;
			l.distance = 0.0;

			l.coneCos = 0.0;
			l.penumbraCos = 0.0;
			l.iesProfile = - 1;

		}

		return l;

	}

`;var fs=`

	struct Material {

		vec3 color;
		int map;

		float metalness;
		int metalnessMap;

		float roughness;
		int roughnessMap;

		float ior;
		float transmission;
		int transmissionMap;

		float emissiveIntensity;
		vec3 emissive;
		int emissiveMap;

		int normalMap;
		vec2 normalScale;

		float clearcoat;
		int clearcoatMap;
		int clearcoatNormalMap;
		vec2 clearcoatNormalScale;
		float clearcoatRoughness;
		int clearcoatRoughnessMap;

		int iridescenceMap;
		int iridescenceThicknessMap;
		float iridescence;
		float iridescenceIor;
		float iridescenceThicknessMinimum;
		float iridescenceThicknessMaximum;

		vec3 specularColor;
		int specularColorMap;

		float specularIntensity;
		int specularIntensityMap;
		bool thinFilm;

		vec3 attenuationColor;
		float attenuationDistance;

		int alphaMap;

		bool castShadow;
		float opacity;
		float alphaTest;

		float side;
		bool matte;

		float sheen;
		vec3 sheenColor;
		int sheenColorMap;
		float sheenRoughness;
		int sheenRoughnessMap;

		bool vertexColors;
		bool flatShading;
		bool transparent;
		bool fogVolume;

		mat3 mapTransform;
		mat3 metalnessMapTransform;
		mat3 roughnessMapTransform;
		mat3 transmissionMapTransform;
		mat3 emissiveMapTransform;
		mat3 normalMapTransform;
		mat3 clearcoatMapTransform;
		mat3 clearcoatNormalMapTransform;
		mat3 clearcoatRoughnessMapTransform;
		mat3 sheenColorMapTransform;
		mat3 sheenRoughnessMapTransform;
		mat3 iridescenceMapTransform;
		mat3 iridescenceThicknessMapTransform;
		mat3 specularColorMapTransform;
		mat3 specularIntensityMapTransform;

	};

	mat3 readTextureTransform( sampler2D tex, uint index ) {

		mat3 textureTransform;

		vec4 row1 = texelFetch1D( tex, index );
		vec4 row2 = texelFetch1D( tex, index + 1u );

		textureTransform[0] = vec3(row1.r, row2.r, 0.0);
		textureTransform[1] = vec3(row1.g, row2.g, 0.0);
		textureTransform[2] = vec3(row1.b, row2.b, 1.0);

		return textureTransform;

	}

	Material readMaterialInfo( sampler2D tex, uint index ) {

		uint i = index * 45u;

		vec4 s0 = texelFetch1D( tex, i + 0u );
		vec4 s1 = texelFetch1D( tex, i + 1u );
		vec4 s2 = texelFetch1D( tex, i + 2u );
		vec4 s3 = texelFetch1D( tex, i + 3u );
		vec4 s4 = texelFetch1D( tex, i + 4u );
		vec4 s5 = texelFetch1D( tex, i + 5u );
		vec4 s6 = texelFetch1D( tex, i + 6u );
		vec4 s7 = texelFetch1D( tex, i + 7u );
		vec4 s8 = texelFetch1D( tex, i + 8u );
		vec4 s9 = texelFetch1D( tex, i + 9u );
		vec4 s10 = texelFetch1D( tex, i + 10u );
		vec4 s11 = texelFetch1D( tex, i + 11u );
		vec4 s12 = texelFetch1D( tex, i + 12u );
		vec4 s13 = texelFetch1D( tex, i + 13u );
		vec4 s14 = texelFetch1D( tex, i + 14u );

		Material m;
		m.color = s0.rgb;
		m.map = int( round( s0.a ) );

		m.metalness = s1.r;
		m.metalnessMap = int( round( s1.g ) );
		m.roughness = s1.b;
		m.roughnessMap = int( round( s1.a ) );

		m.ior = s2.r;
		m.transmission = s2.g;
		m.transmissionMap = int( round( s2.b ) );
		m.emissiveIntensity = s2.a;

		m.emissive = s3.rgb;
		m.emissiveMap = int( round( s3.a ) );

		m.normalMap = int( round( s4.r ) );
		m.normalScale = s4.gb;

		m.clearcoat = s4.a;
		m.clearcoatMap = int( round( s5.r ) );
		m.clearcoatRoughness = s5.g;
		m.clearcoatRoughnessMap = int( round( s5.b ) );
		m.clearcoatNormalMap = int( round( s5.a ) );
		m.clearcoatNormalScale = s6.rg;

		m.sheen = s6.a;
		m.sheenColor = s7.rgb;
		m.sheenColorMap = int( round( s7.a ) );
		m.sheenRoughness = s8.r;
		m.sheenRoughnessMap = int( round( s8.g ) );

		m.iridescenceMap = int( round( s8.b ) );
		m.iridescenceThicknessMap = int( round( s8.a ) );
		m.iridescence = s9.r;
		m.iridescenceIor = s9.g;
		m.iridescenceThicknessMinimum = s9.b;
		m.iridescenceThicknessMaximum = s9.a;

		m.specularColor = s10.rgb;
		m.specularColorMap = int( round( s10.a ) );

		m.specularIntensity = s11.r;
		m.specularIntensityMap = int( round( s11.g ) );
		m.thinFilm = bool( s11.b );

		m.attenuationColor = s12.rgb;
		m.attenuationDistance = s12.a;

		m.alphaMap = int( round( s13.r ) );

		m.opacity = s13.g;
		m.alphaTest = s13.b;
		m.side = s13.a;

		m.matte = bool( s14.r );
		m.castShadow = bool( s14.g );
		m.vertexColors = bool( int( s14.b ) & 1 );
		m.flatShading = bool( int( s14.b ) & 2 );
		m.fogVolume = bool( int( s14.b ) & 4 );
		m.transparent = bool( s14.a );

		uint firstTextureTransformIdx = i + 15u;

		// mat3( 1.0 ) is an identity matrix
		m.mapTransform = m.map == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx );
		m.metalnessMapTransform = m.metalnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 2u );
		m.roughnessMapTransform = m.roughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 4u );
		m.transmissionMapTransform = m.transmissionMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 6u );
		m.emissiveMapTransform = m.emissiveMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 8u );
		m.normalMapTransform = m.normalMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 10u );
		m.clearcoatMapTransform = m.clearcoatMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 12u );
		m.clearcoatNormalMapTransform = m.clearcoatNormalMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 14u );
		m.clearcoatRoughnessMapTransform = m.clearcoatRoughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 16u );
		m.sheenColorMapTransform = m.sheenColorMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 18u );
		m.sheenRoughnessMapTransform = m.sheenRoughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 20u );
		m.iridescenceMapTransform = m.iridescenceMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 22u );
		m.iridescenceThicknessMapTransform = m.iridescenceThicknessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 24u );
		m.specularColorMapTransform = m.specularColorMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 26u );
		m.specularIntensityMapTransform = m.specularIntensityMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 28u );

		return m;

	}

`;var ms=`

	struct SurfaceRecord {

		// surface type
		bool volumeParticle;

		// geometry
		vec3 faceNormal;
		bool frontFace;
		vec3 normal;
		mat3 normalBasis;
		mat3 normalInvBasis;

		// cached properties
		float eta;
		float f0;

		// material
		float roughness;
		float filteredRoughness;
		float metalness;
		vec3 color;
		vec3 emission;

		// transmission
		float ior;
		float transmission;
		bool thinFilm;
		vec3 attenuationColor;
		float attenuationDistance;

		// clearcoat
		vec3 clearcoatNormal;
		mat3 clearcoatBasis;
		mat3 clearcoatInvBasis;
		float clearcoat;
		float clearcoatRoughness;
		float filteredClearcoatRoughness;

		// sheen
		float sheen;
		vec3 sheenColor;
		float sheenRoughness;

		// iridescence
		float iridescence;
		float iridescenceIor;
		float iridescenceThickness;

		// specular
		vec3 specularColor;
		float specularIntensity;
	};

	struct ScatterRecord {
		float specularPdf;
		float pdf;
		vec3 direction;
		vec3 color;
	};

`;var hs=`

	// samples the the given environment map in the given direction
	vec3 sampleEquirectColor( sampler2D envMap, vec3 direction ) {

		return texture2D( envMap, equirectDirectionToUv( direction ) ).rgb;

	}

	// gets the pdf of the given direction to sample
	float equirectDirectionPdf( vec3 direction ) {

		vec2 uv = equirectDirectionToUv( direction );
		float theta = uv.y * PI;
		float sinTheta = sin( theta );
		if ( sinTheta == 0.0 ) {

			return 0.0;

		}

		return 1.0 / ( 2.0 * PI * PI * sinTheta );

	}

	// samples the color given env map with CDF and returns the pdf of the direction
	float sampleEquirect( vec3 direction, inout vec3 color ) {

		float totalSum = envMapInfo.totalSum;
		if ( totalSum == 0.0 ) {

			color = vec3( 0.0 );
			return 1.0;

		}

		vec2 uv = equirectDirectionToUv( direction );
		color = texture2D( envMapInfo.map, uv ).rgb;

		float lum = luminance( color );
		ivec2 resolution = textureSize( envMapInfo.map, 0 );
		float pdf = lum / totalSum;

		return float( resolution.x * resolution.y ) * pdf * equirectDirectionPdf( direction );

	}

	// samples a direction of the envmap with color and retrieves pdf
	float sampleEquirectProbability( vec2 r, inout vec3 color, inout vec3 direction ) {

		// sample env map cdf
		float v = texture2D( envMapInfo.marginalWeights, vec2( r.x, 0.0 ) ).x;
		float u = texture2D( envMapInfo.conditionalWeights, vec2( r.y, v ) ).x;
		vec2 uv = vec2( u, v );

		vec3 derivedDirection = equirectUvToDirection( uv );
		direction = derivedDirection;
		color = texture2D( envMapInfo.map, uv ).rgb;

		float totalSum = envMapInfo.totalSum;
		float lum = luminance( color );
		ivec2 resolution = textureSize( envMapInfo.map, 0 );
		float pdf = lum / totalSum;

		return float( resolution.x * resolution.y ) * pdf * equirectDirectionPdf( direction );

	}
`;var ds=`

	float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {

		return smoothstep( coneCosine, penumbraCosine, angleCosine );

	}

	float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

		// based upon Frostbite 3 Moving to Physically-based Rendering
		// page 32, equation 26: E[window1]
		// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), EPSILON );

		if ( cutoffDistance > 0.0 ) {

			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

		}

		return distanceFalloff;

	}

	float getPhotometricAttenuation( sampler2DArray iesProfiles, int iesProfile, vec3 posToLight, vec3 lightDir, vec3 u, vec3 v ) {

		float cosTheta = dot( posToLight, lightDir );
		float angle = acos( cosTheta ) / PI;

		return texture2D( iesProfiles, vec3( angle, 0.0, iesProfile ) ).r;

	}

	struct LightRecord {

		float dist;
		vec3 direction;
		float pdf;
		vec3 emission;
		int type;

	};

	bool intersectLightAtIndex( sampler2D lights, vec3 rayOrigin, vec3 rayDirection, uint l, inout LightRecord lightRec ) {

		bool didHit = false;
		Light light = readLightInfo( lights, l );

		vec3 u = light.u;
		vec3 v = light.v;

		// check for backface
		vec3 normal = normalize( cross( u, v ) );
		if ( dot( normal, rayDirection ) > 0.0 ) {

			u *= 1.0 / dot( u, u );
			v *= 1.0 / dot( v, v );

			float dist;

			// MIS / light intersection is not supported for punctual lights.
			if(
				( light.type == RECT_AREA_LIGHT_TYPE && intersectsRectangle( light.position, normal, u, v, rayOrigin, rayDirection, dist ) ) ||
				( light.type == CIRC_AREA_LIGHT_TYPE && intersectsCircle( light.position, normal, u, v, rayOrigin, rayDirection, dist ) )
			) {

				float cosTheta = dot( rayDirection, normal );
				didHit = true;
				lightRec.dist = dist;
				lightRec.pdf = ( dist * dist ) / ( light.area * cosTheta );
				lightRec.emission = light.color * light.intensity;
				lightRec.direction = rayDirection;
				lightRec.type = light.type;

			}

		}

		return didHit;

	}

	LightRecord randomAreaLightSample( Light light, vec3 rayOrigin, vec2 ruv ) {

		vec3 randomPos;
		if( light.type == RECT_AREA_LIGHT_TYPE ) {

			// rectangular area light
			randomPos = light.position + light.u * ( ruv.x - 0.5 ) + light.v * ( ruv.y - 0.5 );

		} else if( light.type == CIRC_AREA_LIGHT_TYPE ) {

			// circular area light
			float r = 0.5 * sqrt( ruv.x );
			float theta = ruv.y * 2.0 * PI;
			float x = r * cos( theta );
			float y = r * sin( theta );

			randomPos = light.position + light.u * x + light.v * y;

		}

		vec3 toLight = randomPos - rayOrigin;
		float lightDistSq = dot( toLight, toLight );
		float dist = sqrt( lightDistSq );
		vec3 direction = toLight / dist;
		vec3 lightNormal = normalize( cross( light.u, light.v ) );

		LightRecord lightRec;
		lightRec.type = light.type;
		lightRec.emission = light.color * light.intensity;
		lightRec.dist = dist;
		lightRec.direction = direction;

		// TODO: the denominator is potentially zero
		lightRec.pdf = lightDistSq / ( light.area * dot( direction, lightNormal ) );

		return lightRec;

	}

	LightRecord randomSpotLightSample( Light light, sampler2DArray iesProfiles, vec3 rayOrigin, vec2 ruv ) {

		float radius = light.radius * sqrt( ruv.x );
		float theta = ruv.y * 2.0 * PI;
		float x = radius * cos( theta );
		float y = radius * sin( theta );

		vec3 u = light.u;
		vec3 v = light.v;
		vec3 normal = normalize( cross( u, v ) );

		float angle = acos( light.coneCos );
		float angleTan = tan( angle );
		float startDistance = light.radius / max( angleTan, EPSILON );

		vec3 randomPos = light.position - normal * startDistance + u * x + v * y;
		vec3 toLight = randomPos - rayOrigin;
		float lightDistSq = dot( toLight, toLight );
		float dist = sqrt( lightDistSq );

		vec3 direction = toLight / max( dist, EPSILON );
		float cosTheta = dot( direction, normal );

		float spotAttenuation = light.iesProfile != - 1 ?
			getPhotometricAttenuation( iesProfiles, light.iesProfile, direction, normal, u, v ) :
			getSpotAttenuation( light.coneCos, light.penumbraCos, cosTheta );

		float distanceAttenuation = getDistanceAttenuation( dist, light.distance, light.decay );
		LightRecord lightRec;
		lightRec.type = light.type;
		lightRec.dist = dist;
		lightRec.direction = direction;
		lightRec.emission = light.color * light.intensity * distanceAttenuation * spotAttenuation;
		lightRec.pdf = 1.0;

		return lightRec;

	}

	LightRecord randomLightSample( sampler2D lights, sampler2DArray iesProfiles, uint lightCount, vec3 rayOrigin, vec3 ruv ) {

		LightRecord result;

		// pick a random light
		uint l = uint( ruv.x * float( lightCount ) );
		Light light = readLightInfo( lights, l );

		if ( light.type == SPOT_LIGHT_TYPE ) {

			result = randomSpotLightSample( light, iesProfiles, rayOrigin, ruv.yz );

		} else if ( light.type == POINT_LIGHT_TYPE ) {

			vec3 lightRay = light.u - rayOrigin;
			float lightDist = length( lightRay );
			float cutoffDistance = light.distance;
			float distanceFalloff = 1.0 / max( pow( lightDist, light.decay ), 0.01 );
			if ( cutoffDistance > 0.0 ) {

				distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDist / cutoffDistance ) ) );

			}

			LightRecord rec;
			rec.direction = normalize( lightRay );
			rec.dist = length( lightRay );
			rec.pdf = 1.0;
			rec.emission = light.color * light.intensity * distanceFalloff;
			rec.type = light.type;
			result = rec;

		} else if ( light.type == DIR_LIGHT_TYPE ) {

			LightRecord rec;
			rec.dist = 1e10;
			rec.direction = light.u;
			rec.pdf = 1.0;
			rec.emission = light.color * light.intensity;
			rec.type = light.type;

			result = rec;

		} else {

			// sample the light
			result = randomAreaLightSample( light, rayOrigin, ruv.yz );

		}

		return result;

	}

`;var ps=`

	vec3 sampleHemisphere( vec3 n, vec2 uv ) {

		// https://www.rorydriscoll.com/2009/01/07/better-sampling/
		// https://graphics.pixar.com/library/OrthonormalB/paper.pdf
		float sign = n.z == 0.0 ? 1.0 : sign( n.z );
		float a = - 1.0 / ( sign + n.z );
		float b = n.x * n.y * a;
		vec3 b1 = vec3( 1.0 + sign * n.x * n.x * a, sign * b, - sign * n.x );
		vec3 b2 = vec3( b, sign + n.y * n.y * a, - n.y );

		float r = sqrt( uv.x );
		float theta = 2.0 * PI * uv.y;
		float x = r * cos( theta );
		float y = r * sin( theta );
		return x * b1 + y * b2 + sqrt( 1.0 - uv.x ) * n;

	}

	vec2 sampleTriangle( vec2 a, vec2 b, vec2 c, vec2 r ) {

		// get the edges of the triangle and the diagonal across the
		// center of the parallelogram
		vec2 e1 = a - b;
		vec2 e2 = c - b;
		vec2 diag = normalize( e1 + e2 );

		// pick the point in the parallelogram
		if ( r.x + r.y > 1.0 ) {

			r = vec2( 1.0 ) - r;

		}

		return e1 * r.x + e2 * r.y;

	}

	vec2 sampleCircle( vec2 uv ) {

		float angle = 2.0 * PI * uv.x;
		float radius = sqrt( uv.y );
		return vec2( cos( angle ), sin( angle ) ) * radius;

	}

	vec3 sampleSphere( vec2 uv ) {

		float u = ( uv.x - 0.5 ) * 2.0;
		float t = uv.y * PI * 2.0;
		float f = sqrt( 1.0 - u * u );

		return vec3( f * cos( t ), f * sin( t ), u );

	}

	vec2 sampleRegularPolygon( int sides, vec3 uvw ) {

		sides = max( sides, 3 );

		vec3 r = uvw;
		float anglePerSegment = 2.0 * PI / float( sides );
		float segment = floor( float( sides ) * r.x );

		float angle1 = anglePerSegment * segment;
		float angle2 = angle1 + anglePerSegment;
		vec2 a = vec2( sin( angle1 ), cos( angle1 ) );
		vec2 b = vec2( 0.0, 0.0 );
		vec2 c = vec2( sin( angle2 ), cos( angle2 ) );

		return sampleTriangle( a, b, c, r.yz );

	}

	// samples an aperture shape with the given number of sides. 0 means circle
	vec2 sampleAperture( int blades, vec3 uvw ) {

		return blades == 0 ?
			sampleCircle( uvw.xy ) :
			sampleRegularPolygon( blades, uvw );

	}


`;var gs=`

	bool totalInternalReflection( float cosTheta, float eta ) {

		float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		return eta * sinTheta > 1.0;

	}

	// https://google.github.io/filament/Filament.md.html#materialsystem/diffusebrdf
	float schlickFresnel( float cosine, float f0 ) {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	vec3 schlickFresnel( float cosine, vec3 f0 ) {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	vec3 schlickFresnel( float cosine, vec3 f0, vec3 f90 ) {

		return f0 + ( f90 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	float dielectricFresnel( float cosThetaI, float eta ) {

		// https://schuttejoe.github.io/post/disneybsdf/
		float ni = eta;
		float nt = 1.0;

		// Check for total internal reflection
		float sinThetaISq = 1.0f - cosThetaI * cosThetaI;
		float sinThetaTSq = eta * eta * sinThetaISq;
		if( sinThetaTSq >= 1.0 ) {

			return 1.0;

		}

		float sinThetaT = sqrt( sinThetaTSq );

		float cosThetaT = sqrt( max( 0.0, 1.0f - sinThetaT * sinThetaT ) );
		float rParallel = ( ( nt * cosThetaI ) - ( ni * cosThetaT ) ) / ( ( nt * cosThetaI ) + ( ni * cosThetaT ) );
		float rPerpendicular = ( ( ni * cosThetaI ) - ( nt * cosThetaT ) ) / ( ( ni * cosThetaI ) + ( nt * cosThetaT ) );
		return ( rParallel * rParallel + rPerpendicular * rPerpendicular ) / 2.0;

	}

	// https://raytracing.github.io/books/RayTracingInOneWeekend.html#dielectrics/schlickapproximation
	float iorRatioToF0( float eta ) {

		return pow( ( 1.0 - eta ) / ( 1.0 + eta ), 2.0 );

	}

	vec3 evaluateFresnel( float cosTheta, float eta, vec3 f0, vec3 f90 ) {

		if ( totalInternalReflection( cosTheta, eta ) ) {

			return f90;

		}

		return schlickFresnel( cosTheta, f0, f90 );

	}

	// TODO: disney fresnel was removed and replaced with this fresnel function to better align with
	// the glTF but is causing blown out pixels. Should be revisited
	// float evaluateFresnelWeight( float cosTheta, float eta, float f0 ) {

	// 	if ( totalInternalReflection( cosTheta, eta ) ) {

	// 		return 1.0;

	// 	}

	// 	return schlickFresnel( cosTheta, f0 );

	// }

	// https://schuttejoe.github.io/post/disneybsdf/
	float disneyFresnel( vec3 wo, vec3 wi, vec3 wh, float f0, float eta, float metalness ) {

		float dotHV = dot( wo, wh );
		if ( totalInternalReflection( dotHV, eta ) ) {

			return 1.0;

		}

		float dotHL = dot( wi, wh );
		float dielectricFresnel = dielectricFresnel( abs( dotHV ), eta );
		float metallicFresnel = schlickFresnel( dotHL, f0 );

		return mix( dielectricFresnel, metallicFresnel, metalness );

	}

`;var vs=`

	// Fast arccos approximation used to remove banding artifacts caused by numerical errors in acos.
	// This is a cubic Lagrange interpolating polynomial for x = [-1, -1/2, 0, 1/2, 1].
	// For more information see: https://github.com/gkjohnson/three-gpu-pathtracer/pull/171#issuecomment-1152275248
	float acosApprox( float x ) {

		x = clamp( x, -1.0, 1.0 );
		return ( - 0.69813170079773212 * x * x - 0.87266462599716477 ) * x + 1.5707963267948966;

	}

	// An acos with input values bound to the range [-1, 1].
	float acosSafe( float x ) {

		return acos( clamp( x, -1.0, 1.0 ) );

	}

	float saturateCos( float val ) {

		return clamp( val, 0.001, 1.0 );

	}

	float square( float t ) {

		return t * t;

	}

	vec2 square( vec2 t ) {

		return t * t;

	}

	vec3 square( vec3 t ) {

		return t * t;

	}

	vec4 square( vec4 t ) {

		return t * t;

	}

	vec2 rotateVector( vec2 v, float t ) {

		float ac = cos( t );
		float as = sin( t );
		return vec2(
			v.x * ac - v.y * as,
			v.x * as + v.y * ac
		);

	}

	// forms a basis with the normal vector as Z
	mat3 getBasisFromNormal( vec3 normal ) {

		vec3 other;
		if ( abs( normal.x ) > 0.5 ) {

			other = vec3( 0.0, 1.0, 0.0 );

		} else {

			other = vec3( 1.0, 0.0, 0.0 );

		}

		vec3 ortho = normalize( cross( normal, other ) );
		vec3 ortho2 = normalize( cross( normal, ortho ) );
		return mat3( ortho2, ortho, normal );

	}

`;var xs=`

	// Finds the point where the ray intersects the plane defined by u and v and checks if this point
	// falls in the bounds of the rectangle on that same plane.
	// Plane intersection: https://lousodrome.net/blog/light/2020/07/03/intersection-of-a-ray-and-a-plane/
	bool intersectsRectangle( vec3 center, vec3 normal, vec3 u, vec3 v, vec3 rayOrigin, vec3 rayDirection, inout float dist ) {

		float t = dot( center - rayOrigin, normal ) / dot( rayDirection, normal );

		if ( t > EPSILON ) {

			vec3 p = rayOrigin + rayDirection * t;
			vec3 vi = p - center;

			// check if p falls inside the rectangle
			float a1 = dot( u, vi );
			if ( abs( a1 ) <= 0.5 ) {

				float a2 = dot( v, vi );
				if ( abs( a2 ) <= 0.5 ) {

					dist = t;
					return true;

				}

			}

		}

		return false;

	}

	// Finds the point where the ray intersects the plane defined by u and v and checks if this point
	// falls in the bounds of the circle on that same plane. See above URL for a description of the plane intersection algorithm.
	bool intersectsCircle( vec3 position, vec3 normal, vec3 u, vec3 v, vec3 rayOrigin, vec3 rayDirection, inout float dist ) {

		float t = dot( position - rayOrigin, normal ) / dot( rayDirection, normal );

		if ( t > EPSILON ) {

			vec3 hit = rayOrigin + rayDirection * t;
			vec3 vi = hit - position;

			float a1 = dot( u, vi );
			float a2 = dot( v, vi );

			if( length( vec2( a1, a2 ) ) <= 0.5 ) {

				dist = t;
				return true;

			}

		}

		return false;

	}

`;var ys=`

	// add texel fetch functions for texture arrays
	vec4 texelFetch1D( sampler2DArray tex, int layer, uint index ) {

		uint width = uint( textureSize( tex, 0 ).x );
		uvec2 uv;
		uv.x = index % width;
		uv.y = index / width;

		return texelFetch( tex, ivec3( uv, layer ), 0 );

	}

	vec4 textureSampleBarycoord( sampler2DArray tex, int layer, vec3 barycoord, uvec3 faceIndices ) {

		return
			barycoord.x * texelFetch1D( tex, layer, faceIndices.x ) +
			barycoord.y * texelFetch1D( tex, layer, faceIndices.y ) +
			barycoord.z * texelFetch1D( tex, layer, faceIndices.z );

	}

`;var hr=`

	// TODO: possibly this should be renamed something related to material or path tracing logic

	#ifndef RAY_OFFSET
	#define RAY_OFFSET 1e-4
	#endif

	// adjust the hit point by the surface normal by a factor of some offset and the
	// maximum component-wise value of the current point to accommodate floating point
	// error as values increase.
	vec3 stepRayOrigin( vec3 rayOrigin, vec3 rayDirection, vec3 offset, float dist ) {

		vec3 point = rayOrigin + rayDirection * dist;
		vec3 absPoint = abs( point );
		float maxPoint = max( absPoint.x, max( absPoint.y, absPoint.z ) );
		return point + offset * ( maxPoint + 1.0 ) * RAY_OFFSET;

	}

	// https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_materials_volume/README.md#attenuation
	vec3 transmissionAttenuation( float dist, vec3 attColor, float attDist ) {

		vec3 ot = - log( attColor ) / attDist;
		return exp( - ot * dist );

	}

	vec3 getHalfVector( vec3 wi, vec3 wo, float eta ) {

		// get the half vector - assuming if the light incident vector is on the other side
		// of the that it's transmissive.
		vec3 h;
		if ( wi.z > 0.0 ) {

			h = normalize( wi + wo );

		} else {

			// Scale by the ior ratio to retrieve the appropriate half vector
			// From Section 2.2 on computing the transmission half vector:
			// https://blog.selfshadow.com/publications/s2015-shading-course/burley/s2015_pbs_disney_bsdf_notes.pdf
			h = normalize( wi + wo * eta );

		}

		h *= sign( h.z );
		return h;

	}

	vec3 getHalfVector( vec3 a, vec3 b ) {

		return normalize( a + b );

	}

	// The discrepancy between interpolated surface normal and geometry normal can cause issues when a ray
	// is cast that is on the top side of the geometry normal plane but below the surface normal plane. If
	// we find a ray like that we ignore it to avoid artifacts.
	// This function returns if the direction is on the same side of both planes.
	bool isDirectionValid( vec3 direction, vec3 surfaceNormal, vec3 geometryNormal ) {

		bool aboveSurfaceNormal = dot( direction, surfaceNormal ) > 0.0;
		bool aboveGeometryNormal = dot( direction, geometryNormal ) > 0.0;
		return aboveSurfaceNormal == aboveGeometryNormal;

	}

	// ray sampling x and z are swapped to align with expected background view
	vec2 equirectDirectionToUv( vec3 direction ) {

		// from Spherical.setFromCartesianCoords
		vec2 uv = vec2( atan( direction.z, direction.x ), acos( direction.y ) );
		uv /= vec2( 2.0 * PI, PI );

		// apply adjustments to get values in range [0, 1] and y right side up
		uv.x += 0.5;
		uv.y = 1.0 - uv.y;
		return uv;

	}

	vec3 equirectUvToDirection( vec2 uv ) {

		// undo above adjustments
		uv.x -= 0.5;
		uv.y = 1.0 - uv.y;

		// from Vector3.setFromSphericalCoords
		float theta = uv.x * 2.0 * PI;
		float phi = uv.y * PI;

		float sinPhi = sin( phi );

		return vec3( sinPhi * cos( theta ), cos( phi ), sinPhi * sin( theta ) );

	}

	// power heuristic for multiple importance sampling
	float misHeuristic( float a, float b ) {

		float aa = a * a;
		float bb = b * b;
		return aa / ( aa + bb );

	}

	// tentFilter from Peter Shirley's 'Realistic Ray Tracing (2nd Edition)' book, pg. 60
	// erichlof/THREE.js-PathTracing-Renderer/
	float tentFilter( float x ) {

		return x < 0.5 ? sqrt( 2.0 * x ) - 1.0 : 1.0 - sqrt( 2.0 - ( 2.0 * x ) );

	}
`;var ui=`

	// https://www.shadertoy.com/view/wltcRS
	uvec4 WHITE_NOISE_SEED;

	void rng_initialize( vec2 p, int frame ) {

		// white noise seed
		WHITE_NOISE_SEED = uvec4( p, uint( frame ), uint( p.x ) + uint( p.y ) );

	}

	// https://www.pcg-random.org/
	void pcg4d( inout uvec4 v ) {

		v = v * 1664525u + 1013904223u;
		v.x += v.y * v.w;
		v.y += v.z * v.x;
		v.z += v.x * v.y;
		v.w += v.y * v.z;
		v = v ^ ( v >> 16u );
		v.x += v.y*v.w;
		v.y += v.z*v.x;
		v.z += v.x*v.y;
		v.w += v.y*v.z;

	}

	// returns [ 0, 1 ]
	float pcgRand() {

		pcg4d( WHITE_NOISE_SEED );
		return float( WHITE_NOISE_SEED.x ) / float( 0xffffffffu );

	}

	vec2 pcgRand2() {

		pcg4d( WHITE_NOISE_SEED );
		return vec2( WHITE_NOISE_SEED.xy ) / float(0xffffffffu);

	}

	vec3 pcgRand3() {

		pcg4d( WHITE_NOISE_SEED );
		return vec3( WHITE_NOISE_SEED.xyz ) / float( 0xffffffffu );

	}

	vec4 pcgRand4() {

		pcg4d( WHITE_NOISE_SEED );
		return vec4( WHITE_NOISE_SEED ) / float( 0xffffffffu );

	}
`;var bs=`

	uniform sampler2D stratifiedTexture;
	uniform sampler2D stratifiedOffsetTexture;

	uint sobolPixelIndex = 0u;
	uint sobolPathIndex = 0u;
	uint sobolBounceIndex = 0u;
	vec4 pixelSeed = vec4( 0 );

	vec4 rand4( int v ) {

		ivec2 uv = ivec2( v, sobolBounceIndex );
		vec4 stratifiedSample = texelFetch( stratifiedTexture, uv, 0 );
		return fract( stratifiedSample + pixelSeed.r ); // blue noise + stratified samples

	}

	vec3 rand3( int v ) {

		return rand4( v ).xyz;

	}

	vec2 rand2( int v ) {

		return rand4( v ).xy;

	}

	float rand( int v ) {

		return rand4( v ).x;

	}

	void rng_initialize( vec2 screenCoord, int frame ) {

		// tile the small noise texture across the entire screen
		ivec2 noiseSize = ivec2( textureSize( stratifiedOffsetTexture, 0 ) );
		ivec2 pixel = ivec2( screenCoord.xy ) % noiseSize;
		vec2 pixelWidth = 1.0 / vec2( noiseSize );
		vec2 uv = vec2( pixel ) * pixelWidth + pixelWidth * 0.5;

		// note that using "texelFetch" here seems to break Android for some reason
		pixelSeed = texture( stratifiedOffsetTexture, uv );

	}

`;var Ts=`

	// diffuse
	float diffuseEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// https://schuttejoe.github.io/post/disneybsdf/
		float fl = schlickFresnel( wi.z, 0.0 );
		float fv = schlickFresnel( wo.z, 0.0 );

		float metalFactor = ( 1.0 - surf.metalness );
		float transFactor = ( 1.0 - surf.transmission );
		float rr = 0.5 + 2.0 * surf.roughness * fl * fl;
		float retro = rr * ( fl + fv + fl * fv * ( rr - 1.0f ) );
		float lambert = ( 1.0f - 0.5f * fl ) * ( 1.0f - 0.5f * fv );

		// TODO: subsurface approx?

		// float F = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		float F = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );
		color = ( 1.0 - F ) * transFactor * metalFactor * wi.z * surf.color * ( retro + lambert ) / PI;

		return wi.z / PI;

	}

	vec3 diffuseDirection( vec3 wo, SurfaceRecord surf ) {

		vec3 lightDirection = sampleSphere( rand2( 11 ) );
		lightDirection.z += 1.0;
		lightDirection = normalize( lightDirection );

		return lightDirection;

	}

	// specular
	float specularEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// if roughness is set to 0 then D === NaN which results in black pixels
		float metalness = surf.metalness;
		float roughness = surf.filteredRoughness;

		float eta = surf.eta;
		float f0 = surf.f0;

		vec3 f0Color = mix( f0 * surf.specularColor * surf.specularIntensity, surf.color, surf.metalness );
		vec3 f90Color = vec3( mix( surf.specularIntensity, 1.0, surf.metalness ) );
		vec3 F = evaluateFresnel( dot( wo, wh ), eta, f0Color, f90Color );

		vec3 iridescenceF = evalIridescence( 1.0, surf.iridescenceIor, dot( wi, wh ), surf.iridescenceThickness, f0Color );
		F = mix( F, iridescenceF,  surf.iridescence );

		// PDF
		// See 14.1.1 Microfacet BxDFs in https://www.pbr-book.org/
		float incidentTheta = acos( wo.z );
		float G = ggxShadowMaskG2( wi, wo, roughness );
		float D = ggxDistribution( wh, roughness );
		float G1 = ggxShadowMaskG1( incidentTheta, roughness );
		float ggxPdf = D * G1 * max( 0.0, abs( dot( wo, wh ) ) ) / abs ( wo.z );

		color = wi.z * F * G * D / ( 4.0 * abs( wi.z * wo.z ) );
		return ggxPdf / ( 4.0 * dot( wo, wh ) );

	}

	vec3 specularDirection( vec3 wo, SurfaceRecord surf ) {

		// sample ggx vndf distribution which gives a new normal
		float roughness = surf.filteredRoughness;
		vec3 halfVector = ggxDirection(
			wo,
			vec2( roughness ),
			rand2( 12 )
		);

		// apply to new ray by reflecting off the new normal
		return - reflect( wo, halfVector );

	}


	// transmission
	/*
	float transmissionEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// See section 4.2 in https://www.cs.cornell.edu/~srm/publications/EGSR07-btdf.pdf

		float filteredRoughness = surf.filteredRoughness;
		float eta = surf.eta;
		bool frontFace = surf.frontFace;
		bool thinFilm = surf.thinFilm;

		color = surf.transmission * surf.color;

		float denom = pow( eta * dot( wi, wh ) + dot( wo, wh ), 2.0 );
		return ggxPDF( wo, wh, filteredRoughness ) / denom;

	}

	vec3 transmissionDirection( vec3 wo, SurfaceRecord surf ) {

		float filteredRoughness = surf.filteredRoughness;
		float eta = surf.eta;
		bool frontFace = surf.frontFace;

		// sample ggx vndf distribution which gives a new normal
		vec3 halfVector = ggxDirection(
			wo,
			vec2( filteredRoughness ),
			rand2( 13 )
		);

		vec3 lightDirection = refract( normalize( - wo ), halfVector, eta );
		if ( surf.thinFilm ) {

			lightDirection = - refract( normalize( - lightDirection ), - vec3( 0.0, 0.0, 1.0 ), 1.0 / eta );

		}

		return normalize( lightDirection );

	}
	*/

	// TODO: This is just using a basic cosine-weighted specular distribution with an
	// incorrect PDF value at the moment. Update it to correctly use a GGX distribution
	float transmissionEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		color = surf.transmission * surf.color;

		// PDF
		// float F = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		// float F = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );
		// if ( F >= 1.0 ) {

		// 	return 0.0;

		// }

		// return 1.0 / ( 1.0 - F );

		// reverted to previous to transmission. The above was causing black pixels
		float eta = surf.eta;
		float f0 = surf.f0;
		float cosTheta = min( wo.z, 1.0 );
		float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		float reflectance = schlickFresnel( cosTheta, f0 );
		bool cannotRefract = eta * sinTheta > 1.0;
		if ( cannotRefract ) {

			return 0.0;

		}

		return 1.0 / ( 1.0 - reflectance );

	}

	vec3 transmissionDirection( vec3 wo, SurfaceRecord surf ) {

		float roughness = surf.filteredRoughness;
		float eta = surf.eta;
		vec3 halfVector = normalize( vec3( 0.0, 0.0, 1.0 ) + sampleSphere( rand2( 13 ) ) * roughness );
		vec3 lightDirection = refract( normalize( - wo ), halfVector, eta );

		if ( surf.thinFilm ) {

			lightDirection = - refract( normalize( - lightDirection ), - vec3( 0.0, 0.0, 1.0 ), 1.0 / eta );

		}
		return normalize( lightDirection );

	}

	// clearcoat
	float clearcoatEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		float ior = 1.5;
		float f0 = iorRatioToF0( ior );
		bool frontFace = surf.frontFace;
		float roughness = surf.filteredClearcoatRoughness;

		float eta = frontFace ? 1.0 / ior : ior;
		float G = ggxShadowMaskG2( wi, wo, roughness );
		float D = ggxDistribution( wh, roughness );
		float F = schlickFresnel( dot( wi, wh ), f0 );

		float fClearcoat = F * D * G / ( 4.0 * abs( wi.z * wo.z ) );
		color = color * ( 1.0 - surf.clearcoat * F ) + fClearcoat * surf.clearcoat * wi.z;

		// PDF
		// See equation (27) in http://jcgt.org/published/0003/02/03/
		return ggxPDF( wo, wh, roughness ) / ( 4.0 * dot( wi, wh ) );

	}

	vec3 clearcoatDirection( vec3 wo, SurfaceRecord surf ) {

		// sample ggx vndf distribution which gives a new normal
		float roughness = surf.filteredClearcoatRoughness;
		vec3 halfVector = ggxDirection(
			wo,
			vec2( roughness ),
			rand2( 14 )
		);

		// apply to new ray by reflecting off the new normal
		return - reflect( wo, halfVector );

	}

	// sheen
	vec3 sheenColor( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf ) {

		float cosThetaO = saturateCos( wo.z );
		float cosThetaI = saturateCos( wi.z );
		float cosThetaH = wh.z;

		float D = velvetD( cosThetaH, surf.sheenRoughness );
		float G = velvetG( cosThetaO, cosThetaI, surf.sheenRoughness );

		// See equation (1) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
		vec3 color = surf.sheenColor;
		color *= D * G / ( 4.0 * abs( cosThetaO * cosThetaI ) );
		color *= wi.z;

		return color;

	}

	// bsdf
	void getLobeWeights(
		vec3 wo, vec3 wi, vec3 wh, vec3 clearcoatWo, SurfaceRecord surf,
		inout float diffuseWeight, inout float specularWeight, inout float transmissionWeight, inout float clearcoatWeight
	) {

		float metalness = surf.metalness;
		float transmission = surf.transmission;
		// float fEstimate = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		float fEstimate = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );

		float transSpecularProb = mix( max( 0.25, fEstimate ), 1.0, metalness );
		float diffSpecularProb = 0.5 + 0.5 * metalness;

		diffuseWeight = ( 1.0 - transmission ) * ( 1.0 - diffSpecularProb );
		specularWeight = transmission * transSpecularProb + ( 1.0 - transmission ) * diffSpecularProb;
		transmissionWeight = transmission * ( 1.0 - transSpecularProb );
		clearcoatWeight = surf.clearcoat * schlickFresnel( clearcoatWo.z, 0.04 );

		float totalWeight = diffuseWeight + specularWeight + transmissionWeight + clearcoatWeight;
		diffuseWeight /= totalWeight;
		specularWeight /= totalWeight;
		transmissionWeight /= totalWeight;
		clearcoatWeight /= totalWeight;
	}

	float bsdfEval(
		vec3 wo, vec3 clearcoatWo, vec3 wi, vec3 clearcoatWi, SurfaceRecord surf,
		float diffuseWeight, float specularWeight, float transmissionWeight, float clearcoatWeight, inout float specularPdf, inout vec3 color
	) {

		float metalness = surf.metalness;
		float transmission = surf.transmission;

		float spdf = 0.0;
		float dpdf = 0.0;
		float tpdf = 0.0;
		float cpdf = 0.0;
		color = vec3( 0.0 );

		vec3 halfVector = getHalfVector( wi, wo, surf.eta );

		// diffuse
		if ( diffuseWeight > 0.0 && wi.z > 0.0 ) {

			dpdf = diffuseEval( wo, wi, halfVector, surf, color );
			color *= 1.0 - surf.transmission;

		}

		// ggx specular
		if ( specularWeight > 0.0 && wi.z > 0.0 ) {

			vec3 outColor;
			spdf = specularEval( wo, wi, getHalfVector( wi, wo ), surf, outColor );
			color += outColor;

		}

		// transmission
		if ( transmissionWeight > 0.0 && wi.z < 0.0 ) {

			tpdf = transmissionEval( wo, wi, halfVector, surf, color );

		}

		// sheen
		color *= mix( 1.0, sheenAlbedoScaling( wo, wi, surf ), surf.sheen );
		color += sheenColor( wo, wi, halfVector, surf ) * surf.sheen;

		// clearcoat
		if ( clearcoatWi.z >= 0.0 && clearcoatWeight > 0.0 ) {

			vec3 clearcoatHalfVector = getHalfVector( clearcoatWo, clearcoatWi );
			cpdf = clearcoatEval( clearcoatWo, clearcoatWi, clearcoatHalfVector, surf, color );

		}

		float pdf =
			dpdf * diffuseWeight
			+ spdf * specularWeight
			+ tpdf * transmissionWeight
			+ cpdf * clearcoatWeight;

		// retrieve specular rays for the shadows flag
		specularPdf = spdf * specularWeight + cpdf * clearcoatWeight;

		return pdf;

	}

	float bsdfResult( vec3 worldWo, vec3 worldWi, SurfaceRecord surf, inout vec3 color ) {

		if ( surf.volumeParticle ) {

			color = surf.color / ( 4.0 * PI );
			return 1.0 / ( 4.0 * PI );

		}

		vec3 wo = normalize( surf.normalInvBasis * worldWo );
		vec3 wi = normalize( surf.normalInvBasis * worldWi );

		vec3 clearcoatWo = normalize( surf.clearcoatInvBasis * worldWo );
		vec3 clearcoatWi = normalize( surf.clearcoatInvBasis * worldWi );

		vec3 wh = getHalfVector( wo, wi, surf.eta );
		float diffuseWeight;
		float specularWeight;
		float transmissionWeight;
		float clearcoatWeight;
		getLobeWeights( wo, wi, wh, clearcoatWo, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight );

		float specularPdf;
		return bsdfEval( wo, clearcoatWo, wi, clearcoatWi, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight, specularPdf, color );

	}

	ScatterRecord bsdfSample( vec3 worldWo, SurfaceRecord surf ) {

		if ( surf.volumeParticle ) {

			ScatterRecord sampleRec;
			sampleRec.specularPdf = 0.0;
			sampleRec.pdf = 1.0 / ( 4.0 * PI );
			sampleRec.direction = sampleSphere( rand2( 16 ) );
			sampleRec.color = surf.color / ( 4.0 * PI );
			return sampleRec;

		}

		vec3 wo = normalize( surf.normalInvBasis * worldWo );
		vec3 clearcoatWo = normalize( surf.clearcoatInvBasis * worldWo );
		mat3 normalBasis = surf.normalBasis;
		mat3 invBasis = surf.normalInvBasis;
		mat3 clearcoatNormalBasis = surf.clearcoatBasis;
		mat3 clearcoatInvBasis = surf.clearcoatInvBasis;

		float diffuseWeight;
		float specularWeight;
		float transmissionWeight;
		float clearcoatWeight;
		// using normal and basically-reflected ray since we don't have proper half vector here
		getLobeWeights( wo, wo, vec3( 0, 0, 1 ), clearcoatWo, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight );

		float pdf[4];
		pdf[0] = diffuseWeight;
		pdf[1] = specularWeight;
		pdf[2] = transmissionWeight;
		pdf[3] = clearcoatWeight;

		float cdf[4];
		cdf[0] = pdf[0];
		cdf[1] = pdf[1] + cdf[0];
		cdf[2] = pdf[2] + cdf[1];
		cdf[3] = pdf[3] + cdf[2];

		if( cdf[3] != 0.0 ) {

			float invMaxCdf = 1.0 / cdf[3];
			cdf[0] *= invMaxCdf;
			cdf[1] *= invMaxCdf;
			cdf[2] *= invMaxCdf;
			cdf[3] *= invMaxCdf;

		} else {

			cdf[0] = 1.0;
			cdf[1] = 0.0;
			cdf[2] = 0.0;
			cdf[3] = 0.0;

		}

		vec3 wi;
		vec3 clearcoatWi;

		float r = rand( 15 );
		if ( r <= cdf[0] ) { // diffuse

			wi = diffuseDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[1] ) { // specular

			wi = specularDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[2] ) { // transmission / refraction

			wi = transmissionDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[3] ) { // clearcoat

			clearcoatWi = clearcoatDirection( clearcoatWo, surf );
			wi = normalize( invBasis * normalize( clearcoatNormalBasis * clearcoatWi ) );

		}

		ScatterRecord result;
		result.pdf = bsdfEval( wo, clearcoatWo, wi, clearcoatWi, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight, result.specularPdf, result.color );
		result.direction = normalize( surf.normalBasis * wi );

		return result;

	}

`;var ws=`

	// returns the hit distance given the material density
	float intersectFogVolume( Material material, float u ) {

		// https://raytracing.github.io/books/RayTracingTheNextWeek.html#volumes/constantdensitymediums
		return material.opacity == 0.0 ? INFINITY : ( - 1.0 / material.opacity ) * log( u );

	}

	ScatterRecord sampleFogVolume( SurfaceRecord surf, vec2 uv ) {

		ScatterRecord sampleRec;
		sampleRec.specularPdf = 0.0;
		sampleRec.pdf = 1.0 / ( 2.0 * PI );
		sampleRec.direction = sampleSphere( uv );
		sampleRec.color = surf.color;
		return sampleRec;

	}

`;var _s=`

	// The GGX functions provide sampling and distribution information for normals as output so
	// in order to get probability of scatter direction the half vector must be computed and provided.
	// [0] https://www.cs.cornell.edu/~srm/publications/EGSR07-btdf.pdf
	// [1] https://hal.archives-ouvertes.fr/hal-01509746/document
	// [2] http://jcgt.org/published/0007/04/01/
	// [4] http://jcgt.org/published/0003/02/03/

	// trowbridge-reitz === GGX === GTR

	vec3 ggxDirection( vec3 incidentDir, vec2 roughness, vec2 uv ) {

		// TODO: try GGXVNDF implementation from reference [2], here. Needs to update ggxDistribution
		// function below, as well

		// Implementation from reference [1]
		// stretch view
		vec3 V = normalize( vec3( roughness * incidentDir.xy, incidentDir.z ) );

		// orthonormal basis
		vec3 T1 = ( V.z < 0.9999 ) ? normalize( cross( V, vec3( 0.0, 0.0, 1.0 ) ) ) : vec3( 1.0, 0.0, 0.0 );
		vec3 T2 = cross( T1, V );

		// sample point with polar coordinates (r, phi)
		float a = 1.0 / ( 1.0 + V.z );
		float r = sqrt( uv.x );
		float phi = ( uv.y < a ) ? uv.y / a * PI : PI + ( uv.y - a ) / ( 1.0 - a ) * PI;
		float P1 = r * cos( phi );
		float P2 = r * sin( phi ) * ( ( uv.y < a ) ? 1.0 : V.z );

		// compute normal
		vec3 N = P1 * T1 + P2 * T2 + V * sqrt( max( 0.0, 1.0 - P1 * P1 - P2 * P2 ) );

		// unstretch
		N = normalize( vec3( roughness * N.xy, max( 0.0, N.z ) ) );

		return N;

	}

	// Below are PDF and related functions for use in a Monte Carlo path tracer
	// as specified in Appendix B of the following paper
	// See equation (34) from reference [0]
	float ggxLamda( float theta, float roughness ) {

		float tanTheta = tan( theta );
		float tanTheta2 = tanTheta * tanTheta;
		float alpha2 = roughness * roughness;

		float numerator = - 1.0 + sqrt( 1.0 + alpha2 * tanTheta2 );
		return numerator / 2.0;

	}

	// See equation (34) from reference [0]
	float ggxShadowMaskG1( float theta, float roughness ) {

		return 1.0 / ( 1.0 + ggxLamda( theta, roughness ) );

	}

	// See equation (125) from reference [4]
	float ggxShadowMaskG2( vec3 wi, vec3 wo, float roughness ) {

		float incidentTheta = acos( wi.z );
		float scatterTheta = acos( wo.z );
		return 1.0 / ( 1.0 + ggxLamda( incidentTheta, roughness ) + ggxLamda( scatterTheta, roughness ) );

	}

	// See equation (33) from reference [0]
	float ggxDistribution( vec3 halfVector, float roughness ) {

		float a2 = roughness * roughness;
		a2 = max( EPSILON, a2 );
		float cosTheta = halfVector.z;
		float cosTheta4 = pow( cosTheta, 4.0 );

		if ( cosTheta == 0.0 ) return 0.0;

		float theta = acosSafe( halfVector.z );
		float tanTheta = tan( theta );
		float tanTheta2 = pow( tanTheta, 2.0 );

		float denom = PI * cosTheta4 * pow( a2 + tanTheta2, 2.0 );
		return ( a2 / denom );

	}

	// See equation (3) from reference [2]
	float ggxPDF( vec3 wi, vec3 halfVector, float roughness ) {

		float incidentTheta = acos( wi.z );
		float D = ggxDistribution( halfVector, roughness );
		float G1 = ggxShadowMaskG1( incidentTheta, roughness );

		return D * G1 * max( 0.0, dot( wi, halfVector ) ) / wi.z;

	}

`;var Ss=`

	// XYZ to sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	vec3 fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 iorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return square( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float iorToFresnel0( float transmittedIor, float incidentIor ) {

		return square( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ) );

	}

	// Fresnel equations for dielectric/dielectric interfaces. See https://belcour.github.io/blog/research/2017/05/01/brdf-thin-film.html
	vec3 evalSensitivity( float OPD, vec3 shift ) {

		float phase = 2.0 * PI * OPD * 1.0e-9;

		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );

		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - square( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * square( phase ) );
		xyz /= 1.0685e-7;

		vec3 srgb = XYZ_TO_REC709 * xyz;
		return srgb;

	}

	// See Section 4. Analytic Spectral Integration, A Practical Extension to Microfacet Theory for the Modeling of Varying Iridescence, https://hal.archives-ouvertes.fr/hal-01518344/document
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {

		vec3 I;

		// Force iridescenceIor -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIor = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );

		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = square( outsideIOR / iridescenceIor ) * ( 1.0 - square( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = iorToFresnel0( iridescenceIor, outsideIOR );
		float R12 = schlickFresnel( cosTheta1, R0 );
		float R21 = R12;
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIor < outsideIOR ) {

			phi12 = PI;

		}

		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = iorToFresnel0( baseIOR, iridescenceIor );
		vec3 R23 = schlickFresnel( cosTheta2, R1 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[0] < iridescenceIor ) {

			phi23[ 0 ] = PI;

		}

		if ( baseIOR[1] < iridescenceIor ) {

			phi23[ 1 ] = PI;

		}

		if ( baseIOR[2] < iridescenceIor ) {

			phi23[ 2 ] = PI;

		}

		// Phase shift
		float OPD = 2.0 * iridescenceIor * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = square( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

`;var As=`

	// See equation (2) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetD( float cosThetaH, float roughness ) {

		float alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		float invAlpha = 1.0 / alpha;

		float sqrCosThetaH = cosThetaH * cosThetaH;
		float sinThetaH = max( 1.0 - sqrCosThetaH, 0.001 );

		return ( 2.0 + invAlpha ) * pow( sinThetaH, 0.5 * invAlpha ) / ( 2.0 * PI );

	}

	float velvetParamsInterpolate( int i, float oneMinusAlphaSquared ) {

		const float p0[5] = float[5]( 25.3245, 3.32435, 0.16801, -1.27393, -4.85967 );
		const float p1[5] = float[5]( 21.5473, 3.82987, 0.19823, -1.97760, -4.32054 );

		return mix( p1[i], p0[i], oneMinusAlphaSquared );

	}

	float velvetL( float x, float alpha ) {

		float oneMinusAlpha = 1.0 - alpha;
		float oneMinusAlphaSquared = oneMinusAlpha * oneMinusAlpha;

		float a = velvetParamsInterpolate( 0, oneMinusAlphaSquared );
		float b = velvetParamsInterpolate( 1, oneMinusAlphaSquared );
		float c = velvetParamsInterpolate( 2, oneMinusAlphaSquared );
		float d = velvetParamsInterpolate( 3, oneMinusAlphaSquared );
		float e = velvetParamsInterpolate( 4, oneMinusAlphaSquared );

		return a / ( 1.0 + b * pow( abs( x ), c ) ) + d * x + e;

	}

	// See equation (3) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetLambda( float cosTheta, float alpha ) {

		return abs( cosTheta ) < 0.5 ? exp( velvetL( cosTheta, alpha ) ) : exp( 2.0 * velvetL( 0.5, alpha ) - velvetL( 1.0 - cosTheta, alpha ) );

	}

	// See Section 3, Shadowing Term, in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetG( float cosThetaO, float cosThetaI, float roughness ) {

		float alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		return 1.0 / ( 1.0 + velvetLambda( cosThetaO, alpha ) + velvetLambda( cosThetaI, alpha ) );

	}

	float directionalAlbedoSheen( float cosTheta, float alpha ) {

		cosTheta = saturate( cosTheta );

		float c = 1.0 - cosTheta;
		float c3 = c * c * c;

		return 0.65584461 * c3 + 1.0 / ( 4.16526551 + exp( -7.97291361 * sqrt( alpha ) + 6.33516894 ) );

	}

	float sheenAlbedoScaling( vec3 wo, vec3 wi, SurfaceRecord surf ) {

		float alpha = max( surf.sheenRoughness, 0.07 );
		alpha = alpha * alpha;

		float maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

		float eWo = directionalAlbedoSheen( saturateCos( wo.z ), alpha );
		float eWi = directionalAlbedoSheen( saturateCos( wi.z ), alpha );

		return min( 1.0 - maxSheenColor * eWo, 1.0 - maxSheenColor * eWi );

	}

	// See Section 5, Layering, in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float sheenAlbedoScaling( vec3 wo, SurfaceRecord surf ) {

		float alpha = max( surf.sheenRoughness, 0.07 );
		alpha = alpha * alpha;

		float maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

		float eWo = directionalAlbedoSheen( saturateCos( wo.z ), alpha );

		return 1.0 - maxSheenColor * eWo;

	}

`;var Is=`

#ifndef FOG_CHECK_ITERATIONS
#define FOG_CHECK_ITERATIONS 30
#endif

// returns whether the given material is a fog material or not
bool isMaterialFogVolume( sampler2D materials, uint materialIndex ) {

	uint i = materialIndex * 45u;
	vec4 s14 = texelFetch1D( materials, i + 14u );
	return bool( int( s14.b ) & 4 );

}

// returns true if we're within the first fog volume we hit
bool bvhIntersectFogVolumeHit(
	vec3 rayOrigin, vec3 rayDirection,
	usampler2D materialIndexAttribute, sampler2D materials,
	inout Material material
) {

	material.fogVolume = false;

	for ( int i = 0; i < FOG_CHECK_ITERATIONS; i ++ ) {

		// find nearest hit
		uvec4 faceIndices = uvec4( 0u );
		vec3 faceNormal = vec3( 0.0, 0.0, 1.0 );
		vec3 barycoord = vec3( 0.0 );
		float side = 1.0;
		float dist = 0.0;
		bool hit = bvhIntersectFirstHit( bvh, rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist );
		if ( hit ) {

			// if it's a fog volume return whether we hit the front or back face
			uint materialIndex = uTexelFetch1D( materialIndexAttribute, faceIndices.x ).r;
			if ( isMaterialFogVolume( materials, materialIndex ) ) {

				material = readMaterialInfo( materials, materialIndex );
				return side == - 1.0;

			} else {

				// move the ray forward
				rayOrigin = stepRayOrigin( rayOrigin, rayDirection, - faceNormal, dist );

			}

		} else {

			return false;

		}

	}

	return false;

}

`;var Rs=`

	// step through multiple surface hits and accumulate color attenuation based on transmissive surfaces
	// returns true if a solid surface was hit
	bool attenuateHit(
		RenderState state,
		Ray ray, float rayDist,
		out vec3 color
	) {

		// store the original bounce index so we can reset it after
		uint originalBounceIndex = sobolBounceIndex;

		int traversals = state.traversals;
		int transmissiveTraversals = state.transmissiveTraversals;
		bool isShadowRay = state.isShadowRay;
		Material fogMaterial = state.fogMaterial;

		vec3 startPoint = ray.origin;

		// hit results
		SurfaceHit surfaceHit;

		color = vec3( 1.0 );

		bool result = true;
		for ( int i = 0; i < traversals; i ++ ) {

			sobolBounceIndex ++;

			int hitType = traceScene( ray, fogMaterial, surfaceHit );

			if ( hitType == FOG_HIT ) {

				result = true;
				break;

			} else if ( hitType == SURFACE_HIT ) {

				float totalDist = distance( startPoint, ray.origin + ray.direction * surfaceHit.dist );
				if ( totalDist > rayDist ) {

					result = false;
					break;

				}

				// TODO: attenuate the contribution based on the PDF of the resulting ray including refraction values
				// Should be able to work using the material BSDF functions which will take into account specularity, etc.
				// TODO: should we account for emissive surfaces here?

				uint materialIndex = uTexelFetch1D( materialIndexAttribute, surfaceHit.faceIndices.x ).r;
				Material material = readMaterialInfo( materials, materialIndex );

				// adjust the ray to the new surface
				bool isEntering = surfaceHit.side == 1.0;
				ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );

				#if FEATURE_FOG

				if ( material.fogVolume ) {

					fogMaterial = material;
					fogMaterial.fogVolume = surfaceHit.side == 1.0;
					i -= sign( transmissiveTraversals );
					transmissiveTraversals --;
					continue;

				}

				#endif

				if ( ! material.castShadow && isShadowRay ) {

					continue;

				}

				vec2 uv = textureSampleBarycoord( attributesArray, ATTR_UV, surfaceHit.barycoord, surfaceHit.faceIndices.xyz ).xy;
				vec4 vertexColor = textureSampleBarycoord( attributesArray, ATTR_COLOR, surfaceHit.barycoord, surfaceHit.faceIndices.xyz );

				// albedo
				vec4 albedo = vec4( material.color, material.opacity );
				if ( material.map != - 1 ) {

					vec3 uvPrime = material.mapTransform * vec3( uv, 1 );
					albedo *= texture2D( textures, vec3( uvPrime.xy, material.map ) );

				}

				if ( material.vertexColors ) {

					albedo *= vertexColor;

				}

				// alphaMap
				if ( material.alphaMap != - 1 ) {

					albedo.a *= texture2D( textures, vec3( uv, material.alphaMap ) ).x;

				}

				// transmission
				float transmission = material.transmission;
				if ( material.transmissionMap != - 1 ) {

					vec3 uvPrime = material.transmissionMapTransform * vec3( uv, 1 );
					transmission *= texture2D( textures, vec3( uvPrime.xy, material.transmissionMap ) ).r;

				}

				// metalness
				float metalness = material.metalness;
				if ( material.metalnessMap != - 1 ) {

					vec3 uvPrime = material.metalnessMapTransform * vec3( uv, 1 );
					metalness *= texture2D( textures, vec3( uvPrime.xy, material.metalnessMap ) ).b;

				}

				float alphaTest = material.alphaTest;
				bool useAlphaTest = alphaTest != 0.0;
				float transmissionFactor = ( 1.0 - metalness ) * transmission;
				if (
					transmissionFactor < rand( 9 ) && ! (
						// material sidedness
						material.side != 0.0 && surfaceHit.side == material.side

						// alpha test
						|| useAlphaTest && albedo.a < alphaTest

						// opacity
						|| material.transparent && ! useAlphaTest && albedo.a < rand( 10 )
					)
				) {

					result = true;
					break;

				}

				if ( surfaceHit.side == 1.0 && isEntering ) {

					// only attenuate by surface color on the way in
					color *= mix( vec3( 1.0 ), albedo.rgb, transmissionFactor );

				} else if ( surfaceHit.side == - 1.0 ) {

					// attenuate by medium once we hit the opposite side of the model
					color *= transmissionAttenuation( surfaceHit.dist, material.attenuationColor, material.attenuationDistance );

				}

				bool isTransmissiveRay = dot( ray.direction, surfaceHit.faceNormal * surfaceHit.side ) < 0.0;
				if ( ( isTransmissiveRay || isEntering ) && transmissiveTraversals > 0 ) {

					i -= sign( transmissiveTraversals );
					transmissiveTraversals --;

				}

			} else {

				result = false;
				break;

			}

		}

		// reset the bounce index
		sobolBounceIndex = originalBounceIndex;
		return result;

	}

`;var Fs=`

	vec3 ndcToRayOrigin( vec2 coord ) {

		vec4 rayOrigin4 = cameraWorldMatrix * invProjectionMatrix * vec4( coord, - 1.0, 1.0 );
		return rayOrigin4.xyz / rayOrigin4.w;
	}

	Ray getCameraRay() {

		vec2 ssd = vec2( 1.0 ) / resolution;

		// Jitter the camera ray by finding a uv coordinate at a random sample
		// around this pixel's UV coordinate for AA
		vec2 ruv = rand2( 0 );
		vec2 jitteredUv = vUv + vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );
		Ray ray;

		#if CAMERA_TYPE == 2

			// Equirectangular projection
			vec4 rayDirection4 = vec4( equirectUvToDirection( jitteredUv ), 0.0 );
			vec4 rayOrigin4 = vec4( 0.0, 0.0, 0.0, 1.0 );

			rayDirection4 = cameraWorldMatrix * rayDirection4;
			rayOrigin4 = cameraWorldMatrix * rayOrigin4;

			ray.direction = normalize( rayDirection4.xyz );
			ray.origin = rayOrigin4.xyz / rayOrigin4.w;

		#else

			// get [- 1, 1] normalized device coordinates
			vec2 ndc = 2.0 * jitteredUv - vec2( 1.0 );
			ray.origin = ndcToRayOrigin( ndc );

			#if CAMERA_TYPE == 1

				// Orthographic projection
				ray.direction = ( cameraWorldMatrix * vec4( 0.0, 0.0, - 1.0, 0.0 ) ).xyz;
				ray.direction = normalize( ray.direction );

			#else

				// Perspective projection
				ray.direction = normalize( mat3( cameraWorldMatrix ) * ( invProjectionMatrix * vec4( ndc, 0.0, 1.0 ) ).xyz );

			#endif

		#endif

		#if FEATURE_DOF
		{

			// depth of field
			vec3 focalPoint = ray.origin + normalize( ray.direction ) * physicalCamera.focusDistance;

			// get the aperture sample
			// if blades === 0 then we assume a circle
			vec3 shapeUVW= rand3( 1 );
			int blades = physicalCamera.apertureBlades;
			float anamorphicRatio = physicalCamera.anamorphicRatio;
			vec2 apertureSample = blades == 0 ? sampleCircle( shapeUVW.xy ) : sampleRegularPolygon( blades, shapeUVW );
			apertureSample *= physicalCamera.bokehSize * 0.5 * 1e-3;

			// rotate the aperture shape
			apertureSample =
				rotateVector( apertureSample, physicalCamera.apertureRotation ) *
				saturate( vec2( anamorphicRatio, 1.0 / anamorphicRatio ) );

			// create the new ray
			ray.origin += ( cameraWorldMatrix * vec4( apertureSample, 0.0, 0.0 ) ).xyz;
			ray.direction = focalPoint - ray.origin;

		}
		#endif

		ray.direction = normalize( ray.direction );

		return ray;

	}

`;var Ms=`

	vec3 directLightContribution( vec3 worldWo, SurfaceRecord surf, RenderState state, vec3 rayOrigin ) {

		vec3 result = vec3( 0.0 );

		// uniformly pick a light or environment map
		if( lightsDenom != 0.0 && rand( 5 ) < float( lights.count ) / lightsDenom ) {

			// sample a light or environment
			LightRecord lightRec = randomLightSample( lights.tex, iesProfiles, lights.count, rayOrigin, rand3( 6 ) );

			bool isSampleBelowSurface = ! surf.volumeParticle && dot( surf.faceNormal, lightRec.direction ) < 0.0;
			if ( isSampleBelowSurface ) {

				lightRec.pdf = 0.0;

			}

			// check if a ray could even reach the light area
			Ray lightRay;
			lightRay.origin = rayOrigin;
			lightRay.direction = lightRec.direction;
			vec3 attenuatedColor;
			if (
				lightRec.pdf > 0.0 &&
				isDirectionValid( lightRec.direction, surf.normal, surf.faceNormal ) &&
				! attenuateHit( state, lightRay, lightRec.dist, attenuatedColor )
			) {

				// get the material pdf
				vec3 sampleColor;
				float lightMaterialPdf = bsdfResult( worldWo, lightRec.direction, surf, sampleColor );
				bool isValidSampleColor = all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) );
				if ( lightMaterialPdf > 0.0 && isValidSampleColor ) {

					// weight the direct light contribution
					float lightPdf = lightRec.pdf / lightsDenom;
					float misWeight = lightRec.type == SPOT_LIGHT_TYPE || lightRec.type == DIR_LIGHT_TYPE || lightRec.type == POINT_LIGHT_TYPE ? 1.0 : misHeuristic( lightPdf, lightMaterialPdf );
					result = attenuatedColor * lightRec.emission * state.throughputColor * sampleColor * misWeight / lightPdf;

				}

			}

		} else if ( envMapInfo.totalSum != 0.0 && environmentIntensity != 0.0 ) {

			// find a sample in the environment map to include in the contribution
			vec3 envColor, envDirection;
			float envPdf = sampleEquirectProbability( rand2( 7 ), envColor, envDirection );
			envDirection = invEnvRotation3x3 * envDirection;

			// this env sampling is not set up for transmissive sampling and yields overly bright
			// results so we ignore the sample in this case.
			// TODO: this should be improved but how? The env samples could traverse a few layers?
			bool isSampleBelowSurface = ! surf.volumeParticle && dot( surf.faceNormal, envDirection ) < 0.0;
			if ( isSampleBelowSurface ) {

				envPdf = 0.0;

			}

			// check if a ray could even reach the surface
			Ray envRay;
			envRay.origin = rayOrigin;
			envRay.direction = envDirection;
			vec3 attenuatedColor;
			if (
				envPdf > 0.0 &&
				isDirectionValid( envDirection, surf.normal, surf.faceNormal ) &&
				! attenuateHit( state, envRay, INFINITY, attenuatedColor )
			) {

				// get the material pdf
				vec3 sampleColor;
				float envMaterialPdf = bsdfResult( worldWo, envDirection, surf, sampleColor );
				bool isValidSampleColor = all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) );
				if ( envMaterialPdf > 0.0 && isValidSampleColor ) {

					// weight the direct light contribution
					envPdf /= lightsDenom;
					float misWeight = misHeuristic( envPdf, envMaterialPdf );
					result = attenuatedColor * environmentIntensity * envColor * state.throughputColor * sampleColor * misWeight / envPdf;

				}

			}

		}

		// Function changed to have a single return statement to potentially help with crashes on Mac OS.
		// See issue #470
		return result;

	}

`;var Ps=`

	#define SKIP_SURFACE 0
	#define HIT_SURFACE 1
	int getSurfaceRecord(
		Material material, SurfaceHit surfaceHit, sampler2DArray attributesArray,
		float accumulatedRoughness,
		inout SurfaceRecord surf
	) {

		if ( material.fogVolume ) {

			vec3 normal = vec3( 0, 0, 1 );

			SurfaceRecord fogSurface;
			fogSurface.volumeParticle = true;
			fogSurface.color = material.color;
			fogSurface.emission = material.emissiveIntensity * material.emissive;
			fogSurface.normal = normal;
			fogSurface.faceNormal = normal;
			fogSurface.clearcoatNormal = normal;

			surf = fogSurface;
			return HIT_SURFACE;

		}

		// uv coord for textures
		vec2 uv = textureSampleBarycoord( attributesArray, ATTR_UV, surfaceHit.barycoord, surfaceHit.faceIndices.xyz ).xy;
		vec4 vertexColor = textureSampleBarycoord( attributesArray, ATTR_COLOR, surfaceHit.barycoord, surfaceHit.faceIndices.xyz );

		// albedo
		vec4 albedo = vec4( material.color, material.opacity );
		if ( material.map != - 1 ) {

			vec3 uvPrime = material.mapTransform * vec3( uv, 1 );
			albedo *= texture2D( textures, vec3( uvPrime.xy, material.map ) );

		}

		if ( material.vertexColors ) {

			albedo *= vertexColor;

		}

		// alphaMap
		if ( material.alphaMap != - 1 ) {

			albedo.a *= texture2D( textures, vec3( uv, material.alphaMap ) ).x;

		}

		// possibly skip this sample if it's transparent, alpha test is enabled, or we hit the wrong material side
		// and it's single sided.
		// - alpha test is disabled when it === 0
		// - the material sidedness test is complicated because we want light to pass through the back side but still
		// be able to see the front side. This boolean checks if the side we hit is the front side on the first ray
		// and we're rendering the other then we skip it. Do the opposite on subsequent bounces to get incoming light.
		float alphaTest = material.alphaTest;
		bool useAlphaTest = alphaTest != 0.0;
		if (
			// material sidedness
			material.side != 0.0 && surfaceHit.side != material.side

			// alpha test
			|| useAlphaTest && albedo.a < alphaTest

			// opacity
			|| material.transparent && ! useAlphaTest && albedo.a < rand( 3 )
		) {

			return SKIP_SURFACE;

		}

		// fetch the interpolated smooth normal
		vec3 normal = normalize( textureSampleBarycoord(
			attributesArray,
			ATTR_NORMAL,
			surfaceHit.barycoord,
			surfaceHit.faceIndices.xyz
		).xyz );

		// roughness
		float roughness = material.roughness;
		if ( material.roughnessMap != - 1 ) {

			vec3 uvPrime = material.roughnessMapTransform * vec3( uv, 1 );
			roughness *= texture2D( textures, vec3( uvPrime.xy, material.roughnessMap ) ).g;

		}

		// metalness
		float metalness = material.metalness;
		if ( material.metalnessMap != - 1 ) {

			vec3 uvPrime = material.metalnessMapTransform * vec3( uv, 1 );
			metalness *= texture2D( textures, vec3( uvPrime.xy, material.metalnessMap ) ).b;

		}

		// emission
		vec3 emission = material.emissiveIntensity * material.emissive;
		if ( material.emissiveMap != - 1 ) {

			vec3 uvPrime = material.emissiveMapTransform * vec3( uv, 1 );
			emission *= texture2D( textures, vec3( uvPrime.xy, material.emissiveMap ) ).xyz;

		}

		// transmission
		float transmission = material.transmission;
		if ( material.transmissionMap != - 1 ) {

			vec3 uvPrime = material.transmissionMapTransform * vec3( uv, 1 );
			transmission *= texture2D( textures, vec3( uvPrime.xy, material.transmissionMap ) ).r;

		}

		// normal
		if ( material.flatShading ) {

			// if we're rendering a flat shaded object then use the face normals - the face normal
			// is provided based on the side the ray hits the mesh so flip it to align with the
			// interpolated vertex normals.
			normal = surfaceHit.faceNormal * surfaceHit.side;

		}

		vec3 baseNormal = normal;
		if ( material.normalMap != - 1 ) {

			vec4 tangentSample = textureSampleBarycoord(
				attributesArray,
				ATTR_TANGENT,
				surfaceHit.barycoord,
				surfaceHit.faceIndices.xyz
			);

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( tangentSample.xyz ) > 0.0 ) {

				vec3 tangent = normalize( tangentSample.xyz );
				vec3 bitangent = normalize( cross( normal, tangent ) * tangentSample.w );
				mat3 vTBN = mat3( tangent, bitangent, normal );

				vec3 uvPrime = material.normalMapTransform * vec3( uv, 1 );
				vec3 texNormal = texture2D( textures, vec3( uvPrime.xy, material.normalMap ) ).xyz * 2.0 - 1.0;
				texNormal.xy *= material.normalScale;
				normal = vTBN * texNormal;

			}

		}

		normal *= surfaceHit.side;

		// clearcoat
		float clearcoat = material.clearcoat;
		if ( material.clearcoatMap != - 1 ) {

			vec3 uvPrime = material.clearcoatMapTransform * vec3( uv, 1 );
			clearcoat *= texture2D( textures, vec3( uvPrime.xy, material.clearcoatMap ) ).r;

		}

		// clearcoatRoughness
		float clearcoatRoughness = material.clearcoatRoughness;
		if ( material.clearcoatRoughnessMap != - 1 ) {

			vec3 uvPrime = material.clearcoatRoughnessMapTransform * vec3( uv, 1 );
			clearcoatRoughness *= texture2D( textures, vec3( uvPrime.xy, material.clearcoatRoughnessMap ) ).g;

		}

		// clearcoatNormal
		vec3 clearcoatNormal = baseNormal;
		if ( material.clearcoatNormalMap != - 1 ) {

			vec4 tangentSample = textureSampleBarycoord(
				attributesArray,
				ATTR_TANGENT,
				surfaceHit.barycoord,
				surfaceHit.faceIndices.xyz
			);

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( tangentSample.xyz ) > 0.0 ) {

				vec3 tangent = normalize( tangentSample.xyz );
				vec3 bitangent = normalize( cross( clearcoatNormal, tangent ) * tangentSample.w );
				mat3 vTBN = mat3( tangent, bitangent, clearcoatNormal );

				vec3 uvPrime = material.clearcoatNormalMapTransform * vec3( uv, 1 );
				vec3 texNormal = texture2D( textures, vec3( uvPrime.xy, material.clearcoatNormalMap ) ).xyz * 2.0 - 1.0;
				texNormal.xy *= material.clearcoatNormalScale;
				clearcoatNormal = vTBN * texNormal;

			}

		}

		clearcoatNormal *= surfaceHit.side;

		// sheenColor
		vec3 sheenColor = material.sheenColor;
		if ( material.sheenColorMap != - 1 ) {

			vec3 uvPrime = material.sheenColorMapTransform * vec3( uv, 1 );
			sheenColor *= texture2D( textures, vec3( uvPrime.xy, material.sheenColorMap ) ).rgb;

		}

		// sheenRoughness
		float sheenRoughness = material.sheenRoughness;
		if ( material.sheenRoughnessMap != - 1 ) {

			vec3 uvPrime = material.sheenRoughnessMapTransform * vec3( uv, 1 );
			sheenRoughness *= texture2D( textures, vec3( uvPrime.xy, material.sheenRoughnessMap ) ).a;

		}

		// iridescence
		float iridescence = material.iridescence;
		if ( material.iridescenceMap != - 1 ) {

			vec3 uvPrime = material.iridescenceMapTransform * vec3( uv, 1 );
			iridescence *= texture2D( textures, vec3( uvPrime.xy, material.iridescenceMap ) ).r;

		}

		// iridescence thickness
		float iridescenceThickness = material.iridescenceThicknessMaximum;
		if ( material.iridescenceThicknessMap != - 1 ) {

			vec3 uvPrime = material.iridescenceThicknessMapTransform * vec3( uv, 1 );
			float iridescenceThicknessSampled = texture2D( textures, vec3( uvPrime.xy, material.iridescenceThicknessMap ) ).g;
			iridescenceThickness = mix( material.iridescenceThicknessMinimum, material.iridescenceThicknessMaximum, iridescenceThicknessSampled );

		}

		iridescence = iridescenceThickness == 0.0 ? 0.0 : iridescence;

		// specular color
		vec3 specularColor = material.specularColor;
		if ( material.specularColorMap != - 1 ) {

			vec3 uvPrime = material.specularColorMapTransform * vec3( uv, 1 );
			specularColor *= texture2D( textures, vec3( uvPrime.xy, material.specularColorMap ) ).rgb;

		}

		// specular intensity
		float specularIntensity = material.specularIntensity;
		if ( material.specularIntensityMap != - 1 ) {

			vec3 uvPrime = material.specularIntensityMapTransform * vec3( uv, 1 );
			specularIntensity *= texture2D( textures, vec3( uvPrime.xy, material.specularIntensityMap ) ).a;

		}

		surf.volumeParticle = false;

		surf.faceNormal = surfaceHit.faceNormal;
		surf.normal = normal;

		surf.metalness = metalness;
		surf.color = albedo.rgb;
		surf.emission = emission;

		surf.ior = material.ior;
		surf.transmission = transmission;
		surf.thinFilm = material.thinFilm;
		surf.attenuationColor = material.attenuationColor;
		surf.attenuationDistance = material.attenuationDistance;

		surf.clearcoatNormal = clearcoatNormal;
		surf.clearcoat = clearcoat;

		surf.sheen = material.sheen;
		surf.sheenColor = sheenColor;

		surf.iridescence = iridescence;
		surf.iridescenceIor = material.iridescenceIor;
		surf.iridescenceThickness = iridescenceThickness;

		surf.specularColor = specularColor;
		surf.specularIntensity = specularIntensity;

		// apply perceptual roughness factor from gltf. sheen perceptual roughness is
		// applied by its brdf function
		// https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#microfacet-surfaces
		surf.roughness = roughness * roughness;
		surf.clearcoatRoughness = clearcoatRoughness * clearcoatRoughness;
		surf.sheenRoughness = sheenRoughness;

		// frontFace is used to determine transmissive properties and PDF. If no transmission is used
		// then we can just always assume this is a front face.
		surf.frontFace = surfaceHit.side == 1.0 || transmission == 0.0;
		surf.eta = material.thinFilm || surf.frontFace ? 1.0 / material.ior : material.ior;
		surf.f0 = iorRatioToF0( surf.eta );

		// Compute the filtered roughness value to use during specular reflection computations.
		// The accumulated roughness value is scaled by a user setting and a "magic value" of 5.0.
		// If we're exiting something transmissive then scale the factor down significantly so we can retain
		// sharp internal reflections
		surf.filteredRoughness = applyFilteredGlossy( surf.roughness, accumulatedRoughness );
		surf.filteredClearcoatRoughness = applyFilteredGlossy( surf.clearcoatRoughness, accumulatedRoughness );

		// get the normal frames
		surf.normalBasis = getBasisFromNormal( surf.normal );
		surf.normalInvBasis = inverse( surf.normalBasis );

		surf.clearcoatBasis = getBasisFromNormal( surf.clearcoatNormal );
		surf.clearcoatInvBasis = inverse( surf.clearcoatBasis );

		return HIT_SURFACE;

	}
`;var Cs=`

	struct Ray {

		vec3 origin;
		vec3 direction;

	};

	struct SurfaceHit {

		uvec4 faceIndices;
		vec3 barycoord;
		vec3 faceNormal;
		float side;
		float dist;

	};

	struct RenderState {

		bool firstRay;
		bool transmissiveRay;
		bool isShadowRay;
		float accumulatedRoughness;
		int transmissiveTraversals;
		int traversals;
		uint depth;
		vec3 throughputColor;
		Material fogMaterial;

	};

	RenderState initRenderState() {

		RenderState result;
		result.firstRay = true;
		result.transmissiveRay = true;
		result.isShadowRay = false;
		result.accumulatedRoughness = 0.0;
		result.transmissiveTraversals = 0;
		result.traversals = 0;
		result.throughputColor = vec3( 1.0 );
		result.depth = 0u;
		result.fogMaterial.fogVolume = false;
		return result;

	}

`;var Ds=`

	#define NO_HIT 0
	#define SURFACE_HIT 1
	#define LIGHT_HIT 2
	#define FOG_HIT 3

	// Passing the global variable 'lights' into this function caused shader program errors.
	// So global variables like 'lights' and 'bvh' were moved out of the function parameters.
	// For more information, refer to: https://github.com/gkjohnson/three-gpu-pathtracer/pull/457
	int traceScene(
		Ray ray, Material fogMaterial, inout SurfaceHit surfaceHit
	) {

		int result = NO_HIT;
		bool hit = bvhIntersectFirstHit( bvh, ray.origin, ray.direction, surfaceHit.faceIndices, surfaceHit.faceNormal, surfaceHit.barycoord, surfaceHit.side, surfaceHit.dist );

		#if FEATURE_FOG

		if ( fogMaterial.fogVolume ) {

			// offset the distance so we don't run into issues with particles on the same surface
			// as other objects
			float particleDist = intersectFogVolume( fogMaterial, rand( 1 ) );
			if ( particleDist + RAY_OFFSET < surfaceHit.dist ) {

				surfaceHit.side = 1.0;
				surfaceHit.faceNormal = normalize( - ray.direction );
				surfaceHit.dist = particleDist;
				return FOG_HIT;

			}

		}

		#endif

		if ( hit ) {

			result = SURFACE_HIT;

		}

		return result;

	}

`;var pr=class extends ue{onBeforeRender(){this.setDefine("FEATURE_DOF",this.physicalCamera.bokehSize===0?0:1),this.setDefine("FEATURE_BACKGROUND_MAP",this.backgroundMap?1:0),this.setDefine("FEATURE_FOG",this.materials.features.isUsed("FOG")?1:0)}constructor(e){super({transparent:!0,depthWrite:!1,defines:{FEATURE_MIS:1,FEATURE_RUSSIAN_ROULETTE:1,FEATURE_DOF:1,FEATURE_BACKGROUND_MAP:0,FEATURE_FOG:1,RANDOM_TYPE:2,CAMERA_TYPE:0,DEBUG_MODE:0,ATTR_NORMAL:0,ATTR_TANGENT:1,ATTR_UV:2,ATTR_COLOR:3},uniforms:{resolution:{value:new Lc},opacity:{value:1},bounces:{value:10},transmissiveBounces:{value:10},filterGlossyFactor:{value:0},physicalCamera:{value:new er},cameraWorldMatrix:{value:new dr},invProjectionMatrix:{value:new dr},bvh:{value:new zt},attributesArray:{value:new sr},materialIndexAttribute:{value:new Oe},materials:{value:new ar},textures:{value:new at().texture},lights:{value:new ir},iesProfiles:{value:new at(360,180,{type:Ec,wrapS:Bs,wrapT:Bs}).texture},environmentIntensity:{value:1},environmentRotation:{value:new dr},envMapInfo:{value:new rr},backgroundBlur:{value:0},backgroundMap:{value:null},backgroundAlpha:{value:1},backgroundIntensity:{value:1},backgroundRotation:{value:new dr},seed:{value:0},sobolTexture:{value:null},stratifiedTexture:{value:new ur},stratifiedOffsetTexture:{value:new mr(64,1)}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vec4 mvPosition = vec4( position, 1.0 );
					mvPosition = modelViewMatrix * mvPosition;
					gl_Position = projectionMatrix * mvPosition;

					vUv = uv;

				}

			`,fragmentShader:`
				#define RAY_OFFSET 1e-4
				#define INFINITY 1e20

				precision highp isampler2D;
				precision highp usampler2D;
				precision highp sampler2DArray;
				vec4 envMapTexelToLinear( vec4 a ) { return a; }
				#include <common>

				// bvh intersection
				${ve.common_functions}
				${ve.bvh_struct_definitions}
				${ve.bvh_ray_functions}

				// uniform structs
				${cs}
				${us}
				${ls}
				${fs}
				${ms}

				// random
				#if RANDOM_TYPE == 2 	// Stratified List

					${bs}

				#elif RANDOM_TYPE == 1 	// Sobol

					${ui}
					${Kt}
					${ko}

					#define rand(v) sobol(v)
					#define rand2(v) sobol2(v)
					#define rand3(v) sobol3(v)
					#define rand4(v) sobol4(v)

				#else 					// PCG

				${ui}

					// Using the sobol functions seems to break the the compiler on MacOS
					// - specifically the "sobolReverseBits" function.
					uint sobolPixelIndex = 0u;
					uint sobolPathIndex = 0u;
					uint sobolBounceIndex = 0u;

					#define rand(v) pcgRand()
					#define rand2(v) pcgRand2()
					#define rand3(v) pcgRand3()
					#define rand4(v) pcgRand4()

				#endif

				// common
				${ys}
				${gs}
				${hr}
				${vs}
				${xs}

				// environment
				uniform EquirectHdrInfo envMapInfo;
				uniform mat4 environmentRotation;
				uniform float environmentIntensity;

				// lighting
				uniform sampler2DArray iesProfiles;
				uniform LightsInfo lights;

				// background
				uniform float backgroundBlur;
				uniform float backgroundAlpha;
				#if FEATURE_BACKGROUND_MAP

				uniform sampler2D backgroundMap;
				uniform mat4 backgroundRotation;
				uniform float backgroundIntensity;

				#endif

				// camera
				uniform mat4 cameraWorldMatrix;
				uniform mat4 invProjectionMatrix;
				#if FEATURE_DOF

				uniform PhysicalCamera physicalCamera;

				#endif

				// geometry
				uniform sampler2DArray attributesArray;
				uniform usampler2D materialIndexAttribute;
				uniform sampler2D materials;
				uniform sampler2DArray textures;
				uniform BVH bvh;

				// path tracer
				uniform int bounces;
				uniform int transmissiveBounces;
				uniform float filterGlossyFactor;
				uniform int seed;

				// image
				uniform vec2 resolution;
				uniform float opacity;

				varying vec2 vUv;

				// globals
				mat3 envRotation3x3;
				mat3 invEnvRotation3x3;
				float lightsDenom;

				// sampling
				${ps}
				${hs}
				${ds}

				${Is}
				${_s}
				${As}
				${Ss}
				${ws}
				${Ts}

				float applyFilteredGlossy( float roughness, float accumulatedRoughness ) {

					return clamp(
						max(
							roughness,
							accumulatedRoughness * filterGlossyFactor * 5.0 ),
						0.0,
						1.0
					);

				}

				vec3 sampleBackground( vec3 direction, vec2 uv ) {

					vec3 sampleDir = sampleHemisphere( direction, uv ) * 0.5 * backgroundBlur;

					#if FEATURE_BACKGROUND_MAP

					sampleDir = normalize( mat3( backgroundRotation ) * direction + sampleDir );
					return backgroundIntensity * sampleEquirectColor( backgroundMap, sampleDir );

					#else

					sampleDir = normalize( envRotation3x3 * direction + sampleDir );
					return environmentIntensity * sampleEquirectColor( envMapInfo.map, sampleDir );

					#endif

				}

				${Cs}
				${Fs}
				${Ds}
				${Rs}
				${Ms}
				${Ps}

				void main() {

					// init
					rng_initialize( gl_FragCoord.xy, seed );
					sobolPixelIndex = ( uint( gl_FragCoord.x ) << 16 ) | uint( gl_FragCoord.y );
					sobolPathIndex = uint( seed );

					// get camera ray
					Ray ray = getCameraRay();

					// inverse environment rotation
					envRotation3x3 = mat3( environmentRotation );
					invEnvRotation3x3 = inverse( envRotation3x3 );
					lightsDenom =
						( environmentIntensity == 0.0 || envMapInfo.totalSum == 0.0 ) && lights.count != 0u ?
							float( lights.count ) :
							float( lights.count + 1u );

					// final color
					gl_FragColor = vec4( 0, 0, 0, 1 );

					// surface results
					SurfaceHit surfaceHit;
					ScatterRecord scatterRec;

					// path tracing state
					RenderState state = initRenderState();
					state.transmissiveTraversals = transmissiveBounces;
					#if FEATURE_FOG

					state.fogMaterial.fogVolume = bvhIntersectFogVolumeHit(
						ray.origin, - ray.direction,
						materialIndexAttribute, materials,
						state.fogMaterial
					);

					#endif

					for ( int i = 0; i < bounces; i ++ ) {

						sobolBounceIndex ++;

						state.depth ++;
						state.traversals = bounces - i;
						state.firstRay = i == 0 && state.transmissiveTraversals == transmissiveBounces;

						int hitType = traceScene( ray, state.fogMaterial, surfaceHit );

						// check if we intersect any lights and accumulate the light contribution
						// TODO: we can add support for light surface rendering in the else condition if we
						// add the ability to toggle visibility of the the light
						if ( ! state.firstRay && ! state.transmissiveRay ) {

							LightRecord lightRec;
							float lightDist = hitType == NO_HIT ? INFINITY : surfaceHit.dist;
							for ( uint i = 0u; i < lights.count; i ++ ) {

								if (
									intersectLightAtIndex( lights.tex, ray.origin, ray.direction, i, lightRec ) &&
									lightRec.dist < lightDist
								) {

									#if FEATURE_MIS

									// weight the contribution
									// NOTE: Only area lights are supported for forward sampling and can be hit
									float misWeight = misHeuristic( scatterRec.pdf, lightRec.pdf / lightsDenom );
									gl_FragColor.rgb += lightRec.emission * state.throughputColor * misWeight;

									#else

									gl_FragColor.rgb += lightRec.emission * state.throughputColor;

									#endif

								}

							}

						}

						if ( hitType == NO_HIT ) {

							if ( state.firstRay || state.transmissiveRay ) {

								gl_FragColor.rgb += sampleBackground( ray.direction, rand2( 2 ) ) * state.throughputColor;
								gl_FragColor.a = backgroundAlpha;

							} else {

								#if FEATURE_MIS

								// get the PDF of the hit envmap point
								vec3 envColor;
								float envPdf = sampleEquirect( envRotation3x3 * ray.direction, envColor );
								envPdf /= lightsDenom;

								// and weight the contribution
								float misWeight = misHeuristic( scatterRec.pdf, envPdf );
								gl_FragColor.rgb += environmentIntensity * envColor * state.throughputColor * misWeight;

								#else

								gl_FragColor.rgb +=
									environmentIntensity *
									sampleEquirectColor( envMapInfo.map, envRotation3x3 * ray.direction ) *
									state.throughputColor;

								#endif

							}
							break;

						}

						uint materialIndex = uTexelFetch1D( materialIndexAttribute, surfaceHit.faceIndices.x ).r;
						Material material = readMaterialInfo( materials, materialIndex );

						#if FEATURE_FOG

						if ( hitType == FOG_HIT ) {

							material = state.fogMaterial;
							state.accumulatedRoughness += 0.2;

						} else if ( material.fogVolume ) {

							state.fogMaterial = material;
							state.fogMaterial.fogVolume = surfaceHit.side == 1.0;

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );

							i -= sign( state.transmissiveTraversals );
							state.transmissiveTraversals -= sign( state.transmissiveTraversals );
							continue;

						}

						#endif

						// early out if this is a matte material
						if ( material.matte && state.firstRay ) {

							gl_FragColor = vec4( 0.0 );
							break;

						}

						// if we've determined that this is a shadow ray and we've hit an item with no shadow casting
						// then skip it
						if ( ! material.castShadow && state.isShadowRay ) {

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );
							continue;

						}

						SurfaceRecord surf;
						if (
							getSurfaceRecord(
								material, surfaceHit, attributesArray, state.accumulatedRoughness,
								surf
							) == SKIP_SURFACE
						) {

							// only allow a limited number of transparency discards otherwise we could
							// crash the context with too long a loop.
							i -= sign( state.transmissiveTraversals );
							state.transmissiveTraversals -= sign( state.transmissiveTraversals );

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );
							continue;

						}

						scatterRec = bsdfSample( - ray.direction, surf );
						state.isShadowRay = scatterRec.specularPdf < rand( 4 );

						bool isBelowSurface = ! surf.volumeParticle && dot( scatterRec.direction, surf.faceNormal ) < 0.0;
						vec3 hitPoint = stepRayOrigin( ray.origin, ray.direction, isBelowSurface ? - surf.faceNormal : surf.faceNormal, surfaceHit.dist );

						// next event estimation
						#if FEATURE_MIS

						gl_FragColor.rgb += directLightContribution( - ray.direction, surf, state, hitPoint );

						#endif

						// accumulate a roughness value to offset diffuse, specular, diffuse rays that have high contribution
						// to a single pixel resulting in fireflies
						// TODO: handle transmissive surfaces
						if ( ! surf.volumeParticle && ! isBelowSurface ) {

							// determine if this is a rough normal or not by checking how far off straight up it is
							vec3 halfVector = normalize( - ray.direction + scatterRec.direction );
							state.accumulatedRoughness += max(
								sin( acosApprox( dot( halfVector, surf.normal ) ) ),
								sin( acosApprox( dot( halfVector, surf.clearcoatNormal ) ) )
							);

							state.transmissiveRay = false;

						}

						// accumulate emissive color
						gl_FragColor.rgb += ( surf.emission * state.throughputColor );

						// skip the sample if our PDF or ray is impossible
						if ( scatterRec.pdf <= 0.0 || ! isDirectionValid( scatterRec.direction, surf.normal, surf.faceNormal ) ) {

							break;

						}

						// if we're bouncing around the inside a transmissive material then decrement
						// perform this separate from a bounce
						bool isTransmissiveRay = ! surf.volumeParticle && dot( scatterRec.direction, surf.faceNormal * surfaceHit.side ) < 0.0;
						if ( ( isTransmissiveRay || isBelowSurface ) && state.transmissiveTraversals > 0 ) {

							state.transmissiveTraversals --;
							i --;

						}

						//

						// handle throughput color transformation
						// attenuate the throughput color by the medium color
						if ( ! surf.frontFace ) {

							state.throughputColor *= transmissionAttenuation( surfaceHit.dist, surf.attenuationColor, surf.attenuationDistance );

						}

						#if FEATURE_RUSSIAN_ROULETTE

						// russian roulette path termination
						// https://www.arnoldrenderer.com/research/physically_based_shader_design_in_arnold.pdf
						uint minBounces = 3u;
						float depthProb = float( state.depth < minBounces );

						float rrProb = luminance( state.throughputColor * scatterRec.color / scatterRec.pdf );
						rrProb /= luminance( state.throughputColor );
						rrProb = sqrt( rrProb );
						rrProb = max( rrProb, depthProb );
						rrProb = min( rrProb, 1.0 );
						if ( rand( 8 ) > rrProb ) {

							break;

						}

						// perform sample clamping here to avoid bright pixels
						state.throughputColor *= min( 1.0 / rrProb, 20.0 );

						#endif

						// adjust the throughput and discard and exit if we find discard the sample if there are any NaNs
						state.throughputColor *= scatterRec.color / scatterRec.pdf;
						if ( any( isnan( state.throughputColor ) ) || any( isinf( state.throughputColor ) ) ) {

							break;

						}

						//

						// prepare for next ray
						ray.direction = scatterRec.direction;
						ray.origin = hitPoint;

					}

					gl_FragColor.a *= opacity;

					#if DEBUG_MODE == 1

					// output the number of rays checked in the path and number of
					// transmissive rays encountered.
					gl_FragColor.rgb = vec3(
						float( state.depth ),
						transmissiveBounces - state.transmissiveTraversals,
						0.0
					);
					gl_FragColor.a = 1.0;

					#endif

				}

			`}),this.setValues(e)}};function*Hc(){let{_renderer:o,_fsQuad:e,_blendQuad:t,_primaryTarget:r,_blendTargets:s,_sobolTarget:n,_subframe:i,alpha:c,material:l}=this,m=new di,f=new di,u=t.material,[a,d]=s;for(;;){c?(u.opacity=this._opacityFactor/(this.samples+1),l.blending=kc,l.opacity=1):(l.opacity=this._opacityFactor/(this.samples+1),l.blending=zc);let[v,y,h,p]=i,g=r.width,x=r.height;l.resolution.set(g*h,x*p),l.sobolTexture=n.texture,l.stratifiedTexture.init(20,l.bounces+l.transmissiveBounces+5),l.stratifiedTexture.next(),l.seed++;let T=this.tiles.x||1,b=this.tiles.y||1,w=T*b,_=Math.ceil(g*h),S=Math.ceil(x*p),A=Math.floor(v*g),R=Math.floor(y*x),F=Math.ceil(_/T),I=Math.ceil(S/b);for(let M=0;M<b;M++)for(let P=0;P<T;P++){let C=o.getRenderTarget(),N=o.autoClear,K=o.getScissorTest();o.getScissor(m),o.getViewport(f);let ee=P,re=M;if(!this.stableTiles){let br=this._currentTile%(T*b);ee=br%T,re=~~(br/T),this._currentTile=br+1}let vi=b-re-1;r.scissor.set(A+ee*F,R+vi*I,Math.min(F,_-ee*F),Math.min(I,S-vi*I)),r.viewport.set(A,R,_,S),o.setRenderTarget(r),o.setScissorTest(!0),o.autoClear=!1,e.render(o),o.setViewport(f),o.setScissor(m),o.setScissorTest(K),o.setRenderTarget(C),o.autoClear=N,c&&(u.target1=a.texture,u.target2=r.texture,o.setRenderTarget(d),t.render(o),o.setRenderTarget(C)),this.samples+=1/w,P===T-1&&M===b-1&&(this.samples=Math.round(this.samples)),yield}[a,d]=[d,a]}}var Ls=new Nc,lt=class{get material(){return this._fsQuad.material}set material(e){this._fsQuad.material.removeEventListener("recompilation",this._compileFunction),e.addEventListener("recompilation",this._compileFunction),this._fsQuad.material=e}get target(){return this._alpha?this._blendTargets[1]:this._primaryTarget}set alpha(e){this._alpha!==e&&(e||(this._blendTargets[0].dispose(),this._blendTargets[1].dispose()),this._alpha=e,this.reset())}get alpha(){return this._alpha}get isCompiling(){return!!this._compilePromise}constructor(e){this.camera=null,this.tiles=new Oc(3,3),this.stableNoise=!1,this.stableTiles=!0,this.samples=0,this._subframe=new di(0,0,1,1),this._opacityFactor=1,this._renderer=e,this._alpha=!1,this._fsQuad=new Es(new pr),this._blendQuad=new Es(new Yt),this._task=null,this._currentTile=0,this._compilePromise=null,this._sobolTarget=new Zt().generate(e),this._primaryTarget=new hi(1,1,{format:fi,type:mi,magFilter:Ve,minFilter:Ve}),this._blendTargets=[new hi(1,1,{format:fi,type:mi,magFilter:Ve,minFilter:Ve}),new hi(1,1,{format:fi,type:mi,magFilter:Ve,minFilter:Ve})],this._compileFunction=()=>{let t=this.compileMaterial(this._fsQuad._mesh);t.then(()=>{this._compilePromise===t&&(this._compilePromise=null)}),this._compilePromise=t},this.material.addEventListener("recompilation",this._compileFunction)}compileMaterial(){return this._renderer.compileAsync(this._fsQuad._mesh)}setCamera(e){let{material:t}=this;t.cameraWorldMatrix.copy(e.matrixWorld),t.invProjectionMatrix.copy(e.projectionMatrixInverse),t.physicalCamera.updateFrom(e);let r=0;e.projectionMatrix.elements[15]>0&&(r=1),e.isEquirectCamera&&(r=2),t.setDefine("CAMERA_TYPE",r),this.camera=e}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t),!(this._primaryTarget.width===e&&this._primaryTarget.height===t)&&(this._primaryTarget.setSize(e,t),this._blendTargets[0].setSize(e,t),this._blendTargets[1].setSize(e,t),this.reset())}getSize(e){e.x=this._primaryTarget.width,e.y=this._primaryTarget.height}dispose(){this._primaryTarget.dispose(),this._blendTargets[0].dispose(),this._blendTargets[1].dispose(),this._sobolTarget.dispose(),this._fsQuad.dispose(),this._blendQuad.dispose(),this._task=null}reset(){let{_renderer:e,_primaryTarget:t,_blendTargets:r}=this,s=e.getRenderTarget(),n=e.getClearAlpha();e.getClearColor(Ls),e.setRenderTarget(t),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(r[0]),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(r[1]),e.setClearColor(0,0),e.clearColor(),e.setClearColor(Ls,n),e.setRenderTarget(s),this.samples=0,this._task=null,this.material.stratifiedTexture.stableNoise=this.stableNoise,this.stableNoise&&(this.material.seed=0,this.material.stratifiedTexture.reset())}update(){this.material.onBeforeRender(),!this.isCompiling&&(this._task||(this._task=Hc.call(this)),this._task.next())}};import{FullScreenQuad as hl}from"three/examples/jsm/postprocessing/Pass.js";import{Color as zs,Vector3 as Xc}from"three";import{ClampToEdgeWrapping as Uc,Color as Wc,DataTexture as Vc,EquirectangularReflectionMapping as Gc,LinearFilter as Ns,RepeatWrapping as qc,RGBAFormat as $c,Spherical as jc,Vector2 as ks,FloatType as Yc}from"three";var _e=new ks,Os=new ks,gr=new jc,vr=new Wc,xr=class extends Vc{constructor(e=512,t=512){super(new Float32Array(e*t*4),e,t,$c,Yc,Gc,qc,Uc,Ns,Ns),this.generationCallback=null}update(){this.dispose(),this.needsUpdate=!0;let{data:e,width:t,height:r}=this.image;for(let s=0;s<t;s++)for(let n=0;n<r;n++){Os.set(t,r),_e.set(s/t,n/r),_e.x-=.5,_e.y=1-_e.y,gr.theta=_e.x*2*Math.PI,gr.phi=_e.y*Math.PI,gr.radius=1,this.generationCallback(gr,_e,Os,vr);let c=4*(n*t+s);e[c+0]=vr.r,e[c+1]=vr.g,e[c+2]=vr.b,e[c+3]=1}}copy(e){return super.copy(e),this.generationCallback=e.generationCallback,this}};var Hs=new Xc,ut=class extends xr{constructor(e=512){super(e,e),this.topColor=new zs().set(16777215),this.bottomColor=new zs().set(0),this.exponent=2,this.generationCallback=(t,r,s,n)=>{Hs.setFromSpherical(t);let i=Hs.y*.5+.5;n.lerpColors(this.bottomColor,this.topColor,i**this.exponent)}}copy(e){return super.copy(e),this.topColor.copy(e.topColor),this.bottomColor.copy(e.bottomColor),this}};import{ShaderMaterial as Qc}from"three";var yr=class extends Qc{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}constructor(e){super({uniforms:{map:{value:null},opacity:{value:1}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`
				uniform sampler2D map;
				uniform float opacity;
				varying vec2 vUv;

				vec4 clampedTexelFatch( sampler2D map, ivec2 px, int lod ) {

					vec4 res = texelFetch( map, ivec2( px.x, px.y ), 0 );

					#if defined( TONE_MAPPING )

					res.xyz = toneMapping( res.xyz );

					#endif

			  		return linearToOutputTexel( res );

				}

				void main() {

					vec2 size = vec2( textureSize( map, 0 ) );
					vec2 pxUv = vUv * size;
					vec2 pxCurr = floor( pxUv );
					vec2 pxFrac = fract( pxUv ) - 0.5;
					vec2 pxOffset;
					pxOffset.x = pxFrac.x > 0.0 ? 1.0 : - 1.0;
					pxOffset.y = pxFrac.y > 0.0 ? 1.0 : - 1.0;

					vec2 pxNext = clamp( pxOffset + pxCurr, vec2( 0.0 ), size - 1.0 );
					vec2 alpha = abs( pxFrac );

					vec4 p1 = mix(
						clampedTexelFatch( map, ivec2( pxCurr.x, pxCurr.y ), 0 ),
						clampedTexelFatch( map, ivec2( pxNext.x, pxCurr.y ), 0 ),
						alpha.x
					);

					vec4 p2 = mix(
						clampedTexelFatch( map, ivec2( pxCurr.x, pxNext.y ), 0 ),
						clampedTexelFatch( map, ivec2( pxNext.x, pxNext.y ), 0 ),
						alpha.x
					);

					gl_FragColor = mix( p1, p2, alpha.y );
					gl_FragColor.a *= opacity;
					#include <premultiplied_alpha_fragment>

				}
			`}),this.setValues(e)}};import{DataTexture as Kc,DataUtils as Zc,EquirectangularReflectionMapping as Jc,FloatType as el,HalfFloatType as tl,LinearFilter as rl,LinearMipMapLinearFilter as il,RGBAFormat as ol,RepeatWrapping as Us,ShaderMaterial as sl,WebGLRenderTarget as nl}from"three";import{FullScreenQuad as al}from"three/examples/jsm/postprocessing/Pass.js";var pi=class extends sl{constructor(){super({uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`
				#define ENVMAP_TYPE_CUBE_UV

				uniform samplerCube envMap;
				uniform float flipEnvMap;
				varying vec2 vUv;

				#include <common>
				#include <cube_uv_reflection_fragment>

				${hr}

				void main() {

					vec3 rayDirection = equirectUvToDirection( vUv );
					rayDirection.x *= flipEnvMap;
					gl_FragColor = textureCube( envMap, rayDirection );

				}`}),this.depthWrite=!1,this.depthTest=!1}},ft=class{constructor(e){this._renderer=e,this._quad=new al(new pi)}generate(e,t=null,r=null){if(!e.isCubeTexture)throw new Error("CubeToEquirectMaterial: Source can only be cube textures.");let s=e.images[0],n=this._renderer,i=this._quad;t===null&&(t=4*s.height),r===null&&(r=2*s.height);let c=new nl(t,r,{type:el,colorSpace:s.colorSpace}),l=s.height,m=Math.log2(l)-2,f=1/l,u=1/(3*Math.max(Math.pow(2,m),112));i.material.defines.CUBEUV_MAX_MIP=`${m}.0`,i.material.defines.CUBEUV_TEXEL_WIDTH=u,i.material.defines.CUBEUV_TEXEL_HEIGHT=f,i.material.uniforms.envMap.value=e,i.material.uniforms.flipEnvMap.value=e.isRenderTargetTexture?1:-1,i.material.needsUpdate=!0;let a=n.getRenderTarget(),d=n.autoClear;n.autoClear=!0,n.setRenderTarget(c),i.render(n),n.setRenderTarget(a),n.autoClear=d;let v=new Uint16Array(t*r*4),y=new Float32Array(t*r*4);n.readRenderTargetPixels(c,0,0,t,r,y),c.dispose();for(let p=0,g=y.length;p<g;p++)v[p]=Zc.toHalfFloat(y[p]);let h=new Kc(v,t,r,ol,tl);return h.minFilter=il,h.magFilter=rl,h.wrapS=Us,h.wrapT=Us,h.mapping=Jc,h.needsUpdate=!0,h}dispose(){this._quad.dispose()}};function dl(o){return o.extensions.get("EXT_float_blend")}var Ge=new Vs,gi=class{get multipleImportanceSampling(){return!!this._pathTracer.material.defines.FEATURE_MIS}set multipleImportanceSampling(e){this._pathTracer.material.setDefine("FEATURE_MIS",e?1:0)}get transmissiveBounces(){return this._pathTracer.material.transmissiveBounces}set transmissiveBounces(e){this._pathTracer.material.transmissiveBounces=e}get bounces(){return this._pathTracer.material.bounces}set bounces(e){this._pathTracer.material.bounces=e}get filterGlossyFactor(){return this._pathTracer.material.filterGlossyFactor}set filterGlossyFactor(e){this._pathTracer.material.filterGlossyFactor=e}get samples(){return this._pathTracer.samples}get target(){return this._pathTracer.target}get tiles(){return this._pathTracer.tiles}get stableNoise(){return this._pathTracer.stableNoise}set stableNoise(e){this._pathTracer.stableNoise=e}get isCompiling(){return!!this._pathTracer.isCompiling}constructor(e){this._renderer=e,this._generator=new jt,this._pathTracer=new lt(e),this._queueReset=!1,this._clock=new ul,this._compilePromise=null,this._lowResPathTracer=new lt(e),this._lowResPathTracer.tiles.set(1,1),this._quad=new hl(new yr({map:null,transparent:!0,blending:Ws,premultipliedAlpha:e.getContextAttributes().premultipliedAlpha})),this._materials=null,this._previousEnvironment=null,this._previousBackground=null,this._internalBackground=null,this.renderDelay=100,this.minSamples=5,this.fadeDuration=500,this.enablePathTracing=!0,this.pausePathTracing=!1,this.dynamicLowRes=!1,this.lowResScale=.25,this.renderScale=1,this.synchronizeRenderSize=!0,this.rasterizeScene=!0,this.renderToCanvas=!0,this.textureSize=new Vs(1024,1024),this.rasterizeSceneCallback=(t,r)=>{this._renderer.render(t,r)},this.renderToCanvasCallback=(t,r,s)=>{let n=r.autoClear;r.autoClear=!1,s.render(r),r.autoClear=n},this.setScene(new ll,new cl)}setBVHWorker(e){this._generator.setBVHWorker(e)}setScene(e,t,r={}){e.updateMatrixWorld(!0),t.updateMatrixWorld();let s=this._generator;if(s.setObjects(e),this._buildAsync)return s.generateAsync(r.onProgress).then(n=>this._updateFromResults(e,t,n));{let n=s.generate();return this._updateFromResults(e,t,n)}}setSceneAsync(...e){this._buildAsync=!0;let t=this.setScene(...e);return this._buildAsync=!1,t}setCamera(e){this.camera=e,this.updateCamera()}updateCamera(){let e=this.camera;e.updateMatrixWorld(),this._pathTracer.setCamera(e),this._lowResPathTracer.setCamera(e),this.reset()}updateMaterials(){let e=this._pathTracer.material,t=this._renderer,r=this._materials,s=this.textureSize,n=Yo(r);e.textures.setTextures(t,n,s.x,s.y),e.materials.updateFrom(r,n),this.reset()}updateLights(){let e=this.scene,t=this._renderer,r=this._pathTracer.material,s=Xo(e),n=jo(s);r.lights.updateFrom(s,n),r.iesProfiles.setTextures(t,n),this.reset()}updateEnvironment(){let e=this.scene,t=this._pathTracer.material;if(this._internalBackground&&(this._internalBackground.dispose(),this._internalBackground=null),t.backgroundBlur=e.backgroundBlurriness,t.backgroundIntensity=e.backgroundIntensity??1,t.backgroundRotation.makeRotationFromEuler(e.backgroundRotation).invert(),e.background===null)t.backgroundMap=null,t.backgroundAlpha=0;else if(e.background.isColor){this._colorBackground=this._colorBackground||new ut(16);let r=this._colorBackground;r.topColor.equals(e.background)||(r.topColor.set(e.background),r.bottomColor.set(e.background),r.update()),t.backgroundMap=r,t.backgroundAlpha=1}else if(e.background.isCubeTexture){if(e.background!==this._previousBackground){let r=new ft(this._renderer).generate(e.background);this._internalBackground=r,t.backgroundMap=r,t.backgroundAlpha=1}}else t.backgroundMap=e.background,t.backgroundAlpha=1;if(t.environmentIntensity=e.environmentIntensity??1,t.environmentRotation.makeRotationFromEuler(e.environmentRotation).invert(),this._previousEnvironment!==e.environment)if(e.environment!==null)if(e.environment.isCubeTexture){let r=new ft(this._renderer).generate(e.environment);t.envMapInfo.updateFrom(r)}else t.envMapInfo.updateFrom(e.environment);else t.environmentIntensity=0;this._previousEnvironment=e.environment,this._previousBackground=e.background,this.reset()}_updateFromResults(e,t,r){let{materials:s,geometry:n,bvh:i,bvhChanged:c}=r;this._materials=s;let m=this._pathTracer.material;return c&&(m.bvh.updateFrom(i),m.attributesArray.updateFrom(n.attributes.normal,n.attributes.tangent,n.attributes.uv,n.attributes.color),m.materialIndexAttribute.updateFrom(n.attributes.materialIndex)),this._previousScene=e,this.scene=e,this.camera=t,this.updateCamera(),this.updateMaterials(),this.updateEnvironment(),this.updateLights(),r}renderSample(){let e=this._lowResPathTracer,t=this._pathTracer,r=this._renderer,s=this._clock,n=this._quad;this._updateScale(),this._queueReset&&(t.reset(),e.reset(),this._queueReset=!1,n.material.opacity=0,s.start());let i=s.getDelta()*1e3,c=s.getElapsedTime()*1e3;if(!this.pausePathTracing&&this.enablePathTracing&&this.renderDelay<=c&&!this.isCompiling&&t.update(),t.alpha=t.material.backgroundAlpha!==1||!dl(r),e.alpha=t.alpha,this.renderToCanvas){let l=this._renderer,m=this.minSamples;if(c>=this.renderDelay&&this.samples>=this.minSamples&&(this.fadeDuration!==0?n.material.opacity=Math.min(n.material.opacity+i/this.fadeDuration,1):n.material.opacity=1),!this.enablePathTracing||this.samples<m||n.material.opacity<1){if(this.dynamicLowRes&&!this.isCompiling){e.samples<1&&(e.material=t.material,e.update());let f=n.material.opacity;n.material.opacity=1-n.material.opacity,n.material.map=e.target.texture,n.render(l),n.material.opacity=f}(!this.dynamicLowRes&&this.rasterizeScene||this.dynamicLowRes&&this.isCompiling)&&this.rasterizeSceneCallback(this.scene,this.camera)}this.enablePathTracing&&n.material.opacity>0&&(n.material.opacity<1&&(n.material.blending=this.dynamicLowRes?ml:fl),n.material.map=t.target.texture,this.renderToCanvasCallback(t.target,l,n),n.material.blending=Ws)}}reset(){this._queueReset=!0,this._pathTracer.samples=0}dispose(){this._renderQuad.dispose(),this._renderQuad.material.dispose(),this._pathTracer.dispose()}_updateScale(){if(this.synchronizeRenderSize){this._renderer.getDrawingBufferSize(Ge);let e=Math.floor(this.renderScale*Ge.x),t=Math.floor(this.renderScale*Ge.y);if(this._pathTracer.getSize(Ge),Ge.x!==e||Ge.y!==t){let r=this.lowResScale;this._pathTracer.setSize(e,t),this._lowResPathTracer.setSize(Math.floor(e*r),Math.floor(t*r))}}}};export{ut as GradientEquirectTexture,gi as WebGLPathTracer,Vn as acceleratedRaycast,$n as computeBoundsTree,jn as disposeBoundsTree};
