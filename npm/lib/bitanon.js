(function dartProgram(){function copyProperties(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
b[q]=a[q]}}function mixinPropertiesHard(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
if(!b.hasOwnProperty(q)){b[q]=a[q]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var s=function(){}
s.prototype={p:{}}
var r=new s()
if(!(Object.getPrototypeOf(r)&&Object.getPrototypeOf(r).p===s.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var q=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(q))return true}}catch(p){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var s=Object.create(b.prototype)
copyProperties(a.prototype,s)
a.prototype=s}}function inheritMany(a,b){for(var s=0;s<b.length;s++){inherit(b[s],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){var r=d()
if(a[b]!==s){A.ug(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.k(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.mU(b)
return new s(c,this)}:function(){if(s===null)s=A.mU(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.mU(a).prototype
return s}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var s=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var r=staticTearOffGetter(s)
a[b]=r}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var s=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var r=instanceTearOffGetter(c,s)
a[b]=r}function setOrUpdateInterceptorsByTag(a){var s=v.interceptorsByTag
if(!s){v.interceptorsByTag=a
return}copyProperties(a,s)}function setOrUpdateLeafTags(a){var s=v.leafTags
if(!s){v.leafTags=a
return}copyProperties(a,s)}function updateTypes(a){var s=v.types
var r=s.length
s.push.apply(s,a)
return r}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var s=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},r=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:s(0,0,null,["$0"],0),_instance_1u:s(0,1,null,["$1"],0),_instance_2u:s(0,2,null,["$2"],0),_instance_0i:s(1,0,null,["$0"],0),_instance_1i:s(1,1,null,["$1"],0),_instance_2i:s(1,2,null,["$2"],0),_static_0:r(0,null,["$0"],0),_static_1:r(1,null,["$1"],0),_static_2:r(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
n_(a,b,c,d){return{i:a,p:b,e:c,x:d}},
lV(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.mX==null){A.u_()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.e(A.bA("Return interceptor for "+A.v(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.la
if(o==null)o=$.la=A.lU(n)
p=q[o]}if(p!=null)return p
p=A.u4(a)
if(p!=null)return p
if(typeof a=="function")return B.c6
s=Object.getPrototypeOf(a)
if(s==null)return B.aO
if(s===Object.prototype)return B.aO
if(typeof q=="function"){o=$.la
if(o==null)o=$.la=A.lU(n)
Object.defineProperty(q,o,{value:B.a1,enumerable:false,writable:true,configurable:true})
return B.a1}return B.a1},
ml(a,b){if(a<0||a>4294967295)throw A.e(A.aO(a,0,4294967295,"length",null))
return J.qk(new Array(a),b)},
k7(a,b){if(a<0)throw A.e(A.H("Length must be a non-negative integer: "+a,null))
return A.k(new Array(a),b.h("K<0>"))},
nD(a,b){if(a<0)throw A.e(A.H("Length must be a non-negative integer: "+a,null))
return A.k(new Array(a),b.h("K<0>"))},
qk(a,b){var s=A.k(a,b.h("K<0>"))
s.$flags=1
return s},
ql(a,b){var s=t.e8
return J.pA(s.a(a),s.a(b))},
nE(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
qn(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.nE(r))break;++b}return b},
qo(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.a(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.nE(q))break}return b},
cO(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.dG.prototype
return J.fM.prototype}if(typeof a=="string")return J.c4.prototype
if(a==null)return J.dH.prototype
if(typeof a=="boolean")return J.fL.prototype
if(Array.isArray(a))return J.K.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bI.prototype
if(typeof a=="symbol")return J.d_.prototype
if(typeof a=="bigint")return J.cZ.prototype
return a}if(a instanceof A.y)return a
return J.lV(a)},
bo(a){if(typeof a=="string")return J.c4.prototype
if(a==null)return a
if(Array.isArray(a))return J.K.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bI.prototype
if(typeof a=="symbol")return J.d_.prototype
if(typeof a=="bigint")return J.cZ.prototype
return a}if(a instanceof A.y)return a
return J.lV(a)},
aJ(a){if(a==null)return a
if(Array.isArray(a))return J.K.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bI.prototype
if(typeof a=="symbol")return J.d_.prototype
if(typeof a=="bigint")return J.cZ.prototype
return a}if(a instanceof A.y)return a
return J.lV(a)},
tW(a){if(typeof a=="number")return J.cX.prototype
if(typeof a=="string")return J.c4.prototype
if(a==null)return a
if(!(a instanceof A.y))return J.cz.prototype
return a},
p4(a){if(typeof a=="string")return J.c4.prototype
if(a==null)return a
if(!(a instanceof A.y))return J.cz.prototype
return a},
eU(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bI.prototype
if(typeof a=="symbol")return J.d_.prototype
if(typeof a=="bigint")return J.cZ.prototype
return a}if(a instanceof A.y)return a
return J.lV(a)},
a2(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.cO(a).ae(a,b)},
jk(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.u2(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.bo(a).j(a,b)},
n5(a,b,c){return J.aJ(a).t(a,b,c)},
n6(a,b){return J.aJ(a).l(a,b)},
dq(a,b){return J.aJ(a).S(a,b)},
n7(a,b){return J.p4(a).bX(a,b)},
n8(a){return J.eU(a).d4(a)},
r(a,b,c){return J.eU(a).bY(a,b,c)},
G(a,b,c){return J.eU(a).bZ(a,b,c)},
n9(a,b){return J.aJ(a).bk(a,b)},
pz(a){return J.aJ(a).bm(a)},
pA(a,b){return J.tW(a).ad(a,b)},
jl(a,b){return J.aJ(a).T(a,b)},
pB(a,b){return J.aJ(a).c3(a,b)},
na(a){return J.aJ(a).ga5(a)},
am(a){return J.cO(a).gR(a)},
nb(a){return J.bo(a).gJ(a)},
pC(a){return J.bo(a).gaa(a)},
aM(a){return J.aJ(a).gF(a)},
aq(a){return J.bo(a).gm(a)},
nc(a){return J.eU(a).gc6(a)},
pD(a){return J.cO(a).gZ(a)},
pE(a,b,c){return J.aJ(a).b9(a,b,c)},
pF(a,b){return J.bo(a).sm(a,b)},
pG(a,b,c,d,e){return J.aJ(a).a8(a,b,c,d,e)},
jm(a,b){return J.aJ(a).a3(a,b)},
pH(a,b){return J.p4(a).ck(a,b)},
nd(a,b){return J.aJ(a).a2(a,b)},
pI(a,b,c){return J.aJ(a).D(a,b,c)},
pJ(a,b){return J.aJ(a).di(a,b)},
pK(a){return J.aJ(a).bw(a)},
bF(a){return J.cO(a).p(a)},
fI:function fI(){},
fL:function fL(){},
dH:function dH(){},
dI:function dI(){},
c5:function c5(){},
h7:function h7(){},
cz:function cz(){},
bI:function bI(){},
cZ:function cZ(){},
d_:function d_(){},
K:function K(a){this.$ti=a},
fK:function fK(){},
k8:function k8(a){this.$ti=a},
cj:function cj(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cX:function cX(){},
dG:function dG(){},
fM:function fM(){},
c4:function c4(){}},A={mm:function mm(){},
du(a,b,c){if(t.O.b(a))return new A.eo(a,b.h("@<0>").I(c).h("eo<1,2>"))
return new A.cn(a,b.h("@<0>").I(c).h("cn<1,2>"))},
nH(a){return new A.dM("Field '"+a+"' has been assigned during initialization.")},
nI(a){return new A.dM("Field '"+a+"' has not been initialized.")},
aP(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
hw(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
dl(a,b,c){return a},
mZ(a){var s,r
for(s=$.b0.length,r=0;r<s;++r)if(a===$.b0[r])return!0
return!1},
c7(a,b,c,d){A.b4(b,"start")
if(c!=null){A.b4(c,"end")
if(b>c)A.A(A.aO(b,0,c,"start",null))}return new A.eb(a,b,c,d.h("eb<0>"))},
nP(a,b,c,d){if(t.O.b(a))return new A.dA(a,b,c.h("@<0>").I(d).h("dA<1,2>"))
return new A.ct(a,b,c.h("@<0>").I(d).h("ct<1,2>"))},
o1(a,b,c){var s="count"
if(t.O.b(a)){A.jS(b,s,t.S)
A.b4(b,s)
return new A.cV(a,b,c.h("cV<0>"))}A.jS(b,s,t.S)
A.b4(b,s)
return new A.bP(a,b,c.h("bP<0>"))},
dF(){return new A.aH("No element")},
qi(){return new A.aH("Too many elements")},
nC(){return new A.aH("Too few elements")},
kT:function kT(a){this.a=0
this.b=a},
c8:function c8(){},
dv:function dv(a,b){this.a=a
this.$ti=b},
cn:function cn(a,b){this.a=a
this.$ti=b},
eo:function eo(a,b){this.a=a
this.$ti=b},
en:function en(){},
bb:function bb(a,b){this.a=a
this.$ti=b},
dM:function dM(a){this.a=a},
a6:function a6(a){this.a=a},
m1:function m1(){},
ks:function ks(){},
t:function t(){},
ar:function ar(){},
eb:function eb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
bf:function bf(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ct:function ct(a,b,c){this.a=a
this.b=b
this.$ti=c},
dA:function dA(a,b,c){this.a=a
this.b=b
this.$ti=c},
dS:function dS(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
bK:function bK(a,b,c){this.a=a
this.b=b
this.$ti=c},
ef:function ef(a,b,c){this.a=a
this.b=b
this.$ti=c},
cA:function cA(a,b,c){this.a=a
this.b=b
this.$ti=c},
bP:function bP(a,b,c){this.a=a
this.b=b
this.$ti=c},
cV:function cV(a,b,c){this.a=a
this.b=b
this.$ti=c},
e8:function e8(a,b,c){this.a=a
this.b=b
this.$ti=c},
dB:function dB(a){this.$ti=a},
dC:function dC(a){this.$ti=a},
a1:function a1(){},
bB:function bB(){},
d6:function d6(){},
e3:function e3(a,b){this.a=a
this.$ti=b},
eL:function eL(){},
q8(a,b,c){var s,r,q,p,o,n,m,l=A.n(a),k=A.mp(new A.aW(a,l.h("aW<1>")),!0,b),j=k.length,i=0
for(;;){if(!(i<j)){s=!0
break}r=k[i]
if(typeof r!="string"||"__proto__"===r){s=!1
break}++i}if(s){q={}
for(p=0,i=0;i<k.length;k.length===j||(0,A.b7)(k),++i,p=o){r=k[i]
c.a(a.j(0,r))
o=p+1
q[r]=p}n=A.mp(new A.dP(a,l.h("dP<2>")),!0,c)
m=new A.az(q,n,b.h("@<0>").I(c).h("az<1,2>"))
m.$keys=k
return m}return new A.dx(A.qq(a,b,c),b.h("@<0>").I(c).h("dx<1,2>"))},
q9(){throw A.e(A.aB("Cannot modify unmodifiable Map"))},
nz(){throw A.e(A.aB("Cannot modify constant Set"))},
pd(a){var s=A.pc(a)
if(s!=null)return s
return"minified:"+a},
u2(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
v(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.bF(a)
return s},
e_(a){var s,r=$.nR
if(r==null)r=$.nR=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
e0(a,b){var s,r=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(r==null)return null
if(3>=r.length)return A.a(r,3)
s=r[3]
if(s!=null)return parseInt(a,10)
if(r[2]!=null)return parseInt(a,16)
return null},
h8(a){var s,r,q,p
if(a instanceof A.y)return A.b_(A.aj(a),null)
s=J.cO(a)
if(s===B.c5||s===B.c7||t.bI.b(a)){r=B.af(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.b_(A.aj(a),null)},
nS(a){var s,r,q
if(a==null||typeof a=="number"||A.lF(a))return J.bF(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.c3)return a.p(0)
if(a instanceof A.cJ)return a.d3(!0)
s=$.px()
for(r=0;r<1;++r){q=s[r].f3(a)
if(q!=null)return q}return"Instance of '"+A.h8(a)+"'"},
nQ(a){var s,r,q,p,o=a.length
if(o<=500)return String.fromCharCode.apply(null,a)
for(s="",r=0;r<o;r=q){q=r+500
p=q<o?q:o
s+=String.fromCharCode.apply(null,a.slice(r,p))}return s},
qH(a){var s,r,q,p=A.k([],t.t)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.b7)(a),++r){q=a[r]
if(!A.jd(q))throw A.e(A.cM(q))
if(q<=65535)B.d.l(p,q)
else if(q<=1114111){B.d.l(p,55296+(B.a.X(q-65536,10)&1023))
B.d.l(p,56320+(q&1023))}else throw A.e(A.cM(q))}return A.nQ(p)},
qG(a){var s,r,q
for(s=a.length,r=0;r<s;++r){q=a[r]
if(!A.jd(q))throw A.e(A.cM(q))
if(q<0)throw A.e(A.cM(q))
if(q>65535)return A.qH(a)}return A.nQ(a)},
qI(a,b,c){var s,r,q,p
if(c<=500&&b===0&&c===a.length)return String.fromCharCode.apply(null,a)
for(s=b,r="";s<c;s=q){q=s+500
p=q<c?q:c
r+=String.fromCharCode.apply(null,a.subarray(s,p))}return r},
a8(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.a.X(s,10)|55296)>>>0,s&1023|56320)}throw A.e(A.aO(a,0,1114111,null,null))},
aY(a){if(a.date===void 0)a.date=new Date(a.a)
return a.date},
qF(a){return a.c?A.aY(a).getUTCFullYear()+0:A.aY(a).getFullYear()+0},
qD(a){return a.c?A.aY(a).getUTCMonth()+1:A.aY(a).getMonth()+1},
qz(a){return a.c?A.aY(a).getUTCDate()+0:A.aY(a).getDate()+0},
qA(a){return a.c?A.aY(a).getUTCHours()+0:A.aY(a).getHours()+0},
qC(a){return a.c?A.aY(a).getUTCMinutes()+0:A.aY(a).getMinutes()+0},
qE(a){return a.c?A.aY(a).getUTCSeconds()+0:A.aY(a).getSeconds()+0},
qB(a){return a.c?A.aY(a).getUTCMilliseconds()+0:A.aY(a).getMilliseconds()+0},
qy(a){var s=a.$thrownJsError
if(s==null)return null
return A.bE(s)},
p6(a){throw A.e(A.cM(a))},
a(a,b){if(a==null)J.aq(a)
throw A.e(A.lR(a,b))},
lR(a,b){var s,r="index"
if(!A.jd(b))return new A.b2(!0,b,r,null)
s=A.aI(J.aq(a))
if(b<0||b>=s)return A.k6(b,s,a,r)
return A.nU(b,r)},
tS(a,b,c){if(a<0||a>c)return A.aO(a,0,c,"start",null)
if(b!=null)if(b<a||b>c)return A.aO(b,a,c,"end",null)
return new A.b2(!0,b,"end",null)},
cM(a){return new A.b2(!0,a,null,null)},
e(a){return A.ao(a,new Error())},
ao(a,b){var s
if(a==null)a=new A.bS()
b.dartException=a
s=A.uh
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
uh(){return J.bF(this.dartException)},
A(a,b){throw A.ao(a,b==null?new Error():b)},
d(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.A(A.rQ(a,b,c),s)},
rQ(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.j.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.ee("'"+s+"': Cannot "+o+" "+l+k+n)},
b7(a){throw A.e(A.ay(a))},
bT(a){var s,r,q,p,o,n
a=A.pa(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.k([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.kA(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
kB(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
o3(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
mn(a,b){var s=b==null,r=s?null:b.method
return new A.fN(a,r,s?null:b.receiver)},
al(a){var s
if(a==null)return new A.ki(a)
if(a instanceof A.dD){s=a.a
return A.ch(a,s==null?A.bD(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.ch(a,a.dartException)
return A.tG(a)},
ch(a,b){if(t.Q.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
tG(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.a.X(r,16)&8191)===10)switch(q){case 438:return A.ch(a,A.mn(A.v(s)+" (Error "+q+")",null))
case 445:case 5007:A.v(s)
return A.ch(a,new A.dZ())}}if(a instanceof TypeError){p=$.ph()
o=$.pi()
n=$.pj()
m=$.pk()
l=$.pn()
k=$.po()
j=$.pm()
$.pl()
i=$.pq()
h=$.pp()
g=p.ak(s)
if(g!=null)return A.ch(a,A.mn(A.aQ(s),g))
else{g=o.ak(s)
if(g!=null){g.method="call"
return A.ch(a,A.mn(A.aQ(s),g))}else if(n.ak(s)!=null||m.ak(s)!=null||l.ak(s)!=null||k.ak(s)!=null||j.ak(s)!=null||m.ak(s)!=null||i.ak(s)!=null||h.ak(s)!=null){A.aQ(s)
return A.ch(a,new A.dZ())}}return A.ch(a,new A.hD(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.e9()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.ch(a,new A.b2(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.e9()
return a},
bE(a){var s
if(a instanceof A.dD)return a.b
if(a==null)return new A.ey(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.ey(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
p7(a){if(a==null)return J.am(a)
if(typeof a=="object")return A.e_(a)
return J.am(a)},
tU(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.t(0,a[s],a[r])}return b},
tV(a,b){var s,r=a.length
for(s=0;s<r;++s)b.l(0,a[s])
return b},
t4(a,b,c,d,e,f){t.a.a(a)
switch(A.aI(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.e(new A.kZ("Unsupported number of arguments for wrapped closure"))},
eS(a,b){var s=a.$identity
if(!!s)return s
s=A.tP(a,b)
a.$identity=s
return s},
tP(a,b){var s
switch(b){case 0:s=a.$0
break
case 1:s=a.$1
break
case 2:s=a.$2
break
case 3:s=a.$3
break
case 4:s=a.$4
break
default:s=null}if(s!=null)return s.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.t4)},
q7(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.ht().constructor.prototype):Object.create(new A.cU(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.ny(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.q3(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.ny(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
q3(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.e("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.q1)}throw A.e("Error in functionType of tearoff")},
q4(a,b,c,d){var s=A.nx
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
ny(a,b,c,d){if(c)return A.q6(a,b,d)
return A.q4(b.length,d,a,b)},
q5(a,b,c,d){var s=A.nx,r=A.q2
switch(b?-1:a){case 0:throw A.e(new A.he("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
q6(a,b,c){var s,r
if($.nv==null)$.nv=A.nu("interceptor")
if($.nw==null)$.nw=A.nu("receiver")
s=b.length
r=A.q5(s,c,a,b)
return r},
mU(a){return A.q7(a)},
q1(a,b){return A.eI(v.typeUniverse,A.aj(a.a),b)},
nx(a){return a.a},
q2(a){return a.b},
nu(a){var s,r,q,p=new A.cU("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.e(A.H("Field name "+a+" not found.",null))},
lU(a){return v.getIsolateTag(a)},
uN(a,b,c){Object.defineProperty(a,b,{value:c,enumerable:false,writable:true,configurable:true})},
u4(a){var s,r,q,p,o,n=A.aQ($.p5.$1(a)),m=$.lS[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.lZ[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.mG($.oX.$2(a,n))
if(q!=null){m=$.lS[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.lZ[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.m0(s)
$.lS[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.lZ[n]=s
return s}if(p==="-"){o=A.m0(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.p8(a,s)
if(p==="*")throw A.e(A.bA(n))
if(v.leafTags[n]===true){o=A.m0(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.p8(a,s)},
p8(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.n_(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
m0(a){return J.n_(a,!1,null,!!a.$iaV)},
u5(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.m0(s)
else return J.n_(s,c,null,null)},
u_(){if(!0===$.mX)return
$.mX=!0
A.u0()},
u0(){var s,r,q,p,o,n,m,l
$.lS=Object.create(null)
$.lZ=Object.create(null)
A.tZ()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.p9.$1(o)
if(n!=null){m=A.u5(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
tZ(){var s,r,q,p,o,n,m=B.bw()
m=A.dk(B.bx,A.dk(B.by,A.dk(B.ag,A.dk(B.ag,A.dk(B.bz,A.dk(B.bA,A.dk(B.bB(B.af),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.p5=new A.lW(p)
$.oX=new A.lX(o)
$.p9=new A.lY(n)},
dk(a,b){return a(b)||b},
tR(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
nF(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.e(A.x("Illegal RegExp pattern ("+String(o)+")",a,null))},
uc(a,b,c){var s=a.indexOf(b,c)
return s>=0},
p2(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
pa(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
eW(a,b,c){var s
if(typeof b=="string")return A.uf(a,b,c)
if(b instanceof A.cY){s=b.gcR()
s.lastIndex=0
return a.replace(s,A.p2(c))}return A.ue(a,b,c)},
ue(a,b,c){var s,r,q,p
for(s=J.n7(b,a),s=s.gF(s),r=0,q="";s.q();){p=s.gu()
q=q+a.substring(r,p.gbz())+c
r=p.gbo()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
uf(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.pa(b),"g"),A.p2(c))},
tk(a){var s=a.j(0,0)
s.toString
return s},
oW(a){return a},
ud(a,b,c,d){var s,r,q,p,o,n,m
if(c==null)c=A.th()
for(s=b.bX(0,a),s=new A.eg(s.a,s.b,s.c),r=t.U,q=0,p="";s.q();){o=s.d
if(o==null)o=r.a(o)
n=o.b
m=n.index
p=p+A.v(A.oW(B.e.a9(a,q,m)))+A.v(c.$1(o))
q=m+n[0].length}s=p+A.v(A.oW(B.e.ac(a,q)))
return s.charCodeAt(0)==0?s:s},
B:function B(a,b){this.a=a
this.b=b},
dx:function dx(a,b){this.a=a
this.$ti=b},
dw:function dw(){},
az:function az(a,b,c){this.a=a
this.b=b
this.$ti=c},
ep:function ep(a,b){this.a=a
this.$ti=b},
cF:function cF(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
dy:function dy(){},
dz:function dz(a,b,c){this.a=a
this.b=b
this.$ti=c},
e4:function e4(){},
kA:function kA(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
dZ:function dZ(){},
fN:function fN(a,b,c){this.a=a
this.b=b
this.c=c},
hD:function hD(a){this.a=a},
ki:function ki(a){this.a=a},
dD:function dD(a,b){this.a=a
this.b=b},
ey:function ey(a){this.a=a
this.b=null},
c3:function c3(){},
fw:function fw(){},
fx:function fx(){},
hx:function hx(){},
ht:function ht(){},
cU:function cU(a,b){this.a=a
this.b=b},
he:function he(a){this.a=a},
bJ:function bJ(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
k9:function k9(a){this.a=a},
kc:function kc(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
aW:function aW(a,b){this.a=a
this.$ti=b},
cs:function cs(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
dP:function dP(a,b){this.a=a
this.$ti=b},
dO:function dO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
cr:function cr(a,b){this.a=a
this.$ti=b},
dN:function dN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
lW:function lW(a){this.a=a},
lX:function lX(a){this.a=a},
lY:function lY(a){this.a=a},
cJ:function cJ(){},
dd:function dd(){},
cY:function cY(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
iK:function iK(a){this.b=a},
id:function id(a,b,c){this.a=a
this.b=b
this.c=c},
eg:function eg(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
hv:function hv(a,b){this.a=a
this.c=b},
j4:function j4(a,b,c){this.a=a
this.b=b
this.c=c},
j5:function j5(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
ug(a){throw A.ao(A.nH(a),new Error())},
a5(){throw A.ao(A.nI(""),new Error())},
b8(){throw A.ao(A.nH(""),new Error())},
kV(a){var s=new A.kU(a)
return s.b=s},
kU:function kU(a){this.a=a
this.b=null},
rJ(a){return a},
eO(a,b,c){},
U(a){var s,r,q
if(t.aP.b(a))return a
s=J.bo(a)
r=A.dQ(s.gm(a),null,!1,t.z)
for(q=0;q<s.gm(a);++q)B.d.t(r,q,s.j(a,q))
return r},
qs(a,b,c){var s
A.eO(a,b,c)
s=new DataView(a,b)
return s},
qt(a,b,c){A.eO(a,b,c)
if(c==null)c=B.a.n(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
mq(a){return new Uint8Array(a)},
qu(a,b,c){A.eO(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
bX(a,b,c){if(a>>>0!==a||a>=c)throw A.e(A.lR(b,a))},
cd(a,b,c){var s
if(!(a>>>0!==a))if(b==null)s=a>c
else s=b>>>0!==b||a>b||b>c
else s=!0
if(s)throw A.e(A.tS(a,b,c))
if(b==null)return c
return b},
cu:function cu(){},
dV:function dV(){},
j7:function j7(a){this.a=a},
dT:function dT(){},
av:function av(){},
dU:function dU(){},
aX:function aX(){},
h1:function h1(){},
h2:function h2(){},
h3:function h3(){},
h4:function h4(){},
h5:function h5(){},
dW:function dW(){},
dX:function dX(){},
dY:function dY(){},
bL:function bL(){},
eq:function eq(){},
er:function er(){},
es:function es(){},
et:function et(){},
ms(a,b){var s=b.c
return s==null?b.c=A.eG(a,"bc",[b.x]):s},
nV(a){var s=a.w
if(s===6||s===7)return A.nV(a.x)
return s===11||s===12},
qK(a){return a.as},
bn(a){return A.lq(v.typeUniverse,a,!1)},
cK(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.cK(a1,s,a3,a4)
if(r===s)return a2
return A.om(a1,r,!0)
case 7:s=a2.x
r=A.cK(a1,s,a3,a4)
if(r===s)return a2
return A.ol(a1,r,!0)
case 8:q=a2.y
p=A.dj(a1,q,a3,a4)
if(p===q)return a2
return A.eG(a1,a2.x,p)
case 9:o=a2.x
n=A.cK(a1,o,a3,a4)
m=a2.y
l=A.dj(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.mD(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.dj(a1,j,a3,a4)
if(i===j)return a2
return A.on(a1,k,i)
case 11:h=a2.x
g=A.cK(a1,h,a3,a4)
f=a2.y
e=A.tC(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.ok(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.dj(a1,d,a3,a4)
o=a2.x
n=A.cK(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.mE(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.e(A.ff("Attempted to substitute unexpected RTI kind "+a0))}},
dj(a,b,c,d){var s,r,q,p,o=b.length,n=A.lv(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.cK(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
tD(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.lv(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.cK(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
tC(a,b,c,d){var s,r=b.a,q=A.dj(a,r,c,d),p=b.b,o=A.dj(a,p,c,d),n=b.c,m=A.tD(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.iz()
s.a=q
s.b=o
s.c=m
return s},
k(a,b){a[v.arrayRti]=b
return a},
p1(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.tY(s)
return a.$S()}return null},
u1(a,b){var s
if(A.nV(b))if(a instanceof A.c3){s=A.p1(a)
if(s!=null)return s}return A.aj(a)},
aj(a){if(a instanceof A.y)return A.n(a)
if(Array.isArray(a))return A.ah(a)
return A.mM(J.cO(a))},
ah(a){var s=a[v.arrayRti],r=t.A
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
n(a){var s=a.$ti
return s!=null?s:A.mM(a)},
mM(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.t2(a,s)},
t2(a,b){var s=a instanceof A.c3?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.rr(v.typeUniverse,s.name)
b.$ccache=r
return r},
tY(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.lq(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
tX(a){return A.cN(A.n(a))},
mS(a){var s
if(a instanceof A.cJ)return A.tT(a.$r,a.cN())
s=a instanceof A.c3?A.p1(a):null
if(s!=null)return s
if(t.dm.b(a))return J.pD(a).a
if(Array.isArray(a))return A.ah(a)
return A.aj(a)},
cN(a){var s=a.r
return s==null?a.r=new A.lp(a):s},
tT(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.a(q,0)
s=A.eI(v.typeUniverse,A.mS(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.a(q,r)
s=A.op(v.typeUniverse,s,A.mS(q[r]))}return A.eI(v.typeUniverse,s,a)},
bp(a){return A.cN(A.lq(v.typeUniverse,a,!1))},
t1(a){var s=this
s.b=A.tA(s)
return s.b(a)},
tA(a){var s,r,q,p,o
if(a===t.K)return A.ta
if(A.cP(a))return A.te
s=a.w
if(s===6)return A.rX
if(s===1)return A.oL
if(s===7)return A.t5
r=A.tz(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.cP)){a.f="$i"+q
if(q==="q")return A.t8
if(a===t.m)return A.t7
return A.td}}else if(s===10){p=A.tR(a.x,a.y)
o=p==null?A.oL:p
return o==null?A.bD(o):o}return A.rV},
tz(a){if(a.w===8){if(a===t.S)return A.jd
if(a===t.i||a===t.r)return A.t9
if(a===t.N)return A.tc
if(a===t.y)return A.lF}return null},
t0(a){var s=this,r=A.rU
if(A.cP(s))r=A.rE
else if(s===t.K)r=A.bD
else if(A.dm(s)){r=A.rW
if(s===t.h6)r=A.rC
else if(s===t.dk)r=A.mG
else if(s===t.fQ)r=A.rA
else if(s===t.cg)r=A.oy
else if(s===t.cD)r=A.rB
else if(s===t.an)r=A.rD}else if(s===t.S)r=A.aI
else if(s===t.N)r=A.aQ
else if(s===t.y)r=A.ov
else if(s===t.r)r=A.ox
else if(s===t.i)r=A.ow
else if(s===t.m)r=A.ai
s.a=r
return s.a(a)},
rV(a){var s=this
if(a==null)return A.dm(s)
return A.u3(v.typeUniverse,A.u1(a,s),s)},
rX(a){if(a==null)return!0
return this.x.b(a)},
td(a){var s,r=this
if(a==null)return A.dm(r)
s=r.f
if(a instanceof A.y)return!!a[s]
return!!J.cO(a)[s]},
t8(a){var s,r=this
if(a==null)return A.dm(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.y)return!!a[s]
return!!J.cO(a)[s]},
t7(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.y)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
oK(a){if(typeof a=="object"){if(a instanceof A.y)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
rU(a){var s=this
if(a==null){if(A.dm(s))return a}else if(s.b(a))return a
throw A.ao(A.oG(a,s),new Error())},
rW(a){var s=this
if(a==null||s.b(a))return a
throw A.ao(A.oG(a,s),new Error())},
oG(a,b){return new A.eE("TypeError: "+A.of(a,A.b_(b,null)))},
of(a,b){return A.fE(a)+": type '"+A.b_(A.mS(a),null)+"' is not a subtype of type '"+b+"'"},
b6(a,b){return new A.eE("TypeError: "+A.of(a,b))},
t5(a){var s=this
return s.x.b(a)||A.ms(v.typeUniverse,s).b(a)},
ta(a){return a!=null},
bD(a){if(a!=null)return a
throw A.ao(A.b6(a,"Object"),new Error())},
te(a){return!0},
rE(a){return a},
oL(a){return!1},
lF(a){return!0===a||!1===a},
ov(a){if(!0===a)return!0
if(!1===a)return!1
throw A.ao(A.b6(a,"bool"),new Error())},
rA(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.ao(A.b6(a,"bool?"),new Error())},
ow(a){if(typeof a=="number")return a
throw A.ao(A.b6(a,"double"),new Error())},
rB(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ao(A.b6(a,"double?"),new Error())},
jd(a){return typeof a=="number"&&Math.floor(a)===a},
aI(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.ao(A.b6(a,"int"),new Error())},
rC(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.ao(A.b6(a,"int?"),new Error())},
t9(a){return typeof a=="number"},
ox(a){if(typeof a=="number")return a
throw A.ao(A.b6(a,"num"),new Error())},
oy(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ao(A.b6(a,"num?"),new Error())},
tc(a){return typeof a=="string"},
aQ(a){if(typeof a=="string")return a
throw A.ao(A.b6(a,"String"),new Error())},
mG(a){if(typeof a=="string")return a
if(a==null)return a
throw A.ao(A.b6(a,"String?"),new Error())},
ai(a){if(A.oK(a))return a
throw A.ao(A.b6(a,"JSObject"),new Error())},
rD(a){if(a==null)return a
if(A.oK(a))return a
throw A.ao(A.b6(a,"JSObject?"),new Error())},
oU(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.b_(a[q],b)
return s},
tu(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.oU(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.b_(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
oI(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.k([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.d.l(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.a(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.b_(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.b_(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.b_(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.b_(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.b_(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
b_(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.b_(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.b_(a.x,b)+">"
if(l===8){p=A.tF(a.x)
o=a.y
return o.length>0?p+("<"+A.oU(o,b)+">"):p}if(l===10)return A.tu(a,b)
if(l===11)return A.oI(a,b,null)
if(l===12)return A.oI(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.a(b,n)
return b[n]}return"?"},
tF(a){var s=A.pc(a)
if(s!=null)return s
return"minified:"+a},
rs(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
rr(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.lq(a,b,!1)
else if(typeof m=="number"){s=m
r=A.eH(a,5,"#")
q=A.lv(s)
for(p=0;p<s;++p)q[p]=r
o=A.eG(a,b,q)
n[b]=o
return o}else return m},
rq(a,b){return A.or(a.tR,b)},
rp(a,b){return A.or(a.eT,b)},
lq(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.oo(a,null,b,!1)
r.set(b,s)
return s},
eI(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.oo(a,b,c,!0)
q.set(c,r)
return r},
op(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.mD(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
oo(a,b,c,d){return A.rg(A.ra(a,b,c,d))},
cb(a,b){b.a=A.t0
b.b=A.t1
return b},
eH(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.bh(null,null)
s.w=b
s.as=c
r=A.cb(a,s)
a.eC.set(c,r)
return r},
om(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.rn(a,b,r,c)
a.eC.set(r,s)
return s},
rn(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.cP(b))if(!(b===t.P||b===t.u))if(s!==6)r=s===7&&A.dm(b.x)
if(r)return b
else if(s===1)return t.P}q=new A.bh(null,null)
q.w=6
q.x=b
q.as=c
return A.cb(a,q)},
ol(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.rl(a,b,r,c)
a.eC.set(r,s)
return s},
rl(a,b,c,d){var s,r
if(d){s=b.w
if(A.cP(b)||b===t.K)return b
else if(s===1)return A.eG(a,"bc",[b])
else if(b===t.P||b===t.u)return t.eH}r=new A.bh(null,null)
r.w=7
r.x=b
r.as=c
return A.cb(a,r)},
ro(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.bh(null,null)
s.w=13
s.x=b
s.as=q
r=A.cb(a,s)
a.eC.set(q,r)
return r},
eF(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
rk(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
eG(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.eF(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.bh(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.cb(a,r)
a.eC.set(p,q)
return q},
mD(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.eF(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.bh(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.cb(a,o)
a.eC.set(q,n)
return n},
on(a,b,c){var s,r,q="+"+(b+"("+A.eF(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.bh(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.cb(a,s)
a.eC.set(q,r)
return r},
ok(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.eF(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.eF(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.rk(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.bh(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.cb(a,p)
a.eC.set(r,o)
return o},
mE(a,b,c,d){var s,r=b.as+("<"+A.eF(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.rm(a,b,c,r,d)
a.eC.set(r,s)
return s},
rm(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.lv(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.cK(a,b,r,0)
m=A.dj(a,c,r,0)
return A.mE(a,n,m,c!==m)}}l=new A.bh(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.cb(a,l)},
ra(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
rg(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.rc(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.oh(a,r,l,k,!1)
else if(q===46)r=A.oh(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.cI(a.u,a.e,k.pop()))
break
case 94:k.push(A.ro(a.u,k.pop()))
break
case 35:k.push(A.eH(a.u,5,"#"))
break
case 64:k.push(A.eH(a.u,2,"@"))
break
case 126:k.push(A.eH(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.re(a,k)
break
case 38:A.rd(a,k)
break
case 63:p=a.u
k.push(A.om(p,A.cI(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.ol(p,A.cI(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.rb(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.oi(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.rh(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-2)
break
case 43:n=l.indexOf("(",r)
k.push(l.substring(r,n))
k.push(-4)
k.push(a.p)
a.p=k.length
r=n+1
break
default:throw"Bad character "+q}}}m=k.pop()
return A.cI(a.u,a.e,m)},
rc(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
oh(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.rs(s,o.x)[p]
if(n==null)A.A('No "'+p+'" in "'+A.qK(o)+'"')
d.push(A.eI(s,o,n))}else d.push(p)
return m},
re(a,b){var s,r=a.u,q=A.og(a,b),p=b.pop()
if(typeof p=="string")b.push(A.eG(r,p,q))
else{s=A.cI(r,a.e,p)
switch(s.w){case 11:b.push(A.mE(r,s,q,a.n))
break
default:b.push(A.mD(r,s,q))
break}}},
rb(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.og(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.cI(p,a.e,o)
q=new A.iz()
q.a=s
q.b=n
q.c=m
b.push(A.ok(p,r,q))
return
case-4:b.push(A.on(p,b.pop(),s))
return
default:throw A.e(A.ff("Unexpected state under `()`: "+A.v(o)))}},
rd(a,b){var s=b.pop()
if(0===s){b.push(A.eH(a.u,1,"0&"))
return}if(1===s){b.push(A.eH(a.u,4,"1&"))
return}throw A.e(A.ff("Unexpected extended operation "+A.v(s)))},
og(a,b){var s=b.splice(a.p)
A.oi(a.u,a.e,s)
a.p=b.pop()
return s},
cI(a,b,c){if(typeof c=="string")return A.eG(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.rf(a,b,c)}else return c},
oi(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.cI(a,b,c[s])},
rh(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.cI(a,b,c[s])},
rf(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.e(A.ff("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.e(A.ff("Bad index "+c+" for "+b.p(0)))},
u3(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.an(a,b,null,c,null)
r.set(c,s)}return s},
an(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.cP(d))return!0
s=b.w
if(s===4)return!0
if(A.cP(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.an(a,c[b.x],c,d,e))return!0
q=d.w
p=t.P
if(b===p||b===t.u){if(q===7)return A.an(a,b,c,d.x,e)
return d===p||d===t.u||q===6}if(d===t.K){if(s===7)return A.an(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.an(a,b.x,c,d,e))return!1
return A.an(a,A.ms(a,b),c,d,e)}if(s===6)return A.an(a,p,c,d,e)&&A.an(a,b.x,c,d,e)
if(q===7){if(A.an(a,b,c,d.x,e))return!0
return A.an(a,b,c,A.ms(a,d),e)}if(q===6)return A.an(a,b,c,p,e)||A.an(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.a)return!0
o=s===10
if(o&&d===t.gT)return!0
if(q===12){if(b===t.R)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.an(a,j,c,i,e)||!A.an(a,i,e,j,c))return!1}return A.oJ(a,b.x,c,d.x,e)}if(q===11){if(b===t.R)return!0
if(p)return!1
return A.oJ(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.t6(a,b,c,d,e)}if(o&&q===10)return A.tb(a,b,c,d,e)
return!1},
oJ(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.an(a3,a4.x,a5,a6.x,a7))return!1
s=a4.y
r=a6.y
q=s.a
p=r.a
o=q.length
n=p.length
if(o>n)return!1
m=n-o
l=s.b
k=r.b
j=l.length
i=k.length
if(o+j<n+i)return!1
for(h=0;h<o;++h){g=q[h]
if(!A.an(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.an(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.an(a3,k[h],a7,g,a5))return!1}f=s.c
e=r.c
d=f.length
c=e.length
for(b=0,a=0;a<c;a+=3){a0=e[a]
for(;;){if(b>=d)return!1
a1=f[b]
b+=3
if(a0<a1)return!1
a2=f[b-2]
if(a1<a0){if(a2)return!1
continue}g=e[a+1]
if(a2&&!g)return!1
g=f[b-1]
if(!A.an(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
t6(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.eI(a,b,r[o])
return A.ou(a,p,null,c,d.y,e)}return A.ou(a,b.y,null,c,d.y,e)},
ou(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.an(a,b[s],d,e[s],f))return!1
return!0},
tb(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.an(a,r[s],c,q[s],e))return!1
return!0},
dm(a){var s=a.w,r=!0
if(!(a===t.P||a===t.u))if(!A.cP(a))if(s!==6)r=s===7&&A.dm(a.x)
return r},
cP(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
or(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
lv(a){return a>0?new Array(a):v.typeUniverse.sEA},
bh:function bh(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
iz:function iz(){this.c=this.b=this.a=null},
lp:function lp(a){this.a=a},
iy:function iy(){},
eE:function eE(a){this.a=a},
qZ(){var s,r,q
if(self.scheduleImmediate!=null)return A.tI()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.eS(new A.kL(s),1)).observe(r,{childList:true})
return new A.kK(s,r,q)}else if(self.setImmediate!=null)return A.tJ()
return A.tK()},
r_(a){self.scheduleImmediate(A.eS(new A.kM(t.M.a(a)),0))},
r0(a){self.setImmediate(A.eS(new A.kN(t.M.a(a)),0))},
r1(a){A.o2(B.c4,t.M.a(a))},
o2(a,b){var s=B.a.n(a.a,1000)
return A.ri(s<0?0:s,b)},
ri(a,b){var s=new A.eD(!0)
s.dH(a,b)
return s},
rj(a,b){var s=new A.eD(!1)
s.dI(a,b)
return s},
mP(a){return new A.ie(new A.Y($.J,a.h("Y<0>")),a.h("ie<0>"))},
mJ(a,b){a.$2(0,null)
b.b=!0
return b.a},
eN(a,b){A.rG(a,b)},
mI(a,b){var s,r,q=b.$ti
q.h("1/?").a(a)
s=a==null?q.c.a(a):a
if(!b.b)b.a.aX(s)
else{r=b.a
if(q.h("bc<1>").b(s))r.cu(s)
else r.bF(s)}},
mH(a,b){var s=A.al(a),r=A.bE(a),q=b.b,p=b.a
if(q)p.aY(new A.aE(s,r))
else p.bd(new A.aE(s,r))},
rG(a,b){var s,r,q=new A.lw(b),p=new A.lx(b)
if(a instanceof A.Y)a.d2(q,p,t.z)
else{s=t.z
if(a instanceof A.Y)a.dj(q,p,s)
else{r=new A.Y($.J,t._)
r.a=8
r.c=a
r.d2(q,p,s)}}},
mT(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.J
return r.bR(r,t.as.a(new A.lO(s)),t.H,t.S,t.z)},
oj(a,b,c){return 0},
mf(a){var s
if(t.Q.b(a)){s=a.gaW()
if(s!=null)return s}return B.c2},
mA(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.qN()
b.bd(new A.aE(new A.b2(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.cV(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.b_()
b.be(n.a)
A.cD(b,p)
return}b.a^=2
o=b.b
o.b1(o,new A.l2(n,b))},
cD(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.n,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.aL(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.cD(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.J
if(h!==i)$.J=i
else h=null
d=d.c
if((d&15)===8)new A.l6(q,e,n).$0()
else if(o){if((d&1)!==0)new A.l5(q,j).$0()}else if((d&2)!==0)new A.l4(e,q).$0()
if(h!=null)$.J=h
d=q.c
if(d instanceof A.Y){p=q.a.$ti
p=p.h("bc<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.bi(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.mA(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.bi(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
tv(a,b){var s=t.C
if(s.b(a))return b.bR(b,s.a(a),t.z,t.K,t.l)
s=t.v
if(s.b(a))return b.aH(b,s.a(a),t.z,t.K)
throw A.e(A.ba(a,"onError",u.b))},
tl(){var s,r
for(s=$.di;s!=null;s=$.di){$.eR=null
r=s.b
$.di=r
if(r==null)$.eQ=null
s.a.$0()}},
tB(){$.mN=!0
try{A.tl()}finally{$.eR=null
$.mN=!1
if($.di!=null)$.n3().$1(A.oZ())}},
oV(a){var s=new A.ig(a),r=$.eQ
if(r==null){$.di=$.eQ=s
if(!$.mN)$.n3().$1(A.oZ())}else $.eQ=r.b=s},
tx(a){var s,r,q,p=$.di
if(p==null){A.oV(a)
$.eR=$.eQ
return}s=new A.ig(a)
r=$.eR
if(r==null){s.b=p
$.di=$.eR=s}else{q=r.b
s.b=q
$.eR=r.b=s
if(q==null)$.eQ=s}},
n0(a){var s=$.J
if(B.k===s){A.mQ(B.k,a)
return}A.mQ(s,s.aG(s,a,t.H))
return},
up(a,b){return new A.ca(A.dl(a,"stream",t.K),b.h("ca<0>"))},
je(a){var s,r,q,p
if(a==null)return
try{a.$0()}catch(q){s=A.al(q)
r=A.bE(q)
p=$.J
p.aL(p,A.bD(s),t.l.a(r))}},
r6(a,b,c,d,e,f){var s,r=$.J,q=e?1:0,p=c!=null?32:0,o=t.H,n=r.aH(r,t.h.I(f).h("1(2)").a(b),o,f)
A.oe(r,c)
s=d==null?A.oY():d
return new A.bU(a,n,r.aG(r,t.M.a(s),o),r,q|p,f.h("bU<0>"))},
oe(a,b){if(b==null)b=A.tL()
if(t.da.b(b))return a.bR(a,t.C.a(b),t.z,t.K,t.l)
if(t.d5.b(b))return a.aH(a,t.v.a(b),t.z,t.K)
throw A.e(A.H("handleError callback must take either an Object (the error), or both an Object (the error) and a StackTrace.",null))},
tp(a,b){var s=$.J
s.aL(s,a,b)},
to(){},
qR(a,b){var s=$.J
if(s===B.k)return s.cG(s,a,t.M.a(b))
return s.cG(s,a,t.M.a(s.eE(b)))},
qS(a,b){var s=$.J
if(s===B.k)return s.cF(s,a,t.d.a(b))
return s.cF(s,a,t.d.a(s.eG(b,t.p)))},
tw(a,b){A.tx(new A.lK(a,b))},
mQ(a,b){if(B.k!==a)b=a.d6(b,t.H)
A.oV(b)},
kL:function kL(a){this.a=a},
kK:function kK(a,b,c){this.a=a
this.b=b
this.c=c},
kM:function kM(a){this.a=a},
kN:function kN(a){this.a=a},
eD:function eD(a){this.a=a
this.b=null
this.c=0},
lo:function lo(a,b){this.a=a
this.b=b},
ln:function ln(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ie:function ie(a,b){this.a=a
this.b=!1
this.$ti=b},
lw:function lw(a){this.a=a},
lx:function lx(a){this.a=a},
lO:function lO(a){this.a=a},
eC:function eC(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
de:function de(a,b){this.a=a
this.$ti=b},
aE:function aE(a,b){this.a=a
this.b=b},
bC:function bC(a,b,c,d,e,f){var _=this
_.ay=0
_.CW=_.ch=null
_.w=a
_.a=b
_.c=c
_.d=d
_.e=e
_.r=_.f=null
_.$ti=f},
em:function em(){},
eh:function eh(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.r=_.e=_.d=null
_.$ti=c},
bW:function bW(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
Y:function Y(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
l_:function l_(a,b){this.a=a
this.b=b},
l3:function l3(a,b){this.a=a
this.b=b},
l2:function l2(a,b){this.a=a
this.b=b},
l1:function l1(a,b){this.a=a
this.b=b},
l0:function l0(a,b){this.a=a
this.b=b},
l6:function l6(a,b,c){this.a=a
this.b=b
this.c=c},
l7:function l7(a,b){this.a=a
this.b=b},
l8:function l8(a){this.a=a},
l5:function l5(a,b){this.a=a
this.b=b},
l4:function l4(a,b){this.a=a
this.b=b},
ig:function ig(a){this.a=a
this.b=null},
d5:function d5(){},
kt:function kt(a,b){this.a=a
this.b=b},
ku:function ku(a,b){this.a=a
this.b=b},
ez:function ez(){},
lm:function lm(a){this.a=a},
ll:function ll(a){this.a=a},
ih:function ih(){},
d8:function d8(a,b,c,d,e){var _=this
_.a=null
_.b=0
_.c=null
_.d=a
_.e=b
_.f=c
_.r=d
_.$ti=e},
da:function da(a,b){this.a=a
this.$ti=b},
bU:function bU(a,b,c,d,e,f){var _=this
_.w=a
_.a=b
_.c=c
_.d=d
_.e=e
_.r=_.f=null
_.$ti=f},
mC:function mC(a,b){this.a=a
this.$ti=b},
cC:function cC(){},
kS:function kS(a){this.a=a},
eB:function eB(){},
c9:function c9(){},
bV:function bV(a,b){this.b=a
this.a=null
this.$ti=b},
ix:function ix(){},
bk:function bk(a){var _=this
_.a=0
_.c=_.b=null
_.$ti=a},
li:function li(a,b){this.a=a
this.b=b},
db:function db(a,b){var _=this
_.a=1
_.b=a
_.c=null
_.$ti=b},
ca:function ca(a,b){var _=this
_.a=null
_.b=a
_.c=!1
_.$ti=b},
kF:function kF(){},
kH:function kH(a,b,c){this.a=a
this.b=b
this.c=c},
kJ:function kJ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
kG:function kG(a,b){this.a=a
this.b=b},
kI:function kI(a,b,c){this.a=a
this.b=b
this.c=c},
lK:function lK(a,b){this.a=a
this.b=b},
nK(a,b){return new A.bJ(a.h("@<0>").I(b).h("bJ<1,2>"))},
C(a,b,c){return b.h("@<0>").I(c).h("nJ<1,2>").a(A.tU(a,new A.bJ(b.h("@<0>").I(c).h("bJ<1,2>"))))},
b3(a,b){return new A.bJ(a.h("@<0>").I(b).h("bJ<1,2>"))},
nM(a){return new A.cG(a.h("cG<0>"))},
d0(a,b){return b.h("nL<0>").a(A.tV(a,new A.cG(b.h("cG<0>"))))},
mB(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
r9(a,b,c){var s=new A.cH(a,b,c.h("cH<0>"))
s.c=a.e
return s},
qq(a,b,c){var s=A.nK(b,c)
a.ah(0,new A.kd(s,b,c))
return s},
mo(a,b,c){var s=A.nK(b,c)
s.S(0,a)
return s},
kf(a){var s,r
if(A.mZ(a))return"{...}"
s=new A.bQ("")
try{r={}
B.d.l($.b0,a)
s.a+="{"
r.a=!0
a.ah(0,new A.kg(r,s))
s.a+="}"}finally{if(0>=$.b0.length)return A.a($.b0,-1)
$.b0.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
cG:function cG(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
iG:function iG(a){this.a=a
this.c=this.b=null},
cH:function cH(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
kd:function kd(a,b,c){this.a=a
this.b=b
this.c=c},
u:function u(){},
ad:function ad(){},
ke:function ke(a){this.a=a},
kg:function kg(a,b){this.a=a
this.b=b},
eJ:function eJ(){},
d1:function d1(){},
ed:function ed(){},
c6:function c6(){},
ex:function ex(){},
df:function df(){},
tr(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.al(r)
q=A.x(String(s),null,null)
throw A.e(q)}q=A.ly(p)
return q},
ly(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.iA(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.ly(a[s])
return a},
ru(a,b,c){var s,r,q,p,o=c-b
if(o<=4096)s=$.pw()
else s=new Uint8Array(o)
for(r=0;r<o;++r){q=b+r
if(!(q<a.length))return A.a(a,q)
p=a[q]
if((p&255)!==p)p=255
s[r]=p}return s},
rt(a,b,c,d){var s=a?$.pv():$.pu()
if(s==null)return null
if(0===c&&d===b.length)return A.oq(s,b)
return A.oq(s,b.subarray(c,d))},
oq(a,b){var s,r
try{s=a.decode(b)
return s}catch(r){}return null},
nG(a,b,c){return new A.dJ(a,b)},
rP(a){return a.fe()},
r7(a,b){return new A.le(a,[],A.tQ())},
r8(a,b,c){var s,r=new A.bQ(""),q=A.r7(r,b)
q.bx(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
rv(a){switch(a){case 65:return"Missing extension byte"
case 67:return"Unexpected extension byte"
case 69:return"Invalid UTF-8 byte"
case 71:return"Overlong encoding"
case 73:return"Out of unicode range"
case 75:return"Encoded surrogate"
case 77:return"Unfinished UTF-8 octet sequence"
default:return""}},
iA:function iA(a,b){this.a=a
this.b=b
this.c=null},
iB:function iB(a){this.a=a},
lt:function lt(){},
ls:function ls(){},
aU:function aU(){},
I:function I(){},
fD:function fD(){},
dJ:function dJ(a,b){this.a=a
this.b=b},
fP:function fP(a,b){this.a=a
this.b=b},
fO:function fO(){},
fR:function fR(a){this.b=a},
fQ:function fQ(a){this.a=a},
lf:function lf(){},
lg:function lg(a,b){this.a=a
this.b=b},
le:function le(a,b,c){this.c=a
this.a=b
this.b=c},
hE:function hE(){},
hG:function hG(){},
lu:function lu(a){this.b=0
this.c=a},
hF:function hF(a){this.a=a},
lr:function lr(a){this.a=a
this.b=16
this.c=0},
aC(a,b){var s,r=b.length
for(;;){if(a>0){s=a-1
if(!(s<r))return A.a(b,s)
s=b[s]===0}else s=!1
if(!s)break;--a}return a},
my(a,b,c,d){var s,r,q,p=new Uint16Array(d),o=c-b
for(s=a.length,r=0;r<o;++r){q=b+r
if(!(q>=0&&q<s))return A.a(a,q)
q=a[q]
if(!(r<d))return A.a(p,r)
p[r]=q}return p},
d9(a){var s
if(a===0)return $.at()
if(a===1)return $.aL()
if(a===2)return $.mc()
if(Math.abs(a)<4294967296)return A.iq(B.a.aC(a))
s=A.r2(a)
return s},
iq(a){var s,r,q,p,o=a<0
if(o){if(a===-9223372036854776e3){s=new Uint16Array(4)
s[3]=32768
r=A.aC(4,s)
return new A.ab(r!==0,s,r)}a=-a}if(a<65536){s=new Uint16Array(1)
s[0]=a
r=A.aC(1,s)
return new A.ab(r===0?!1:o,s,r)}if(a<=4294967295){s=new Uint16Array(2)
s[0]=a&65535
s[1]=B.a.X(a,16)
r=A.aC(2,s)
return new A.ab(r===0?!1:o,s,r)}r=B.a.n(B.a.gc_(a)-1,16)+1
s=new Uint16Array(r)
for(q=0;a!==0;q=p){p=q+1
if(!(q<r))return A.a(s,q)
s[q]=a&65535
a=B.a.n(a,65536)}r=A.aC(r,s)
return new A.ab(r===0?!1:o,s,r)},
r2(a){var s,r,q,p,o,n,m,l
if(isNaN(a)||a==1/0||a==-1/0)throw A.e(A.H("Value must be finite: "+a,null))
s=a<0
if(s)a=-a
a=Math.floor(a)
if(a===0)return $.at()
r=$.ps()
for(q=r.$flags|0,p=0;p<8;++p){q&2&&A.d(r)
if(!(p<8))return A.a(r,p)
r[p]=0}q=J.n8(B.c.gk(r))
q.$flags&2&&A.d(q,13)
q.setFloat64(0,a,!0)
o=(r[7]<<4>>>0)+(r[6]>>>4)-1075
n=new Uint16Array(4)
n[0]=(r[1]<<8>>>0)+r[0]
n[1]=(r[3]<<8>>>0)+r[2]
n[2]=(r[5]<<8>>>0)+r[4]
n[3]=r[6]&15|16
m=new A.ab(!1,n,4)
if(o<0)l=m.aV(0,-o)
else l=o>0?m.A(0,o):m
if(s)return l.ar(0)
return l},
mz(a,b,c,d){var s,r,q,p,o
if(b===0)return 0
if(c===0&&d===a)return b
for(s=b-1,r=a.length,q=d.$flags|0;s>=0;--s){p=s+c
if(!(s<r))return A.a(a,s)
o=a[s]
q&2&&A.d(d)
if(!(p>=0&&p<d.length))return A.a(d,p)
d[p]=o}for(s=c-1;s>=0;--s){q&2&&A.d(d)
if(!(s<d.length))return A.a(d,s)
d[s]=0}return b+c},
oc(a,b,c,d){var s,r,q,p,o,n,m,l=B.a.n(c,16),k=B.a.H(c,16),j=16-k,i=B.a.A(1,j)-1
for(s=b-1,r=a.length,q=d.$flags|0,p=0;s>=0;--s){if(!(s<r))return A.a(a,s)
o=a[s]
n=s+l+1
m=B.a.bU(o,j)
q&2&&A.d(d)
if(!(n>=0&&n<d.length))return A.a(d,n)
d[n]=(m|p)>>>0
p=B.a.A(o&i,k)}q&2&&A.d(d)
if(!(l>=0&&l<d.length))return A.a(d,l)
d[l]=p},
o7(a,b,c,d){var s,r,q,p=B.a.n(c,16)
if(B.a.H(c,16)===0)return A.mz(a,b,p,d)
s=b+p+1
A.oc(a,b,c,d)
for(r=d.$flags|0,q=p;--q,q>=0;){r&2&&A.d(d)
if(!(q<d.length))return A.a(d,q)
d[q]=0}r=s-1
if(!(r>=0&&r<d.length))return A.a(d,r)
if(d[r]===0)s=r
return s},
r5(a,b,c,d){var s,r,q,p,o,n,m=B.a.n(c,16),l=B.a.H(c,16),k=16-l,j=B.a.A(1,l)-1,i=a.length
if(!(m>=0&&m<i))return A.a(a,m)
s=B.a.bU(a[m],l)
r=b-m-1
for(q=d.$flags|0,p=0;p<r;++p){o=p+m+1
if(!(o<i))return A.a(a,o)
n=a[o]
o=B.a.A(n&j,k)
q&2&&A.d(d)
if(!(p<d.length))return A.a(d,p)
d[p]=(o|s)>>>0
s=B.a.bU(n,l)}q&2&&A.d(d)
if(!(r>=0&&r<d.length))return A.a(d,r)
d[r]=s},
kP(a,b,c,d){var s,r,q,p,o=b-d
if(o===0)for(s=b-1,r=a.length,q=c.length;s>=0;--s){if(!(s<r))return A.a(a,s)
p=a[s]
if(!(s<q))return A.a(c,s)
o=p-c[s]
if(o!==0)return o}return o},
r3(a,b,c,d,e){var s,r,q,p,o,n
for(s=a.length,r=c.length,q=e.$flags|0,p=0,o=0;o<d;++o){if(!(o<s))return A.a(a,o)
n=a[o]
if(!(o<r))return A.a(c,o)
p+=n+c[o]
q&2&&A.d(e)
if(!(o<e.length))return A.a(e,o)
e[o]=p&65535
p=p>>>16}for(o=d;o<b;++o){if(!(o>=0&&o<s))return A.a(a,o)
p+=a[o]
q&2&&A.d(e)
if(!(o<e.length))return A.a(e,o)
e[o]=p&65535
p=p>>>16}q&2&&A.d(e)
if(!(b>=0&&b<e.length))return A.a(e,b)
e[b]=p},
ir(a,b,c,d,e){var s,r,q,p,o,n
for(s=a.length,r=c.length,q=e.$flags|0,p=0,o=0;o<d;++o){if(!(o<s))return A.a(a,o)
n=a[o]
if(!(o<r))return A.a(c,o)
p+=n-c[o]
q&2&&A.d(e)
if(!(o<e.length))return A.a(e,o)
e[o]=p&65535
p=0-(B.a.X(p,16)&1)}for(o=d;o<b;++o){if(!(o>=0&&o<s))return A.a(a,o)
p+=a[o]
q&2&&A.d(e)
if(!(o<e.length))return A.a(e,o)
e[o]=p&65535
p=0-(B.a.X(p,16)&1)}},
od(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k
if(a===0)return
for(s=b.length,r=d.length,q=d.$flags|0,p=0;--f,f>=0;e=l,c=o){o=c+1
if(!(c<s))return A.a(b,c)
n=b[c]
if(!(e>=0&&e<r))return A.a(d,e)
m=a*n+d[e]+p
l=e+1
q&2&&A.d(d)
d[e]=m&65535
p=B.a.n(m,65536)}for(;p!==0;e=l){if(!(e>=0&&e<r))return A.a(d,e)
k=d[e]+p
l=e+1
q&2&&A.d(d)
d[e]=k&65535
p=B.a.n(k,65536)}},
r4(a,b,c){var s,r,q,p=b.length
if(!(c>=0&&c<p))return A.a(b,c)
s=b[c]
if(s===a)return 65535
r=c-1
if(!(r>=0&&r<p))return A.a(b,r)
q=B.a.a0((s<<16|b[r])>>>0,a)
if(q>65535)return 65535
return q},
mY(a){var s=A.e0(a,null)
if(s!=null)return s
throw A.e(A.x(a,null,null))},
qb(a,b){a=A.ao(a,new Error())
if(a==null)a=A.bD(a)
a.stack=b.p(0)
throw a},
dQ(a,b,c,d){var s,r=c?J.k7(a,d):J.ml(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
mp(a,b,c){var s,r=A.k([],c.h("K<0>"))
for(s=J.aM(a);s.q();)B.d.l(r,c.a(s.gu()))
if(b)return r
r.$flags=1
return r},
bv(a,b){var s,r
if(Array.isArray(a))return A.k(a.slice(0),b.h("K<0>"))
s=A.k([],b.h("K<0>"))
for(r=J.aM(a);r.q();)B.d.l(s,r.gu())
return s},
z(a,b,c){var s,r
A.b4(b,"start")
s=c!=null
if(s){r=c-b
if(r<0)throw A.e(A.aO(c,b,null,"end",null))
if(r===0)return""}if(t.b.b(a))return A.qP(a,b,c)
if(s)a=J.pJ(a,c)
if(b>0)a=J.jm(a,b)
s=A.bv(a,t.S)
return A.qG(s)},
qP(a,b,c){var s=a.length
if(b>=s)return""
return A.qI(a,b,c==null||c>s?s:c)},
hd(a){return new A.cY(a,A.nF(a,!1,!0,!1,!1,""))},
mt(a,b,c){var s=J.aM(b)
if(!s.q())return a
if(c.length===0){do a+=A.v(s.gu())
while(s.q())}else{a+=A.v(s.gu())
while(s.q())a=a+c+A.v(s.gu())}return a},
qN(){return A.bE(new Error())},
qa(a){var s=Math.abs(a),r=a<0?"-":""
if(s>=1000)return""+a
if(s>=100)return r+"0"+s
if(s>=10)return r+"00"+s
return r+"000"+s},
nA(a){if(a>=100)return""+a
if(a>=10)return"0"+a
return"00"+a},
fC(a){if(a>=10)return""+a
return"0"+a},
nB(a,b){return new A.bG(1000*a+1e6*b)},
fE(a){if(typeof a=="number"||A.lF(a)||a==null)return J.bF(a)
if(typeof a=="string")return JSON.stringify(a)
return A.nS(a)},
qc(a,b){A.dl(a,"error",t.K)
A.dl(b,"stackTrace",t.l)
A.qb(a,b)},
ff(a){return new A.fe(a)},
H(a,b){return new A.b2(!1,null,b,a)},
ba(a,b,c){return new A.b2(!0,a,b,c)},
jS(a,b,c){return a},
nT(a){var s=null
return new A.d4(s,s,!1,s,s,a)},
nU(a,b){return new A.d4(null,null,!0,a,b,"Value not in range")},
aO(a,b,c,d,e){return new A.d4(b,c,!0,a,d,"Invalid value")},
bM(a,b,c){if(0>a||a>c)throw A.e(A.aO(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.e(A.aO(b,a,c,"end",null))
return b}return c},
b4(a,b){if(a<0)throw A.e(A.aO(a,0,null,b,null))
return a},
k6(a,b,c,d){return new A.fG(b,!0,a,d,"Index out of range")},
aB(a){return new A.ee(a)},
bA(a){return new A.ec(a)},
p(a){return new A.aH(a)},
ay(a){return new A.fy(a)},
x(a,b,c){return new A.bH(a,b,c)},
qj(a,b,c){var s,r
if(A.mZ(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.k([],t.s)
B.d.l($.b0,a)
try{A.tg(a,s)}finally{if(0>=$.b0.length)return A.a($.b0,-1)
$.b0.pop()}r=A.mt(b,t.hf.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
mk(a,b,c){var s,r
if(A.mZ(a))return b+"..."+c
s=new A.bQ(b)
B.d.l($.b0,a)
try{r=s
r.a=A.mt(r.a,a,", ")}finally{if(0>=$.b0.length)return A.a($.b0,-1)
$.b0.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
tg(a,b){var s,r,q,p,o,n,m,l=a.gF(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.q())return
s=A.v(l.gu())
B.d.l(b,s)
k+=s.length+2;++j}if(!l.q()){if(j<=5)return
if(0>=b.length)return A.a(b,-1)
r=b.pop()
if(0>=b.length)return A.a(b,-1)
q=b.pop()}else{p=l.gu();++j
if(!l.q()){if(j<=4){B.d.l(b,A.v(p))
return}r=A.v(p)
if(0>=b.length)return A.a(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gu();++j
for(;l.q();p=o,o=n){n=l.gu();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2;--j}B.d.l(b,"...")
return}}q=A.v(p)
r=A.v(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.d.l(b,m)
B.d.l(b,q)
B.d.l(b,r)},
kk(a,b,c,d,e){var s
if(B.o===c){s=J.am(a)
b=J.am(b)
return A.hw(A.aP(A.aP($.f_(),s),b))}if(B.o===d){s=J.am(a)
b=J.am(b)
c=J.am(c)
return A.hw(A.aP(A.aP(A.aP($.f_(),s),b),c))}if(B.o===e){s=J.am(a)
b=J.am(b)
c=J.am(c)
d=J.am(d)
return A.hw(A.aP(A.aP(A.aP(A.aP($.f_(),s),b),c),d))}s=J.am(a)
b=J.am(b)
c=J.am(c)
d=J.am(d)
e=J.am(e)
e=A.hw(A.aP(A.aP(A.aP(A.aP(A.aP($.f_(),s),b),c),d),e))
return e},
qw(a){var s,r,q=$.f_()
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.b7)(a),++r)q=A.aP(q,J.am(a[r]))
return A.hw(q)},
ab:function ab(a,b,c){this.a=a
this.b=b
this.c=c},
kQ:function kQ(){},
kR:function kR(){},
bt:function bt(a,b,c){this.a=a
this.b=b
this.c=c},
bG:function bG(a){this.a=a},
kY:function kY(){},
V:function V(){},
fe:function fe(a){this.a=a},
bS:function bS(){},
b2:function b2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
d4:function d4(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
fG:function fG(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
ee:function ee(a){this.a=a},
ec:function ec(a){this.a=a},
aH:function aH(a){this.a=a},
fy:function fy(a){this.a=a},
h6:function h6(){},
e9:function e9(){},
kZ:function kZ(a){this.a=a},
bH:function bH(a,b,c){this.a=a
this.b=b
this.c=c},
fH:function fH(){},
h:function h(){},
as:function as(a,b,c){this.a=a
this.b=b
this.$ti=c},
aG:function aG(){},
y:function y(){},
j6:function j6(){},
bQ:function bQ(a){this.a=a},
lj:function lj(){this.b=this.a=0},
l9:function l9(a){this.a=a},
aa(a){return new A.ag(a)},
ua(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=null
try{s=b.length===0?B.j:B.n.c0(b,null)
if(!t.f.b(s))throw A.e(B.f0)
r=A.b3(t.N,t.X)
J.n5(r,"ok",!0)
J.dq(r,A.u8(a,s))
h=r}catch(l){r=A.al(l)
if(r instanceof A.ag){q=r
h=A.C(["ok",!1,"error",q.a],t.N,t.X)}else if(r instanceof A.bH){p=r
h=A.C(["ok",!1,"error",A.rT(p)],t.N,t.X)}else if(r instanceof A.b2){o=r
r=o
k=r.d
j=k==null?null:J.bF(k)
if(j==null)j=""
r=r.c
i=r==null?"":r+": "
h=A.C(["ok",!1,"error",j.length===0?"Invalid input.":i+j],t.N,t.X)}else if(r instanceof A.aH){n=r
h=A.C(["ok",!1,"error",n.a],t.N,t.X)}else{m=r
h=A.C(["ok",!1,"error","Something went wrong: "+A.v(m)],t.N,t.X)}}return B.n.az(h,null)},
u8(c7,c8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=null,c2="algorithm",c3="keyFormat",c4="messageFormat",c5="outputFormat",c6="password"
switch(c7){case"hash":return A.rZ(c8)
case"hmac":s=A.aw(c8,c2)
r=$.dp().j(0,s)
q=r==null?c1:r.a
if(!(q instanceof A.F)||B.e.a4(s,"shake")||B.e.a4(s,"crc")||B.e.a4(s,"xxh")||s==="adler32")A.A(A.aa('HMAC is not available for "'+s+'".'))
p=A.cc(c8,"key",c3)
o=A.cc(c8,"message",c4)
n=new A.cE(q,t.L.a(p),t.o).i(o)
m=r.b
l=A.ac(c8,c5)
if(l==null)l="hex"
return A.C(["name","HMAC-"+m,"value",A.eP(n.a,l)],t.N,t.X)
case"convert":return A.rL(c8)
case"argon2Hash":return A.rz(c8)
case"argon2Verify":m=B.e.a6(A.aw(c8,"encoded"))
l=B.v.aJ(A.aw(c8,c6))
k=B.T.i(m)
m=k.d
j=m==null
i=j?c1:A.eT(m,c1,!1)
if(i==null)A.A(A.H("No password hash in the encoded string",c1))
h=A.pY(k.a)
g=k.b
g=A.e0(g==null?"0":g,c1)
f=A.pZ(g==null?0:g)
g=k.e
if(g==null)A.A(A.H("No paramters",c1))
e=g.j(0,"m")
if(e==null)A.A(A.H("Missing parameter: m",c1))
d=g.j(0,"t")
if(d==null)A.A(A.H("Missing parameter: t",c1))
c=g.j(0,"p")
if(c==null)A.A(A.H("Missing parameter: p",c1))
g=A.mY(d)
b=A.mY(c)
a=A.mY(e)
a0=k.c
a0=a0==null?c1:A.eT(a0,c1,!1)
m=j?c1:A.eT(m,c1,!1)
return A.C(["match",new A.fb(A.nl(m==null?c1:m.byteLength,g,c1,a,b,c1,a0,h,f)).dk(i,l)],t.N,t.X)
case"bcryptHash":a1=A.ae(c8,"cost",10,16,4)
m=B.v.aJ(A.aw(c8,c6))
l=A.tM(a1)
m=new A.fg(A.np(B.T.i(l))).i(m)
return A.C(["encoded",m.b.aT(m.a)],t.N,t.X)
case"bcryptVerify":m=B.e.a6(A.aw(c8,"encoded"))
l=B.v.aJ(A.aw(c8,c6))
k=B.T.i(m)
m=k.d
m.toString
a2=A.eT(B.e.ac(m,22),B.D,!0)
return A.C(["match",new A.fg(A.np(k)).dk(a2,l)],t.N,t.X)
case"scrypt":a3=A.ae(c8,"n",16384,1048576,2)
if((a3&a3-1)>>>0!==0)A.A(B.f3)
m=B.v.aJ(A.aw(c8,c6))
a4=A.mR(c8,16)
l=A.ae(c8,"r",8,64,1)
j=A.ae(c8,"p",1,16,1)
g=A.ae(c8,"length",32,1024,1)
if(a3<1)A.A(A.p("The cost must be at least 1"))
if(a3>16777215)A.A(A.p("The cost must be less than 2^24"))
if(g<1)A.A(A.p("The derivedKeyLength must be at least 1"))
if(l<1)A.A(A.p("The blockSize must be at least 1"))
if(j<1)A.A(A.p("The parallelism must be at least 1"))
if(l*j>33554431)A.A(A.p("The blockSize * parallelism is too big"))
p=new A.kq(a4,a3,l,j,g).i(m)
return A.C(["hex",A.aK(p.a,!1),"base64",p.d5()],t.N,t.X)
case"pbkdf2":s=A.ac(c8,c2)
if(s==null)s="sha256"
m=$.dp().j(0,s)
q=m==null?c1:m.a
if(q instanceof A.F)m=B.e.a4(s,"crc")||B.e.a4(s,"xxh")||s==="adler32"||B.e.a4(s,"shake")
else m=!0
if(m)A.A(A.aa('PBKDF2 is not available with "'+s+'".'))
m=A.mR(c8,16)
p=A.mr(B.U,A.ae(c8,"iterations",6e5,1e7,1),A.ae(c8,"length",32,1024,1),new A.cW(q,t.e),m).i(B.v.aJ(A.aw(c8,c6)))
return A.C(["hex",A.aK(p.a,!1),"base64",p.d5()],t.N,t.X)
case"aeadEncrypt":a5=A.ot(c8)
p=A.oN(c8)
a6=A.oQ(c8,a5,!0)
a7=A.mF(c8)
a8=A.cc(c8,"plaintext","plaintextFormat")
if(a5==="aes-gcm"){a9=new A.f2(p,B.V).cj(a6,a7).a.i(t.L.a(a8))
m=a9.length-16
b0=B.c.D(a9,0,m)
b1=B.c.a2(a9,m)}else{a9=(a5==="chacha20-poly1305"?A.p0():A.pe()).$4$aad$nonce(a8,p,a7,a6)
b0=new Uint8Array(A.U(a9.a))
b1=new Uint8Array(A.U(a9.b.a))}m=A.aK(b0,!1)
l=A.aK(b1,!1)
j=A.aK(a6,!1)
g=A.bv(a6,t.S)
B.d.S(g,b0)
B.d.S(g,b1)
return A.C(["ciphertext",m,"tag",l,"nonce",j,"combined",A.bY(g,c1,!0,!1)],t.N,t.X)
case"aeadDecrypt":return A.rw(c8)
case"random":return A.tt(c8)
case"uuid":return A.tH(c8)
case"totp":b2=A.oS(c8)
q=A.oR(c8)
b3=A.ae(c8,"period",30,3600,1)
b4=A.qQ(b2,q,A.ae(c8,"digits",6,8,6),A.nB(0,b3))
b5=c8.j(0,"time")
if(typeof b5=="number")b4.Q=B.F.aC(b5)*1000-Date.now()
m=Date.now()
l=b4.Q
b6=b3*1000
return A.C(["code",B.e.bt(B.a.p(b4.aK()),b4.a,"0"),"remaining",(b6-B.a.H(m+l,b6))/1000,"period",b3],t.N,t.X)
case"mlkem":return A.tm(c8)
case"punycode":return A.ts(c8)
case"aes":return A.rx(c8)
case"blake2mac":m=A.ac(c8,"variant")
b7=(m==null?"blake2b":m)==="blake2s"
b8=b7?32:64
m=b8*8
b9=A.ae(c8,"bits",m,m,8)
if(B.a.H(b9,8)!==0)A.A(B.eY)
p=A.cc(c8,"key",c3)
m=p.length
if(m===0||m>b8)A.A(A.aa("The key must be 1 to "+b8+" bytes. This one is "+m+" bytes."))
o=A.cc(c8,"message",c4)
m=t.L
l=b9>>>3
if(b7){l=A.nt(l,c1,c1,c1,c1).d
c0=A.nt(l,m.a(p),c1,c1,"BLAKE2s-"+(l<<3>>>0)+"/MAC").i(o)}else{l=A.nq(l,c1,c1,c1,c1).d
c0=A.nq(l,m.a(p),c1,c1,"BLAKE2b-"+(l<<3>>>0)+"/MAC").i(o)}m=b7?"BLAKE2s":"BLAKE2b"
l=A.ac(c8,c5)
if(l==null)l="hex"
return A.C(["name",m+"-"+b9+" (keyed)","value",A.eP(c0.a,l)],t.N,t.X)
case"hotp":return A.t_(c8)
default:throw A.e(A.aa('Unknown operation "'+c7+'".'))}},
rZ(a){var s,r,q,p,o,n="shakeBits",m=A.cc(a,"input","inputFormat"),l=A.tj(a,"algorithms")
if(l==null){s=$.dp()
r=A.n(s).h("aW<1>")
l=A.bv(new A.aW(s,r),r.h("h.E"))}q=A.ac(a,"outputFormat")
if(q==null)q="hex"
p=a.j(0,n)==null?null:A.ae(a,n,256,8192,8)
if(p!=null&&B.a.H(p,8)!==0)throw A.e(B.f7)
s=A.k([],t.fy)
for(r=l.length,o=0;o<l.length;l.length===r||(0,A.b7)(l),++o)s.push(new A.lD(l[o],p,m,q).$0())
return A.C(["bytes",m.length,"results",s],t.N,t.X)},
rL(a){var s,r=A.aw(a,"from"),q=A.aw(a,"to"),p=A.aw(a,"input")
if(B.e.a6(p).length===0)return A.C(["value","","bytes",0],t.N,t.X)
s=A.ce(p,r)
return A.C(["value",A.eP(s,q),"bytes",s.length],t.N,t.X)},
ce(a,b){var s,r,q,p,o,n,m=new A.lA(a)
switch(b){case"text":return B.v.aJ(a)
case"hex":case"HEX":s=m.$0()
return A.mW(B.e.a4(s,"0x")||B.e.a4(s,"0X")?B.e.ac(s,2):s,null)
case"binary":return B.fz.i(new A.a6(m.$0()))
case"decimal":r=B.e.ck(B.e.a6(a),A.hd("[\\s,]+"))
q=r.length
if(q===1){if(0>=q)return A.a(r,0)
q=r[0].length===0}else q=!1
if(q)return new Uint8Array(0)
q=A.k([],t.t)
for(p=r.length,o=0;o<r.length;r.length===p||(0,A.b7)(r),++o)q.push(new A.lz(r[o]).$0())
return new Uint8Array(A.U(q))
case"octal":return B.fH.i(new A.a6(m.$0()))
case"base64":case"base64url":case"base64-nopad":case"base64url-nopad":q=m.$0()
q=A.eW(q,"-","+")
n=A.eW(q,"_","/")
return A.eT(A.eW(n,"=",""),null,!1)
case"base32":case"base32-lower":case"base32-nopad":q=m.$0().toUpperCase()
return A.lT(A.eW(q,"=",""),null,!1)
case"base32-hex":return A.lT(m.$0().toUpperCase(),B.a5,!0)
case"base32-crockford":return A.lT(m.$0(),B.a7,!0)
case"base32-z":return A.lT(m.$0(),B.a6,!0)
case"base58":return A.jb(t.L.a(new A.a6(m.$0())),B.du,58)
case"base58-flickr":return A.jb(t.L.a(new A.a6(m.$0())),B.ds,58)
case"base58-ripple":return A.jb(t.L.a(new A.a6(m.$0())),B.cT,58)
case"base85":return B.fE.i(new A.a6(m.$0()))
case"z85":return B.fD.i(new A.a6(m.$0()))
case"base36":return A.jb(t.L.a(new A.a6(m.$0().toLowerCase())),B.cV,36)
case"base62":q=m.$0()
return A.jb(t.L.a(new A.a6(q)),B.dp,62)
case"percent":case"percent-component":return A.p3(B.e.a6(a),!1)
case"percent-form":return A.p3(B.e.a6(a),!0)
case"base45":return B.fB.i(new A.a6(B.e.a6(a)))
default:throw A.e(A.aa('Unknown format "'+b+'".'))}},
eP(a,b){var s,r,q,p=null
switch(b){case"text":try{s=A.mK(!1)
r=s.b.aP(a)
return r}catch(q){throw A.e(B.eX)}break
case"hex":return A.aK(a,!1)
case"HEX":return A.aK(a,!0)
case"binary":return A.z(B.fA.i(a),0,p)
case"octal":return A.z(B.fI.i(a),0,p)
case"base64":return A.bY(a,p,!0,!1)
case"base64-nopad":return A.bY(a,p,!1,!1)
case"base64url":return A.bY(a,p,!0,!0)
case"base64url-nopad":return A.bY(a,p,!1,!0)
case"base32":return A.eX(a,p,!1,!0)
case"base32-lower":return A.eX(a,p,!0,!0)
case"base32-nopad":return A.eX(a,p,!1,!1)
case"base32-hex":return A.eX(a,B.a5,!1,!0)
case"base32-crockford":return A.eX(a,B.a7,!1,!0)
case"base32-z":return A.eX(a,B.a6,!1,!0)
case"base58":return A.z(A.jc(t.L.a(a),B.cu),0,p)
case"base58-flickr":return A.z(A.jc(t.L.a(a),B.cF),0,p)
case"base58-ripple":return A.z(A.jc(t.L.a(a),B.cN),0,p)
case"base85":return A.z(B.fF.i(a),0,p)
case"z85":return A.z(B.fG.i(a),0,p)
case"base36":return A.z(A.jc(t.L.a(a),B.d5),0,p)
case"base62":return A.z(A.jc(t.L.a(a),B.cZ),0,p)
case"base45":return A.z(B.fC.i(a),0,p)
case"percent":return A.z(A.n1(a,p,!1,!1),0,p)
case"percent-component":return A.z(A.n1(a,p,!0,!1),0,p)
case"percent-form":return A.z(A.n1(a,p,!1,!0),0,p)
case"decimal":return B.c.W(a," ")
default:throw A.e(A.aa('Unknown format "'+b+'".'))}},
rz(a){var s,r,q,p,o,n=A.ac(a,"type")
if(n==null)n="argon2id"
A:{if("argon2id"===n){s=B.S
break A}if("argon2i"===n){s=B.R
break A}if("argon2d"===n){s=B.a2
break A}s=A.A(A.aa('Unknown Argon2 type "'+n+'".'))}r=A.ae(a,"memory",19456,1048576,8)
q=A.ae(a,"parallelism",1,16,1)
if(r<8*q)throw A.e(B.f1)
p=A.mR(a,16)
o=new A.fb(A.nl(A.ae(a,"length",32,1024,4),A.ae(a,"iterations",2,64,1),null,r,q,null,p,s,B.a4)).i(B.v.aJ(A.aw(a,"password")))
s=o.a
return A.C(["encoded",o.b.aT(s),"hex",A.aK(s,!1)],t.N,t.X)},
mR(a,b){var s=A.ac(a,"salt")
if((s==null?"":s).length===0)return new A.be(B.r.am(null)).ap(b)
return A.cc(a,"salt","saltFormat")},
rw(a){var s,r,q,p,o,n,m,l,k=A.ot(a),j=A.oN(a),i=A.oQ(a,k,!1),h=A.mF(a),g=A.ce(A.aw(a,"ciphertext"),"hex"),f=A.ce(A.aw(a,"tag"),"hex")
if(J.aq(f)!==16)throw A.e(B.f_)
s=null
if(k==="aes-gcm")try{o=new A.f2(j,B.V).cj(i,h)
n=A.bv(g,t.S)
r=n
J.dq(r,f)
s=o.b.i(t.L.a(r))}catch(m){if(A.al(m) instanceof A.aH)throw A.e(B.a0)
else throw m}else{q=k==="chacha20-poly1305"?A.p0():A.pe()
try{s=new Uint8Array(A.U(q.$5$aad$mac$nonce(g,j,h,f,i).a))}catch(m){if(A.al(m) instanceof A.aH)throw A.e(B.a0)
else throw m}}p=null
try{r=s
l=A.mK(!1)
p=l.b.aP(r)}catch(m){}return A.C(["text",p,"hex",A.aK(s,!1)],t.N,t.X)},
ot(a){var s=A.ac(a,"algorithm")
if(s==null)s="aes-gcm"
if(!B.aE.Y(s))throw A.e(A.aa('Unknown algorithm "'+s+'".'))
return s},
oN(a){var s=A.ce(A.aw(a,"key"),"hex"),r=A.ac(a,"algorithm")==="aes-gcm"
if(r&&!B.d.P(B.an,s.length))throw A.e(A.aa(u.c+s.length+" bytes."))
if(!r&&s.length!==32)throw A.e(A.aa("The key must be 32 bytes (64 hex digits). This one is "+s.length+" bytes."))
return s},
oQ(a,b,c){var s,r,q,p=B.aE.j(0,b)
p.toString
s=A.ac(a,"nonce")
if(s==null)s=""
if(B.e.a6(s).length===0){if(!c)throw A.e(B.eW)
return new A.be(B.r.am(null)).ap(p)}r=A.ce(s,"hex")
q=r.length
if(q!==p)throw A.e(A.aa("The nonce must be "+p+" bytes ("+p*2+" hex digits). This one is "+q+" bytes."))
return r},
mF(a){var s=A.ac(a,"aad")
return(s==null?"":s).length===0?null:A.cc(a,"aad","aadFormat")},
tt(a){var s,r,q,p=null,o=A.ae(a,"length",32,4096,1),n=A.ac(a,"kind")
if((n==null?"bytes":n)==="bytes"){n=new A.be(B.r.am(p)).ap(o)
s=A.ac(a,"format")
return A.C(["value",A.eP(n,s==null?"hex":s)],t.N,t.X)}n=J.a2(a.j(0,"lower"),!1)
s=J.a2(a.j(0,"upper"),!1)
r=J.a2(a.j(0,"numeric"),!1)
q=J.a2(a.j(0,"symbols"),!0)
if(n&&s&&r&&!q)throw A.e(B.eU)
return A.C(["value",new A.be(B.r.am(p)).eX(o,p,p,!n,!r,q,!s,p)],t.N,t.X)},
tH(a){var s=A.ae(a,"version",4,8,1),r=A.ae(a,"count",1,100,1),q=new A.lN(s,a),p=s===3||s===5,o=A.k([],t.s),n=0
for(;;){if(!(n<(p?1:r)))break
o.push(q.$0());++n}return A.C(["values",o],t.N,t.X)},
tn(a){var s
switch(a){case"dns":return"6ba7b810-9dad-11d1-80b4-00c04fd430c8"
case"url":return"6ba7b811-9dad-11d1-80b4-00c04fd430c8"
case"oid":return"6ba7b812-9dad-11d1-80b4-00c04fd430c8"
case"x500":return"6ba7b814-9dad-11d1-80b4-00c04fd430c8"
default:s=A.hd("^[0-9a-fA-F]{8}-([0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$")
if(!s.b.test(a))throw A.e(B.f2)
return a.toLowerCase()}},
tm(b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0="encapsulationKey",b1=A.ae(b2,"level",768,1024,512)
switch(b1){case 512:s=B.dG
break
case 768:s=B.dH
break
case 1024:s=B.dF
break
default:s=A.A(B.eV)}r=new A.be(B.r.am(null)).ap(64)
q=A.b5(r,0,32)
p=A.b5(r,32,64)
o=t.L
o.a(q)
o.a(p)
n=t.S
m=A.dn("d",q,A.d0([32],n))
l=A.dn("z",p,A.d0([32],n))
p=s.a
q=384*p
k=q+32
j=new Uint8Array(k)
p=768*p
i=p+96
h=new Uint8Array(i)
g=s.e
g.dr(m,j,h)
f=p+32
B.c.O(h,q,f,j)
p+=64
B.c.O(h,f,p,B.X.i(j).a)
B.c.O(h,p,i,l)
o.a(j)
e=o.a(new A.be(B.r.am(null)).ap(32))
d=A.dn(b0,j,A.d0([k],n))
c=A.dn("m",e,A.d0([32],n))
s.dR(d)
b=new Uint8Array(64)
B.c.O(b,0,32,c)
B.c.O(b,32,64,B.X.i(d).a)
a=B.E.i(b).a
k=s.gbl()
a0=new Uint8Array(k)
g.cg(d,c,A.b5(a,32,64),a0)
a1=new Uint8Array(A.U(A.b5(a,0,32)))
o.a(h)
o.a(a0)
h=A.dn("decapsulationKey",h,A.d0([i],n))
a2=A.dn("cipherText",a0,A.d0([s.gbl()],n))
a3=A.b5(h,0,q)
d=A.b5(h,q,f)
a4=A.b5(h,f,p)
a5=A.b5(h,p,i)
b=new Uint8Array(64)
g.dq(a3,a2,b)
B.c.O(b,32,64,a4)
a=B.E.i(b).a
q=s.gbl()
a6=new Uint8Array(q)
g.cg(d,A.b5(b,0,32),A.b5(a,32,64),a6)
a7=A.pX(a2,a6,s.gbl())
a8=A.qM(32)
a8.l(0,a5)
a8.l(0,a2)
a9=a8.a1().a
A.qr(a9,a,32,1-a7)
return A.C(["name","ML-KEM-"+b1,b0,A.aK(j,!1),"decapsulationKeySize",i,"ciphertext",A.aK(a0,!1),"bobSecret",A.aK(a1,!1),"aliceSecret",A.aK(a9,!1),"match",new A.bd(a9).aQ(new A.bd(a1))],t.N,t.X)},
ts(a){var s,r,q=B.e.a6(A.aw(a,"input")),p=J.a2(a.j(0,"domain"),!0)
if(q.length===0)return A.C(["value",""],t.N,t.X)
s=A.ac(a,"direction")
if((s==null?"encode":s)==="decode"){r=p?B.aQ:B.aP
s=r.b.i(q)}else{r=p?B.aQ:B.aP
s=r.a.i(q)}return A.C(["value",s],t.N,t.X)},
rx(b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9="ccm",b0="Key must be 16, 24, or 32 bytes",b1="IV must be exactly 16-bytes",b2=A.ac(b4,"mode"),b3=b2==null?"cbc":b2
if(!B.eR.P(0,b3))throw A.e(A.aa('Unknown AES mode "'+A.v(b3)+'".'))
m=A.ac(b4,"direction")
s=(m==null?"encrypt":m)==="decrypt"
l=A.ce(A.aw(b4,"key"),"hex")
k=J.a2(b3,"xts")
if(k&&!B.d.P(B.ci,l.length))throw A.e(A.aa("An XTS key is two AES keys joined: 32, 48 or 64 bytes (64, 96 or 128 hex digits). This one is "+l.length+" bytes."))
if(!k&&!B.d.P(B.an,l.length))throw A.e(A.aa(u.c+l.length+" bytes."))
m=A.ac(b4,"padding")
j=B.dK.j(0,m==null?"pkcs7":m)
if(j==null)j=A.A(B.f6)
switch(b3){case"ecb":m=0
break
case"ccm":m=13
break
case"ige":m=32
break
default:m=16
break}i=A.ac(b4,"iv")
h=B.e.a6(i==null?"":i)
if(m===0)g=new Uint8Array(0)
else if(h.length===0){if(s){if(J.a2(b3,a9))m="Enter the nonce used to encrypt."
else m="Enter the "+(J.a2(b3,"xts")?"tweak":"IV")+" used to encrypt."
throw A.e(A.aa(m))}g=new A.be(B.r.am(null)).ap(m)}else{g=A.ce(h,"hex")
switch(b3){case"ccm":i=g.length
i=i>=7&&i<=13
break
case"ige":i=g.length
i=i===16||i===32
break
default:i=g.length===16
break}if(!i){switch(b3){case"ccm":m="7 to 13 bytes"
break
case"ige":m="32 bytes (16 is also accepted)"
break
default:m="16 bytes (32 hex digits)"
break}if(J.a2(b3,a9))f="nonce"
else f=J.a2(b3,"xts")?"tweak":"IV"
throw A.e(A.aa("The "+f+" must be "+m+". This one is "+g.length+" bytes."))}}e=A.mF(b4)
d=A.ae(b4,"tagSize",16,16,4)
if(J.a2(b3,a9)&&(d&1)===1)throw A.e(B.f4)
r=A.cc(b4,"input","inputFormat")
q=null
switch(b3){case"ecb":i=l.length
if(i!==16&&i!==24&&i!==32)A.A(A.p(b0))
c=A.ak(l,t.L)
b=new A.jz(c,j)
a=new A.jy(c,j)
q=s?a:b
break
case"cbc":i=t.L
i.a(g)
if(g.length!==16)A.A(A.p(b1))
a0=A.ak(g,i)
c=A.ak(l,i)
b=new A.jq(c,j,a0)
a=new A.jp(c,j,a0)
q=s?a:b
break
case"pcbc":i=t.L
i.a(g)
if(g.length!==16)A.A(A.p(b1))
a0=A.ak(g,i)
c=A.ak(l,i)
b=new A.jJ(c,a0,j)
a=new A.jI(c,a0,j)
q=s?a:b
break
case"ige":i=t.L
i.a(g)
a1=l.length
if(a1!==16&&a1!==24&&a1!==32)A.A(A.p(b0))
a1=g.length
if(a1!==16&&a1!==32)A.A(A.p("IV must be 16 or 32-bytes"))
a0=A.ak(g,i)
c=A.ak(l,i)
b=new A.jF(c,a0,j)
a=new A.jE(c,a0,j)
q=s?a:b
break
case"ctr":t.L.a(g)
if(g.length!==16)A.A(A.p(b1))
q=new A.jw(l,g,64)
break
case"cfb8":i=A.nj(l,t.L.a(g),1)
q=s?i.b:i.a
break
case"cfb":i=A.nj(l,t.L.a(g),16)
q=s?i.b:i.a
break
case"ofb":i=t.L
i.a(g)
if(g.length!==16)A.A(A.p(b1))
a0=A.ak(g,i)
c=A.ak(l,i)
b=new A.f7(c,a0,16)
a=new A.f7(c,a0,16)
q=s?a:b
break
case"ccm":i=t.L
i.a(g)
t.T.a(e)
if(d<4||d>16||(d&1)===1)A.A(A.p("Tag size must be an even number between 4 and 16"))
c=A.ak(l,i)
a1=c.length
if(a1!==16&&a1!==24&&a1!==32)A.A(A.p(b0))
a0=A.ak(g,i)
i=a0.length
if(i<7||i>13)A.A(A.p("Nonce must be between 7 and 13 bytes"))
a2=e!=null?A.ak(e,t.Y):null
b=new A.ju(c,a0,a2,d)
a=new A.jt(c,a0,a2,d)
q=s?a:b
break
default:if(J.aq(r)<16)throw A.e(B.eZ)
i=t.L
i.a(g)
a1=l.length
if(a1!==32&&a1!==48&&a1!==64)A.A(A.p("Invalid key size: "+a1))
if(g.length!==16)A.A(A.p("The tweak (iv) must be 16-bytes"))
c=A.ak(l,i)
a3=c.length>>>1
a0=A.ak(g,i)
a4=B.c.D(c,0,a3)
a5=B.c.a2(c,a3)
b=new A.jM(a4,a5,a0)
a=new A.jL(a4,a5,a0)
q=s?a:b}p=null
try{p=q.i(r)}catch(a6){m=A.al(a6)
if(m instanceof A.aH){o=m
if(J.a2(b3,a9)&&s)throw A.e(B.a0)
throw A.e(A.aa(A.ry(o.a,b3,s)))}else throw a6}i=A.b3(t.N,t.X)
a1=p
a7=A.ac(b4,"outputFormat")
i.t(0,"value",A.eP(a1,a7==null?"hex":a7))
i.t(0,"bytes",J.aq(p))
if(m>0)i.t(0,"iv",A.aK(g,!1))
if(s){n=null
try{m=p
a8=A.mK(!1)
n=a8.b.aP(m)}catch(a6){}i.t(0,"text",n)}return i},
ry(a,b,c){var s=a.toLowerCase()
if(B.e.P(s,"pad")||B.e.P(s,"block")||B.e.P(s,"input size"))return c?"The data could not be decrypted with this key, IV and padding. Check them, and that the input is the whole ciphertext.":"Without padding, "+b.toUpperCase()+" needs the data to be a multiple of 16 bytes."
return a},
t_(a){var s,r,q,p,o=A.oS(a),n=A.oR(a),m=A.ae(a,"digits",6,8,6),l=A.ae(a,"counter",0,9007199254740991,0),k=A.ae(a,"count",5,20,1),j=new A.lE(o,m,n),i=A.k([],t.ez)
for(s=t.N,r=t.K,q=0;q<k;++q){p=l+q
i.push(A.C(["counter",p,"code",j.$1(p)],s,r))}return A.C(["codes",i],s,t.X)},
rM(a){var s,r,q,p=new Uint8Array(8)
for(s=a,r=7;r>=0;--r){q=B.a.H(s,256)
if(!(r<8))return A.a(p,r)
p[r]=q
s=B.a.n(s,256)}return p},
oS(a){var s,r,q=A.ac(a,"secret")
if(q==null)q=""
s=A.hd("[\\s-]")
r=A.eW(q,s,"")
if(r.length===0)throw A.e(B.f8)
return A.ce(r,"base32")},
oR(a){var s,r=A.ac(a,"algorithm")
if(r==null)r="sha1"
A:{if("sha1"===r){s=B.ak
break A}if("sha256"===r){s=B.W
break A}if("sha512"===r){s=B.al
break A}s=A.A(A.aa('Unknown algorithm "'+r+'".'))}return s},
aw(a,b){var s=a.j(0,b)
if(typeof s=="string")return s
if(s==null)return""
throw A.e(A.aa('"'+b+'" must be text.'))},
ac(a,b){var s=a.j(0,b)
return typeof s=="string"?s:null},
tj(a,b){var s,r,q=a.j(0,b)
if(t.j.b(q)){s=A.k([],t.s)
for(r=J.aM(q);r.q();)s.push(A.v(r.gu()))
return s}return null},
ae(a,b,c,d,e){var s,r=a.j(0,b)
if(typeof r=="number")s=B.F.aC(r)
else s=typeof r=="string"&&B.e.a6(r).length!==0?A.e0(B.e.a6(r),null):c
if(s==null)throw A.e(A.aa('"'+b+'" must be a whole number.'))
if(s<e||s>d)throw A.e(A.aa('"'+b+'" must be between '+e+" and "+d+"."))
return s},
cc(a,b,c){var s=A.aw(a,b),r=A.ac(a,c)
return A.ce(s,r==null?"text":r)},
rT(a){var s=a.a
if(s.length===0)return"The input is not valid for the chosen format."
return"The input is not valid for the chosen format: "+s},
ag:function ag(a){this.a=a},
lD:function lD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
lA:function lA(a){this.a=a},
lz:function lz(a){this.a=a},
lN:function lN(a,b){this.a=a
this.b=b},
lE:function lE(a,b,c){this.a=a
this.b=b
this.c=c},
p_(a,b){var s,r,q,p,o,n=A.tN(a,b)
if(n!=null)return A.C(["ok",!1,"error",n],t.N,t.X)
s=A.mo(a.x,t.N,t.X)
s.S(0,b)
r=t.f.a(B.n.c0(A.ua(a.b,B.n.az(s,null)),null))
q=r.j(0,"results")
if(t.j.b(q))for(s=J.aM(q),p=t.I;s.q();){o=s.gu()
if(p.b(o)&&o.j(0,"value")==null&&o.j(0,"note")!=null)o.t(0,"note","Not available in the JavaScript build yet. The native binary has it.")}return r},
tN(a,b){var s,r,q,p,o,n,m,l,k,j
for(s=b.gan(),s=s.gF(s),r=t.j,q=t.G;s.q();){p=s.gu()
o=p.a
n=a.b5(o)
if(n==null)return'"'+a.a+'" has no parameter "'+o+'".'
m=p.b
if(m==null)continue
p=n.b
o=!0
switch(p){case"string":o=typeof m=="string"
break
case"integer":if(!A.jd(m))o=typeof m=="number"&&m===B.F.f0(m)
break
case"boolean":o=A.lF(m)
break
case"array":o=r.b(m)&&J.pB(m,new A.lQ())
break
default:break}if(!o){switch(p){case"string":s="text"
break
case"integer":s="a whole number"
break
case"boolean":s="true or false"
break
default:s="a list of names"
break}return'"'+n.a+'" must be '+s+"."}l=n.d
if(l!=null)for(p=J.aM(r.b(m)?m:A.k([m],q));p.q();){k=p.gu()
if(!B.d.P(l,k))return'"'+A.v(k)+'" is not a valid '+n.a+". Choose one of: "+B.d.W(l,", ")+"."}}for(s=a.f,r=s.length,j=0;j<s.length;s.length===r||(0,A.b7)(s),++j){n=s[j]
if(n.e&&b.j(0,n.a)==null)return'"'+a.a+'" needs "'+n.a+'".'}return null},
lQ:function lQ(){},
d2(a,b,c,d,e){return new A.o(a,b,c,d,!1,e)},
bR(a,b,c,d,e,f,g,h,i,j){return new A.aA(f,g,j,i,d,h,a,b,c,e)},
oP(){var s,r,q=A.k([],t.s)
for(s=$.dp(),s=new A.cs(s,s.r,s.e,A.n(s).h("cs<1>"));s.q();){r=s.d
if(!B.e.a4(r,"shake")&&!B.e.a4(r,"crc")&&!B.e.a4(r,"xxh")&&r!=="adler32")q.push(r)}return q},
bm(a,b){return new A.o(a,"string","How "+b+" is written.",B.m,!1,"text")},
mV(a){var s,r,q
for(s=$.jj(),r=0;r<19;++r){q=s[r]
if(q.a===a)return q}return null},
o:function o(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
kn:function kn(){},
aA:function aA(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j},
eV(a){return A.u9(a)},
u9(b0){var s=0,r=A.mP(t.S),q,p=2,o=[],n=[],m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$eV=A.mT(function(b2,b3){if(b2===1){o.push(b3)
s=p}for(;;)A:switch(s){case 0:a9=b0.gds()
if(J.aq(a9)===0||B.d.P(B.df,J.na(a9))){if(J.aq(a9)>1){m=A.mV(J.jk(a9,1))
if(m==null){q=A.jf(b0,'Unknown tool "'+J.jk(a9,1)+'".',null)
s=1
break}e=A.pb(m)
A.ai(v.G.bitanonHost).out(e)
q=0
s=1
break}e=A.u6()
A.ai(v.G.bitanonHost).out(e)
q=0
s=1
break}d=J.na(a9)
if(d==="--version"||d==="-v"||d==="version"){A.ai(v.G.bitanonHost).out("bitanon 0.1.0\n")
q=0
s=1
break}if(d==="list"){for(e=$.jj(),c=v.G,b=0;b<19;++b){a=e[b]
A.ai(c.bitanonHost).out(a.a+"\n")}q=0
s=1
break}s=d==="mcp"?3:4
break
case 3:if(J.aq(a9)>1){q=A.jf(b0,'"bitanon mcp" takes no arguments.',null)
s=1
break}s=5
return A.eN(A.jg(b0),$async$eV)
case 5:q=0
s=1
break
case 4:m=A.mV(d)
if(m==null){q=A.jf(b0,'Unknown tool "'+d+'". Run "bitanon help" to see the tools.',null)
s=1
break}l=null
try{l=A.tq(m,J.nd(a9,1))}catch(b1){e=A.al(b1)
if(e instanceof A.eK){k=e
q=A.jf(b0,k.a,m)
s=1
break}else throw b1}if(l.d){e=A.pb(m)
A.ai(v.G.bitanonHost).out(e)
q=0
s=1
break}a1=l.a
a2=m.r
e=a2==null
s=!e&&!a1.Y(a2)?6:8
break
case 6:j=null
s=l.b!=null?9:11
break
case 9:try{e=l.b
e.toString
a3=A.bD(A.ai(v.G.bitanonHost).readFile(e))
if(typeof a3==="string")A.A(new A.fF('Cannot read "'+e+'": '+A.qm(A.aQ(a3))))
j=t.b.a(a3)}catch(b1){e=A.al(b1)
if(e instanceof A.fF){i=e
e=i.a
A.ai(v.G.bitanonHost).err("bitanon: "+e+"\n")
q=1
s=1
break}else throw b1}s=10
break
case 11:s=!A.ov(A.ai(v.G.bitanonHost).stdinIsTTY)&&m.b5(a2).e?12:13
break
case 12:e=A.k([],t.gN)
h=new A.kT(e)
e=new A.ca(A.dl(b0.gcl(),"stream",t.K),t.dd)
p=14
case 17:s=19
return A.eN(e.q(),$async$eV)
case 19:if(!b3){s=18
break}g=e.gu()
J.n6(h,g)
s=17
break
case 18:n.push(16)
s=15
break
case 14:n=[2]
case 15:p=2
s=20
return A.eN(e.aw(),$async$eV)
case 20:s=n.pop()
break
case 16:j=h.f1()
case 13:case 10:if(j!=null){a4=m.w
e=a4==null
if(!e&&!a1.Y(a4)){a1.t(0,a2,A.aK(j,!1))
a1.t(0,a4,"hex")}else{f=null
try{f=B.ah.aP(j)}catch(b1){if(A.al(b1) instanceof A.bH){A.ai(v.G.bitanonHost).err("bitanon: The input is not valid UTF-8 text.\n")
q=1
s=1
break}else throw b1}if(e)f=A.rK(f)
a1.t(0,a2,f)}}s=7
break
case 8:if(l.b!=null){e=e?'"'+m.a+'" does not read files.':"Give the "+m.b5(a2).a+" as an argument or with --file, not both."
q=A.jf(b0,e,m)
s=1
break}case 7:for(e=m.f,c=e.length,b=0;b<e.length;e.length===c||(0,A.b7)(e),++b){a5=e[b]
if(a5.e&&!a1.Y(a5.a)){e=a5.a
a6=e===a2?" Pass it as an argument, with --file, or on standard input.":" Pass "+a5.gao()+" <value>."
c=m.a
a7=v.G
A.ai(a7.bitanonHost).err("bitanon: "+('"'+c+'" needs the '+e+"."+a6)+"\n")
e=m.a
A.ai(a7.bitanonHost).err('Run "bitanon '+e+' --help" for usage.\n')
q=2
s=1
break A}}a8=A.p_(m,a1)
if(l.c){e=B.n.az(a8,null)
A.ai(v.G.bitanonHost).out(e+"\n")
q=J.a2(a8.j(0,"ok"),!0)&&!J.a2(a8.j(0,"match"),!1)?0:1
s=1
break}if(!J.a2(a8.j(0,"ok"),!0)){e=A.v(a8.j(0,"error"))
A.ai(v.G.bitanonHost).err("bitanon: "+e+"\n")
q=1
s=1
break}e=A.u7(m,a8,a1)
A.ai(v.G.bitanonHost).out(e)
q=J.a2(a8.j(0,"match"),!1)?1:0
s=1
break
case 1:return A.mI(q,r)
case 2:return A.mH(o.at(-1),r)}})
return A.mJ($async$eV,r)},
jf(a,b,c){var s,r=v.G
A.ai(r.bitanonHost).err("bitanon: "+b+"\n")
s=c==null?'Run "bitanon help" for usage.\n':'Run "bitanon '+c.a+' --help" for usage.\n'
A.ai(r.bitanonHost).err(s)
return 2},
rK(a){if(B.e.d8(a,"\r\n"))return B.e.a9(a,0,a.length-2)
if(B.e.d8(a,"\n"))return B.e.a9(a,0,a.length-1)
return a},
dg(a){return new A.eK(a)},
tq(a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=A.b3(t.N,t.X),a1=new A.lh(a0),a2={}
A:for(a2.a=0,s=t.bk,r=t.s,q=a3.r,p=q==null,o=!1;n=a2.a,n<a4.length;m={},n=a2.a,m.a=n,m.a=n+1,a2=m){l={}
k=a4[n]
n=!o
if(!n||!B.e.a4(k,"--")||k==="--"){if(k==="--"&&n){o=!0
continue A}if(k==="-h"&&n){a1.d=!0
continue A}if(p)throw A.e(A.dg('"'+a3.a+'" takes no arguments, only flags.'))
if(a0.Y(q))throw A.e(B.fR)
a0.t(0,q,k)
continue A}j=l.a=B.e.ac(k,2)
l.b=null
i=B.e.eR(j,"=")
if(i>=0){l.b=B.e.ac(j,i+1)
n=l.a=B.e.a9(j,0,i)}else n=j
h=new A.lJ(l,a2,a4)
switch(n){case"help":a1.d=!0
continue A
case"json":a1.c=!0
continue A
case"file":if(p)throw A.e(A.dg('"'+a3.a+'" does not read files.'))
a1.seM(h.$0())
continue A}g=A.oT(a3,n)
if(g==null&&B.e.a4(l.a,"no-")){g=A.oT(a3,B.e.ac(l.a,3))
f=g!=null&&g.b==="boolean"
if(!f)g=null}else f=!1
if(g==null)throw A.e(A.dg("Unknown option --"+l.a+"."))
switch(g.b){case"boolean":if(f){if(l.b!=null)throw A.e(A.dg("--"+l.a+" takes no value."))
a0.t(0,g.a,!1)}else{n=l.b
if(n!=null){e=n==="true"
if(!e&&n!=="false")throw A.e(A.dg("--"+l.a+" must be true or false."))
a0.t(0,g.a,e)}else a0.t(0,g.a,!0)}break
case"integer":d=A.e0(B.e.a6(h.$0()),null)
if(d==null)throw A.e(A.dg("--"+l.a+" must be a whole number."))
a0.t(0,g.a,d)
break
case"array":n=g.a
c=s.a(a0.j(0,n))
if(c==null)c=A.k([],r)
e=J.pH(h.$0(),",")
b=A.ah(e)
a=b.h("bK<1,m>")
J.dq(c,new A.bK(e,b.h("m(1)").a(new A.lH()),a).dA(0,a.h("ap(ar.E)").a(new A.lI())))
a0.t(0,n,c)
break
default:a0.t(0,g.a,h.$0())}}return a1},
oT(a,b){var s,r,q,p,o,n
for(s=a.f,r=s.length,q=b+"s",p=0;p<s.length;s.length===r||(0,A.b7)(s),++p){o=s[p]
n=B.e.ac(o.gao(),2)
if(n===b)return o
if(o.b==="array"&&n===q)return o}return null},
u7(a,b,c){var s,r,q,p,o,n,m,l,k,j="value",i=t.N,h=t.X,g=A.mo(b,i,h)
g.aR(0,"ok")
s=new A.bQ("")
r=new A.m3(s)
switch(a.b){case"hash":q=J.n9(t.j.a(g.j(0,"results")),t.f)
if(J.aq(q.a)===1){p=q.gdu(q)
i=p.j(0,j)
i=A.v(i==null?p.j(0,"note"):i)+"\n"
s.a+=i}else{i=A.b3(i,h)
for(h=q.$ti,o=new A.bf(q,q.gm(0),h.h("bf<u.E>")),h=h.h("u.E");o.q();){n=o.d
if(n==null)n=h.a(n)
m=A.aQ(n.j(0,"name"))
l=n.j(0,j)
i.t(0,m,l==null?n.j(0,"note"):l)}r.$1(i)}break
case"hmac":case"blake2mac":case"convert":case"punycode":case"random":i=A.v(g.j(0,j))+"\n"
s.a+=i
break
case"argon2Hash":case"bcryptHash":i=A.v(g.j(0,"encoded"))+"\n"
s.a+=i
break
case"argon2Verify":case"bcryptVerify":i=(J.a2(g.j(0,"match"),!0)?"match":"no match")+"\n"
s.a+=i
break
case"scrypt":case"pbkdf2":i=A.v(g.j(0,"hex"))+"\n"
s.a+=i
break
case"aeadDecrypt":i=g.j(0,"text")
i=A.v(i==null?g.j(0,"hex"):i)+"\n"
s.a+=i
break
case"aes":if(J.a2(c.j(0,"direction"),"decrypt")){k=c.j(0,"outputFormat")==null?g.j(0,"text"):null
i=A.v(k==null?g.j(0,j):k)+"\n"
s.a+=i}else if(g.j(0,"iv")==null){i=A.v(g.j(0,j))+"\n"
s.a+=i}else r.$1(A.C(["value",g.j(0,j),"iv",g.j(0,"iv")],i,h))
break
case"uuid":for(i=J.aM(t.j.a(g.j(0,"values")));i.q();){h=A.v(i.gu())+"\n"
s.a+=h}break
case"totp":i=A.v(g.j(0,"code"))+"\n"
s.a+=i
break
case"hotp":for(i=J.n9(t.j.a(g.j(0,"codes")),t.f),h=i.$ti,i=new A.bf(i,i.gm(0),h.h("bf<u.E>")),h=h.h("u.E");i.q();){o=i.d
if(o==null)o=h.a(o)
o=A.v(o.j(0,"counter"))+" "+A.v(o.j(0,"code"))+"\n"
s.a+=o}break
default:r.$1(g)}i=s.a
return i.charCodeAt(0)==0?i:i},
u6(){var s,r,q,p=$.jj(),o=B.d.bp(p,0,new A.m2(),t.S)
for(s=0,r="bitanon 0.1.0: hash, encode, encrypt and generate on your machine.\n\nUsage: bitanon <tool> [data] [options]\n       bitanon mcp          Run as an MCP server on stdio\n       bitanon help <tool>  Show a tool's options\n\nTools:\n";s<19;++s){q=p[s]
r+="  "+B.e.c8(q.a,o)+"  "+q.d+"\n"}p=r+"\nData comes from the argument, --file <path>, or standard input.\nAdd --json to any tool for machine-readable output.\n\nDocs: https://bitanon.dev/toolbox/cli/\n"
return p.charCodeAt(0)==0?p:p},
pb(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=new A.bQ(""),a=a0.e+"\n"
b.a=a
a+="\n"
b.a=a
s=a0.r
r=s==null?null:a0.b5(s)
q=r==null
p="Usage: bitanon "+a0.a
a=b.a=a+((q?p+" [options]":p+" ["+r.a+"] [options]")+"\n")
q=!q
if(q){a+="\n"
b.a=a
a=b.a=a+("The "+r.a+" comes from the argument, --file <path>, or standard input.\n")
p=a0.w
if(p!=null){a+="File and standard input bytes are read as is, unless you set "+a0.b5(p).gao()+".\n"
b.a=a}}a+="\n"
b.a=a
b.a=a+"Options:\n"
o=A.k([],t.bj)
for(a=a0.f,p=a.length,n=t.s,m=t.j,l=a0.x,k=0;k<a.length;a.length===p||(0,A.b7)(a),++k){j=a[k]
i=j.a
if(i===s)continue
switch(j.b){case"boolean":h=j.gao()+", --no-"+B.e.ac(j.gao(),2)
break
case"integer":h=j.gao()+" <n>"
break
case"array":h=j.gao()+" <a,b,...>"
break
default:h=j.gao()+" <value>"
break}g=l.j(0,i)
if(g==null)g=j.f
if(g==null)f=""
else f=" Default: "+A.v(m.b(g)?B.d.W(g,","):g)+"."
i=j.e?" Required.":""
B.d.l(o,A.k([h,j.c+f+i],n))
e=j.d
if(e!=null&&e.length<=12)B.d.l(o,A.k(["","One of: "+B.d.W(e,", ")+"."],n))}if(q)B.d.l(o,A.k(["--file <path>","Read the "+r.a+" from a file."],n))
B.d.l(o,A.k(["--json","Print the full result as JSON."],n))
B.d.l(o,A.k(["-h, --help","Show this help."],n))
d=B.d.bp(o,0,new A.m7(),t.S)
for(s=o.length,k=0;k<s;++k){c=o[k]
q=c.length
if(0>=q)return A.a(c,0)
p=B.e.c8(c[0],d)
if(1>=q)return A.a(c,1)
p="  "+p+"  "+c[1]+"\n"
b.a+=p}if(B.d.eC(a,new A.m8()))b.a=(b.a+="\n")+("Formats: "+B.d.W(B.m,", ")+".\n")
s=A.ah(a)
q=s.h("ap(1)").a(new A.m9())
for(a=B.d.gF(a),s=new A.cA(a,q,s.h("cA<1>"));s.q();){q=a.gu()
p=b.a+="\n"
n=B.e.ac(q.gao(),2)
q=q.d
q.toString
b.a=p+(n+": "+B.d.W(q,", ")+".\n")}a=b.a
return a.charCodeAt(0)==0?a:a},
eK:function eK(a){this.a=a},
lh:function lh(a){var _=this
_.a=a
_.b=null
_.d=_.c=!1},
lJ:function lJ(a,b,c){this.a=a
this.b=b
this.c=c},
lH:function lH(){},
lI:function lI(){},
m3:function m3(a){this.a=a},
m5:function m5(){},
m4:function m4(a,b){this.a=a
this.b=b},
m2:function m2(){},
m7:function m7(){},
m8:function m8(){},
m9:function m9(){},
fF:function fF(a){this.a=a},
jg(a){return A.ub(a)},
ub(a){var s=0,r=A.mP(t.H),q,p=2,o=[],n=[],m,l,k,j,i,h,g,f
var $async$jg=A.mT(function(b,c){if(b===1){o.push(c)
s=p}for(;;)A:switch(s){case 0:h=B.d.ga5(B.Y)
g=A.k([],t.t)
f=new A.m6(a,new A.kh(h))
h=new A.ca(A.dl(a.gcl(),"stream",t.K),t.dd)
p=3
case 6:s=8
return A.eN(h.q(),$async$jg)
case 8:if(!c){s=7
break}m=h.gu()
l=0
k=0
for(;;){j=k
i=J.aq(m)
if(typeof j!=="number"){q=j.f9()
n=[1]
s=4
break A}if(!(j<i))break
if(J.jk(m,k)===10){J.dq(g,J.pI(m,l,k))
f.$1(g)
J.pz(g)
j=k
if(typeof j!=="number"){q=j.ab()
n=[1]
s=4
break A}l=j+1}j=k
if(typeof j!=="number"){q=j.ab()
n=[1]
s=4
break A}k=j+1}J.dq(g,J.nd(m,l))
s=6
break
case 7:n.push(5)
s=4
break
case 3:n=[2]
case 4:p=2
s=9
return A.eN(h.aw(),$async$jg)
case 9:s=n.pop()
break
case 5:if(J.aq(g)!==0)f.$1(g)
case 1:return A.mI(q,r)
case 2:return A.mH(o.at(-1),r)}})
return A.mJ($async$jg,r)},
dh(a,b,c){var s=t.N
return A.C(["jsonrpc","2.0","id",a,"error",A.C(["code",b,"message",c],s,t.K)],s,t.X)},
m6:function m6(a,b){this.a=a
this.b=b},
kh:function kh(a){this.a=a},
f2:function f2(a,b){this.a=a
this.b=b},
b9:function b9(){},
f1:function f1(a,b){this.a=a
this.b=b},
cQ:function cQ(a,b){this.a=a
this.b=b},
cR:function cR(){},
jq:function jq(a,b,c){this.a=a
this.b=b
this.c=c},
jp:function jp(a,b,c){this.a=a
this.b=b
this.c=c},
jo:function jo(a,b){this.a=a
this.b=b},
hQ:function hQ(){},
hO:function hO(){},
hP:function hP(){},
ni(a,b,c,d){var s=new Uint32Array(4)
return new A.js(a,b,c,d,s,new Uint32Array(4))},
js:function js(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=$},
ju:function ju(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jt:function jt(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jr:function jr(a,b){this.a=a
this.b=b},
hT:function hT(){},
hR:function hR(){},
hS:function hS(){},
nj(a,b,c){if(c<1||c>16)throw A.e(A.p("sbyte must be between 1 and 16"))
if(b.length!==16)throw A.e(A.p("IV must be exactly 16-bytes"))
return new A.f4(new A.f5(!0,a,c,b),new A.f5(!1,a,c,b))},
f5:function f5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
f4:function f4(a,b){this.a=a
this.b=b},
hV:function hV(){},
hU:function hU(){},
jw:function jw(a,b,c){this.a=a
this.b=b
this.c=c},
jv:function jv(a,b){this.a=a
this.b=b},
hX:function hX(){},
hW:function hW(){},
jz:function jz(a,b){this.a=a
this.b=b},
jy:function jy(a,b){this.a=a
this.b=b},
jx:function jx(a,b){this.a=a
this.b=b},
nk(a,b,c,d){var s=new Uint32Array(4),r=new Uint32Array(4),q=new Uint32Array(4),p=new Uint32Array(4)
return new A.jA(d,b,a,c,s,r,q,p,new Uint32Array(512))},
bq(a,b){var s,r,q,p,o,n,m,l,k,j
for(s=0,r=0,q=0,p=0,o=0,n=0;n<4;++n){m=a[n]
for(l=m,k=128;l!==0;l=l>>>8,k-=32)for(j=128;j!==0;j=j>>>1,s+=4)if((l&j)!==0){if(!(s>=0&&s<512))return A.a(b,s)
r=(r^b[s])>>>0
m=s+1
if(!(m<512))return A.a(b,m)
q=(q^b[m])>>>0
m=s+2
if(!(m<512))return A.a(b,m)
p=(p^b[m])>>>0
m=s+3
if(!(m<512))return A.a(b,m)
o=(o^b[m])>>>0}s+=k}a.$flags&2&&A.d(a)
if(0>=4)return A.a(a,0)
a[0]=r
if(1>=4)return A.a(a,1)
a[1]=q
if(2>=4)return A.a(a,2)
a[2]=p
if(3>=4)return A.a(a,3)
a[3]=o},
jA:function jA(a,b,c,d,e,f,g,h,i){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=0
_.f=e
_.r=f
_.w=g
_.x=h
_.y=i
_.ch=_.ay=_.ax=_.at=_.as=_.Q=_.z=$},
jC:function jC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jB:function jB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
f6:function f6(a,b){this.a=a
this.b=b},
i_:function i_(){},
hY:function hY(){},
hZ:function hZ(){},
jF:function jF(a,b,c){this.a=a
this.b=b
this.c=c},
jE:function jE(a,b,c){this.a=a
this.b=b
this.c=c},
jD:function jD(a,b){this.a=a
this.b=b},
i2:function i2(){},
i0:function i0(){},
i1:function i1(){},
f7:function f7(a,b,c){this.b=a
this.c=b
this.d=c},
jG:function jG(a,b){this.a=a
this.b=b},
i4:function i4(){},
i3:function i3(){},
jJ:function jJ(a,b,c){this.a=a
this.b=b
this.c=c},
jI:function jI(a,b,c){this.a=a
this.b=b
this.c=c},
jH:function jH(a,b){this.a=a
this.b=b},
i7:function i7(){},
i5:function i5(){},
i6:function i6(){},
jM:function jM(a,b,c){this.a=a
this.b=b
this.c=c},
jL:function jL(a,b,c){this.a=a
this.b=b
this.c=c},
jK:function jK(a,b){this.a=a
this.b=b},
ia:function ia(){},
i8:function i8(){},
i9:function i9(){},
mh(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=a2.length,a=a3.length,a0=a1.$flags|0
if(a2.byteLength===16){a0&2&&A.d(a1)
a1[0]=1634760805
a1[1]=824206446
a1[2]=2036477238
a1[3]=1797285236
if(0>=b)return A.a(a2,0)
s=a2[0]
a1[4]=s
if(1>=b)return A.a(a2,1)
r=a2[1]
a1[5]=r
if(2>=b)return A.a(a2,2)
q=a2[2]
a1[6]=q
if(3>=b)return A.a(a2,3)
p=a2[3]
a1[7]=p
o=a2[0]
a1[8]=o
n=a2[1]
a1[9]=n
m=a2[2]
a1[10]=m
l=a2[3]
a1[11]=l
if(0>=a)return A.a(a3,0)
k=a3[0]
a1[12]=k
if(1>=a)return A.a(a3,1)
j=a3[1]
a1[13]=j
if(2>=a)return A.a(a3,2)
i=a3[2]
a1[14]=i
if(3>=a)return A.a(a3,3)
h=a3[3]
a1[15]=h
g=824206446
f=2036477238}else{a0&2&&A.d(a1)
a1[0]=1634760805
a1[1]=857760878
a1[2]=2036477234
a1[3]=1797285236
if(0>=b)return A.a(a2,0)
s=a2[0]
a1[4]=s
if(1>=b)return A.a(a2,1)
r=a2[1]
a1[5]=r
if(2>=b)return A.a(a2,2)
q=a2[2]
a1[6]=q
if(3>=b)return A.a(a2,3)
p=a2[3]
a1[7]=p
if(4>=b)return A.a(a2,4)
o=a2[4]
a1[8]=o
if(5>=b)return A.a(a2,5)
n=a2[5]
a1[9]=n
if(6>=b)return A.a(a2,6)
m=a2[6]
a1[10]=m
if(7>=b)return A.a(a2,7)
l=a2[7]
a1[11]=l
if(0>=a)return A.a(a3,0)
k=a3[0]
a1[12]=k
if(1>=a)return A.a(a3,1)
j=a3[1]
a1[13]=j
if(2>=a)return A.a(a3,2)
i=a3[2]
a1[14]=i
if(3>=a)return A.a(a3,3)
h=a3[3]
a1[15]=h
g=857760878
f=2036477234}for(e=0,d=1634760805,c=1797285236;e<10;++e){d+=s
b=k^d
k=(b<<16^b>>>16)>>>0
o+=k
b=s^o
s=(b<<12^b>>>20)>>>0
d+=s
b=k^d
k=(b<<8^b>>>24)>>>0
o+=k
b=s^o
s=(b<<7^b>>>25)>>>0
g+=r
b=j^g
j=(b<<16^b>>>16)>>>0
n+=j
b=r^n
r=(b<<12^b>>>20)>>>0
g+=r
b=j^g
j=(b<<8^b>>>24)>>>0
n+=j
b=r^n
r=(b<<7^b>>>25)>>>0
f+=q
b=i^f
i=(b<<16^b>>>16)>>>0
m+=i
b=q^m
q=(b<<12^b>>>20)>>>0
f+=q
b=i^f
i=(b<<8^b>>>24)>>>0
m+=i
b=q^m
q=(b<<7^b>>>25)>>>0
c+=p
b=h^c
h=(b<<16^b>>>16)>>>0
l+=h
b=p^l
p=(b<<12^b>>>20)>>>0
c+=p
b=h^c
h=(b<<8^b>>>24)>>>0
l+=h
b=p^l
p=(b<<7^b>>>25)>>>0
d+=r
b=h^d
h=(b<<16^b>>>16)>>>0
m+=h
b=r^m
r=(b<<12^b>>>20)>>>0
d+=r
b=h^d
h=(b<<8^b>>>24)>>>0
m+=h
b=r^m
r=(b<<7^b>>>25)>>>0
g+=q
b=k^g
k=(b<<16^b>>>16)>>>0
l+=k
b=q^l
q=(b<<12^b>>>20)>>>0
g+=q
b=k^g
k=(b<<8^b>>>24)>>>0
l+=k
b=q^l
q=(b<<7^b>>>25)>>>0
f+=p
b=j^f
j=(b<<16^b>>>16)>>>0
o+=j
b=p^o
p=(b<<12^b>>>20)>>>0
f+=p
b=j^f
j=(b<<8^b>>>24)>>>0
o+=j
b=p^o
p=(b<<7^b>>>25)>>>0
c+=s
b=i^c
i=(b<<16^b>>>16)>>>0
n+=i
b=s^n
s=(b<<12^b>>>20)>>>0
c+=s
b=i^c
i=(b<<8^b>>>24)>>>0
n+=i
b=s^n
s=(b<<7^b>>>25)>>>0}if(a4){a0&2&&A.d(a1)
a1[0]=d
a1[1]=g
a1[2]=f
a1[3]=c
a1[4]=s
a1[5]=r
a1[6]=q
a1[7]=p
a1[8]=o
a1[9]=n
a1[10]=m
a1[11]=l
a1[12]=k
a1[13]=j
a1[14]=i
a1[15]=h}else{b=a1[0]
a0&2&&A.d(a1)
a1[0]=b+d
a1[1]=a1[1]+g
a1[2]=a1[2]+f
a1[3]=a1[3]+c
a1[4]=a1[4]+s
a1[5]=a1[5]+r
a1[6]=a1[6]+q
a1[7]=a1[7]+p
a1[8]=a1[8]+o
a1[9]=a1[9]+n
a1[10]=a1[10]+m
a1[11]=a1[11]+l
a1[12]=a1[12]+k
a1[13]=a1[13]+j
a1[14]=a1[14]+i
a1[15]=a1[15]+h}},
co:function co(a,b,c){this.a=a
this.b=b
this.c=c},
d7:function d7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
iw:function iw(){},
j9:function j9(){},
dK:function dK(a,b,c){this.a=a
this.b=b
this.c=c},
qr(a,b,c,d){var s,r,q,p,o,n
d=-d
for(s=a.length,r=b.length,q=a.$flags|0,p=0;p<c;++p){if(!(p<s))return A.a(a,p)
o=a[p]
if(!(p<r))return A.a(b,p)
n=b[p]
q&2&&A.d(a)
a[p]=o^d&(o^n)}},
dR:function dR(a,b,c,d){var _=this
_.a=a
_.c=b
_.d=c
_.e=d},
cL(a,b){if(b==null)return a.length
else if(b>a.length)throw A.e(A.p("Invalid block size"))
return b},
by:function by(){},
iL:function iL(){},
ja:function ja(){},
iu:function iu(){},
ib:function ib(){},
iM:function iM(){},
lP(a,b,c,d,e,f){var s,r,q,p,o,n,m=t.L
m.a(a)
m.a(b)
s=t.T
s.a(e)
s.a(f)
s.a(c)
r=A.dn("key",b,A.d0([16,32],t.S))
q=A.ak(f,m)
s=q.length
p=s===12
o=p?4:8
if(!(s===16))if(s===8){q=new Uint8Array(16)
q[0]=1
s=f.length
if(0>=s)return A.a(f,0)
q[8]=f[0]
if(1>=s)return A.a(f,1)
q[9]=f[1]
if(2>=s)return A.a(f,2)
q[10]=f[2]
if(3>=s)return A.a(f,3)
q[11]=f[3]
if(4>=s)return A.a(f,4)
q[12]=f[4]
if(5>=s)return A.a(f,5)
q[13]=f[5]
if(6>=s)return A.a(f,6)
q[14]=f[6]
if(7>=s)return A.a(f,7)
q[15]=f[7]}else if(p){q=new Uint8Array(16)
q[0]=1
s=f.length
if(0>=s)return A.a(f,0)
q[4]=f[0]
if(1>=s)return A.a(f,1)
q[5]=f[1]
if(2>=s)return A.a(f,2)
q[6]=f[2]
if(3>=s)return A.a(f,3)
q[7]=f[3]
if(4>=s)return A.a(f,4)
q[8]=f[4]
if(5>=s)return A.a(f,5)
q[9]=f[5]
if(6>=s)return A.a(f,6)
q[10]=f[6]
if(7>=s)return A.a(f,7)
q[11]=f[7]
if(8>=s)return A.a(f,8)
q[12]=f[8]
if(9>=s)return A.a(f,9)
q[13]=f[9]
if(10>=s)return A.a(f,10)
q[14]=f[10]
if(11>=s)return A.a(f,11)
q[15]=f[11]}else A.A(A.ba(f,"nonce","length must be one of [8, 12, 16] bytes"))
s=new A.co(r,q,o)
n=new A.fv(new A.bg(s.ci()),s)
if(e!=null){m.a(e)
m=!n.by(a,c).aQ(e)}else m=!1
if(m)throw A.e(A.p("Message authenticity check failed"))
m=n.cm(0,a,c)
return new A.cQ(m.a,m.b)},
fv:function fv(a,b){this.a=a
this.b=b},
iv:function iv(){},
X:function X(){},
a9:function a9(){},
aN:function aN(){},
ea:function ea(){},
ka:function ka(){},
ak(a,b){if(t.V.b(a)){if(a.byteOffset===0&&a.length===J.nc(B.c.gk(a)))return a
return B.c.a2(a,0)}else if(t.ak.b(a)){if(a.byteOffset===0&&a.byteLength===J.nc(B.c.gk(a)))return J.G(B.c.gk(a),0,null)
return B.c.a2(J.G(B.c.gk(a),a.byteOffset,a.byteLength),0)}else if(t.L.b(a))return new Uint8Array(A.U(a))
else return new Uint8Array(A.U(J.pK(a)))},
dn(a,b,c){var s,r,q
if(!c.P(0,b.length)){s=A.bv(c,c.$ti.c)
B.d.dv(s,new A.ma())
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=""+s[0]+" bytes"}else q="one of ["+B.d.W(s,", ")+"] bytes"
throw A.e(A.ba(b,a,"length must be "+q))}return A.ak(b,t.L)},
ma:function ma(){},
mb(a,b,c,d,e,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=t.L
f.a(a)
f.a(b)
s=t.T
s.a(e)
s.a(a0)
s.a(c)
s=b.length
if(s!==16&&s!==32)A.A(A.H("The key should be either 16 or 32 bytes",null))
s=a0.length
if(s===28)r=4
else{if(!(s===32))if(s!==24)A.A(A.H("The nonce should be either 24, 28 or 32 bytes",null))
r=8}q=A.ak(b,f)
p=A.ak(a0,f)
s=new Uint8Array(32)
o=new Uint8Array(16)
n=new A.co(s,o,r)
m=new Uint32Array(16)
l=J.r(B.c.gk(q),0,null)
k=J.r(B.c.gk(p),0,null)
j=J.r(B.c.gk(o),0,null)
i=J.r(B.c.gk(s),0,null)
A.mh(m,l,k,!0)
s=m[0]
i.$flags&2&&A.d(i)
o=i.length
if(0>=o)return A.a(i,0)
i[0]=s
s=m[1]
if(1>=o)return A.a(i,1)
i[1]=s
s=m[2]
if(2>=o)return A.a(i,2)
i[2]=s
s=m[3]
if(3>=o)return A.a(i,3)
i[3]=s
s=m[12]
if(4>=o)return A.a(i,4)
i[4]=s
s=m[13]
if(5>=o)return A.a(i,5)
i[5]=s
s=m[14]
if(6>=o)return A.a(i,6)
i[6]=s
s=m[15]
if(7>=o)return A.a(i,7)
i[7]=s
s=p.length
if(s===32){s=k.length
if(4>=s)return A.a(k,4)
o=k[4]
j.$flags&2&&A.d(j)
h=j.length
if(0>=h)return A.a(j,0)
j[0]=o
if(5>=s)return A.a(k,5)
o=k[5]
if(1>=h)return A.a(j,1)
j[1]=o
if(6>=s)return A.a(k,6)
o=k[6]
if(2>=h)return A.a(j,2)
j[2]=o
if(7>=s)return A.a(k,7)
s=k[7]
if(3>=h)return A.a(j,3)
j[3]=s}else{j.$flags&2&&A.d(j)
o=j.length
if(0>=o)return A.a(j,0)
j[0]=1
if(1>=o)return A.a(j,1)
j[1]=0
h=k.length
if(s===28){if(4>=h)return A.a(k,4)
j[1]=k[4]
if(5>=h)return A.a(k,5)
s=k[5]
if(2>=o)return A.a(j,2)
j[2]=s
if(6>=h)return A.a(k,6)
h=k[6]
if(3>=o)return A.a(j,3)
j[3]=h}else{if(4>=h)return A.a(k,4)
s=k[4]
if(2>=o)return A.a(j,2)
j[2]=s
if(5>=h)return A.a(k,5)
h=k[5]
if(3>=o)return A.a(j,3)
j[3]=h}}g=new A.hH(new A.bg(n.ci()),new A.d7(n,q,p,d))
if(e!=null){f.a(e)
f=!g.by(a,c).aQ(e)}else f=!1
if(f)throw A.e(A.p("Message authenticity check failed"))
f=g.cm(0,a,c)
return new A.cQ(f.a,f.b)},
hH:function hH(a,b){this.a=a
this.b=b},
j8:function j8(){},
k0:function k0(){},
mL(a,b){var s,r=a.a
if(!(b>=0&&b<r.length))return A.a(r,b)
s=r.charCodeAt(b)
if(s>=48&&s<=57)return s-48
s=(s|32)-97
if(s<0||s>5)throw A.e(A.x("Invalid character "+a.j(0,b)+" at "+b,null,null))
return s+10},
ei:function ei(a,b){this.c=a
this.a=b},
ii:function ii(a){this.a=a},
dt:function dt(a){this.a=a},
cg(a,b){var s,r=a.a
if(!(b>=0&&b<r.length))return A.a(r,b)
s=r.charCodeAt(b)-48
if(s!==0&&s!==1)throw A.e(A.x("Invalid character "+a.j(0,b)+" at "+b,null,null))
return s},
ik:function ik(a){this.a=a},
ij:function ij(a){this.a=a},
bs:function bs(a,b,c){this.c=a
this.d=b
this.a=c},
bZ:function bZ(a,b,c){this.c=a
this.d=b
this.a=c},
br:function br(a,b){this.a=a
this.b=b},
kO(a,b,c){var s,r,q,p,o,n,m=null
for(s=b+c,r=a.a,q=r.length,p=b;p<s;++p){if(!(p>=0&&p<q))return A.a(r,p)
o=r.charCodeAt(p)
n=!0
if(o<95){if(!(o<95))return A.a(B.l,o)
n=B.l[o]<0}if(n)return new A.bH("Invalid character "+o+" at "+p,m,m)}return new A.bH("Invalid group at "+b,m,m)},
im:function im(a){this.a=a},
il:function il(a){this.a=a},
c0:function c0(a,b,c){this.c=a
this.d=b
this.a=c},
cS:function cS(a,b,c){this.c=a
this.d=b
this.a=c},
c_:function c_(a,b){this.a=a
this.b=b},
cf(a,b){var s,r=a.a
if(!(b>=0&&b<r.length))return A.a(r,b)
s=r.charCodeAt(b)-48
if(s<0||s>7)throw A.e(A.x("Invalid character "+a.j(0,b)+" at "+b,null,null))
return s},
ip:function ip(a){this.a=a},
io:function io(a){this.a=a},
ek:function ek(a,b,c,d){var _=this
_.c=a
_.d=b
_.e=c
_.a=d},
ej:function ej(a,b,c,d){var _=this
_.c=a
_.d=b
_.e=c
_.a=d},
fz:function fz(a,b){var _=this
_.a=a
_.d=_.c=_.b=null
_.e=b},
fB:function fB(){},
k4:function k4(){},
fA:function fA(){},
oM(a){var s,r,q,p=a.length
if(p<1||p>32)return!1
for(s=0;s<p;++s){r=a.charCodeAt(s)
if(!(r>=97&&r<=122))q=r>=48&&r<=57||r===45
else q=!0
if(!q)return!1}return!0},
tf(a){var s,r,q,p=a.length
if(p>=1)s=p>1&&a.charCodeAt(0)===48
else s=!0
if(s)return!1
for(r=0;r<p;++r){q=a.charCodeAt(r)
if(q<48||q>57)return!1}return!0},
mO(a,b){var s,r,q,p=a.length
if(p===0)return b
for(s=0;s<p;++s){r=a.charCodeAt(s)
q=!0
if(!(r>=97&&r<=122))if(!(r>=65&&r<=90))q=r>=45&&r<=57||r===43
if(!q)return!1}return!0},
cp:function cp(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dc:function dc(a,b,c){this.c=a
this.d=b
this.a=c},
eu:function eu(a,b){this.c=a
this.a=b},
d3:function d3(a,b){this.a=a
this.b=b},
os(a,b,c){var s
a=c?B.a.n(a,700):B.a.n(a,2)
a+=B.a.a0(a,b)
for(s=0;a>455;){a=B.a.n(a,35)
s+=36}return s+B.a.a0(36*a,a+38)},
rY(a,b,c){var s=new Uint16Array(2*a.length+c)
B.aG.O(s,0,b,a)
return s},
oF(b0,b1,b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=null,a5="Overflow: delta above 4294967295",a6=b3.c,a7=b3.a,a8=b3.b,a9=b2-b1
if(a6.length<a9)a6=b3.c=new Int32Array(a9)
for(a9=a6.$flags|0,s=b0.length,r=a7.$flags|0,q=b1,p=0,o=0,n=1114111;q<b2;++q){if(!(q<s))return A.a(b0,q)
m=b0.charCodeAt(q)
if(m<128){l=a8+1
r&2&&A.d(a7)
if(!(a8<a7.length))return A.a(a7,a8)
a7[a8]=m
k=p+1
a9&2&&A.d(a6)
if(!(p<a6.length))return A.a(a6,p)
a6[p]=m;++o
a8=l
p=k
continue}if(m>=55296&&m<=57343){if(m<=56319&&q+1<b2){j=q+1
if(!(j<s))return A.a(b0,j)
i=b0.charCodeAt(j)
if(i>=56320&&i<=57343){m=65536+(m-55296<<10>>>0)+(i-56320)
q=j}}if(m<65536)throw A.e(A.x("Unpaired surrogate "+m+" at "+q,a4,a4))}k=p+1
a9&2&&A.d(a6)
if(!(p<a6.length))return A.a(a6,p)
a6[p]=m
if(m<n)n=m
p=k}if(o>0){l=a8+1
r&2&&A.d(a7)
if(!(a8<a7.length))return A.a(a7,a8)
a7[a8]=45
a8=l}for(a9=a6.length,h=o,g=128,f=0,e=72;h<p;n=c){s=n-g
r=h+1
if(s>B.a.a0(4294967295-f,r))throw A.e(A.x(a5,a4,a4))
f+=s*r
for(d=0,c=1114111;d<p;++d){if(!(d<a9))return A.a(a6,d)
m=a6[d]
if(m<n){++f
if(f>4294967295)throw A.e(A.x(a5,a4,a4))}else if(m===n){s=a7.length
if(a8+11>s){b=new Uint8Array(2*s+11)
B.c.O(b,0,a8,a7)
a7=b}for(s=a7.$flags|0,r=e+26,a=f,a0=36;;a0+=36,a8=l,a=a2){if(a0<=e)a1=1
else a1=a0>=r?26:a0-e
if(a<a1)break
i=36-a1
a2=B.a.a0(a-a1,i)
l=a8+1
j=a-a2*i
if(!(j>=0&&j<36))return A.a(B.I,j)
j=B.I[j]
s&2&&A.d(a7)
if(!(a8>=0&&a8<a7.length))return A.a(a7,a8)
a7[a8]=j}l=a8+1
if(!(a>=0&&a<36))return A.a(B.I,a)
r=B.I[a]
s&2&&A.d(a7)
if(!(a8>=0&&a8<a7.length))return A.a(a7,a8)
a7[a8]=r
a3=h+1
e=A.os(f,a3,h===o)
a8=l
h=a3
f=0}else if(m<c)c=m}++f
g=n+1}b3.a=a7
b3.b=a8},
oD(a7,a8,a9,b0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=null,a4="Invalid character ",a5=b0.c,a6=a9-a8
if(a5.length<a6)a5=b0.c=new Int32Array(a6)
for(s=a9-1,a6=a7.length;s>=a8;--s){if(!(s<a6))return A.a(a7,s)
if(a7.charCodeAt(s)===45)break}if(s<a8)s=a8
for(r=a5.$flags|0,q=a8;q<s;++q){if(!(q<a6))return A.a(a7,q)
p=a7.charCodeAt(q)
if(p>=128)throw A.e(A.x(a4+p+" at "+q,a3,a3))
o=q-a8
r&2&&A.d(a5)
if(!(o>=0&&o<a5.length))return A.a(a5,o)
a5[o]=p}n=s-a8
q=s>a8?s+1:a8
o=a5.length
m=n
l=128
k=0
j=72
for(;q<a9;k=h,m=c){for(i=j+26,h=k,g=36,f=1;;g+=36){if(q>=a9)throw A.e(A.x("Incomplete input: missing digit at "+q,a3,a3))
if(!(q>=0&&q<a6))return A.a(a7,q)
p=a7.charCodeAt(q)
e=p<133?B.dE[p]:-1
if(e<0)throw A.e(A.x(a4+p+" at "+q,a3,a3))
if(e>B.a.a0(4294967295-h,f))throw A.e(A.x("Overflow at "+q+": integer above 4294967295",a3,a3));++q
h+=e*f
if(g<=j)d=1
else d=g>=i?26:g-j
if(e<d)break
f*=36-d}c=m+1
j=A.os(h-k,c,k===0)
d=B.a.a0(h,c)
if(d>1114111-l)throw A.e(A.x("Invalid code point at "+q+": above U+10FFFF",a3,a3))
l+=d
k=h-d*c
if(l>=55296&&l<=57343)throw A.e(A.x("Invalid code point "+l+" at "+q+": a surrogate",a3,a3))
for(b=m;b>k;b=a){a=b-1
if(!(a>=0&&a<o))return A.a(a5,a)
i=a5[a]
r&2&&A.d(a5)
if(!(b>=0&&b<o))return A.a(a5,b)
a5[b]=i}h=k+1
r&2&&A.d(a5)
if(!(k>=0&&k<o))return A.a(a5,k)
a5[k]=l}a0=b0.a
a1=b0.b
a6=2*m
if(a1+a6>a0.length)a0=A.rY(a0,a1,a6)
for(a6=a0.$flags|0,b=0;b<m;++b){if(!(b<o))return A.a(a5,b)
p=a5[b]
a2=a1+1
if(p<65536){a6&2&&A.d(a0)
if(!(a1<a0.length))return A.a(a0,a1)
a0[a1]=p
a1=a2}else{p-=65536
a6&2&&A.d(a0)
r=a0.length
if(!(a1<r))return A.a(a0,a1)
a0[a1]=55296+(p>>>10)
a1=a2+1
if(!(a2<r))return A.a(a0,a2)
a0[a2]=56320+(p&1023)}}b0.a=a0
b0.b=a1
return m-n},
rR(a,b){var s,r,q,p,o,n,m,l,k,j,i=a.length
for(s=0,r=0,q=!0;s<=i;++s){if(s<i){p=a.charCodeAt(s)
if(p!==46){if(p<128)continue
if(p!==12290&&p!==65294&&p!==65377){q=!1
continue}}}o=b.a
n=b.b
m=o.length
if(n+s-r+6>m){l=new Uint8Array(2*m+(s-r+6))
B.c.O(l,0,n,o)
b.a=l
o=l}if(r>0){k=n+1
o.$flags&2&&A.d(o)
if(!(n<o.length))return A.a(o,n)
o[n]=46
n=k}if(q){for(m=o.$flags|0,j=r;j<s;++j,n=k){k=n+1
if(!(j>=0))return A.a(a,j)
m&2&&A.d(o)
if(!(n<o.length))return A.a(o,n)
o[n]=a.charCodeAt(j)}b.b=n}else{k=n+1
o.$flags&2&&A.d(o)
m=o.length
if(!(n<m))return A.a(o,n)
o[n]=120
n=k+1
if(!(k<m))return A.a(o,k)
o[k]=110
k=n+1
if(!(n<m))return A.a(o,n)
o[n]=45
if(!(k<m))return A.a(o,k)
o[k]=45
b.b=k+1
A.oF(a,r,s,b)}r=s+1
q=!0}},
rN(a,b){var s,r,q,p,o,n,m,l,k,j,i=null,h=a.length
for(s=0,r=0;s<=h;++s){if(s<h){q=a.charCodeAt(s)
if(q>=128)throw A.e(A.x("Invalid character "+q+" at "+s,i,i))
if(q!==46)continue}p=b.a
o=b.b
n=p.length
if(o+s-r+1>n){m=new Uint16Array(2*n+(s-r+1))
B.aG.O(m,0,o,p)
b.a=m
p=m}if(r>0){l=o+1
p.$flags&2&&A.d(p)
if(!(o<p.length))return A.a(p,o)
p[o]=46
o=l}n=!1
if(s-r>=4){if(!(r>=0&&r<h))return A.a(a,r)
if((a.charCodeAt(r)|32)===120){k=r+1
if(!(k<h))return A.a(a,k)
if((a.charCodeAt(k)|32)===110){k=r+2
if(!(k<h))return A.a(a,k)
if(a.charCodeAt(k)===45){n=r+3
if(!(n<h))return A.a(a,n)
n=a.charCodeAt(n)===45}}}}if(n){b.b=o
if(A.oD(a,r+4,s,b)===0)throw A.e(A.x("Invalid label at "+r+": decodes to ASCII",i,i))}else{for(n=p.$flags|0,j=r;j<s;++j,o=l){l=o+1
if(!(j>=0))return A.a(a,j)
n&2&&A.d(p)
if(!(o<p.length))return A.a(p,o)
p[o]=a.charCodeAt(j)}b.b=o}r=s+1}},
kX:function kX(a,b){this.a=a
this.b=0
this.c=b},
kW:function kW(a,b){this.a=a
this.b=0
this.c=b},
ew:function ew(a){this.a=a},
ev:function ev(a){this.a=a},
e1:function e1(a,b){this.a=a
this.b=b},
qV(a,b){return a},
qT(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j=a.length,i=j-3
for(s=!f,r=c.$flags|0;;d=p){while(b<i){if(!(b>=0))return A.a(a,b)
q=a[b]
if(q<128){p=d+1
r&2&&A.d(c)
if(!(d>=0&&d<c.length))return A.a(c,d)
c[d]=q;++b
d=p}else if(q<194)break
else if(q<224){o=a[b+1]
if((o^128)>63)break
p=d+1
r&2&&A.d(c)
if(!(d>=0&&d<c.length))return A.a(c,d)
c[d]=(q&31)<<6|o&63
b+=2
d=p}else if(q<240){o=a[b+1]
n=a[b+2]
if((o^128|n^128)>63)break
m=(q&15)<<12|(o&63)<<6|n&63
if(m>=2048)l=m>=55296&&m<=57343
else l=!0
if(l)break
p=d+1
r&2&&A.d(c)
if(!(d>=0&&d<c.length))return A.a(c,d)
c[d]=m
b+=3
d=p}else if(q<245){o=a[b+1]
n=a[b+2]
k=a[b+3]
if((o^128|n^128|k^128)>63)break
m=(q&7)<<18|(o&63)<<12|(n&63)<<6|k&63
if(m<65536||m>1114111)break
p=d+1
if(e){m-=65536
r&2&&A.d(c)
l=c.length
if(!(d>=0&&d<l))return A.a(c,d)
c[d]=(m>>>10|55296)>>>0
d=p+1
if(!(p>=0&&p<l))return A.a(c,p)
c[p]=m&1023|56320}else{r&2&&A.d(c)
if(!(d>=0&&d<c.length))return A.a(c,d)
c[d]=m
d=p}b+=4}else break}if(b>=i)return A.qU(a,b,c,d,f)
if(s)A.o4(a,b)
p=d+1
r&2&&A.d(c)
if(!(d>=0&&d<c.length))return A.a(c,d)
c[d]=65533
b+=A.o5(a,b)}},
qU(a,b,c,d,e){var s,r,q,p,o,n,m,l=a.length
for(s=!e;b<l;d=m){if(!(b>=0))return A.a(a,b)
r=a[b]
q=1
if(r<128)p=r
else{p=-1
if(r>=194&&r<224&&b+1<l){o=b+1
if(!(o<l))return A.a(a,o)
o=a[o]
if((o^128)<=63){p=(r&31)<<6|o&63
q=2}}else if(r>=224&&r<240&&b+2<l){o=b+1
if(!(o<l))return A.a(a,o)
o=a[o]
n=b+2
if(!(n<l))return A.a(a,n)
n=a[n]
if((o^128|n^128)<=63){p=(r&15)<<12|(o&63)<<6|n&63
if(p>=2048)o=p>=55296&&p<=57343
else o=!0
if(o)p=-1
q=3}}}if(p<0){if(s)A.o4(a,b)
q=A.o5(a,b)
p=65533}m=d+1
c.$flags&2&&A.d(c)
if(!(d<c.length))return A.a(c,d)
c[d]=p
b+=q}return d},
o5(a,b){var s,r,q,p,o,n,m,l=a.length
if(!(b<l))return A.a(a,b)
s=a[b]
if(s<194||s>244)return 1
if(s<224)r=2
else r=s<240?3:4
q=191
if(s===224)p=160
else{p=128
if(s===237)q=159
else if(s===240)p=144
else q=s===244?143:191}o=1
for(;;){if(!(o<r&&b+o<l))break
n=b+o
if(!(n<l))return A.a(a,n)
m=a[n]
if(m<p||m>q)break;++o
p=128
q=191}return o},
o4(a,b){var s,r,q,p,o,n,m,l=null,k=a.length
if(!(b<k))return A.a(a,b)
s=a[b]
if(s<192)throw A.e(A.x("Unexpected continuation byte "+s+" at "+b,l,l))
else if(s<194)throw A.e(A.x("Overlong 2-byte sequence at "+b,l,l))
else if(s>247)throw A.e(A.x("Invalid lead byte "+s+" at "+b,l,l))
else if(s>244)throw A.e(A.x("Invalid 4-byte lead "+s+" at "+b,l,l))
if(s<224)r=2
else r=s<240?3:4
for(q=s===224,p=s===240,o=1;o<r;++o){n=b+o
if(n>=k)throw A.e(A.x("Insufficient input",l,l))
m=a[n]
if((m&192)!==128)throw A.e(A.x("Invalid continuation byte "+m+" at "+n,l,l))
else{if(o===1)if(!(q&&m<160))n=p&&m<144
else n=!0
else n=!1
if(n)throw A.e(A.x("Overlong "+r+"-byte sequence at "+b,l,l))}}if(r===3){q=b+1
if(!(q<k))return A.a(a,q)
q=a[q]
p=b+2
if(!(p<k))return A.a(a,p)
throw A.e(A.x("Invalid surrogate "+((s&15)<<12|(q&63)<<6|a[p]&63)+" at "+b,l,l))}throw A.e(A.x("Above U+10FFFF at "+(b+3),l,l))},
hB:function hB(){},
hA:function hA(a){this.a=a},
hz:function hz(a){this.b=a},
fa:function fa(){},
f9:function f9(){},
fl:function fl(){},
fk:function fk(){},
aT:function aT(){},
aS:function aS(){},
fJ:function fJ(){},
fj:function fj(){},
ic:function ic(){},
f8:function f8(){var _=this
_.c=1
_.d=0
_.a=!1
_.b=$},
fb:function fb(a){this.a=a},
me(a,b,c,d){var s,r,q,p,o,n,m,l=null
if(a<=64){s=A.jX(a,l,l,l)
A.bl(s,a)
s.l(0,b)
r=s.a1().a
for(q=r.length,p=c.$flags|0,o=0;o<a;++o,++d){if(!(o<q))return A.a(r,o)
n=r[o]
p&2&&A.d(c)
if(!(d>=0&&d<c.length))return A.a(c,d)
c[d]=n}return}s=A.jX(64,l,l,l)
A.bl(s,a)
s.l(0,b)
r=s.a1().a
for(q=r.length,p=c.$flags|0,o=0;o<32;++o,++d){if(!(o<q))return A.a(r,o)
n=r[o]
p&2&&A.d(c)
if(!(d>=0&&d<c.length))return A.a(c,d)
c[d]=n}for(m=a-32;m>64;m-=32){s.L()
s.l(0,r)
r=s.a1().a
for(q=r.length,p=c.$flags|0,o=0;o<32;++o,++d){if(!(o<q))return A.a(r,o)
n=r[o]
p&2&&A.d(c)
if(!(d>=0&&d<c.length))return A.a(c,d)
c[d]=n}}s.L()
s.l(0,r)
r=s.a1().a
for(q=r.length,p=c.$flags|0,o=0;o<m;++o,++d){if(!(o<q))return A.a(r,o)
n=r[o]
p&2&&A.d(c)
if(!(d>=0&&d<c.length))return A.a(c,d)
c[d]=n}},
nm(a,b){var s,r
if(!(b<768))return A.a(a,b)
s=a[b]
r=a.$flags|0
if(s===4294967295){r&2&&A.d(a)
a[b]=0
s=b+1
if(!(s<768))return A.a(a,s)
a[s]=a[s]+1>>>0}else{r&2&&A.d(a)
a[b]=s+1>>>0}},
nn(a,b){var s,r,q,p,o,n
a=a>>>0
b=b>>>0
s=a&65535
r=a>>>16
q=b&65535
p=b>>>16
o=s*p+r*q
n=B.a.H(o,65536)
return r*p+B.a.n(o,65536)+B.a.n(s*q+n*65536,4294967296)>>>0},
jP(a0,a1,a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=4294967296
if(!(a1<256))return A.a(a0,a1)
s=a0[a1]
r=a1+1
if(!(r<256))return A.a(a0,r)
q=a0[r]
if(!(a2<256))return A.a(a0,a2)
p=a0[a2]
o=a2+1
if(!(o<256))return A.a(a0,o)
n=a0[o]
m=s&65535
l=s>>>16
k=p&65535
j=p>>>16
i=m*j+l*k
h=m*k+B.a.H(i,65536)*65536
g=B.a.H(h,a)
o=B.a.n(i,65536)
f=B.a.n(h,a)
e=g*2
d=B.a.n(e,a)
e=B.a.H(e,a)
c=B.a.H((l*j+o+f)*2+d,a)
b=s+p+e
d=B.a.n(b,a)
a0.$flags&2&&A.d(a0)
a0[a1]=b>>>0
a0[r]=q+n+c+d>>>0},
jQ(a,b,c,d){var s,r,q,p,o,n,m,l=c+1
if(!(l<256))return A.a(b,l)
s=b[l]
if(!(c<256))return A.a(b,c)
r=b[c]
if(a===32){l=d+1
b.$flags&2&&A.d(b)
if(!(l<256))return A.a(b,l)
b[l]=r
if(!(d<256))return A.a(b,d)
b[d]=s}else{l=d+1
q=b.$flags|0
if(a<32){p=32-a
o=B.a.A(r,p)
n=B.a.v(s,a)
q&2&&A.d(b)
if(!(l<256))return A.a(b,l)
b[l]=(o|n)>>>0
p=B.a.A(s,p)
n=B.a.v(r,a)
if(!(d<256))return A.a(b,d)
b[d]=(p|n)>>>0}else{p=64-a
o=B.a.A(s,p)
n=a-32
m=B.a.K(r,n)
q&2&&A.d(b)
if(!(l<256))return A.a(b,l)
b[l]=(o|m)>>>0
p=B.a.A(r,p)
n=B.a.K(s,n)
if(!(d<256))return A.a(b,d)
b[d]=(p|n)>>>0}}},
jR(a,b,c,d){var s,r,q
if(!(b<256))return A.a(a,b)
s=a[b]
if(!(c<256))return A.a(a,c)
r=a[c]
a.$flags&2&&A.d(a)
if(!(d<256))return A.a(a,d)
a[d]=(s^r)>>>0
r=d+1
s=b+1
if(!(s<256))return A.a(a,s)
s=a[s]
q=c+1
if(!(q<256))return A.a(a,q)
q=a[q]
if(!(r<256))return A.a(a,r)
a[r]=(s^q)>>>0},
aD(a,b,c,d,e){A.jP(a,b,c)
A.jR(a,e,b,e)
A.jQ(32,a,e,e)
A.jP(a,d,e)
A.jR(a,c,d,c)
A.jQ(24,a,c,c)
A.jP(a,b,c)
A.jR(a,e,b,e)
A.jQ(16,a,e,e)
A.jP(a,d,e)
A.jR(a,c,d,c)
A.jQ(63,a,c,c)},
bl(a,b){a.l(0,A.k([b,b>>>8,b>>>16,b>>>24],t.t))},
jO:function jO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
pY(a){switch(a){case"argon2d":return B.a2
case"argon2i":return B.R
case"argon2id":return B.S
default:throw A.e(A.H("Unknown type",null))}},
pZ(a){switch(a){case 16:return B.a3
case 19:return B.a4
default:throw A.e(A.H("Unknown version",null))}},
nl(a,b,c,d,e,f,g,h,i){var s,r,q=null
if(a==null)a=32
if(a<4)throw A.e(A.H("The tag length must be at least 4",q))
if(a>67108863)throw A.e(A.H("The tag length must be at most 67108863",q))
if(e<1)throw A.e(A.H("The parallelism must be at least 1",q))
if(e>32767)throw A.e(A.H("The parallelism must be at most 32767",q))
if(b<1)throw A.e(A.H("The iterations must be at least 1",q))
if(b>67108863)throw A.e(A.H("The iterations must be at most 67108863",q))
if(d<e<<3>>>0)throw A.e(A.H("The memory size must be at least 8 * parallelism",q))
if(d>67108863)throw A.e(A.H("The memorySizeKB must be at most 67108863",q))
if(g==null)g=new A.be(B.r.am(q)).ap(64)
s=g.length
if(s<8)throw A.e(A.H("The salt must be at least 8 bytes long",q))
if(s>67108863)throw A.e(A.H("The salt must be at most 67108863 bytes long",q))
r=B.a.a0(d,4*e)
return new A.jN(h,i,e,a,d,b,g,c,f,4,2,r,4*r,e*4*r)},
ds:function ds(a,b,c){this.c=a
this.a=b
this.b=c},
fd:function fd(a,b,c){this.c=a
this.a=b
this.b=c},
fc:function fc(a,b){this.b=a
this.a=b},
jN:function jN(a,b,c,d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n},
q0(a){var s,r,q=J.r(B.c.gk(a),0,null),p=new Uint32Array(18),o=q.length
if(0>=o)return A.a(q,0)
p[0]=A.fi(q[0])
if(1>=o)return A.a(q,1)
p[1]=A.fi(q[1])
if(2>=o)return A.a(q,2)
p[2]=A.fi(q[2])
if(3>=o)return A.a(q,3)
p[3]=A.fi(q[3])
for(s=4,r=0;s<18;++s,++r){if(!(r<18))return A.a(p,r)
p[s]=p[r]}return p},
fi(a){return(a<<24&4278190080|a<<8&16711680|a>>>8&65280|a>>>24&255)>>>0},
aF(a,b){var s,r,q,p=b>>>24&255,o=a.length
if(!(p<o))return A.a(a,p)
p=a[p]
s=b>>>16&255|256
if(!(s<o))return A.a(a,s)
s=a[s]
r=b>>>8&255|512
if(!(r<o))return A.a(a,r)
r=a[r]
q=b&255|768
if(!(q<o))return A.a(a,q)
return((p+s^r)>>>0)+a[q]},
fg:function fg(a){this.a=a},
jV:function jV(a,b,c){this.a=a
this.b=b
this.c=c},
q_(a){switch(a){case"2a":return B.bh
case"2b":return B.ac
case"2x":return B.bi
case"2y":return B.bj
default:throw A.e(A.x("Invalid version",null,null))}},
no(a,b,c){var s=null
if(a<0)throw A.e(A.H("The cost must be at least 0",s))
if(a>31)throw A.e(A.H("The cost must be at most 31",s))
if(b==null)b=new A.be(B.r.am(s)).ap(16)
if(b.length!==16)throw A.e(A.H("The salt must be exactly 16-bytes",s))
return new A.jT(c,a,b)},
np(a){var s,r,q=null,p=A.q_(a.a),o=a.c,n=A.e0(o==null?"0":o,q)
if(n==null)throw A.e(A.x("Invalid cost",q,q))
s=a.d
if(s!=null){o=s.length
if(o!==22&&o!==53)throw A.e(A.x("Invalid hash",q,q))
r=A.eT(B.e.a9(s,0,22),B.D,!0)}else r=q
return A.no(n,r,p)},
cT:function cT(a,b,c){this.c=a
this.a=b
this.b=c},
fh:function fh(a,b){this.b=a
this.a=b},
jT:function jT(a,b,c){this.a=a
this.b=b
this.c=c},
jU:function jU(){},
jX(a,b,c,d){var s=new Uint32Array(32),r=new Uint32Array(16)
s=new A.ck(c,s,r,a,128,new Uint8Array(128))
s.dC(a,b,c,d)
return s},
jY(a,b,c,d){var s,r,q,p,o,n,m,l=c+1
if(!(l<32))return A.a(b,l)
s=b[l]
if(!(c<32))return A.a(b,c)
r=b[c]
if(a===32){l=d+1
b.$flags&2&&A.d(b)
if(!(l<32))return A.a(b,l)
b[l]=r
if(!(d<32))return A.a(b,d)
b[d]=s}else{l=d+1
q=b.$flags|0
if(a<32){p=32-a
o=B.a.A(r,p)
n=B.a.v(s,a)
q&2&&A.d(b)
if(!(l<32))return A.a(b,l)
b[l]=(o|n)>>>0
p=B.a.A(s,p)
n=B.a.v(r,a)
if(!(d<32))return A.a(b,d)
b[d]=(p|n)>>>0}else{p=64-a
o=B.a.A(s,p)
n=a-32
m=B.a.K(r,n)
q&2&&A.d(b)
if(!(l<32))return A.a(b,l)
b[l]=(o|m)>>>0
p=B.a.A(r,p)
n=B.a.K(s,n)
if(!(d<32))return A.a(b,d)
b[d]=(p|n)>>>0}}},
jZ(a,b,c,d){var s,r,q
if(!(b<32))return A.a(a,b)
s=a[b]
if(!(c<32))return A.a(a,c)
r=a[c]
a.$flags&2&&A.d(a)
if(!(d<32))return A.a(a,d)
a[d]=(s^r)>>>0
r=d+1
s=b+1
if(!(s<32))return A.a(a,s)
s=a[s]
q=c+1
if(!(q<32))return A.a(a,q)
q=a[q]
if(!(r<32))return A.a(a,r)
a[r]=(s^q)>>>0},
nr(a,b,c,d){var s,r,q,p,o
if(!(b<32))return A.a(a,b)
s=a[b]
if(!(c<32))return A.a(a,c)
r=s+a[c]
a.$flags&2&&A.d(a)
if(!(d<32))return A.a(a,d)
a[d]=r
s=d+1
q=b+1
if(!(q<32))return A.a(a,q)
q=a[q]
p=c+1
if(!(p<32))return A.a(a,p)
p=a[p]
o=a[d]<r?1:0
if(!(s<32))return A.a(a,s)
a[s]=q+p+o},
ns(a,b,c,d,e,f){var s,r,q,p,o
if(!(b<32))return A.a(a,b)
s=a[b]
if(!(c<32))return A.a(a,c)
r=s+a[c]
a.$flags&2&&A.d(a)
if(!(f<32))return A.a(a,f)
a[f]=r
s=f+1
q=b+1
if(!(q<32))return A.a(a,q)
q=a[q]
p=c+1
if(!(p<32))return A.a(a,p)
p=a[p]
o=a[f]<r?1:0
if(!(s<32))return A.a(a,s)
a[s]=q+p+o
o=a[f]
p=d.length
if(!(e<p))return A.a(d,e)
r=o+d[e]
a[f]=r
o=a[s]
q=e+1
if(!(q<p))return A.a(d,q)
q=d[q]
a[s]=o+(q+(a[f]<r?1:0))},
cl(a,b,c,d,e,f,g,h){A.ns(a,b,c,f,g,b)
A.jZ(a,e,b,e)
A.jY(32,a,e,e)
A.nr(a,d,e,d)
A.jZ(a,c,d,c)
A.jY(24,a,c,c)
A.ns(a,b,c,f,h,b)
A.jZ(a,e,b,e)
A.jY(16,a,e,e)
A.nr(a,d,e,d)
A.jZ(a,c,d,c)
A.jY(63,a,c,c)},
ck:function ck(a,b,c,d,e,f){var _=this
_.z=a
_.go=_.fy=_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=$
_.id=b
_.k1=c
_.k2=d
_.d=_.c=0
_.e=e
_.f=f
_.w=_.r=$
_.a=!1
_.b=$},
cm:function cm(a,b,c,d,e){var _=this
_.z=a
_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=$
_.cy=b
_.db=c
_.d=_.c=0
_.e=d
_.f=e
_.w=_.r=$
_.a=!1
_.b=$},
k1:function k1(){},
fn:function fn(){},
fo:function fo(a,b,c,d,e){var _=this
_.c=a
_.d=b
_.e=c
_.f=d
_.r=e
_.a=!1
_.b=$},
k2:function k2(){},
fq:function fq(){},
fr:function fr(a,b,c,d,e){var _=this
_.c=a
_.d=b
_.e=c
_.f=d
_.r=e
_.a=!1
_.b=$},
k3:function k3(){},
ft:function ft(){},
fu:function fu(a,b,c,d,e,f,g,h,i){var _=this
_.c=a
_.d=b
_.e=c
_.f=d
_.r=e
_.w=f
_.x=g
_.y=h
_.z=i
_.a=!1
_.b=$},
qf(a,b,c){var s=new A.bu(a.E(),c.h("bu<0>"))
s.co(a,b,c)
return s},
bu:function bu(a,b){var _=this
_.e=a
_.w=_.r=_.f=$
_.a=!1
_.b=$
_.$ti=b},
fS:function fS(a,b,c,d,e,f){var _=this
_.z=a
_.Q=b
_.as=c
_.at=$
_.ax=d
_.d=_.c=0
_.e=e
_.f=f
_.w=_.r=$
_.a=!1
_.b=$},
fT:function fT(a,b,c,d,e,f){var _=this
_.z=a
_.Q=b
_.as=c
_.at=$
_.ax=d
_.d=_.c=0
_.e=e
_.f=f
_.w=_.r=$
_.a=!1
_.b=$},
fU:function fU(a,b,c,d,e,f){var _=this
_.z=a
_.Q=b
_.as=c
_.at=$
_.ax=d
_.d=_.c=0
_.e=e
_.f=f
_.w=_.r=$
_.a=!1
_.b=$},
fV:function fV(a,b,c,d,e,f){var _=this
_.z=a
_.Q=b
_.as=c
_.at=$
_.ax=d
_.d=_.c=0
_.e=e
_.f=f
_.w=_.r=$
_.a=!1
_.b=$},
qp(a,b,c){var s=new Uint32Array(62),r=a==null?c:a
return new A.dL(c,b,s,r,200-(c<<1>>>0),new Uint8Array(200))},
a_(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(!(c<62))return A.a(b,c)
s=b[c]
r=c+1
if(!(r<62))return A.a(b,r)
q=b[r]
if(a===32){d.$flags&2&&A.d(d)
if(!(e<62))return A.a(d,e)
d[e]=q
r=e+1
if(!(r<62))return A.a(d,r)
d[r]=s}else{r=e+1
p=d.$flags|0
if(a<32){o=B.a.V(s,a)
n=32-a
m=B.a.K(q,n)
p&2&&A.d(d)
if(!(e<62))return A.a(d,e)
d[e]=(o|m)>>>0
m=B.a.V(q,a)
n=B.a.K(s,n)
if(!(r<62))return A.a(d,r)
d[r]=(m|n)>>>0}else{o=a-32
n=B.a.A(q,o)
m=64-a
l=B.a.K(s,m)
p&2&&A.d(d)
if(!(e<62))return A.a(d,e)
d[e]=(n|l)>>>0
o=B.a.A(s,o)
m=B.a.K(q,m)
if(!(r<62))return A.a(d,r)
d[r]=(o|m)>>>0}}},
W(a,b,c,d,e,f){var s,r,q,p,o=a.length
if(!(b<o))return A.a(a,b)
s=a[b]
r=c.length
if(!(d<r))return A.a(c,d)
q=c[d]
e.$flags&2&&A.d(e)
p=e.length
if(!(f<p))return A.a(e,f)
e[f]=(s^q)>>>0
q=f+1
s=b+1
if(!(s<o))return A.a(a,s)
s=a[s]
o=d+1
if(!(o<r))return A.a(c,o)
o=c[o]
if(!(q<p))return A.a(e,q)
e[q]=(s^o)>>>0},
fW(a,b,c,d,e,f,g,h){var s,r,q,p,o,n,m=a.length
if(!(b<m))return A.a(a,b)
s=a[b]
if(!(c<m))return A.a(a,c)
r=a[c]
if(!(d<m))return A.a(a,d)
q=a[d]
if(!(e<m))return A.a(a,e)
p=a[e]
if(!(f<m))return A.a(a,f)
o=a[f]
g.$flags&2&&A.d(g)
if(!(h<62))return A.a(g,h)
g[h]=(s^r^q^p^o)>>>0
o=h+1
p=b+1
if(!(p<m))return A.a(a,p)
p=a[p]
q=c+1
if(!(q<m))return A.a(a,q)
q=a[q]
r=d+1
if(!(r<m))return A.a(a,r)
r=a[r]
s=e+1
if(!(s<m))return A.a(a,s)
s=a[s]
n=f+1
if(!(n<m))return A.a(a,n)
n=a[n]
if(!(o<62))return A.a(g,o)
g[o]=(p^q^r^s^n)>>>0},
a3(a,b,c,d,e,f){var s,r,q,p,o
if(!(b<62))return A.a(a,b)
s=a[b]
if(!(c<62))return A.a(a,c)
r=a[c]
if(!(d<62))return A.a(a,d)
q=a[d]
e.$flags&2&&A.d(e)
p=e.length
if(!(f<p))return A.a(e,f)
e[f]=(s^~r&q)>>>0
q=f+1
r=b+1
if(!(r<62))return A.a(a,r)
r=a[r]
s=c+1
if(!(s<62))return A.a(a,s)
s=a[s]
o=d+1
if(!(o<62))return A.a(a,o)
o=a[o]
if(!(q<p))return A.a(e,q)
e[q]=(r^~s&o)>>>0},
dL:function dL(a,b,c,d,e,f){var _=this
_.z=a
_.Q=b
_.as=c
_.at=$
_.ax=d
_.d=_.c=0
_.e=e
_.f=f
_.w=_.r=$
_.a=!1
_.b=$},
fZ:function fZ(a,b,c,d){var _=this
_.z=a
_.Q=b
_.d=_.c=0
_.e=c
_.f=d
_.w=_.r=$
_.a=!1
_.b=$},
nN(){var s=new Uint32Array(A.U(B.x))
return new A.h_(s,64,new Uint8Array(64))},
h_:function h_(a,b,c){var _=this
_.z=a
_.d=_.c=0
_.e=b
_.f=c
_.w=_.r=$
_.a=!1
_.b=$},
nO(){var s=new Uint32Array(A.U(B.x))
return new A.h0(s,64,new Uint8Array(64))},
h0:function h0(a,b,c){var _=this
_.z=a
_.d=_.c=0
_.e=b
_.f=c
_.w=_.r=$
_.a=!1
_.b=$},
mr(a,b,c,d,e){if(b<1)A.A(A.p("The iterations must be at least 1"))
if(b>2147483647)A.A(A.p("The iterations must be less than 2^31"))
if(c<1)A.A(A.p("The keyLength must be at least 1"))
return new A.kl(d,e,b,c)},
kl:function kl(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
km:function km(){},
qx(a){var s=$.at(),r=$.mc(),q=r.bu(128)
r=r.bu(130).aj(0,A.d9(5))
s=new A.cv(s,s,s,s,q,r,16,new Uint8Array(17))
s.cp(a)
return s},
cv:function cv(a,b,c,d,e,f,g,h){var _=this
_.z=a
_.Q=b
_.as=c
_.at=d
_.ax=e
_.ay=f
_.d=_.c=0
_.e=g
_.f=h
_.w=_.r=$
_.a=!1
_.b=$},
i(a,b){return(B.a.V(a,b)|B.a.K(a>>>0,32-b))>>>0},
L(a,b,c){return(a&b|~a&c)>>>0},
M(a,b,c){return(a&c|b&~c)>>>0},
h9:function h9(a,b,c){var _=this
_.z=a
_.d=_.c=0
_.e=b
_.f=c
_.w=_.r=$
_.a=!1
_.b=$},
b(a,b){return(B.a.V(a,b)|B.a.K(a>>>0,32-b))>>>0},
N(a,b,c){return(a&b|~a&c)>>>0},
O(a,b,c){return(a&c|b&~c)>>>0},
ha:function ha(a,b,c){var _=this
_.z=a
_.d=_.c=0
_.e=b
_.f=c
_.w=_.r=$
_.a=!1
_.b=$},
j(a,b){return(B.a.V(a,b)|B.a.K(a>>>0,32-b))>>>0},
P(a,b,c){return(a&b|~a&c)>>>0},
Q(a,b,c){return(a&c|b&~c)>>>0},
hb:function hb(a,b,c){var _=this
_.z=a
_.d=_.c=0
_.e=b
_.f=c
_.w=_.r=$
_.a=!1
_.b=$},
c(a,b){return(B.a.V(a,b)|B.a.K(a>>>0,32-b))>>>0},
R(a,b,c){return(a&b|~a&c)>>>0},
S(a,b,c){return(a&c|b&~c)>>>0},
hc:function hc(a,b,c){var _=this
_.z=a
_.d=_.c=0
_.e=b
_.f=c
_.w=_.r=$
_.a=!1
_.b=$},
o0(a0){var s,r,q,p=a0[0],o=a0[1],n=a0[2],m=a0[3],l=a0[4],k=a0[5],j=a0[6],i=a0[7],h=a0[8],g=a0[9],f=a0[10],e=a0[11],d=a0[12],c=a0[13],b=a0[14],a=a0[15]
for(s=p,r=8;r>0;r-=2){q=s+d
l=(l^(q<<7|q>>>0>>>25))>>>0
q=l+s
h=(h^(q<<9|q>>>0>>>23))>>>0
q=h+l
d=(d^(q<<13|q>>>0>>>19))>>>0
q=d+h
s=(s^(q<<18|q>>>0>>>14))>>>0
q=k+o
g=(g^(q<<7|q>>>0>>>25))>>>0
q=g+k
c=(c^(q<<9|q>>>0>>>23))>>>0
q=c+g
o=(o^(q<<13|q>>>0>>>19))>>>0
q=o+c
k=(k^(q<<18|q>>>0>>>14))>>>0
q=f+j
b=(b^(q<<7|q>>>0>>>25))>>>0
q=b+f
n=(n^(q<<9|q>>>0>>>23))>>>0
q=n+b
j=(j^(q<<13|q>>>0>>>19))>>>0
q=j+n
f=(f^(q<<18|q>>>0>>>14))>>>0
q=a+e
m=(m^(q<<7|q>>>0>>>25))>>>0
q=m+a
i=(i^(q<<9|q>>>0>>>23))>>>0
q=i+m
e=(e^(q<<13|q>>>0>>>19))>>>0
q=e+i
a=(a^(q<<18|q>>>0>>>14))>>>0
q=s+m
o=(o^(q<<7|q>>>0>>>25))>>>0
q=o+s
n=(n^(q<<9|q>>>0>>>23))>>>0
q=n+o
m=(m^(q<<13|q>>>0>>>19))>>>0
q=m+n
s=(s^(q<<18|q>>>0>>>14))>>>0
q=k+l
j=(j^(q<<7|q>>>0>>>25))>>>0
q=j+k
i=(i^(q<<9|q>>>0>>>23))>>>0
q=i+j
l=(l^(q<<13|q>>>0>>>19))>>>0
q=l+i
k=(k^(q<<18|q>>>0>>>14))>>>0
q=f+g
e=(e^(q<<7|q>>>0>>>25))>>>0
q=e+f
h=(h^(q<<9|q>>>0>>>23))>>>0
q=h+e
g=(g^(q<<13|q>>>0>>>19))>>>0
q=g+h
f=(f^(q<<18|q>>>0>>>14))>>>0
q=a+b
d=(d^(q<<7|q>>>0>>>25))>>>0
q=d+a
c=(c^(q<<9|q>>>0>>>23))>>>0
q=c+d
b=(b^(q<<13|q>>>0>>>19))>>>0
q=b+c
a=(a^(q<<18|q>>>0>>>14))>>>0}a0.$flags&2&&A.d(a0)
if(0>=16)return A.a(a0,0)
a0[0]=p+s
q=a0[1]
if(1>=16)return A.a(a0,1)
a0[1]=q+o
q=a0[2]
if(2>=16)return A.a(a0,2)
a0[2]=q+n
q=a0[3]
if(3>=16)return A.a(a0,3)
a0[3]=q+m
q=a0[4]
if(4>=16)return A.a(a0,4)
a0[4]=q+l
q=a0[5]
if(5>=16)return A.a(a0,5)
a0[5]=q+k
q=a0[6]
if(6>=16)return A.a(a0,6)
a0[6]=q+j
q=a0[7]
if(7>=16)return A.a(a0,7)
a0[7]=q+i
q=a0[8]
if(8>=16)return A.a(a0,8)
a0[8]=q+h
q=a0[9]
if(9>=16)return A.a(a0,9)
a0[9]=q+g
q=a0[10]
if(10>=16)return A.a(a0,10)
a0[10]=q+f
q=a0[11]
if(11>=16)return A.a(a0,11)
a0[11]=q+e
q=a0[12]
if(12>=16)return A.a(a0,12)
a0[12]=q+d
q=a0[13]
if(13>=16)return A.a(a0,13)
a0[13]=q+c
q=a0[14]
if(14>=16)return A.a(a0,14)
a0[14]=q+b
q=a0[15]
if(15>=16)return A.a(a0,15)
a0[15]=q+a},
kq:function kq(a,b,c,d,e){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.f=e},
kr:function kr(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
nW(){var s=new Uint32Array(80),r=new Uint32Array(A.U(B.N))
return new A.hf(r,s,64,new Uint8Array(64))},
hf:function hf(a,b,c,d){var _=this
_.z=a
_.Q=b
_.d=_.c=0
_.e=c
_.f=d
_.w=_.r=$
_.a=!1
_.b=$},
nX(){var s=A.k([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],t.t),r=new Uint32Array(64),q=new Uint32Array(A.U(s))
return new A.hh(s,q,r,32,64,new Uint8Array(64))},
hg:function hg(a,b,c,d,e,f){var _=this
_.z=a
_.Q=b
_.as=c
_.at=d
_.d=_.c=0
_.e=e
_.f=f
_.w=_.r=$
_.a=!1
_.b=$},
hh:function hh(a,b,c,d,e,f){var _=this
_.z=a
_.Q=b
_.as=c
_.at=d
_.d=_.c=0
_.e=e
_.f=f
_.w=_.r=$
_.a=!1
_.b=$},
hk:function hk(a,b,c,d,e,f,g){var _=this
_.z=a
_.Q=b
_.as=c
_.at=d
_.ax=e
_.d=_.c=0
_.e=f
_.f=g
_.w=_.r=$
_.a=!1
_.b=$},
hp:function hp(a,b,c,d,e,f,g){var _=this
_.z=a
_.Q=b
_.as=c
_.at=d
_.ax=e
_.d=_.c=0
_.e=f
_.f=g
_.w=_.r=$
_.a=!1
_.b=$},
hq:function hq(a,b,c,d,e,f,g){var _=this
_.z=a
_.Q=b
_.as=c
_.at=d
_.ax=e
_.d=_.c=0
_.e=f
_.f=g
_.w=_.r=$
_.a=!1
_.b=$},
hr:function hr(a,b,c,d,e,f,g){var _=this
_.z=a
_.Q=b
_.as=c
_.at=d
_.ax=e
_.d=_.c=0
_.e=f
_.f=g
_.w=_.r=$
_.a=!1
_.b=$},
cx(a,b,c,d,e,f){var s,r,q
if(!(b<34))return A.a(a,b)
s=a[b]
if(!(d<34))return A.a(c,d)
r=c[d]
e.$flags&2&&A.d(e)
if(!(f<34))return A.a(e,f)
e[f]=(s^r)>>>0
r=f+1
s=b+1
if(!(s<34))return A.a(a,s)
s=a[s]
q=d+1
if(!(q<34))return A.a(c,q)
q=c[q]
if(!(r<34))return A.a(e,r)
e[r]=(s^q)>>>0},
bN(a,b,c,d,e,f){var s,r,q,p,o=f+1,n=b+1,m=a.length
if(!(n<m))return A.a(a,n)
s=a[n]
r=d+1
q=c.length
if(!(r>=0&&r<q))return A.a(c,r)
r=c[r]
e.$flags&2&&A.d(e)
p=e.length
if(!(o<p))return A.a(e,o)
e[o]=s+r
if(!(b<m))return A.a(a,b)
m=a[b]
if(!(d>=0&&d<q))return A.a(c,d)
q=c[d]
o=e[o]<a[n]?1:0
if(!(f<p))return A.a(e,f)
e[f]=m+q+o},
cw(a,b,c,d){var s,r,q=b+1,p=a.length
if(!(q<p))return A.a(a,q)
s=a[q]
r=d+1
if(!(r<34))return A.a(c,r)
r=c[r]
a.$flags&2&&A.d(a)
a[q]=s+r
if(!(b<p))return A.a(a,b)
p=a[b]
if(!(d<34))return A.a(c,d)
r=c[d]
a[b]=p+(r+(a[q]<s?1:0))},
nY(a,b,c,d,e){var s,r,q,p,o
if(!(c>=0&&c<160))return A.a(b,c)
s=b[c]
r=c+1
if(!(r<160))return A.a(b,r)
q=b[r]
if(a===32){d.$flags&2&&A.d(d)
if(!(e<34))return A.a(d,e)
d[e]=0
r=e+1
if(!(r<34))return A.a(d,r)
d[r]=s}else{r=e+1
p=d.$flags|0
if(a<32){o=B.a.v(s,a)
p&2&&A.d(d)
if(!(e<34))return A.a(d,e)
d[e]=o
o=B.a.A(s,32-a)
p=B.a.v(q,a)
if(!(r<34))return A.a(d,r)
d[r]=(o|p)>>>0}else{p&2&&A.d(d)
if(!(e<34))return A.a(d,e)
d[e]=0
p=B.a.K(s,a-32)
if(!(r<34))return A.a(d,r)
d[r]=p}}},
bO(a,b,c,d,e){var s,r,q,p,o,n,m,l=b.length
if(!(c>=0&&c<l))return A.a(b,c)
s=b[c]
r=c+1
if(!(r<l))return A.a(b,r)
q=b[r]
if(a===32){d.$flags&2&&A.d(d)
if(!(e<34))return A.a(d,e)
d[e]=q
l=e+1
if(!(l<34))return A.a(d,l)
d[l]=s}else{l=e+1
r=d.$flags|0
if(a<32){p=32-a
o=B.a.A(q,p)
n=B.a.v(s,a)
r&2&&A.d(d)
if(!(e<34))return A.a(d,e)
d[e]=(o|n)>>>0
p=B.a.A(s,p)
n=B.a.v(q,a)
if(!(l<34))return A.a(d,l)
d[l]=(p|n)>>>0}else{p=64-a
o=B.a.A(s,p)
n=a-32
m=B.a.K(q,n)
r&2&&A.d(d)
if(!(e<34))return A.a(d,e)
d[e]=(o|m)>>>0
p=B.a.A(q,p)
n=B.a.K(s,n)
if(!(l<34))return A.a(d,l)
d[l]=(p|n)>>>0}}},
hi:function hi(){},
hj:function hj(){},
hl:function hl(a,b,c,d,e,f){var _=this
_.z=a
_.Q=b
_.as=c
_.at=$
_.ax=d
_.d=_.c=0
_.e=e
_.f=f
_.w=_.r=$
_.a=!1
_.b=$},
hm:function hm(a,b,c,d,e,f){var _=this
_.z=a
_.Q=b
_.as=c
_.at=$
_.ax=d
_.d=_.c=0
_.e=e
_.f=f
_.w=_.r=$
_.a=!1
_.b=$},
hn:function hn(a,b,c,d,e,f){var _=this
_.z=a
_.Q=b
_.as=c
_.at=$
_.ax=d
_.d=_.c=0
_.e=e
_.f=f
_.w=_.r=$
_.a=!1
_.b=$},
ho:function ho(a,b,c,d,e,f){var _=this
_.z=a
_.Q=b
_.as=c
_.at=$
_.ax=d
_.d=_.c=0
_.e=e
_.f=f
_.w=_.r=$
_.a=!1
_.b=$},
qL(a){var s=new Uint32Array(62)
return new A.e6(16,31,s,a,168,new Uint8Array(200))},
qM(a){var s=new Uint32Array(62)
return new A.e7(32,31,s,a,136,new Uint8Array(200))},
e6:function e6(a,b,c,d,e,f){var _=this
_.z=a
_.Q=b
_.as=c
_.at=$
_.ax=d
_.d=_.c=0
_.e=e
_.f=f
_.w=_.r=$
_.a=!1
_.b=$},
e7:function e7(a,b,c,d,e,f){var _=this
_.z=a
_.Q=b
_.as=c
_.at=$
_.ax=d
_.d=_.c=0
_.e=e
_.f=f
_.w=_.r=$
_.a=!1
_.b=$},
nZ(){var s=new Uint32Array(A.U(B.aq))
return new A.hs(s,64,new Uint8Array(272))},
o_(a){return(a<<24&4278190080|a<<8&16711680|a>>>8&65280|a>>>24&255)>>>0},
hs:function hs(a,b,c){var _=this
_.z=a
_.d=_.c=0
_.e=b
_.f=c
_.w=_.r=$
_.a=!1
_.b=$},
qX(a){throw A.e(A.bA(u.o))},
kD:function kD(a,b,c){var _=this
_.z=a
_.d=_.c=0
_.e=b
_.f=c
_.w=_.r=$
_.a=!1
_.b=$},
qY(a){throw A.e(A.bA("XXH3 is not supported in Node platform"))},
kE:function kE(a,b,c){var _=this
_.z=a
_.d=_.c=0
_.e=b
_.f=c
_.w=_.r=$
_.a=!1
_.b=$},
aZ(a,b){var s=a&65535,r=b&65535
return((a>>>16&65535)*r+s*(b>>>16&65535)>>>0<<16>>>0)+(s*r>>>0)>>>0},
cB(a,b){return(B.a.V(a,b)|B.a.K(a>>>0,32-b))>>>0},
hL:function hL(a,b,c){var _=this
_.z=a
_.d=_.c=_.ay=_.ax=_.at=_.as=0
_.e=b
_.f=c
_.w=_.r=$
_.a=!1
_.b=$},
o6(a){var s=new Uint8Array(32)
A.A(A.bA(u.m))
return new A.hN(32,s)},
hN:function hN(a,b){var _=this
_.d=_.c=0
_.e=a
_.f=b
_.w=_.r=$
_.a=!1
_.b=$},
nq(a,b,c,d,e){return new A.c1(b,c,d,a)},
c1:function c1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
is:function is(){},
nt(a,b,c,d,e){return new A.c2(b,c,d,a)},
c2:function c2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
it:function it(){},
F:function F(){},
l:function l(){},
w:function w(){},
D:function D(){},
bd:function bd(a){this.a=a},
kb:function kb(){},
fY:function fY(){},
bw:function bw(){},
fX:function fX(){},
kj:function kj(){},
fm:function fm(){},
fp:function fp(){},
fs:function fs(){},
cE:function cE(a,b,c){this.a=a
this.b=b
this.$ti=c},
cW:function cW(a,b){this.a=a
this.$ti=b},
eM:function eM(){},
qg(a,b,c,d,e,f){t.L.a(a)
if(!(d>=0&&d<16))return A.a(B.P,d)
return new A.dE(B.P[d],new A.cE(b,a,t.o),c,d)},
dE:function dE(a,b,c,d){var _=this
_.d=a
_.e=b
_.r=c
_.a=d},
iC:function iC(){},
iD:function iD(){},
iE:function iE(){},
iF:function iF(){},
iH:function iH(){},
iI:function iI(){},
iJ:function iJ(){},
bg:function bg(a){this.a=a},
iN:function iN(){},
nh(a,b){var s,r,q,p,o,n,m=J.eU(a),l=J.r(m.gk(a),0,null),k=l.length,j=-b,i=[b>>>0,B.a.v(b,32),k,3584528711,338241895+k,(1508970993^-B.a.gc_(b))>>>0,275423344+b,1899447441-b,(113926993^b)>>>0,1695183700,4094571909,(1986661051^j)>>>0,2177026350,2456956037,(1955562222^-k)>>>0,(j|2024104815)>>>0]
j=i.length
s=l.$flags|0
r=0
for(;;){if(!(r<16&&r<k))break
if(!(r<k))return A.a(l,r)
q=l[r]
if(!(r<j))return A.a(i,r)
p=i[r]
s&2&&A.d(l)
l[r]=(q^p)>>>0;++r}for(o=b;r<k;++r){j=l[r]
o=o>>>(r&15)^b
s&2&&A.d(l)
l[r]=(j^o)>>>0
j=l[r]
q=r-16
if(!(q>=0))return A.a(l,q)
l[r]=(j^l[q])>>>0
q=l[r]
j=r-7
if(!(j>=0))return A.a(l,j)
l[r]=(q^-l[j])>>>0}n=J.G(m.gk(a),0,null)
for(r=l.byteLength,m=n.length,k=n.$flags|0;r<m;++r){if(!(r>=0))return A.a(n,r)
j=n[r]
k&2&&A.d(n)
n[r]=(j^b>>>(r&31))>>>0}},
ty(){return new A.lL($.ci())},
tE(a){var s=$.ci().U(4294967295),r=new A.lj()
r.dG(s)
return new A.lM(r)},
ti(a){var s,r,q,p={}
p.a=p.b=null
s=A.qp(null,0,64)
r=s.ga7()
q=$.ci().U(4294967295)
A.nh(r,q)
p.a=p.b=r.length
return new A.lG(p,s)},
lB(a,b){var s,r,q={}
q.a=q.b=null
s=new Uint8Array(64)
q.c=s
q.d=new Uint32Array(0)
r=$.ci().U(4294967295)
A.nh(s,r)
q.b=q.a=a.gbq()>>>2
return new A.lC(q,a)},
kp:function kp(a,b){this.a=a
this.b=b},
lL:function lL(a){this.a=a},
lM:function lM(a){this.a=a},
lG:function lG(a,b){this.a=a
this.b=b},
lC:function lC(a,b){this.a=a
this.b=b},
be:function be(a){this.a=a},
k5:function k5(a){this.a=a},
iO:function iO(){},
iP:function iP(){},
iQ:function iQ(){},
iR:function iR(){},
iS:function iS(){},
iT:function iT(){},
iU:function iU(){},
iV:function iV(){},
iW:function iW(){},
iX:function iX(){},
iY:function iY(){},
iZ:function iZ(){},
j_:function j_(){},
j1:function j1(){},
j0:function j0(){},
e5:function e5(a){this.a=a},
cy:function cy(a){this.a=a},
j2:function j2(){},
qQ(a,b,c,d){var s=null,r=B.a.n(d.a,1000),q=new Uint8Array(8)
t.L.a(a)
if(!(c>=0&&c<16))return A.a(B.P,c)
q=new A.kv(d,r,new A.eh(s,s,t.at),B.P[c],new A.cE(b,a,t.o),q,c)
q.dE(a,b,c,s,s,d,{})
return q},
kv:function kv(a,b,c,d,e,f,g){var _=this
_.z=a
_.Q=0
_.as=b
_.at=c
_.d=d
_.e=e
_.r=f
_.a=g},
ky:function ky(a){this.a=a},
kz:function kz(a,b){this.a=a
this.b=b},
kx:function kx(a,b){this.a=a
this.b=b},
kw:function kw(a){this.a=a},
hI:function hI(){},
hJ:function hJ(){},
hK:function hK(){},
hM:function hM(){},
m_(){var s=0,r=A.mP(t.H),q
var $async$m_=A.mT(function(a,b){if(a===1)return A.mH(b,r)
for(;;)switch(s){case 0:q=A.ai(v.G.bitanonHost)
s=2
return A.eN(A.eV(new A.lb()),$async$m_)
case 2:q.exit(b)
return A.mI(null,r)}})
return A.mJ($async$m_,r)},
lb:function lb(){},
lc:function lc(a){this.a=a},
ld:function ld(a){this.a=a},
b5(a,b,c){var s=a.BYTES_PER_ELEMENT
c=A.bM(b,c,B.a.a0(a.byteLength,s))
return J.G(B.c.gk(a),a.byteOffset+b*s,(c-b)*s)},
pc(a){return v.mangledGlobalNames[a]},
qm(a){return a},
rH(a){return t.a.a(a).$0()},
rI(a,b,c){t.a.a(a)
if(A.aI(c)>=1)return a.$1(b)
return a.$0()},
pX(a,b,c){var s,r,q,p,o
for(s=a.length,r=b.length,q=0,p=0;q<c;++q){if(!(q<s))return A.a(a,q)
o=a[q]
if(!(q<r))return A.a(b,q)
p=(p|o^b[q])>>>0}return(p|-p)>>>31&1},
jn(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(s=a.length,r=a.$flags|0,q=128,p=1;q>=2;q=q>>>1)for(o=0;o<256;o=k+q,p=n){n=p+1
if(!(p>=0&&p<128))return A.a(B.B,p)
m=B.B[p]
for(l=o+q,k=o;k<l;++k){j=b+k
i=j+q
if(!(i>=0&&i<s))return A.a(a,i)
h=m*a[i]
g=B.a.n(h-((h*-3327&65535^32768)-32768)*3329,65536)
if(!(j>=0&&j<s))return A.a(a,j)
h=a[j]
r&2&&A.d(a)
a[i]=h-g
a[j]=a[j]+g}}A.f0(a,b,256)},
md(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
for(s=a.length,r=a.$flags|0,q=2,p=127;q<=128;q=q<<1>>>0)for(o=0;o<256;o=k+q,p=n){n=p-1
if(!(p>=0&&p<128))return A.a(B.B,p)
m=B.B[p]
for(l=o+q,k=o;k<l;++k){j=b+k
if(!(j>=0&&j<s))return A.a(a,j)
i=a[j]
h=j+q
if(!(h>=0&&h<s))return A.a(a,h)
g=i+a[h]
f=B.a.n(20159*g+2181038080,67108864)
r&2&&A.d(a)
a[j]=g-(f-32)*3329
f=m*(a[h]-i)
a[h]=B.a.n(f-((f*-3327&65535^32768)-32768)*3329,65536)}}for(k=0;k<256;++k){l=b+k
if(!(l<s))return A.a(a,l)
j=a[l]*1441
j=B.a.n(j-((j*-3327&65535^32768)-32768)*3329,65536)
r&2&&A.d(a)
a[l]=j}},
ji(a6,a7,a8,a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=65536,a5=67108864
for(s=a6.$flags|0,r=a8.length,q=b0.length,p=0;p<64;++p){o=B.B[64+p]
for(n=p<<2>>>0,m=-o,l=0,k=0,j=0,i=0,h=0;l<b2;++l){g=(l<<8>>>0)+n
f=a9+g
if(!(f<r))return A.a(a8,f)
e=a8[f]
d=f+1
if(!(d<r))return A.a(a8,d)
c=a8[d]
d=f+2
if(!(d<r))return A.a(a8,d)
b=a8[d]
f+=3
if(!(f<r))return A.a(a8,f)
a=a8[f]
f=b1+g
if(!(f<q))return A.a(b0,f)
a0=b0[f]
d=f+1
if(!(d<q))return A.a(b0,d)
a1=b0[d]
d=f+2
if(!(d<q))return A.a(b0,d)
a2=b0[d]
f+=3
if(!(f<q))return A.a(b0,f)
a3=b0[f]
f=c*a1
f=B.a.n(f-((f*-3327&65535^32768)-32768)*3329,a4)*o
d=e*a0
k+=B.a.n(f-((f*-3327&65535^32768)-32768)*3329,a4)+B.a.n(d-((d*-3327&65535^32768)-32768)*3329,a4)
d=e*a1
f=c*a0
j+=B.a.n(d-((d*-3327&65535^32768)-32768)*3329,a4)+B.a.n(f-((f*-3327&65535^32768)-32768)*3329,a4)
f=a*a3
f=B.a.n(f-((f*-3327&65535^32768)-32768)*3329,a4)*m
d=b*a2
i+=B.a.n(f-((f*-3327&65535^32768)-32768)*3329,a4)+B.a.n(d-((d*-3327&65535^32768)-32768)*3329,a4)
d=b*a3
f=a*a2
h+=B.a.n(d-((d*-3327&65535^32768)-32768)*3329,a4)+B.a.n(f-((f*-3327&65535^32768)-32768)*3329,a4)}g=a7+n
n=B.a.n(20159*k+2181038080,a5)
s&2&&A.d(a6)
m=a6.length
if(!(g<m))return A.a(a6,g)
a6[g]=k-(n-32)*3329
n=g+1
f=B.a.n(20159*j+2181038080,a5)
if(!(n<m))return A.a(a6,n)
a6[n]=j-(f-32)*3329
f=g+2
n=B.a.n(20159*i+2181038080,a5)
if(!(f<m))return A.a(a6,f)
a6[f]=i-(n-32)*3329
n=g+3
f=B.a.n(20159*h+2181038080,a5)
if(!(n<m))return A.a(a6,n)
a6[n]=h-(f-32)*3329}},
pS(a,b){var s,r,q,p,o
for(s=a.length,r=a.$flags|0,q=0;q<256;++q){p=b+q
if(!(p<s))return A.a(a,p)
o=a[p]*1353
o=B.a.n(o-((o*-3327&65535^32768)-32768)*3329,65536)
r&2&&A.d(a)
a[p]=o}},
f0(a,b,c){var s,r,q,p,o,n
for(s=a.length,r=a.$flags|0,q=0;q<c;++q){p=b+q
if(!(p<s))return A.a(a,p)
o=a[p]
n=B.a.n(20159*o+2181038080,67108864)
r&2&&A.d(a)
a[p]=o-(n-32)*3329}},
jh(a,b,c,d,e){var s,r,q,p,o,n,m
for(s=a.length,r=c.length,q=a.$flags|0,p=0;p<e;++p){o=b+p
if(!(o<s))return A.a(a,o)
n=a[o]
m=d+p
if(!(m<r))return A.a(c,m)
m=c[m]
q&2&&A.d(a)
a[o]=n+m}},
pR(a,b,c,d,e){var s,r,q,p,o
for(s=a.$flags|0,r=0;r<e;++r){q=b+r
p=d+r
if(!(p<256))return A.a(c,p)
p=c[p]
if(!(q<256))return A.a(a,q)
o=a[q]
s&2&&A.d(a)
if(!(q<256))return A.a(a,q)
a[q]=p-o}},
eY(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h
if(d===3)for(s=a.$flags|0,r=c.length,q=0;q<64;++q){p=3*q
if(!(p<r))return A.a(c,p)
o=c[p]
n=p+1
if(!(n<r))return A.a(c,n)
n=c[n]
m=p+2
if(!(m<r))return A.a(c,m)
l=o|n<<8|c[m]<<16
k=(l&2396745)+(l>>>1&2396745)+(l>>>2&2396745)
p=b+(q<<2>>>0)
for(j=0;j<24;j+=6,p=i){i=p+1
o=B.a.v(k,j)
n=B.a.v(k,j+3)
s&2&&A.d(a)
if(!(p<a.length))return A.a(a,p)
a[p]=(o&7)-(n&7)}}else for(s=a.$flags|0,r=c.length,q=0;q<32;++q){p=q<<2>>>0
if(!(p<r))return A.a(c,p)
o=c[p]
n=p+1
if(!(n<r))return A.a(c,n)
n=c[n]
m=p+2
if(!(m<r))return A.a(c,m)
m=c[m]
h=p+3
if(!(h<r))return A.a(c,h)
l=o|n<<8|m<<16|c[h]<<24
k=(l&1431655765)+(l>>>1&1431655765)
p=b+(q<<3>>>0)
for(j=0;j<32;j+=4,p=i){i=p+1
o=B.a.v(k,j)
n=B.a.v(k,j+2)
s&2&&A.d(a)
if(!(p<a.length))return A.a(a,p)
a[p]=(o&3)-(n&3)}}},
ng(a,b,c,d,e){var s,r,q,p,o,n=d.length,m=a.$flags|0,l=0
for(;;){if(!(c<256&&l+3<=e))break
if(!(l<n))return A.a(d,l)
s=d[l]
r=l+1
if(!(r<n))return A.a(d,r)
r=d[r]
q=(s|r<<8)&4095
s=l+2
if(!(s<n))return A.a(d,s)
p=(r>>>4|d[s]<<4)&4095
l+=3
if(q<3329){o=c+1
s=b+c
m&2&&A.d(a)
if(!(s<a.length))return A.a(a,s)
a[s]=q
c=o}if(c<256&&p<3329){o=c+1
s=b+c
m&2&&A.d(a)
if(!(s<a.length))return A.a(a,s)
a[s]=p
c=o}}return c},
nf(a,b,c,d){var s,r,q,p,o,n,m,l
for(s=c.length,r=a.$flags|0,q=0;q<128;++q){p=d+2*q
if(!(p<s))return A.a(c,p)
o=c[p]
o+=B.a.X(o,15)&3329;++p
if(!(p<s))return A.a(c,p)
n=c[p]
n+=B.a.X(n,15)&3329
p=b+3*q
r&2&&A.d(a)
m=a.length
if(!(p<m))return A.a(a,p)
a[p]=o
l=p+1
o=B.a.X(o,8)
if(!(l<m))return A.a(a,l)
a[l]=(o|n<<4)>>>0
p+=2
n=B.a.X(n,4)
if(!(p<m))return A.a(a,p)
a[p]=n}},
ne(a,b,c,d){var s,r,q,p,o,n,m,l,k
for(s=c.length,r=a.$flags|0,q=0;q<128;++q){p=d+3*q
o=b+2*q
if(!(p<s))return A.a(c,p)
n=c[p]
m=p+1
if(!(m<s))return A.a(c,m)
l=c[m]
r&2&&A.d(a)
k=a.length
if(!(o<k))return A.a(a,o)
a[o]=(n|l<<8)&4095;++o
m=c[m]
l=p+2
if(!(l<s))return A.a(c,l)
l=c[l]
if(!(o<k))return A.a(a,o)
a[o]=(m>>>4|l<<4)&4095}},
pP(a,b,c,d){var s,r,q,p,o,n,m,l
for(s=a.$flags|0,r=c.length,q=0;q<32;++q){p=d+q
if(!(p<r))return A.a(c,p)
o=c[p]
for(p=b+(q<<3>>>0),n=0;n<8;++n){m=p+n
l=B.a.bT(o,n)
s&2&&A.d(a)
if(!(m<256))return A.a(a,m)
a[m]=-(l&1)&1665}}},
pQ(a,b,c,d){var s,r,q,p,o,n
for(s=a.$flags|0,r=0;r<32;++r){for(q=d+(r<<3>>>0),p=0,o=0;p<8;++p){n=q+p
if(!(n<256))return A.a(c,n)
o=(o|B.a.V(((c[n]<<1>>>0)+1665)*80635>>>28&1,p))>>>0}q=b+r
s&2&&A.d(a)
if(!(q<64))return A.a(a,q)
a[q]=o}},
pL(a,b,c,d){var s,r,q,p,o,n,m
for(s=a.$flags|0,r=0;r<128;++r){q=d+2*r
if(!(q<256))return A.a(c,q)
p=c[q]
o=B.a.X(p,15);++q
if(!(q<256))return A.a(c,q)
n=c[q]
q=B.a.X(n,15)
m=b+r
s&2&&A.d(a)
if(!(m<a.length))return A.a(a,m)
a[m]=((p+(o&3329)<<4>>>0)+1665)*80635>>>28&15|(((n+(q&3329)<<4>>>0)+1665)*80635>>>28&15)<<4}},
pM(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i=new Uint8Array(8)
for(s=a.$flags|0,r=0;r<32;++r){q=d+(r<<3>>>0)
for(p=0;p<8;++p){o=q+p
if(!(o<256))return A.a(c,o)
n=c[o]
o=B.a.X(n,15)
if(!(p<8))return A.a(i,p)
i[p]=((n+(o&3329)<<5>>>0)+1664)*40318>>>27&31}q=b+5*r
o=i[0]
m=i[1]
s&2&&A.d(a)
l=a.length
if(!(q<l))return A.a(a,q)
a[q]=(o|m<<5)>>>0
m=q+1
o=i[1]
k=i[2]
j=i[3]
if(!(m<l))return A.a(a,m)
a[m]=(o>>>3|k<<2|j<<7)>>>0
j=q+2
k=i[3]
o=i[4]
if(!(j<l))return A.a(a,j)
a[j]=(k>>>1|o<<4)>>>0
o=q+3
k=i[4]
j=i[5]
m=i[6]
if(!(o<l))return A.a(a,o)
a[o]=(k>>>4|j<<1|m<<6)>>>0
m=q+4
j=i[6]
k=i[7]
if(!(m<l))return A.a(a,m)
a[m]=(j>>>2|k<<3)>>>0}},
pN(a,b,c,d){var s,r,q,p,o
for(s=c.length,r=a.$flags|0,q=0;q<128;++q){p=d+q
if(!(p<s))return A.a(c,p)
o=c[p]
p=b+2*q
r&2&&A.d(a)
if(!(p<256))return A.a(a,p)
a[p]=(o&15)*3329+8>>>4;++p
if(!(p<256))return A.a(a,p)
a[p]=(o>>>4)*3329+8>>>4}},
pO(a,b,c,d){var s,r,q,p,o,n,m,l,k=new Uint8Array(8)
for(s=a.$flags|0,r=c.length,q=0;q<32;++q){p=d+5*q
if(!(p<r))return A.a(c,p)
o=c[p]
if(0>=8)return A.a(k,0)
k[0]=o
o=c[p]
n=p+1
if(!(n<r))return A.a(c,n)
m=c[n]
if(1>=8)return A.a(k,1)
k[1]=(o>>>5|m<<3)>>>0
m=c[n]
if(2>=8)return A.a(k,2)
k[2]=m>>>2
n=c[n]
m=p+2
if(!(m<r))return A.a(c,m)
o=c[m]
if(3>=8)return A.a(k,3)
k[3]=(n>>>7|o<<1)>>>0
m=c[m]
o=p+3
if(!(o<r))return A.a(c,o)
n=c[o]
if(4>=8)return A.a(k,4)
k[4]=(m>>>4|n<<4)>>>0
n=c[o]
if(5>=8)return A.a(k,5)
k[5]=n>>>1
o=c[o]
n=p+4
if(!(n<r))return A.a(c,n)
m=c[n]
if(6>=8)return A.a(k,6)
k[6]=(o>>>6|m<<2)>>>0
n=c[n]
if(7>=8)return A.a(k,7)
k[7]=n>>>3
p=b+(q<<3>>>0)
for(l=0;l<8;++l){o=p+l
n=k[l]
s&2&&A.d(a)
if(!(o<256))return A.a(a,o)
a[o]=(n&31)*3329+16>>>5}}},
pT(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h,g=4294967296
for(s=d<<8>>>0,r=c.length,q=a.$flags|0,p=b,o=0;o<s;o+=4){if(!(o<r))return A.a(c,o)
n=c[o]
m=B.a.n(((n+(B.a.X(n,15)&3329)<<10>>>0)+1665)*1290167,g)&1023
l=o+1
if(!(l<r))return A.a(c,l)
n=c[l]
k=B.a.n(((n+(B.a.X(n,15)&3329)<<10>>>0)+1665)*1290167,g)&1023
l=o+2
if(!(l<r))return A.a(c,l)
n=c[l]
j=B.a.n(((n+(B.a.X(n,15)&3329)<<10>>>0)+1665)*1290167,g)&1023
l=o+3
if(!(l<r))return A.a(c,l)
n=c[l]
i=B.a.n(((n+(B.a.X(n,15)&3329)<<10>>>0)+1665)*1290167,g)&1023
q&2&&A.d(a)
l=a.length
if(!(p<l))return A.a(a,p)
a[p]=m
h=p+1
if(!(h<l))return A.a(a,h)
a[h]=m>>>8|k<<2
m=p+2
if(!(m<l))return A.a(a,m)
a[m]=k>>>6|j<<4
k=p+3
if(!(k<l))return A.a(a,k)
a[k]=j>>>4|i<<6
j=p+4
if(!(j<l))return A.a(a,j)
a[j]=i>>>2
p+=5}},
pU(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i,h=new Uint16Array(8)
for(s=d<<8>>>0,r=a.$flags|0,q=c.length,p=b,o=0;o<s;o+=8){for(n=0;n<8;++n){m=o+n
if(!(m<q))return A.a(c,m)
l=c[m]
m=B.a.n(((l+(B.a.X(l,15)&3329)<<11>>>0)+1664)*645084,2147483648)
if(!(n<8))return A.a(h,n)
h[n]=m&2047}m=h[0]
r&2&&A.d(a)
k=a.length
if(!(p<k))return A.a(a,p)
a[p]=m
m=p+1
j=h[0]
i=h[1]
if(!(m<k))return A.a(a,m)
a[m]=(j>>>8|i<<3)>>>0
i=p+2
j=h[1]
m=h[2]
if(!(i<k))return A.a(a,i)
a[i]=(j>>>5|m<<6)>>>0
m=p+3
j=h[2]
if(!(m<k))return A.a(a,m)
a[m]=j>>>2
j=p+4
m=h[2]
i=h[3]
if(!(j<k))return A.a(a,j)
a[j]=(m>>>10|i<<1)>>>0
i=p+5
m=h[3]
j=h[4]
if(!(i<k))return A.a(a,i)
a[i]=(m>>>7|j<<4)>>>0
j=p+6
m=h[4]
i=h[5]
if(!(j<k))return A.a(a,j)
a[j]=(m>>>4|i<<7)>>>0
i=p+7
m=h[5]
if(!(i<k))return A.a(a,i)
a[i]=m>>>1
m=p+8
i=h[5]
j=h[6]
if(!(m<k))return A.a(a,m)
a[m]=(i>>>9|j<<2)>>>0
j=p+9
i=h[6]
m=h[7]
if(!(j<k))return A.a(a,j)
a[j]=(i>>>6|m<<5)>>>0
m=p+10
i=h[7]
if(!(m<k))return A.a(a,m)
a[m]=i>>>3
p+=11}},
pV(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i
for(s=d<<8>>>0,r=b.length,q=a.$flags|0,p=c,o=0;o<s;o+=4){if(!(p<r))return A.a(b,p)
n=b[p]
m=p+1
if(!(m<r))return A.a(b,m)
m=b[m]
l=p+2
if(!(l<r))return A.a(b,l)
l=b[l]
k=p+3
if(!(k<r))return A.a(b,k)
k=b[k]
j=p+4
if(!(j<r))return A.a(b,j)
j=b[j]
p+=5
q&2&&A.d(a)
i=a.length
if(!(o<i))return A.a(a,o)
a[o]=((n|m<<8)&1023)*3329+512>>>10
n=o+1
if(!(n<i))return A.a(a,n)
a[n]=((m>>>2|l<<6)&1023)*3329+512>>>10
m=o+2
if(!(m<i))return A.a(a,m)
a[m]=((l>>>4|k<<4)&1023)*3329+512>>>10
l=o+3
if(!(l<i))return A.a(a,l)
a[l]=((k>>>6|j<<2)&1023)*3329+512>>>10}},
pW(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i=new Uint16Array(8)
for(s=d<<8>>>0,r=a.$flags|0,q=b.length,p=c,o=0;o<s;o+=8){if(!(p<q))return A.a(b,p)
n=b[p]
m=p+1
if(!(m<q))return A.a(b,m)
l=b[m]
if(0>=8)return A.a(i,0)
i[0]=(n|l<<8)>>>0
m=b[m]
l=p+2
if(!(l<q))return A.a(b,l)
n=b[l]
if(1>=8)return A.a(i,1)
i[1]=(m>>>3|n<<5)>>>0
l=b[l]
n=p+3
if(!(n<q))return A.a(b,n)
n=b[n]
m=p+4
if(!(m<q))return A.a(b,m)
k=b[m]
if(2>=8)return A.a(i,2)
i[2]=(l>>>6|n<<2|k<<10)>>>0
m=b[m]
k=p+5
if(!(k<q))return A.a(b,k)
n=b[k]
if(3>=8)return A.a(i,3)
i[3]=(m>>>1|n<<7)>>>0
k=b[k]
n=p+6
if(!(n<q))return A.a(b,n)
m=b[n]
if(4>=8)return A.a(i,4)
i[4]=(k>>>4|m<<4)>>>0
n=b[n]
m=p+7
if(!(m<q))return A.a(b,m)
m=b[m]
k=p+8
if(!(k<q))return A.a(b,k)
l=b[k]
if(5>=8)return A.a(i,5)
i[5]=(n>>>7|m<<1|l<<9)>>>0
k=b[k]
l=p+9
if(!(l<q))return A.a(b,l)
m=b[l]
if(6>=8)return A.a(i,6)
i[6]=(k>>>2|m<<6)>>>0
l=b[l]
m=p+10
if(!(m<q))return A.a(b,m)
m=b[m]
if(7>=8)return A.a(i,7)
i[7]=(l>>>5|m<<3)>>>0
p+=11
for(j=0;j<8;++j){n=o+j
m=i[j]
r&2&&A.d(a)
if(!(n<a.length))return A.a(a,n)
a[n]=(m&2047)*3329+1024>>>11}}},
b1(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
switch(a.byteLength){case 16:s=new Uint32Array(44)
r=a.length
if(0>=r)return A.a(a,0)
q=a[0]
p=(q<<24&4278190080^q<<8&16711680^q>>>8&65280^q>>>24&255)>>>0
s[0]=p
if(1>=r)return A.a(a,1)
q=a[1]
o=(q<<24&4278190080^q<<8&16711680^q>>>8&65280^q>>>24&255)>>>0
s[1]=o
if(2>=r)return A.a(a,2)
q=a[2]
n=(q<<24&4278190080^q<<8&16711680^q>>>8&65280^q>>>24&255)>>>0
s[2]=n
if(3>=r)return A.a(a,3)
r=a[3]
m=(r<<24&4278190080^r<<8&16711680^r>>>8&65280^r>>>24&255)>>>0
s[3]=m
r=B.b[m>>>16&255]
q=B.b[m>>>8&255]
l=B.b[m&255]
k=m>>>24
if(!(k<256))return A.a(B.b,k)
p=(p^r<<24^q<<16^l<<8^B.b[k]^16777216)>>>0
s[4]=p
o=(o^p)>>>0
s[5]=o
n=(n^o)>>>0
s[6]=n
m=(m^n)>>>0
s[7]=m
k=B.b[m>>>16&255]
l=B.b[m>>>8&255]
q=B.b[m&255]
r=m>>>24
if(!(r<256))return A.a(B.b,r)
p=(p^k<<24^l<<16^q<<8^B.b[r]^33554432)>>>0
s[8]=p
o=(o^p)>>>0
s[9]=o
n=(n^o)>>>0
s[10]=n
m=(m^n)>>>0
s[11]=m
r=B.b[m>>>16&255]
q=B.b[m>>>8&255]
l=B.b[m&255]
k=m>>>24
if(!(k<256))return A.a(B.b,k)
p=(p^r<<24^q<<16^l<<8^B.b[k]^67108864)>>>0
s[12]=p
o=(o^p)>>>0
s[13]=o
n=(n^o)>>>0
s[14]=n
m=(m^n)>>>0
s[15]=m
k=B.b[m>>>16&255]
l=B.b[m>>>8&255]
q=B.b[m&255]
r=m>>>24
if(!(r<256))return A.a(B.b,r)
p=(p^k<<24^l<<16^q<<8^B.b[r]^134217728)>>>0
s[16]=p
o=(o^p)>>>0
s[17]=o
n=(n^o)>>>0
s[18]=n
m=(m^n)>>>0
s[19]=m
r=B.b[m>>>16&255]
q=B.b[m>>>8&255]
l=B.b[m&255]
k=m>>>24
if(!(k<256))return A.a(B.b,k)
p=(p^r<<24^q<<16^l<<8^B.b[k]^268435456)>>>0
s[20]=p
o=(o^p)>>>0
s[21]=o
n=(n^o)>>>0
s[22]=n
m=(m^n)>>>0
s[23]=m
k=B.b[m>>>16&255]
l=B.b[m>>>8&255]
q=B.b[m&255]
r=m>>>24
if(!(r<256))return A.a(B.b,r)
p=(p^k<<24^l<<16^q<<8^B.b[r]^536870912)>>>0
s[24]=p
o=(o^p)>>>0
s[25]=o
n=(n^o)>>>0
s[26]=n
m=(m^n)>>>0
s[27]=m
r=B.b[m>>>16&255]
q=B.b[m>>>8&255]
l=B.b[m&255]
k=m>>>24
if(!(k<256))return A.a(B.b,k)
p=(p^r<<24^q<<16^l<<8^B.b[k]^1073741824)>>>0
s[28]=p
o=(o^p)>>>0
s[29]=o
n=(n^o)>>>0
s[30]=n
m=(m^n)>>>0
s[31]=m
k=B.b[m>>>16&255]
l=B.b[m>>>8&255]
q=B.b[m&255]
r=m>>>24
if(!(r<256))return A.a(B.b,r)
p=(p^k<<24^l<<16^q<<8^B.b[r]^2147483648)>>>0
s[32]=p
o=(o^p)>>>0
s[33]=o
n=(n^o)>>>0
s[34]=n
m=(m^n)>>>0
s[35]=m
r=B.b[m>>>16&255]
q=B.b[m>>>8&255]
l=B.b[m&255]
k=m>>>24
if(!(k<256))return A.a(B.b,k)
p=(p^r<<24^q<<16^l<<8^B.b[k]^452984832)>>>0
s[36]=p
o=(o^p)>>>0
s[37]=o
n=(n^o)>>>0
s[38]=n
m=(m^n)>>>0
s[39]=m
k=B.b[m>>>16&255]
l=B.b[m>>>8&255]
q=B.b[m&255]
r=m>>>24
if(!(r<256))return A.a(B.b,r)
p=(p^k<<24^l<<16^q<<8^B.b[r]^905969664)>>>0
s[40]=p
o=(o^p)>>>0
s[41]=o
n=(n^o)>>>0
s[42]=n
s[43]=(m^n)>>>0
return s
case 24:s=new Uint32Array(52)
r=a.length
if(0>=r)return A.a(a,0)
q=a[0]
p=(q<<24&4278190080^q<<8&16711680^q>>>8&65280^q>>>24&255)>>>0
s[0]=p
if(1>=r)return A.a(a,1)
q=a[1]
o=(q<<24&4278190080^q<<8&16711680^q>>>8&65280^q>>>24&255)>>>0
s[1]=o
if(2>=r)return A.a(a,2)
q=a[2]
n=(q<<24&4278190080^q<<8&16711680^q>>>8&65280^q>>>24&255)>>>0
s[2]=n
if(3>=r)return A.a(a,3)
q=a[3]
m=(q<<24&4278190080^q<<8&16711680^q>>>8&65280^q>>>24&255)>>>0
s[3]=m
if(4>=r)return A.a(a,4)
q=a[4]
j=(q<<24&4278190080^q<<8&16711680^q>>>8&65280^q>>>24&255)>>>0
s[4]=j
if(5>=r)return A.a(a,5)
r=a[5]
i=(r<<24&4278190080^r<<8&16711680^r>>>8&65280^r>>>24&255)>>>0
s[5]=i
r=B.b[i>>>16&255]
q=B.b[i>>>8&255]
l=B.b[i&255]
k=i>>>24
if(!(k<256))return A.a(B.b,k)
p=(p^r<<24^q<<16^l<<8^B.b[k]^16777216)>>>0
s[6]=p
o=(o^p)>>>0
s[7]=o
n=(n^o)>>>0
s[8]=n
m=(m^n)>>>0
s[9]=m
j=(j^m)>>>0
s[10]=j
i=(i^j)>>>0
s[11]=i
k=B.b[i>>>16&255]
l=B.b[i>>>8&255]
q=B.b[i&255]
r=i>>>24
if(!(r<256))return A.a(B.b,r)
p=(p^k<<24^l<<16^q<<8^B.b[r]^33554432)>>>0
s[12]=p
o=(o^p)>>>0
s[13]=o
n=(n^o)>>>0
s[14]=n
m=(m^n)>>>0
s[15]=m
j=(j^m)>>>0
s[16]=j
i=(i^j)>>>0
s[17]=i
r=B.b[i>>>16&255]
q=B.b[i>>>8&255]
l=B.b[i&255]
k=i>>>24
if(!(k<256))return A.a(B.b,k)
p=(p^r<<24^q<<16^l<<8^B.b[k]^67108864)>>>0
s[18]=p
o=(o^p)>>>0
s[19]=o
n=(n^o)>>>0
s[20]=n
m=(m^n)>>>0
s[21]=m
j=(j^m)>>>0
s[22]=j
i=(i^j)>>>0
s[23]=i
k=B.b[i>>>16&255]
l=B.b[i>>>8&255]
q=B.b[i&255]
r=i>>>24
if(!(r<256))return A.a(B.b,r)
p=(p^k<<24^l<<16^q<<8^B.b[r]^134217728)>>>0
s[24]=p
o=(o^p)>>>0
s[25]=o
n=(n^o)>>>0
s[26]=n
m=(m^n)>>>0
s[27]=m
j=(j^m)>>>0
s[28]=j
i=(i^j)>>>0
s[29]=i
r=B.b[i>>>16&255]
q=B.b[i>>>8&255]
l=B.b[i&255]
k=i>>>24
if(!(k<256))return A.a(B.b,k)
p=(p^r<<24^q<<16^l<<8^B.b[k]^268435456)>>>0
s[30]=p
o=(o^p)>>>0
s[31]=o
n=(n^o)>>>0
s[32]=n
m=(m^n)>>>0
s[33]=m
j=(j^m)>>>0
s[34]=j
i=(i^j)>>>0
s[35]=i
k=B.b[i>>>16&255]
l=B.b[i>>>8&255]
q=B.b[i&255]
r=i>>>24
if(!(r<256))return A.a(B.b,r)
p=(p^k<<24^l<<16^q<<8^B.b[r]^536870912)>>>0
s[36]=p
o=(o^p)>>>0
s[37]=o
n=(n^o)>>>0
s[38]=n
m=(m^n)>>>0
s[39]=m
j=(j^m)>>>0
s[40]=j
i=(i^j)>>>0
s[41]=i
r=B.b[i>>>16&255]
q=B.b[i>>>8&255]
l=B.b[i&255]
k=i>>>24
if(!(k<256))return A.a(B.b,k)
p=(p^r<<24^q<<16^l<<8^B.b[k]^1073741824)>>>0
s[42]=p
o=(o^p)>>>0
s[43]=o
n=(n^o)>>>0
s[44]=n
m=(m^n)>>>0
s[45]=m
j=(j^m)>>>0
s[46]=j
i=(i^j)>>>0
s[47]=i
k=B.b[i>>>16&255]
l=B.b[i>>>8&255]
q=B.b[i&255]
r=i>>>24
if(!(r<256))return A.a(B.b,r)
p=(p^k<<24^l<<16^q<<8^B.b[r]^2147483648)>>>0
s[48]=p
o=(o^p)>>>0
s[49]=o
n=(n^o)>>>0
s[50]=n
s[51]=(m^n)>>>0
return s
case 32:s=new Uint32Array(60)
r=a.length
if(0>=r)return A.a(a,0)
q=a[0]
p=(q<<24&4278190080^q<<8&16711680^q>>>8&65280^q>>>24&255)>>>0
s[0]=p
if(1>=r)return A.a(a,1)
q=a[1]
o=(q<<24&4278190080^q<<8&16711680^q>>>8&65280^q>>>24&255)>>>0
s[1]=o
if(2>=r)return A.a(a,2)
q=a[2]
n=(q<<24&4278190080^q<<8&16711680^q>>>8&65280^q>>>24&255)>>>0
s[2]=n
if(3>=r)return A.a(a,3)
q=a[3]
m=(q<<24&4278190080^q<<8&16711680^q>>>8&65280^q>>>24&255)>>>0
s[3]=m
if(4>=r)return A.a(a,4)
q=a[4]
j=(q<<24&4278190080^q<<8&16711680^q>>>8&65280^q>>>24&255)>>>0
s[4]=j
if(5>=r)return A.a(a,5)
q=a[5]
i=(q<<24&4278190080^q<<8&16711680^q>>>8&65280^q>>>24&255)>>>0
s[5]=i
if(6>=r)return A.a(a,6)
q=a[6]
h=(q<<24&4278190080^q<<8&16711680^q>>>8&65280^q>>>24&255)>>>0
s[6]=h
if(7>=r)return A.a(a,7)
r=a[7]
g=(r<<24&4278190080^r<<8&16711680^r>>>8&65280^r>>>24&255)>>>0
s[7]=g
r=B.b[g>>>16&255]
q=B.b[g>>>8&255]
l=B.b[g&255]
k=g>>>24
if(!(k<256))return A.a(B.b,k)
p=(p^r<<24^q<<16^l<<8^B.b[k]^16777216)>>>0
s[8]=p
o=(o^p)>>>0
s[9]=o
n=(n^o)>>>0
s[10]=n
m=(m^n)>>>0
s[11]=m
k=m>>>24
if(!(k<256))return A.a(B.b,k)
j=(j^B.b[k]<<24^B.b[m>>>16&255]<<16^B.b[m>>>8&255]<<8^B.b[m&255])>>>0
s[12]=j
i=(i^j)>>>0
s[13]=i
h=(h^i)>>>0
s[14]=h
g=(g^h)>>>0
s[15]=g
k=B.b[g>>>16&255]
l=B.b[g>>>8&255]
q=B.b[g&255]
r=g>>>24
if(!(r<256))return A.a(B.b,r)
p=(p^k<<24^l<<16^q<<8^B.b[r]^33554432)>>>0
s[16]=p
o=(o^p)>>>0
s[17]=o
n=(n^o)>>>0
s[18]=n
m=(m^n)>>>0
s[19]=m
r=m>>>24
if(!(r<256))return A.a(B.b,r)
j=(j^B.b[r]<<24^B.b[m>>>16&255]<<16^B.b[m>>>8&255]<<8^B.b[m&255])>>>0
s[20]=j
i=(i^j)>>>0
s[21]=i
h=(h^i)>>>0
s[22]=h
g=(g^h)>>>0
s[23]=g
r=B.b[g>>>16&255]
q=B.b[g>>>8&255]
l=B.b[g&255]
k=g>>>24
if(!(k<256))return A.a(B.b,k)
p=(p^r<<24^q<<16^l<<8^B.b[k]^67108864)>>>0
s[24]=p
o=(o^p)>>>0
s[25]=o
n=(n^o)>>>0
s[26]=n
m=(m^n)>>>0
s[27]=m
k=m>>>24
if(!(k<256))return A.a(B.b,k)
j=(j^B.b[k]<<24^B.b[m>>>16&255]<<16^B.b[m>>>8&255]<<8^B.b[m&255])>>>0
s[28]=j
i=(i^j)>>>0
s[29]=i
h=(h^i)>>>0
s[30]=h
g=(g^h)>>>0
s[31]=g
k=B.b[g>>>16&255]
l=B.b[g>>>8&255]
q=B.b[g&255]
r=g>>>24
if(!(r<256))return A.a(B.b,r)
p=(p^k<<24^l<<16^q<<8^B.b[r]^134217728)>>>0
s[32]=p
o=(o^p)>>>0
s[33]=o
n=(n^o)>>>0
s[34]=n
m=(m^n)>>>0
s[35]=m
r=m>>>24
if(!(r<256))return A.a(B.b,r)
j=(j^B.b[r]<<24^B.b[m>>>16&255]<<16^B.b[m>>>8&255]<<8^B.b[m&255])>>>0
s[36]=j
i=(i^j)>>>0
s[37]=i
h=(h^i)>>>0
s[38]=h
g=(g^h)>>>0
s[39]=g
r=B.b[g>>>16&255]
q=B.b[g>>>8&255]
l=B.b[g&255]
k=g>>>24
if(!(k<256))return A.a(B.b,k)
p=(p^r<<24^q<<16^l<<8^B.b[k]^268435456)>>>0
s[40]=p
o=(o^p)>>>0
s[41]=o
n=(n^o)>>>0
s[42]=n
m=(m^n)>>>0
s[43]=m
k=m>>>24
if(!(k<256))return A.a(B.b,k)
j=(j^B.b[k]<<24^B.b[m>>>16&255]<<16^B.b[m>>>8&255]<<8^B.b[m&255])>>>0
s[44]=j
i=(i^j)>>>0
s[45]=i
h=(h^i)>>>0
s[46]=h
g=(g^h)>>>0
s[47]=g
k=B.b[g>>>16&255]
l=B.b[g>>>8&255]
q=B.b[g&255]
r=g>>>24
if(!(r<256))return A.a(B.b,r)
p=(p^k<<24^l<<16^q<<8^B.b[r]^536870912)>>>0
s[48]=p
o=(o^p)>>>0
s[49]=o
n=(n^o)>>>0
s[50]=n
m=(m^n)>>>0
s[51]=m
r=m>>>24
if(!(r<256))return A.a(B.b,r)
j=(j^B.b[r]<<24^B.b[m>>>16&255]<<16^B.b[m>>>8&255]<<8^B.b[m&255])>>>0
s[52]=j
i=(i^j)>>>0
s[53]=i
h=(h^i)>>>0
s[54]=h
g=(g^h)>>>0
s[55]=g
r=B.b[g>>>16&255]
q=B.b[g>>>8&255]
l=B.b[g&255]
k=g>>>24
if(!(k<256))return A.a(B.b,k)
p=(p^r<<24^q<<16^l<<8^B.b[k]^1073741824)>>>0
s[56]=p
o=(o^p)>>>0
s[57]=o
n=(n^o)>>>0
s[58]=n
s[59]=(m^n)>>>0
return s
default:throw A.e(A.p("Key must be 128, 192, or 256 bits long"))}},
a0(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=b.length,g=h-4,f=a.length
if(0>=f)return A.a(a,0)
s=a[0]
if(0>=h)return A.a(b,0)
r=s^b[0]
if(1>=f)return A.a(a,1)
s=a[1]
if(1>=h)return A.a(b,1)
q=s^b[1]
if(2>=f)return A.a(a,2)
s=a[2]
if(2>=h)return A.a(b,2)
p=s^b[2]
if(3>=f)return A.a(a,3)
f=a[3]
if(3>=h)return A.a(b,3)
o=f^b[3]
for(n=4;n<g;n+=4,o=s,p=f,q=l,r=m){f=r>>>24
if(!(f<256))return A.a(B.u,f)
m=B.u[f]^B.H[q>>>16&255]^B.K[p>>>8&255]^B.O[o&255]^b[n]
f=q>>>24
if(!(f<256))return A.a(B.u,f)
l=B.u[f]^B.H[p>>>16&255]^B.K[o>>>8&255]^B.O[r&255]^b[n+1]
f=p>>>24
if(!(f<256))return A.a(B.u,f)
f=B.u[f]^B.H[o>>>16&255]^B.K[r>>>8&255]^B.O[q&255]^b[n+2]
s=o>>>24
if(!(s<256))return A.a(B.u,s)
s=B.u[s]^B.H[r>>>16&255]^B.K[q>>>8&255]^B.O[p&255]^b[n+3]}f=r>>>24
if(!(f<256))return A.a(B.b,f)
f=B.b[f]
s=B.b[q>>>16&255]
k=B.b[p>>>8&255]
j=B.b[o&255]
if(!(n<h))return A.a(b,n)
i=b[n]
a.$flags&2&&A.d(a)
a[0]=(f<<24^s<<16^k<<8^j^i)>>>0
i=q>>>24
if(!(i<256))return A.a(B.b,i)
i=B.b[i]
j=B.b[p>>>16&255]
k=B.b[o>>>8&255]
s=B.b[r&255]
f=n+1
if(!(f<h))return A.a(b,f)
a[1]=(i<<24^j<<16^k<<8^s^b[f])>>>0
f=p>>>24
if(!(f<256))return A.a(B.b,f)
f=B.b[f]
s=B.b[o>>>16&255]
k=B.b[r>>>8&255]
j=B.b[q&255]
i=n+2
if(!(i<h))return A.a(b,i)
a[2]=(f<<24^s<<16^k<<8^j^b[i])>>>0
i=o>>>24
if(!(i<256))return A.a(B.b,i)
i=B.b[i]
j=B.b[r>>>16&255]
k=B.b[q>>>8&255]
s=B.b[p&255]
f=n+3
if(!(f<h))return A.a(b,f)
a[3]=(i<<24^j<<16^k<<8^s^b[f])>>>0},
f3(a){var s,r,q,p,o,n,m,l=A.b1(a)
for(s=l.length,r=l.$flags|0,q=4;q+4<s;++q){if(!(q<s))return A.a(l,q)
p=l[q]
o=p>>>24
if(!(o<256))return A.a(B.b,o)
o=B.b[o]
if(!(o<256))return A.a(B.p,o)
o=B.p[o]
n=B.b[p>>>16&255]
if(!(n<256))return A.a(B.z,n)
n=B.z[n]
m=B.b[p>>>8&255]
if(!(m<256))return A.a(B.y,m)
m=B.y[m]
p=B.b[p&255]
if(!(p<256))return A.a(B.w,p)
p=B.w[p]
r&2&&A.d(l)
l[q]=(o^n^m^p)>>>0}return l},
dr(a,b){var s,r,q,p,o,n,m,l,k,j,i=b.length,h=i-1,g=a[3]
if(!(h>=0))return A.a(b,h)
s=g^b[h]
g=a[2]
r=h-1
if(!(r>=0))return A.a(b,r)
q=g^b[r]
r=a[1]
g=h-2
if(!(g>=0))return A.a(b,g)
p=r^b[g]
g=a[0]
r=h-3
if(!(r>=0))return A.a(b,r)
o=g^b[r]
for(h-=4;h>4;h-=4,s=r,q=g,p=m,o=l){g=s>>>24
if(!(g<256))return A.a(B.p,g)
r=B.p[g]^B.z[q>>>16&255]^B.y[p>>>8&255]^B.w[o&255]^b[h]
g=q>>>24
if(!(g<256))return A.a(B.p,g)
g=B.p[g]^B.z[p>>>16&255]^B.y[o>>>8&255]^B.w[s&255]^b[h-1]
n=p>>>24
if(!(n<256))return A.a(B.p,n)
m=B.p[n]^B.z[o>>>16&255]^B.y[s>>>8&255]^B.w[q&255]^b[h-2]
n=o>>>24
if(!(n<256))return A.a(B.p,n)
l=B.p[n]^B.z[s>>>16&255]^B.y[q>>>8&255]^B.w[p&255]^b[h-3]}g=s>>>24
if(!(g<256))return A.a(B.i,g)
g=B.i[g]
r=B.i[q>>>16&255]
n=B.i[p>>>8&255]
k=B.i[o&255]
if(!(h>=0&&h<i))return A.a(b,h)
j=b[h]
a.$flags&2&&A.d(a)
if(3>=4)return A.a(a,3)
a[3]=(g<<24^r<<16^n<<8^k^j)>>>0
j=q>>>24
if(!(j<256))return A.a(B.i,j)
j=B.i[j]
k=B.i[p>>>16&255]
n=B.i[o>>>8&255]
r=B.i[s&255]
g=h-1
if(!(g>=0&&g<i))return A.a(b,g)
a[2]=(j<<24^k<<16^n<<8^r^b[g])>>>0
g=p>>>24
if(!(g<256))return A.a(B.i,g)
g=B.i[g]
r=B.i[o>>>16&255]
n=B.i[s>>>8&255]
k=B.i[q&255]
j=h-2
if(!(j>=0&&j<i))return A.a(b,j)
a[1]=(g<<24^r<<16^n<<8^k^b[j])>>>0
j=o>>>24
if(!(j<256))return A.a(B.i,j)
j=B.i[j]
k=B.i[s>>>16&255]
n=B.i[q>>>8&255]
r=B.i[p&255]
g=h-3
if(!(g>=0&&g<i))return A.a(b,g)
a[0]=(j<<24^k<<16^n<<8^r^b[g])>>>0},
oB(a){if(a)return B.aS
else return B.aT},
aK(a,b){var s=A.oB(b)
return A.z(s.a.i(a),0,null)},
mW(a,b){A.oB(!1)
return B.fx.i(new A.a6(a))},
oA(a,b){if(a&&b)return B.aU
else if(a)return B.aW
else if(b)return B.aV
else return B.aX},
eX(a,b,c,d){var s=(b==null?A.oA(c,d):b).a.i(a),r=s.length
if(!d)for(;;){if(!(r>0&&s[r-1]===61))break;--r}return A.z(s,0,r)},
lT(a,b,c){return(b==null?A.oA(!1,c):b).b.i(new A.a6(a))},
oC(a,b){if(b&&a)return B.b9
else if(b)return B.b8
else if(a)return B.ba
else return B.b7},
bY(a,b,c,d){var s=(b==null?A.oC(c,d):b).a.i(a),r=s.length
if(!c)for(;;){if(!(r>0&&s[r-1]===61))break;--r}return A.z(s,0,r)},
eT(a,b,c){return(b==null?A.oC(c,!1):b).b.i(new A.a6(a))},
rS(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i,h,g
for(s=c.$flags|0,r=a.length,q=0,p=0;q<b;q+=4){if(!(q<r))return A.a(a,q)
o=a[q]
n=q+1
if(!(n<r))return A.a(a,n)
n=a[n]
m=q+2
if(!(m<r))return A.a(a,m)
m=a[m]
l=q+3
if(!(l<r))return A.a(a,l)
k=((o&255)<<24|(n&255)<<16|(m&255)<<8|a[l]&255)>>>0
if(e&&k===0){j=p+1
s&2&&A.d(c)
if(!(p<c.length))return A.a(c,p)
c[p]=122
p=j
continue}i=k/7225|0
h=k-i*7225
g=i/7225|0
i-=g*7225
if(!(g<85))return A.a(d,g)
o=d[g]
s&2&&A.d(c)
n=c.length
if(!(p<n))return A.a(c,p)
c[p]=o
g=i*12337>>>20
o=p+1
if(!(g<85))return A.a(d,g)
m=d[g]
if(!(o<n))return A.a(c,o)
c[o]=m
m=p+2
o=i-g*85
if(!(o>=0&&o<85))return A.a(d,o)
o=d[o]
if(!(m<n))return A.a(c,m)
c[m]=o
g=h*12337>>>20
o=p+3
if(!(g<85))return A.a(d,g)
m=d[g]
if(!(o<n))return A.a(c,o)
c[o]=m
m=p+4
o=h-g*85
if(!(o>=0&&o<85))return A.a(d,o)
o=d[o]
if(!(m<n))return A.a(c,m)
c[m]=o
p+=5}return p},
rO(a,b,a0,a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c
for(s=a1.$flags|0,r=a.a,q=r.length;p=b+5,p<=a0;b=p){if(!(b<q))return A.a(r,b)
o=r.charCodeAt(b)
n=b+1
if(!(n<q))return A.a(r,n)
m=r.charCodeAt(n)
n=b+2
if(!(n<q))return A.a(r,n)
l=r.charCodeAt(n)
n=b+3
if(!(n<q))return A.a(r,n)
k=r.charCodeAt(n)
n=b+4
if(!(n<q))return A.a(r,n)
j=r.charCodeAt(n)
if(((o|m|l|k|j)&4294967168)!==0||o*o+m*m+l*l+k*k+j*j>=81920)break
if(!(o<133))return A.a(a3,o)
i=a3[o]
if(!(m<133))return A.a(a3,m)
h=a3[m]
if(!(l<133))return A.a(a3,l)
g=a3[l]
if(!(k<133))return A.a(a3,k)
f=a3[k]
if(!(j<133))return A.a(a3,j)
e=a3[j]
if(((i|h|g|f|e)&2147483648)>>>0!==0)break
d=(((i*85+h)*85+g)*85+f)*85+e
if(d>4294967295)throw A.e(A.x("Invalid group at "+b,null,null))
s&2&&A.d(a1)
n=a1.length
if(!(a2>=0&&a2<n))return A.a(a1,a2)
a1[a2]=d>>>24
c=a2+1
if(!(c<n))return A.a(a1,c)
a1[c]=d>>>16
c=a2+2
if(!(c<n))return A.a(a1,c)
a1[c]=d>>>8
c=a2+3
if(!(c<n))return A.a(a1,c)
a1[c]=d
a2+=4}return b},
rF(a,b){var s,r,q,p,o=a.byteOffset,n=a.length,m=0
for(;;){if(m<b)s=m<8||(o+m&3)!==0
else s=!1
if(!s)break
if(!(m<n))return A.a(a,m)
if(a[m]>127)return m;++m}r=b-m>>>2
if(r>0){q=J.r(B.c.gk(a),o+m,r)
for(s=q.length,p=0;p<r;++p){if(!(p<s))return A.a(q,p)
if((q[p]&2155905152)>>>0!==0)break}m+=p<<2>>>0}for(;;){if(m<b){if(!(m<n))return A.a(a,m)
s=a[m]<=127}else s=!1
if(!s)break;++m}return m},
tO(a,b){var s,r,q,p=a.length,o=b.length
if(p!==o)return!1
for(s=0,r=0;r<p;++r){q=a[r]
if(!(r<o))return A.a(b,r)
s=(s|q^b[r])>>>0}return s===0},
oH(a,b,c,d,e){var s,r,q,p
for(s=a.length,r=a.$flags|0,q=0;q<b;++q){if(!(q<s))return A.a(a,q)
p=a[q]*c+d
d=B.a.a0(p,e)
r&2&&A.d(a)
a[q]=p-d*e}return d},
oE(a){var s,r
for(s=a,r=1;s*=a,s<=536870912;)++r
return r},
jc(a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a4.length,a1=A.oE(a0),a2=a3.length
for(s=0,r=1;s<a1;++s)r*=a0
q=0
for(;;){if(!(q<a2&&(a3[q]&255)===0))break;++q}p=B.a.a0(a2-q<<3>>>0,a1*A.oO(a0))+2
o=new Uint32Array(p)
for(n=a0===58,s=q,m=0;s<a2;){l=a2-s
l=l<3?l:3
for(k=0,j=0;k<l;++k,s=i){i=s+1
if(!(s>=0&&s<a2))return A.a(a3,s)
j=(j<<8|a3[s]&255)>>>0}l=B.a.V(1,l<<3>>>0)
j=n?A.oH(o,m,l,j,11316496):A.oH(o,m,l,j,r)
for(;j>0;m=g,j=h){h=B.a.a0(j,r)
g=m+1
if(!(m>=0&&m<p))return A.a(o,m)
o[m]=j-h*r}}n=m>0
if(n){f=m-1
if(!(f<p))return A.a(o,f)
h=o[f]
e=0
for(;h>0;h=B.a.a0(h,a0))++e
e+=f*a1}else e=0
d=q+e
c=new Uint8Array(d)
for(s=0;s<q;++s){if(0>=a0)return A.a(a4,0)
f=a4[0]
if(!(s<d))return A.a(c,s)
c[s]=f}for(f=m-1,b=d,k=0;k<f;++k){if(!(k<p))return A.a(o,k)
h=o[k]
for(s=0;s<a1;++s,h=l){l=B.a.a0(h,a0);--b
a=h-l*a0
if(!(a>=0&&a<a0))return A.a(a4,a)
a=a4[a]
if(!(b>=0&&b<d))return A.a(c,b)
c[b]=a}}if(n){if(!(f>=0&&f<p))return A.a(o,f)
h=o[f]
for(;h>0;h=l){l=B.a.a0(h,a0);--b
p=h-l*a0
if(!(p>=0&&p<a0))return A.a(a4,p)
p=a4[p]
if(!(b>=0&&b<d))return A.a(c,b)
c[b]=p}}return c},
jb(a1,a2,a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=A.oE(a3),a=a1.a,a0=a.length
for(s=0;s<a0;){r=a.charCodeAt(s)
q=!0
if(r<133){if(!(r<133))return A.a(a2,r)
q=a2[r]!==0}if(q)break;++s}q=B.a.n((a0-s)*(A.oO(a3-1)+1),24)+2
p=new Uint32Array(q)
for(o=s,n=0;o<a0;){m=a0-o
m=m<b?m:b
for(l=0,k=1,j=0;l<m;++l,++o){if(!(o>=0&&o<a0))return A.a(a,o)
r=a.charCodeAt(o)
if(r>=133)i=-1
else{if(!(r<133))return A.a(a2,r)
i=a2[r]}if(i<0)throw A.e(A.x("Invalid character "+r+" at "+o,null,null))
j=j*a3+i
k*=a3}for(l=0;l<n;++l){if(!(l<q))return A.a(p,l)
r=p[l]*k+j
j=B.a.n(r,16777216)
p[l]=r-j*16777216}for(;j>0;n=h){h=n+1
if(!(n>=0&&n<q))return A.a(p,n)
p[n]=j&16777215
j=B.a.n(j,16777216)}}a=n>0
if(a){g=n-1
if(!(g<q))return A.a(p,g)
r=p[g]
f=0
for(;r>0;r=r>>>8)++f
f+=g*3}else f=0
e=s+f
d=new Uint8Array(e)
for(g=n-1,c=e,l=0;l<g;++l){if(!(l<q))return A.a(p,l)
r=p[l];--c
if(!(c>=0&&c<e))return A.a(d,c)
d[c]=r;--c
if(!(c>=0))return A.a(d,c)
d[c]=r>>>8;--c
if(!(c>=0))return A.a(d,c)
d[c]=r>>>16}if(a){if(!(g>=0&&g<q))return A.a(p,g)
r=p[g]
for(;r>0;r=r>>>8){--c
if(!(c>=0&&c<e))return A.a(d,c)
d[c]=r}}return d},
oO(a){var s
for(s=0;a>1;){a=a>>>1;++s}return s},
oz(a,b){if(b)return B.eO
else if(a)return B.eQ
else return B.eP},
n1(a,b,c,d){b=A.oz(c,d)
return b.a.i(a)},
p3(a,b){var s=A.oz(!1,b)
return s.b.i(new A.a6(a))},
mK(a){return B.fu},
tM(a){return A.no(a==null?12:a,null,B.ac).f2()}},B={}
var w=[A,J,B]
var $={}
A.mm.prototype={}
J.fI.prototype={
ae(a,b){return a===b},
gR(a){return A.e_(a)},
p(a){return"Instance of '"+A.h8(a)+"'"},
gZ(a){return A.cN(A.mM(this))}}
J.fL.prototype={
p(a){return String(a)},
gR(a){return a?519018:218159},
gZ(a){return A.cN(t.y)},
$iT:1,
$iap:1}
J.dH.prototype={
ae(a,b){return null==b},
p(a){return"null"},
gR(a){return 0},
$iT:1}
J.dI.prototype={$iaf:1}
J.c5.prototype={
gR(a){return 0},
p(a){return String(a)}}
J.h7.prototype={}
J.cz.prototype={}
J.bI.prototype={
p(a){var s=a[$.pf()]
if(s==null)s=a[$.n2()]
if(s==null)return this.dB(a)
return"JavaScript function for "+J.bF(s)},
$icq:1}
J.cZ.prototype={
gR(a){return 0},
p(a){return String(a)}}
J.d_.prototype={
gR(a){return 0},
p(a){return String(a)}}
J.K.prototype={
bk(a,b){return new A.bb(a,A.ah(a).h("@<1>").I(b).h("bb<1,2>"))},
l(a,b){A.ah(a).c.a(b)
a.$flags&1&&A.d(a,29)
a.push(b)},
S(a,b){var s
A.ah(a).h("h<1>").a(b)
a.$flags&1&&A.d(a,"addAll",2)
if(Array.isArray(b)){this.dN(a,b)
return}for(s=J.aM(b);s.q();)a.push(s.gu())},
dN(a,b){var s,r
t.A.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.e(A.ay(a))
for(r=0;r<s;++r)a.push(b[r])},
bm(a){a.$flags&1&&A.d(a,"clear","clear")
a.length=0},
W(a,b){var s,r=A.dQ(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.t(r,s,A.v(a[s]))
return r.join(b)},
bs(a){return this.W(a,"")},
a3(a,b){return A.c7(a,b,null,A.ah(a).c)},
bp(a,b,c,d){var s,r,q
d.a(b)
A.ah(a).I(d).h("1(1,2)").a(c)
s=a.length
for(r=b,q=0;q<s;++q){r=c.$2(r,a[q])
if(a.length!==s)throw A.e(A.ay(a))}return r},
T(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
D(a,b,c){var s=a.length
if(b>s)throw A.e(A.aO(b,0,s,"start",null))
if(c==null)c=s
else if(c<b||c>s)throw A.e(A.aO(c,b,s,"end",null))
if(b===c)return A.k([],A.ah(a))
return A.k(a.slice(b,c),A.ah(a))},
a2(a,b){return this.D(a,b,null)},
b9(a,b,c){A.bM(b,c,a.length)
return A.c7(a,b,c,A.ah(a).c)},
ga5(a){if(a.length>0)return a[0]
throw A.e(A.dF())},
a8(a,b,c,d,e){var s,r,q,p
A.ah(a).h("h<1>").a(d)
a.$flags&2&&A.d(a,5)
A.bM(b,c,a.length)
s=c-b
if(s===0)return
A.b4(e,"skipCount")
r=A.n(d)
r=A.du(J.jm(d.a,e),r.c,r.y[1])
r=A.bv(r,A.n(r).h("h.E"))
r.$flags=1
q=r
if(s>q.length)throw A.e(A.nC())
if(0<b)for(p=s-1;p>=0;--p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}else for(p=0;p<s;++p){if(!(p>=0&&p<q.length))return A.a(q,p)
a[b+p]=q[p]}},
eC(a,b){var s,r
A.ah(a).h("ap(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.e(A.ay(a))}return!1},
c3(a,b){var s,r
A.ah(a).h("ap(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.e(A.ay(a))}return!0},
dv(a,b){var s,r,q,p,o,n=A.ah(a)
n.h("f(1,1)?").a(b)
a.$flags&2&&A.d(a,"sort")
s=a.length
if(s<2)return
if(b==null)b=J.t3()
if(s===2){r=a[0]
q=a[1]
n=b.$2(r,q)
if(typeof n!=="number")return n.f8()
if(n>0){a[0]=q
a[1]=r}return}p=0
if(n.c.b(null))for(o=0;o<a.length;++o)if(a[o]===void 0){a[o]=null;++p}a.sort(A.eS(b,2))
if(p>0)this.eq(a,p)},
eq(a,b){var s,r=a.length
for(;s=r-1,r>0;r=s)if(a[s]===null){a[s]=void 0;--b
if(b===0)break}},
P(a,b){var s
for(s=0;s<a.length;++s)if(J.a2(a[s],b))return!0
return!1},
gJ(a){return a.length===0},
gaa(a){return a.length!==0},
p(a){return A.mk(a,"[","]")},
aD(a,b){var s=A.k(a.slice(0),A.ah(a))
return s},
bw(a){return this.aD(a,!0)},
gF(a){return new J.cj(a,a.length,A.ah(a).h("cj<1>"))},
gR(a){return A.e_(a)},
gm(a){return a.length},
sm(a,b){a.$flags&1&&A.d(a,"set length","change the length of")
if(b<0)throw A.e(A.aO(b,0,null,"newLength",null))
if(b>a.length)A.ah(a).c.a(null)
a.length=b},
j(a,b){if(!(b>=0&&b<a.length))throw A.e(A.lR(a,b))
return a[b]},
t(a,b,c){A.ah(a).c.a(c)
a.$flags&2&&A.d(a)
if(!(b>=0&&b<a.length))throw A.e(A.lR(a,b))
a[b]=c},
$iau:1,
$it:1,
$ih:1,
$iq:1}
J.fK.prototype={
f3(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.h8(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.k8.prototype={}
J.cj.prototype={
gu(){var s=this.d
return s==null?this.$ti.c.a(s):s},
q(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.b7(q)
throw A.e(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iZ:1}
J.cX.prototype={
ad(a,b){var s
A.ox(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){s=this.gc5(b)
if(this.gc5(a)===s)return 0
if(this.gc5(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gc5(a){return a===0?1/a<0:a<0},
aC(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.e(A.aB(""+a+".toInt()"))},
f0(a){if(a<0)return-Math.round(-a)
else return Math.round(a)},
p(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gR(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
H(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
if(b<0)return s-b
else return s+b},
a0(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.d1(a,b)},
n(a,b){return(a|0)===a?a/b|0:this.d1(a,b)},
d1(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.e(A.aB("Result of truncating division is "+A.v(s)+": "+A.v(a)+" ~/ "+b))},
A(a,b){if(b<0)throw A.e(A.cM(b))
return b>31?0:a<<b>>>0},
V(a,b){return b>31?0:a<<b>>>0},
X(a,b){var s
if(a>0)s=this.bT(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
bU(a,b){if(0>b)throw A.e(A.cM(b))
return this.bT(a,b)},
bT(a,b){return b>31?0:a>>>b},
K(a,b){if(b<0)throw A.e(A.cM(b))
return this.v(a,b)},
v(a,b){if(b>31)return 0
return a>>>b},
gZ(a){return A.cN(t.r)},
$iax:1,
$iE:1,
$iaR:1}
J.dG.prototype={
gc_(a){var s,r=a<0?-a-1:a,q=r
for(s=32;q>=4294967296;){q=this.n(q,4294967296)
s+=32}return s-Math.clz32(q)},
gZ(a){return A.cN(t.S)},
$iT:1,
$if:1}
J.fM.prototype={
gZ(a){return A.cN(t.i)},
$iT:1}
J.c4.prototype={
bX(a,b){return new A.j4(b,a,0)},
d8(a,b){var s=b.length,r=a.length
if(s>r)return!1
return b===this.ac(a,r-s)},
ck(a,b){var s
if(typeof b=="string")return A.k(a.split(b),t.s)
else{if(b instanceof A.cY){s=b.e
s=!(s==null?b.e=b.dW():s)}else s=!1
if(s)return A.k(a.split(b.b),t.s)
else return this.e_(a,b)}},
e_(a,b){var s,r,q,p,o,n,m=A.k([],t.s)
for(s=J.n7(b,a),s=s.gF(s),r=0,q=1;s.q();){p=s.gu()
o=p.gbz()
n=p.gbo()
q=n-o
if(q===0&&r===o)continue
B.d.l(m,this.a9(a,r,o))
r=n}if(r<a.length||q>0)B.d.l(m,this.ac(a,r))
return m},
a4(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
a9(a,b,c){return a.substring(b,A.bM(b,c,a.length))},
ac(a,b){return this.a9(a,b,null)},
a6(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.a(p,0)
if(p.charCodeAt(0)===133){s=J.qn(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.a(p,r)
q=p.charCodeAt(r)===133?J.qo(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
aq(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.e(B.bC)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
bt(a,b,c){var s=b-a.length
if(s<=0)return a
return this.aq(c,s)+a},
c8(a,b){var s=b-a.length
if(s<=0)return a
return a+this.aq(" ",s)},
eR(a,b){var s=a.indexOf(b,0)
return s},
P(a,b){return A.uc(a,b,0)},
ad(a,b){var s
A.aQ(b)
if(a===b)s=0
else s=a<b?-1:1
return s},
p(a){return a},
gR(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gZ(a){return A.cN(t.N)},
gm(a){return a.length},
$iau:1,
$iT:1,
$iax:1,
$iko:1,
$im:1}
A.kT.prototype={
l(a,b){var s
t.L.a(b)
s=t.V.b(b)?b:new Uint8Array(A.U(b))
B.d.l(this.b,s)
this.a=this.a+s.length},
f1(){var s,r,q,p,o,n,m,l=this,k=l.a
if(k===0)return $.pt()
s=l.b
r=s.length
if(r===1){if(0>=r)return A.a(s,0)
q=s[0]
l.a=0
B.d.bm(s)
return q}q=new Uint8Array(k)
for(p=0,o=0;o<s.length;s.length===r||(0,A.b7)(s),++o,p=m){n=s[o]
m=p+n.length
B.c.O(q,p,m,n)}l.a=0
B.d.bm(s)
return q},
gm(a){return this.a}}
A.c8.prototype={
gF(a){return new A.dv(J.aM(this.gau()),A.n(this).h("dv<1,2>"))},
gm(a){return J.aq(this.gau())},
gJ(a){return J.nb(this.gau())},
gaa(a){return J.pC(this.gau())},
a3(a,b){var s=A.n(this)
return A.du(J.jm(this.gau(),b),s.c,s.y[1])},
T(a,b){return A.n(this).y[1].a(J.jl(this.gau(),b))},
p(a){return J.bF(this.gau())}}
A.dv.prototype={
q(){return this.a.q()},
gu(){return this.$ti.y[1].a(this.a.gu())},
$iZ:1}
A.cn.prototype={
gau(){return this.a}}
A.eo.prototype={$it:1}
A.en.prototype={
j(a,b){return this.$ti.y[1].a(J.jk(this.a,b))},
t(a,b,c){var s=this.$ti
J.n5(this.a,b,s.c.a(s.y[1].a(c)))},
sm(a,b){J.pF(this.a,b)},
l(a,b){var s=this.$ti
J.n6(this.a,s.c.a(s.y[1].a(b)))},
S(a,b){var s=this.$ti
J.dq(this.a,A.du(s.h("h<2>").a(b),s.y[1],s.c))},
b9(a,b,c){var s=this.$ti
return A.du(J.pE(this.a,b,c),s.c,s.y[1])},
a8(a,b,c,d,e){var s=this.$ti
J.pG(this.a,b,c,A.du(s.h("h<2>").a(d),s.y[1],s.c),e)},
O(a,b,c,d){return this.a8(0,b,c,d,0)},
$it:1,
$iq:1}
A.bb.prototype={
bk(a,b){return new A.bb(this.a,this.$ti.h("@<1>").I(b).h("bb<1,2>"))},
gau(){return this.a}}
A.dM.prototype={
p(a){return"LateInitializationError: "+this.a}}
A.a6.prototype={
gm(a){return this.a.length},
j(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.a(s,b)
return s.charCodeAt(b)}}
A.m1.prototype={
$0(){var s=new A.Y($.J,t.D)
s.aX(null)
return s},
$S:25}
A.ks.prototype={}
A.t.prototype={}
A.ar.prototype={
gF(a){var s=this
return new A.bf(s,s.gm(s),A.n(s).h("bf<ar.E>"))},
gJ(a){return this.gm(this)===0},
ga5(a){if(this.gm(this)===0)throw A.e(A.dF())
return this.T(0,0)},
W(a,b){var s,r,q,p=this,o=p.gm(p)
if(b.length!==0){if(o===0)return""
s=A.v(p.T(0,0))
if(o!==p.gm(p))throw A.e(A.ay(p))
for(r=s,q=1;q<o;++q){r=r+b+A.v(p.T(0,q))
if(o!==p.gm(p))throw A.e(A.ay(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.v(p.T(0,q))
if(o!==p.gm(p))throw A.e(A.ay(p))}return r.charCodeAt(0)==0?r:r}},
bs(a){return this.W(0,"")},
df(a,b,c){var s=A.n(this)
return new A.bK(this,s.I(c).h("1(ar.E)").a(b),s.h("@<ar.E>").I(c).h("bK<1,2>"))},
a3(a,b){return A.c7(this,b,null,A.n(this).h("ar.E"))},
di(a,b){return A.c7(this,0,A.dl(b,"count",t.S),A.n(this).h("ar.E"))}}
A.eb.prototype={
ge3(){var s=J.aq(this.a),r=this.c
if(r==null||r>s)return s
return r},
gey(){var s=J.aq(this.a),r=this.b
if(r>s)return s
return r},
gm(a){var s,r=J.aq(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
T(a,b){var s=this,r=s.gey()+b
if(b<0||r>=s.ge3())throw A.e(A.k6(b,s.gm(0),s,"index"))
return J.jl(s.a,r)},
a3(a,b){var s,r,q=this
A.b4(b,"count")
s=q.b+b
r=q.c
if(r!=null&&s>=r)return new A.dB(q.$ti.h("dB<1>"))
return A.c7(q.a,s,r,q.$ti.c)},
aD(a,b){var s,r,q,p=this,o=p.b,n=p.a,m=J.bo(n),l=m.gm(n),k=p.c
if(k!=null&&k<l)l=k
s=l-o
if(s<=0){n=p.$ti.c
return b?J.k7(0,n):J.ml(0,n)}r=A.dQ(s,m.T(n,o),b,p.$ti.c)
for(q=1;q<s;++q){B.d.t(r,q,m.T(n,o+q))
if(m.gm(n)<l)throw A.e(A.ay(p))}return r}}
A.bf.prototype={
gu(){var s=this.d
return s==null?this.$ti.c.a(s):s},
q(){var s,r=this,q=r.a,p=J.bo(q),o=p.gm(q)
if(r.b!==o)throw A.e(A.ay(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.T(q,s);++r.c
return!0},
$iZ:1}
A.ct.prototype={
gF(a){return new A.dS(J.aM(this.a),this.b,A.n(this).h("dS<1,2>"))},
gm(a){return J.aq(this.a)},
gJ(a){return J.nb(this.a)},
T(a,b){return this.b.$1(J.jl(this.a,b))}}
A.dA.prototype={$it:1}
A.dS.prototype={
q(){var s=this,r=s.b
if(r.q()){s.a=s.c.$1(r.gu())
return!0}s.a=null
return!1},
gu(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iZ:1}
A.bK.prototype={
gm(a){return J.aq(this.a)},
T(a,b){return this.b.$1(J.jl(this.a,b))}}
A.ef.prototype={
gF(a){return new A.cA(J.aM(this.a),this.b,this.$ti.h("cA<1>"))}}
A.cA.prototype={
q(){var s,r
for(s=this.a,r=this.b;s.q();)if(r.$1(s.gu()))return!0
return!1},
gu(){return this.a.gu()},
$iZ:1}
A.bP.prototype={
a3(a,b){A.jS(b,"count",t.S)
A.b4(b,"count")
return new A.bP(this.a,this.b+b,A.n(this).h("bP<1>"))},
gF(a){var s=this.a
return new A.e8(s.gF(s),this.b,A.n(this).h("e8<1>"))}}
A.cV.prototype={
gm(a){var s=this.a,r=s.gm(s)-this.b
if(r>=0)return r
return 0},
a3(a,b){A.jS(b,"count",t.S)
A.b4(b,"count")
return new A.cV(this.a,this.b+b,this.$ti)},
$it:1}
A.e8.prototype={
q(){var s,r
for(s=this.a,r=0;r<this.b;++r)s.q()
this.b=0
return s.q()},
gu(){return this.a.gu()},
$iZ:1}
A.dB.prototype={
gF(a){return B.bv},
gJ(a){return!0},
gm(a){return 0},
ga5(a){throw A.e(A.dF())},
T(a,b){throw A.e(A.aO(b,0,0,"index",null))},
a3(a,b){A.b4(b,"count")
return this},
aD(a,b){var s=this.$ti.c
return b?J.k7(0,s):J.ml(0,s)}}
A.dC.prototype={
q(){return!1},
gu(){throw A.e(A.dF())},
$iZ:1}
A.a1.prototype={
sm(a,b){throw A.e(A.aB("Cannot change the length of a fixed-length list"))},
l(a,b){A.aj(a).h("a1.E").a(b)
throw A.e(A.aB("Cannot add to a fixed-length list"))},
S(a,b){A.aj(a).h("h<a1.E>").a(b)
throw A.e(A.aB("Cannot add to a fixed-length list"))}}
A.bB.prototype={
t(a,b,c){A.n(this).h("bB.E").a(c)
throw A.e(A.aB("Cannot modify an unmodifiable list"))},
sm(a,b){throw A.e(A.aB("Cannot change the length of an unmodifiable list"))},
l(a,b){A.n(this).h("bB.E").a(b)
throw A.e(A.aB("Cannot add to an unmodifiable list"))},
S(a,b){A.n(this).h("h<bB.E>").a(b)
throw A.e(A.aB("Cannot add to an unmodifiable list"))},
a8(a,b,c,d,e){A.n(this).h("h<bB.E>").a(d)
throw A.e(A.aB("Cannot modify an unmodifiable list"))},
O(a,b,c,d){return this.a8(0,b,c,d,0)}}
A.d6.prototype={}
A.e3.prototype={
gm(a){return J.aq(this.a)},
T(a,b){var s=this.a,r=J.bo(s)
return r.T(s,r.gm(s)-1-b)}}
A.eL.prototype={}
A.B.prototype={$r:"+algo,name(1,2)",$s:1}
A.dx.prototype={}
A.dw.prototype={
gJ(a){return this.gm(this)===0},
gaa(a){return this.gm(this)!==0},
p(a){return A.kf(this)},
t(a,b,c){var s=A.n(this)
s.c.a(b)
s.y[1].a(c)
A.q9()},
gan(){return new A.de(this.eL(),A.n(this).h("de<as<1,2>>"))},
eL(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gan(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gai(),o=o.gF(o),n=A.n(s),m=n.y[1],n=n.h("as<1,2>")
case 2:if(!o.q()){r=3
break}l=o.gu()
k=s.j(0,l)
r=4
return a.b=new A.as(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
$ia7:1}
A.az.prototype={
gm(a){return this.b.length},
gcP(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
Y(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
j(a,b){if(!this.Y(b))return null
return this.b[this.a[b]]},
ah(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gcP()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gai(){return new A.ep(this.gcP(),this.$ti.h("ep<1>"))}}
A.ep.prototype={
gm(a){return this.a.length},
gJ(a){return 0===this.a.length},
gaa(a){return 0!==this.a.length},
gF(a){var s=this.a
return new A.cF(s,s.length,this.$ti.h("cF<1>"))}}
A.cF.prototype={
gu(){var s=this.d
return s==null?this.$ti.c.a(s):s},
q(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iZ:1}
A.dy.prototype={
l(a,b){A.n(this).c.a(b)
A.nz()},
aR(a,b){A.nz()}}
A.dz.prototype={
gm(a){return this.b},
gJ(a){return this.b===0},
gaa(a){return this.b!==0},
gF(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.cF(s,s.length,r.$ti.h("cF<1>"))},
P(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.e4.prototype={}
A.kA.prototype={
ak(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
if(p==null)return null
s=Object.create(null)
r=q.b
if(r!==-1)s.arguments=p[r+1]
r=q.c
if(r!==-1)s.argumentsExpr=p[r+1]
r=q.d
if(r!==-1)s.expr=p[r+1]
r=q.e
if(r!==-1)s.method=p[r+1]
r=q.f
if(r!==-1)s.receiver=p[r+1]
return s}}
A.dZ.prototype={
p(a){return"Null check operator used on a null value"}}
A.fN.prototype={
p(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.hD.prototype={
p(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.ki.prototype={
p(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.dD.prototype={}
A.ey.prototype={
p(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$ibi:1}
A.c3.prototype={
p(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.pd(r==null?"unknown":r)+"'"},
$icq:1,
gf7(){return this},
$C:"$1",
$R:1,
$D:null}
A.fw.prototype={$C:"$0",$R:0}
A.fx.prototype={$C:"$2",$R:2}
A.hx.prototype={}
A.ht.prototype={
p(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.pd(s)+"'"}}
A.cU.prototype={
ae(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.cU))return!1
return this.$_target===b.$_target&&this.a===b.a},
gR(a){return(A.p7(this.a)^A.e_(this.$_target))>>>0},
p(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.h8(this.a)+"'")}}
A.he.prototype={
p(a){return"RuntimeError: "+this.a}}
A.bJ.prototype={
gm(a){return this.a},
gJ(a){return this.a===0},
gaa(a){return this.a!==0},
gai(){return new A.aW(this,A.n(this).h("aW<1>"))},
gan(){return new A.cr(this,A.n(this).h("cr<1,2>"))},
Y(a){var s=this.b
if(s==null)return!1
return s[a]!=null},
S(a,b){A.n(this).h("a7<1,2>").a(b).ah(0,new A.k9(this))},
j(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.eT(b)},
eT(a){var s,r,q=this.d
if(q==null)return null
s=this.e8(q,a)
r=this.dc(s,a)
if(r<0)return null
return s[r].b},
t(a,b,c){var s,r,q=this,p=A.n(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.cq(s==null?q.b=q.bL():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.cq(r==null?q.c=q.bL():r,b,c)}else q.eU(b,c)},
eU(a,b){var s,r,q,p,o=this,n=A.n(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.bL()
r=o.da(a)
q=s[r]
if(q==null)s[r]=[o.bM(a,b)]
else{p=o.dc(q,a)
if(p>=0)q[p].b=b
else q.push(o.bM(a,b))}},
aR(a,b){var s=this.eo(this.b,b)
return s},
ah(a,b){var s,r,q=this
A.n(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.e(A.ay(q))
s=s.c}},
cq(a,b,c){var s,r=A.n(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.bM(b,c)
else s.b=c},
eo(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.ez(s)
delete a[b]
return s.b},
cQ(){this.r=this.r+1&1073741823},
bM(a,b){var s=this,r=A.n(s),q=new A.kc(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.cQ()
return q},
ez(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.cQ()},
da(a){return J.am(a)&1073741823},
e8(a,b){return a[this.da(b)]},
dc(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a2(a[r].a,b))return r
return-1},
p(a){return A.kf(this)},
bL(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$inJ:1}
A.k9.prototype={
$2(a,b){var s=this.a,r=A.n(s)
s.t(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.n(this.a).h("~(1,2)")}}
A.kc.prototype={}
A.aW.prototype={
gm(a){return this.a.a},
gJ(a){return this.a.a===0},
gF(a){var s=this.a
return new A.cs(s,s.r,s.e,this.$ti.h("cs<1>"))},
P(a,b){return this.a.Y(b)}}
A.cs.prototype={
gu(){return this.d},
q(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.ay(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iZ:1}
A.dP.prototype={
gm(a){return this.a.a},
gJ(a){return this.a.a===0},
gF(a){var s=this.a
return new A.dO(s,s.r,s.e,this.$ti.h("dO<1>"))}}
A.dO.prototype={
gu(){return this.d},
q(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.ay(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iZ:1}
A.cr.prototype={
gm(a){return this.a.a},
gJ(a){return this.a.a===0},
gF(a){var s=this.a
return new A.dN(s,s.r,s.e,this.$ti.h("dN<1,2>"))}}
A.dN.prototype={
gu(){var s=this.d
s.toString
return s},
q(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.e(A.ay(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.as(s.a,s.b,r.$ti.h("as<1,2>"))
r.c=s.c
return!0}},
$iZ:1}
A.lW.prototype={
$1(a){return this.a(a)},
$S:6}
A.lX.prototype={
$2(a,b){return this.a(a,b)},
$S:16}
A.lY.prototype={
$1(a){return this.a(A.aQ(a))},
$S:38}
A.cJ.prototype={
p(a){return this.d3(!1)},
d3(a){var s,r,q,p,o,n=this.e5(),m=this.cN(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.a(m,q)
o=m[q]
l=a?l+A.nS(o):l+A.v(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
e5(){var s,r=this.$s
while($.lk.length<=r)B.d.l($.lk,null)
s=$.lk[r]
if(s==null){s=this.dV()
B.d.t($.lk,r,s)}return s},
dV(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=t.K,j=J.nD(l,k)
for(s=0;s<l;++s)j[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.d.t(j,q,r[s])}}j=A.mp(j,!1,k)
j.$flags=3
return j}}
A.dd.prototype={
cN(){return[this.a,this.b]},
ae(a,b){if(b==null)return!1
return b instanceof A.dd&&this.$s===b.$s&&J.a2(this.a,b.a)&&J.a2(this.b,b.b)},
gR(a){return A.kk(this.$s,this.a,this.b,B.o,B.o)}}
A.cY.prototype={
p(a){return"RegExp/"+this.a+"/"+this.b.flags},
gcR(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.nF(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
dW(){var s,r=this.a
if(!B.e.P(r,"("))return!1
s=this.b.unicode?"u":""
return new RegExp("(?:)|"+r,s).exec("").length>1},
bX(a,b){return new A.id(this,b,0)},
e4(a,b){var s,r=this.gcR()
if(r==null)r=A.bD(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.iK(s)},
$iko:1,
$iqJ:1}
A.iK.prototype={
gbz(){return this.b.index},
gbo(){var s=this.b
return s.index+s[0].length},
j(a,b){var s=this.b
if(!(b<s.length))return A.a(s,b)
return s[b]},
$ibx:1,
$ie2:1}
A.id.prototype={
gF(a){return new A.eg(this.a,this.b,this.c)}}
A.eg.prototype={
gu(){var s=this.d
return s==null?t.U.a(s):s},
q(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.e4(l,s)
if(p!=null){m.d=p
o=p.gbo()
if(p.b.index===o){s=!1
if(q.b.unicode){q=m.c
n=q+1
if(n<r){if(!(q>=0&&q<r))return A.a(l,q)
q=l.charCodeAt(q)
if(q>=55296&&q<=56319){if(!(n>=0))return A.a(l,n)
s=l.charCodeAt(n)
s=s>=56320&&s<=57343}}}o=(s?o+1:o)+1}m.c=o
return!0}}m.b=m.d=null
return!1},
$iZ:1}
A.hv.prototype={
gbo(){return this.a+this.c.length},
j(a,b){if(b!==0)throw A.e(A.nU(b,null))
return this.c},
$ibx:1,
gbz(){return this.a}}
A.j4.prototype={
gF(a){return new A.j5(this.a,this.b,this.c)}}
A.j5.prototype={
q(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.hv(s,o)
q.c=r===q.c?r+1:r
return!0},
gu(){var s=this.d
s.toString
return s},
$iZ:1}
A.kU.prototype={
ag(){var s=this.b
if(s===this)throw A.e(A.nI(this.a))
return s}}
A.cu.prototype={
gc6(a){return a.byteLength},
gZ(a){return B.fi},
bZ(a,b,c){A.eO(a,b,c)
return c==null?new Uint8Array(a,b):new Uint8Array(a,b,c)},
bY(a,b,c){A.eO(a,b,c)
if(c==null)c=B.a.n(a.byteLength-b,4)
return new Uint32Array(a,b,c)},
eD(a,b,c){var s
A.eO(a,b,c)
s=new DataView(a,b)
return s},
d4(a){return this.eD(a,0,null)},
$iT:1,
$icu:1,
$ik_:1}
A.dV.prototype={
gk(a){if(((a.$flags|0)&2)!==0)return new A.j7(a.buffer)
else return a.buffer},
ec(a,b,c,d){var s=A.aO(b,0,c,d,null)
throw A.e(s)},
cv(a,b,c,d){if(b>>>0!==b||b>c)this.ec(a,b,c,d)},
$ia4:1}
A.j7.prototype={
gc6(a){return this.a.byteLength},
bZ(a,b,c){var s=A.qu(this.a,b,c)
s.$flags=3
return s},
bY(a,b,c){var s=A.qt(this.a,b,c)
s.$flags=3
return s},
d4(a){var s=A.qs(this.a,0,null)
s.$flags=3
return s},
$ik_:1}
A.dT.prototype={
gZ(a){return B.fj},
$iT:1,
$img:1}
A.av.prototype={
gm(a){return a.length},
ew(a,b,c,d,e){var s,r,q=a.length
this.cv(a,b,q,"start")
this.cv(a,c,q,"end")
if(b>c)throw A.e(A.aO(b,0,c,null,null))
s=c-b
if(e<0)throw A.e(A.H(e,null))
r=d.length
if(r-e<s)throw A.e(A.p("Not enough elements"))
if(e!==0||r!==s)d=d.subarray(e,e+s)
a.set(d,b)},
$iau:1,
$iaV:1}
A.dU.prototype={
j(a,b){A.bX(b,a,a.length)
return a[b]},
t(a,b,c){A.ow(c)
a.$flags&2&&A.d(a)
A.bX(b,a,a.length)
a[b]=c},
a8(a,b,c,d,e){t.bM.a(d)
a.$flags&2&&A.d(a,5)
this.cn(a,b,c,d,e)},
O(a,b,c,d){return this.a8(a,b,c,d,0)},
$it:1,
$ih:1,
$iq:1}
A.aX.prototype={
t(a,b,c){A.aI(c)
a.$flags&2&&A.d(a)
A.bX(b,a,a.length)
a[b]=c},
a8(a,b,c,d,e){t.Y.a(d)
a.$flags&2&&A.d(a,5)
if(t.eB.b(d)){this.ew(a,b,c,d,e)
return}this.cn(a,b,c,d,e)},
O(a,b,c,d){return this.a8(a,b,c,d,0)},
$it:1,
$ih:1,
$iq:1}
A.h1.prototype={
gZ(a){return B.fk},
D(a,b,c){return new Float32Array(a.subarray(b,A.cd(b,c,a.length)))},
a2(a,b){return this.D(a,b,null)},
$iT:1}
A.h2.prototype={
gZ(a){return B.fl},
D(a,b,c){return new Float64Array(a.subarray(b,A.cd(b,c,a.length)))},
a2(a,b){return this.D(a,b,null)},
$iT:1}
A.h3.prototype={
gZ(a){return B.fm},
j(a,b){A.bX(b,a,a.length)
return a[b]},
D(a,b,c){return new Int16Array(a.subarray(b,A.cd(b,c,a.length)))},
a2(a,b){return this.D(a,b,null)},
$iT:1,
$imi:1}
A.h4.prototype={
gZ(a){return B.fn},
j(a,b){A.bX(b,a,a.length)
return a[b]},
D(a,b,c){return new Int32Array(a.subarray(b,A.cd(b,c,a.length)))},
a2(a,b){return this.D(a,b,null)},
$iT:1,
$imj:1}
A.h5.prototype={
gZ(a){return B.fo},
j(a,b){A.bX(b,a,a.length)
return a[b]},
D(a,b,c){return new Int8Array(a.subarray(b,A.cd(b,c,a.length)))},
a2(a,b){return this.D(a,b,null)},
$iT:1}
A.dW.prototype={
gZ(a){return B.fq},
j(a,b){A.bX(b,a,a.length)
return a[b]},
D(a,b,c){return new Uint16Array(a.subarray(b,A.cd(b,c,a.length)))},
a2(a,b){return this.D(a,b,null)},
$iT:1,
$imu:1}
A.dX.prototype={
gZ(a){return B.fr},
j(a,b){A.bX(b,a,a.length)
return a[b]},
D(a,b,c){return new Uint32Array(a.subarray(b,A.cd(b,c,a.length)))},
a2(a,b){return this.D(a,b,null)},
$iT:1,
$ikC:1}
A.dY.prototype={
gZ(a){return B.fs},
gm(a){return a.length},
j(a,b){A.bX(b,a,a.length)
return a[b]},
D(a,b,c){return new Uint8ClampedArray(a.subarray(b,A.cd(b,c,a.length)))},
a2(a,b){return this.D(a,b,null)},
$iT:1}
A.bL.prototype={
gZ(a){return B.ft},
gm(a){return a.length},
j(a,b){A.bX(b,a,a.length)
return a[b]},
D(a,b,c){return new Uint8Array(a.subarray(b,A.cd(b,c,a.length)))},
a2(a,b){return this.D(a,b,null)},
$iT:1,
$ibL:1,
$ihC:1}
A.eq.prototype={}
A.er.prototype={}
A.es.prototype={}
A.et.prototype={}
A.bh.prototype={
h(a){return A.eI(v.typeUniverse,this,a)},
I(a){return A.op(v.typeUniverse,this,a)}}
A.iz.prototype={}
A.lp.prototype={
p(a){return A.b_(this.a,null)}}
A.iy.prototype={
p(a){return this.a}}
A.eE.prototype={$ibS:1}
A.kL.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:7}
A.kK.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:21}
A.kM.prototype={
$0(){this.a.$0()},
$S:1}
A.kN.prototype={
$0(){this.a.$0()},
$S:1}
A.eD.prototype={
dH(a,b){if(self.setTimeout!=null)this.b=self.setTimeout(A.eS(new A.lo(this,b),0),a)
else throw A.e(A.aB("`setTimeout()` not found."))},
dI(a,b){if(self.setTimeout!=null)this.b=self.setInterval(A.eS(new A.ln(this,a,Date.now(),b),0),a)
else throw A.e(A.aB("Periodic timer."))},
aw(){if(self.setTimeout!=null){var s=this.b
if(s==null)return
if(this.a)self.clearTimeout(s)
else self.clearInterval(s)
this.b=null}else throw A.e(A.aB("Canceling a timer."))},
$ihy:1}
A.lo.prototype={
$0(){var s=this.a
s.b=null
s.c=1
this.b.$0()},
$S:0}
A.ln.prototype={
$0(){var s,r=this,q=r.a,p=q.c+1,o=r.b
if(o>0){s=Date.now()-r.c
if(s>(p+1)*o)p=B.a.a0(s,o)}q.c=p
r.d.$1(q)},
$S:1}
A.ie.prototype={}
A.lw.prototype={
$1(a){return this.a.$2(0,a)},
$S:17}
A.lx.prototype={
$2(a,b){this.a.$2(1,new A.dD(a,t.l.a(b)))},
$S:18}
A.lO.prototype={
$2(a,b){this.a(A.aI(a),b)},
$S:20}
A.eC.prototype={
gu(){var s=this.b
return s==null?this.$ti.c.a(s):s},
er(a,b){var s,r,q
a=A.aI(a)
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
q(){var s,r,q,p,o=this,n=null,m=0
for(;;){s=o.d
if(s!=null)try{if(s.q()){o.b=s.gu()
return!0}else o.d=null}catch(r){n=r
m=1
o.d=null}q=o.er(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.oj
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=0
n=null
continue}if(2===q){m=0
n=null
continue}if(3===q){n=o.c
o.c=null
p=o.e
if(p==null||p.length===0){o.b=null
o.a=A.oj
throw n
return!1}if(0>=p.length)return A.a(p,-1)
o.a=p.pop()
m=1
continue}throw A.e(A.p("sync*"))}return!1},
fb(a){var s,r,q=this
if(a instanceof A.de){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.d.l(r,q.a)
q.a=s
return 2}else{q.d=J.aM(a)
return 2}},
$iZ:1}
A.de.prototype={
gF(a){return new A.eC(this.a(),this.$ti.h("eC<1>"))}}
A.aE.prototype={
p(a){return A.v(this.a)},
$iV:1,
gaW(){return this.b}}
A.bC.prototype={
aN(){},
aO(){},
sbh(a){this.ch=this.$ti.h("bC<1>?").a(a)},
sbQ(a){this.CW=this.$ti.h("bC<1>?").a(a)}}
A.em.prototype={
ged(){return this.c<4},
ep(a){var s,r
A.n(this).h("bC<1>").a(a)
s=a.CW
r=a.ch
if(s==null)this.d=r
else s.sbh(r)
if(r==null)this.e=s
else r.sbQ(s)
a.sbQ(a)
a.sbh(a)},
d_(a,b,c,d){var s,r,q,p,o,n,m,l,k=this,j=A.n(k)
j.h("~(1)?").a(a)
t.Z.a(c)
if((k.c&4)!==0){s=$.J
j=new A.db(s,j.h("db<1>"))
A.n0(j.gcT())
if(c!=null)j.c=s.aG(s,t.M.a(c),t.H)
return j}s=j.c
r=$.J
q=d?1:0
p=b!=null?32:0
o=t.H
s=r.aH(r,t.h.I(s).h("1(2)").a(a),o,s)
A.oe(r,b)
n=c==null?A.oY():c
j=j.h("bC<1>")
m=new A.bC(k,s,r.aG(r,t.M.a(n),o),r,q|p,j)
m.CW=m
m.ch=m
j.a(m)
m.ay=k.c&1
l=k.e
k.e=m
m.sbh(null)
m.sbQ(l)
if(l==null)k.d=m
else l.sbh(m)
if(k.d==k.e)A.je(k.a)
return m},
cW(a){var s=this,r=A.n(s)
a=r.h("bC<1>").a(r.h("bz<1>").a(a))
if(a.ch===a)return null
r=a.ay
if((r&2)!==0)a.ay=r|4
else{s.ep(a)
if((s.c&2)===0&&s.d==null)s.dQ()}return null},
cX(a){A.n(this).h("bz<1>").a(a)},
cY(a){A.n(this).h("bz<1>").a(a)},
dO(){if((this.c&4)!==0)return new A.aH("Cannot add new events after calling close")
return new A.aH("Cannot add new events while doing an addStream")},
l(a,b){var s=this
A.n(s).c.a(b)
if(!s.ged())throw A.e(s.dO())
s.b2(b)},
dQ(){if((this.c&4)!==0){var s=this.r
if((s.a&30)===0)s.aX(null)}A.je(this.b)},
seZ(a){this.a=t.Z.a(a)},
seY(a){this.b=t.Z.a(a)},
$ihu:1,
$ij3:1,
$ibj:1}
A.eh.prototype={
b2(a){var s,r=this.$ti
r.c.a(a)
for(s=this.d,r=r.h("bV<1>");s!=null;s=s.ch)s.bB(new A.bV(a,r))}}
A.bW.prototype={
eW(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.b0(s,t.al.a(this.d),a.a,t.y,t.K)},
eQ(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.C.b(q))p=l.es(l,q,m,a.b,o,n,t.l)
else p=l.b0(l,t.v.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.eK.b(A.al(s))){if((r.c&1)!==0)throw A.e(A.H("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.e(A.H("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.Y.prototype={
dj(a,b,c){var s,r,q,p=this.$ti
p.I(c).h("1/(2)").a(a)
s=$.J
if(s===B.k){if(b!=null&&!t.C.b(b)&&!t.v.b(b))throw A.e(A.ba(b,"onError",u.b))}else{r=p.c
a=s.aH(s,c.h("@<0/>").I(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.tv(b,s)}q=new A.Y(s,c.h("Y<0>"))
r=b==null?1:3
this.bc(new A.bW(q,r,a,b,p.h("@<1>").I(c).h("bW<1,2>")))
return q},
d2(a,b,c){var s,r=this.$ti
r.I(c).h("1/(2)").a(a)
s=new A.Y($.J,c.h("Y<0>"))
this.bc(new A.bW(s,19,a,b,r.h("@<1>").I(c).h("bW<1,2>")))
return s},
ce(a){var s,r,q
t.fO.a(a)
s=this.$ti
r=$.J
q=new A.Y(r,s)
if(r!==B.k)a=r.aG(r,a,t.z)
this.bc(new A.bW(q,8,a,null,s.h("bW<1,1>")))
return q},
ex(a){this.$ti.c.a(a)
this.a=8
this.c=a},
eu(a){this.a=this.a&1|16
this.c=a},
be(a){this.a=a.a&30|this.a&1
this.c=a.c},
bc(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.bc(a)
return}r.be(s)}q=r.b
q.b1(q,new A.l_(r,a))}},
cV(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.cV(a)
return}m.be(n)}l.a=m.bi(a)
s=m.b
s.b1(s,new A.l3(l,m))}},
b_(){var s=t.F.a(this.c)
this.c=null
return this.bi(s)},
bi(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
cD(a){var s,r=this,q=r.$ti
q.h("1/").a(a)
s=r.b_()
q.c.a(a)
r.a=8
r.c=a
A.cD(r,s)},
bF(a){var s,r=this
r.$ti.c.a(a)
s=r.b_()
r.a=8
r.c=a
A.cD(r,s)},
dU(a){var s=this.b_()
this.be(a)
A.cD(this,s)},
aY(a){var s=this.b_()
this.eu(a)
A.cD(this,s)},
dT(a,b){A.bD(a)
t.l.a(b)
this.aY(new A.aE(a,b))},
aX(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("bc<1>").b(a)){this.cu(a)
return}this.cr(a)},
cr(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.b1(s,new A.l1(r,a))},
cu(a){A.mA(this.$ti.h("bc<1>").a(a),this,!1)
return},
bd(a){var s
this.a^=2
s=this.b
s.b1(s,new A.l0(this,a))},
$ibc:1}
A.l_.prototype={
$0(){A.cD(this.a,this.b)},
$S:0}
A.l3.prototype={
$0(){A.cD(this.b,this.a.a)},
$S:0}
A.l2.prototype={
$0(){A.mA(this.a.a,this.b,!0)},
$S:0}
A.l1.prototype={
$0(){this.a.bF(this.b)},
$S:0}
A.l0.prototype={
$0(){this.a.aY(this.b)},
$S:0}
A.l6.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.bj(p,t.fO.a(q.d),t.z)}catch(o){s=A.al(o)
r=A.bE(o)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.mf(q)
n=k.a
n.c=new A.aE(q,p)
q=n}q.b=!0
return}if(j instanceof A.Y&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.Y){m=k.b.a
l=new A.Y(m.b,m.$ti)
j.dj(new A.l7(l,m),new A.l8(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.l7.prototype={
$1(a){this.a.dU(this.b)},
$S:7}
A.l8.prototype={
$2(a,b){A.bD(a)
t.l.a(b)
this.a.aY(new A.aE(a,b))},
$S:24}
A.l5.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.b0(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.al(k)
r=A.bE(k)
q=s
p=r
if(p==null)p=A.mf(q)
o=this.a
o.c=new A.aE(q,p)
o.b=!0}},
$S:0}
A.l4.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.eW(s)&&p.a.e!=null){p.c=p.a.eQ(s)
p.b=!1}}catch(o){r=A.al(o)
q=A.bE(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.mf(p)
m=l.b
m.c=new A.aE(p,n)
p=m}p.b=!0}},
$S:0}
A.ig.prototype={}
A.d5.prototype={
gm(a){var s={},r=new A.Y($.J,t.fJ)
s.a=0
this.de(new A.kt(s,this),!0,new A.ku(s,r),r.gdS())
return r}}
A.kt.prototype={
$1(a){A.n(this.b).c.a(a);++this.a.a},
$S(){return A.n(this.b).h("~(1)")}}
A.ku.prototype={
$0(){this.b.cD(this.a.a)},
$S:0}
A.ez.prototype={
gel(){var s,r=this
if((r.b&8)===0)return A.n(r).h("bk<1>?").a(r.a)
s=A.n(r)
return s.h("bk<1>?").a(s.h("eA<1>").a(r.a).gbV())},
cK(){var s,r,q=this
if((q.b&8)===0){s=q.a
if(s==null)s=q.a=new A.bk(A.n(q).h("bk<1>"))
return A.n(q).h("bk<1>").a(s)}r=A.n(q)
s=r.h("eA<1>").a(q.a).gbV()
return r.h("bk<1>").a(s)},
gd0(){var s=this.a
if((this.b&8)!==0)s=t.fv.a(s).gbV()
return A.n(this).h("bU<1>").a(s)},
cs(){if((this.b&4)!==0)return new A.aH("Cannot add event after closing")
return new A.aH("Cannot add event while adding a stream")},
cJ(){var s=this.c
if(s==null)s=this.c=(this.b&2)!==0?$.eZ():new A.Y($.J,t.D)
return s},
l(a,b){var s,r=this,q=A.n(r)
q.c.a(b)
s=r.b
if(s>=4)throw A.e(r.cs())
if((s&1)!==0)r.b2(b)
else if((s&3)===0)r.cK().l(0,new A.bV(b,q.h("bV<1>")))},
eH(){var s=this,r=s.b
if((r&4)!==0)return s.cJ()
if(r>=4)throw A.e(s.cs())
r=s.b=r|4
if((r&1)!==0)s.bS()
else if((r&3)===0)s.cK().l(0,B.aj)
return s.cJ()},
d_(a,b,c,d){var s,r,q,p=this,o=A.n(p)
o.h("~(1)?").a(a)
t.Z.a(c)
if((p.b&3)!==0)throw A.e(A.p("Stream has already been listened to."))
s=A.r6(p,a,b,c,d,o.c)
r=p.gel()
if(((p.b|=1)&8)!==0){q=o.h("eA<1>").a(p.a)
q.sbV(s)
q.bv()}else p.a=s
s.ev(r)
s.bK(new A.lm(p))
return s},
cW(a){var s,r,q,p,o,n,m,l,k=this,j=A.n(k)
j.h("bz<1>").a(a)
s=null
if((k.b&8)!==0)s=j.h("eA<1>").a(k.a).aw()
k.a=null
k.b=k.b&4294967286|2
r=k.r
if(r!=null)if(s==null)try{q=r.$0()
if(q instanceof A.Y)s=q}catch(n){p=A.al(n)
o=A.bE(n)
m=new A.Y($.J,t.D)
j=A.bD(p)
l=t.l.a(o)
m.bd(new A.aE(j,l))
s=m}else s=s.ce(r)
j=new A.ll(k)
if(s!=null)s=s.ce(j)
else j.$0()
return s},
cX(a){var s=this,r=A.n(s)
r.h("bz<1>").a(a)
if((s.b&8)!==0)r.h("eA<1>").a(s.a).ca()
A.je(s.e)},
cY(a){var s=this,r=A.n(s)
r.h("bz<1>").a(a)
if((s.b&8)!==0)r.h("eA<1>").a(s.a).bv()
A.je(s.f)},
$ihu:1,
$ij3:1,
$ibj:1}
A.lm.prototype={
$0(){A.je(this.a.d)},
$S:0}
A.ll.prototype={
$0(){var s=this.a.c
if(s!=null&&(s.a&30)===0)s.aX(null)},
$S:0}
A.ih.prototype={
b2(a){var s=this.$ti
s.c.a(a)
this.gd0().bB(new A.bV(a,s.h("bV<1>")))},
bS(){this.gd0().bB(B.aj)}}
A.d8.prototype={}
A.da.prototype={
gR(a){return(A.e_(this.a)^892482866)>>>0},
ae(a,b){if(b==null)return!1
if(this===b)return!0
return b instanceof A.da&&b.a===this.a}}
A.bU.prototype={
cS(){return this.w.cW(this)},
aN(){this.w.cX(this)},
aO(){this.w.cY(this)}}
A.mC.prototype={}
A.cC.prototype={
ev(a){var s=this
A.n(s).h("bk<1>?").a(a)
if(a==null)return
s.r=a
if(a.c!=null){s.e=(s.e|128)>>>0
a.ba(s)}},
ca(){var s,r,q=this,p=q.e
if((p&8)!==0)return
s=(p+256|4)>>>0
q.e=s
if(p<256){r=q.r
if(r!=null)if(r.a===1)r.a=3}if((p&4)===0&&(s&64)===0)q.bK(q.gbN())},
bv(){var s=this,r=s.e
if((r&8)!==0)return
if(r>=256){r=s.e=r-256
if(r<256)if((r&128)!==0&&s.r.c!=null)s.r.ba(s)
else{r=(r&4294967291)>>>0
s.e=r
if((r&64)===0)s.bK(s.gbO())}}},
aw(){var s=this,r=(s.e&4294967279)>>>0
s.e=r
if((r&8)===0)s.ct()
r=s.f
return r==null?$.eZ():r},
ct(){var s,r=this,q=r.e=(r.e|8)>>>0
if((q&128)!==0){s=r.r
if(s.a===1)s.a=3}if((q&64)===0)r.r=null
r.f=r.cS()},
aN(){},
aO(){},
cS(){return null},
bB(a){var s,r=this,q=r.r
if(q==null)q=r.r=new A.bk(A.n(r).h("bk<1>"))
q.l(0,a)
s=r.e
if((s&128)===0){s=(s|128)>>>0
r.e=s
if(s<256)q.ba(r)}},
b2(a){var s,r=this,q=A.n(r).c
q.a(a)
s=r.e
r.e=(s|64)>>>0
r.d.dh(r.a,a,q)
r.e=(r.e&4294967231)>>>0
r.cw((s&4)!==0)},
bS(){var s,r=this,q=new A.kS(r)
r.ct()
r.e=(r.e|16)>>>0
s=r.f
if(s!=null&&s!==$.eZ())s.ce(q)
else q.$0()},
bK(a){var s,r=this
t.M.a(a)
s=r.e
r.e=(s|64)>>>0
a.$0()
r.e=(r.e&4294967231)>>>0
r.cw((s&4)!==0)},
cw(a){var s,r,q=this,p=q.e
if((p&128)!==0&&q.r.c==null){p=q.e=(p&4294967167)>>>0
s=!1
if((p&4)!==0)if(p<256){s=q.r
s=s==null?null:s.c==null
s=s!==!1}if(s){p=(p&4294967291)>>>0
q.e=p}}for(;;a=r){if((p&8)!==0){q.r=null
return}r=(p&4)!==0
if(a===r)break
q.e=(p^64)>>>0
if(r)q.aN()
else q.aO()
p=(q.e&4294967231)>>>0
q.e=p}if((p&128)!==0&&p<256)q.r.ba(q)},
$ibz:1,
$ibj:1}
A.kS.prototype={
$0(){var s=this.a,r=s.e
if((r&16)===0)return
s.e=(r|74)>>>0
s.d.cb(s.c)
s.e=(s.e&4294967231)>>>0},
$S:0}
A.eB.prototype={
de(a,b,c,d){var s=A.n(this)
s.h("~(1)?").a(a)
t.Z.a(c)
return this.a.d_(s.h("~(1)?").a(a),d,c,b===!0)}}
A.c9.prototype={
sb4(a){this.a=t.ev.a(a)},
gb4(){return this.a}}
A.bV.prototype={
dg(a){this.$ti.h("bj<1>").a(a).b2(this.b)}}
A.ix.prototype={
dg(a){a.bS()},
gb4(){return null},
sb4(a){throw A.e(A.p("No events after a done."))},
$ic9:1}
A.bk.prototype={
ba(a){var s,r=this
r.$ti.h("bj<1>").a(a)
s=r.a
if(s===1)return
if(s>=1){r.a=1
return}A.n0(new A.li(r,a))
r.a=1},
l(a,b){var s=this,r=s.c
if(r==null)s.b=s.c=b
else{r.sb4(b)
s.c=b}}}
A.li.prototype={
$0(){var s,r,q,p=this.a,o=p.a
p.a=0
if(o===3)return
s=p.$ti.h("bj<1>").a(this.b)
r=p.b
q=r.gb4()
p.b=q
if(q==null)p.c=null
r.dg(s)},
$S:0}
A.db.prototype={
ca(){var s=this.a
if(s>=0)this.a=s+2},
bv(){var s=this,r=s.a-2
if(r<0)return
if(r===0){s.a=1
A.n0(s.gcT())}else s.a=r},
aw(){this.a=-1
this.c=null
return $.eZ()},
ek(){var s,r=this,q=r.a-1
if(q===0){r.a=-1
s=r.c
if(s!=null){r.c=null
r.b.cb(s)}}else r.a=q},
$ibz:1}
A.ca.prototype={
gu(){var s=this
if(s.c)return s.$ti.c.a(s.b)
return s.$ti.c.a(null)},
q(){var s,r=this,q=r.a
if(q!=null){if(r.c){s=new A.Y($.J,t.k)
r.b=s
r.c=!1
q.bv()
return s}throw A.e(A.p("Already waiting for next."))}return r.eb()},
eb(){var s,r,q=this,p=q.b
if(p!=null){q.$ti.h("d5<1>").a(p)
s=new A.Y($.J,t.k)
q.b=s
r=p.de(q.gee(),!0,q.geg(),q.gei())
if(q.b!=null)q.a=r
return s}return $.pg()},
aw(){var s=this,r=s.a,q=s.b
s.b=null
if(r!=null){s.a=null
if(!s.c)t.k.a(q).aX(!1)
else s.c=!1
return r.aw()}return $.eZ()},
ef(a){var s,r,q=this
q.$ti.c.a(a)
if(q.a==null)return
s=t.k.a(q.b)
q.b=a
q.c=!0
s.cD(!0)
if(q.c){r=q.a
if(r!=null)r.ca()}},
ej(a,b){var s,r,q=this
A.bD(a)
t.l.a(b)
s=q.a
r=t.k.a(q.b)
q.b=q.a=null
if(s!=null)r.aY(new A.aE(a,b))
else r.bd(new A.aE(a,b))},
eh(){var s=this,r=s.a,q=t.k.a(s.b)
s.b=s.a=null
if(r!=null)q.bF(!1)
else q.cr(!1)}}
A.kF.prototype={
cb(a){var s,r,q,p,o=this
t.M.a(a)
try{q=o.bj(o,a,t.H)
return q}catch(p){s=A.al(p)
r=A.bE(p)
o.aL(o,s,r)}},
dh(a,b,c){var s,r,q,p,o=this
c.h("~(0)").a(a)
c.a(b)
try{q=o.b0(o,a,b,t.H,c)
return q}catch(p){s=A.al(p)
r=A.bE(p)
o.aL(o,s,r)}},
d6(a,b){return new A.kH(this,this.aG(this,b.h("0()").a(a),b),b)},
eF(a,b,c){return new A.kJ(this,this.aH(this,b.h("@<0>").I(c).h("1(2)").a(a),b,c),c,b)},
eE(a){return new A.kG(this,this.aG(this,t.M.a(a),t.H))},
eG(a,b){return new A.kI(this,this.aH(this,b.h("~(0)").a(a),t.H,b),b)},
aL(a,b,c){var s,r,q,p,o,n,m,l
t.l.a(c)
s=null
if(s==null){A.tw(b,c)
return}r=s.gcf()
q=r.gfa()
p=$.J
try{$.J=q
s.eO(r,r.gbP(),a,b,c)
$.J=p}catch(m){o=A.al(m)
n=A.bE(m)
$.J=p
l=b===o?c:n
q.aL(r,o,l)}},
bj(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.J
if(r===a)return b.$0()
s=r
$.J=a
try{r=b.$0()
return r}finally{$.J=s}q=null.gcf()
return null.fc(q,q.gbP(),a,b)},
b0(a,b,c,d,e){var s,r,q
d.h("@<0>").I(e).h("1(2)").a(b)
e.a(c)
r=$.J
if(r===a)return b.$1(c)
s=r
$.J=a
try{r=b.$1(c)
return r}finally{$.J=s}q=null.gcf()
return null.eO(q,q.gbP(),a,b,c)},
es(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").I(f).I(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.J
if(r===a)return b.$2(c,d)
s=r
$.J=a
try{r=b.$2(c,d)
return r}finally{$.J=s}q=null.gcf()
return null.fd(q,q.gbP(),a,b,c,d)},
aG(a,b,c){c.h("0()").a(b)
return b},
aH(a,b,c,d){c.h("@<0>").I(d).h("1(2)").a(b)
return b},
bR(a,b,c,d,e){c.h("@<0>").I(d).I(e).h("1(2,3)").a(b)
return b},
b1(a,b){A.mQ(a,t.M.a(b))
return},
cG(a,b,c){t.M.a(c)
return A.o2(b,B.k!==a?a.d6(c,t.H):c)},
cF(a,b,c){var s
t.d.a(c)
if(B.k!==a)c=a.eF(c,t.H,t.p)
s=B.a.n(b.a,1000)
return A.rj(s<0?0:s,c)}}
A.kH.prototype={
$0(){var s=this.a
return s.bj(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.kJ.prototype={
$1(a){var s=this,r=s.c,q=s.a
return q.b0(q,s.b,r.a(a),s.d,r)},
$S(){return this.d.h("@<0>").I(this.c).h("1(2)")}}
A.kG.prototype={
$0(){return this.a.cb(this.b)},
$S:0}
A.kI.prototype={
$1(a){var s=this.c
return this.a.dh(this.b,s.a(a),s)},
$S(){return this.c.h("~(0)")}}
A.lK.prototype={
$0(){A.qc(this.a,this.b)},
$S:0}
A.cG.prototype={
gF(a){var s=this,r=new A.cH(s,s.r,s.$ti.h("cH<1>"))
r.c=s.e
return r},
gm(a){return this.a},
gJ(a){return this.a===0},
gaa(a){return this.a!==0},
P(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.g.a(s[b])!=null}else if(typeof b=="number"&&(b&1073741823)===b){r=this.c
if(r==null)return!1
return t.g.a(r[b])!=null}else return this.dX(b)},
dX(a){var s=this.d
if(s==null)return!1
return this.bJ(s[J.am(a)&1073741823],a)>=0},
l(a,b){var s,r,q=this
q.$ti.c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.cz(s==null?q.b=A.mB():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.cz(r==null?q.c=A.mB():r,b)}else return q.dM(b)},
dM(a){var s,r,q,p=this
p.$ti.c.a(a)
s=p.d
if(s==null)s=p.d=A.mB()
r=J.am(a)&1073741823
q=s[r]
if(q==null)s[r]=[p.bE(a)]
else{if(p.bJ(q,a)>=0)return!1
q.push(p.bE(a))}return!0},
aR(a,b){var s=this
if(typeof b=="string"&&b!=="__proto__")return s.cB(s.b,b)
else if(typeof b=="number"&&(b&1073741823)===b)return s.cB(s.c,b)
else return s.en(b)},
en(a){var s,r,q,p,o=this.d
if(o==null)return!1
s=J.am(a)&1073741823
r=o[s]
q=this.bJ(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete o[s]
this.cC(p)
return!0},
cz(a,b){this.$ti.c.a(b)
if(t.g.a(a[b])!=null)return!1
a[b]=this.bE(b)
return!0},
cB(a,b){var s
if(a==null)return!1
s=t.g.a(a[b])
if(s==null)return!1
this.cC(s)
delete a[b]
return!0},
cA(){this.r=this.r+1&1073741823},
bE(a){var s,r=this,q=new A.iG(r.$ti.c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.cA()
return q},
cC(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.cA()},
bJ(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a2(a[r].a,b))return r
return-1},
$inL:1}
A.iG.prototype={}
A.cH.prototype={
gu(){var s=this.d
return s==null?this.$ti.c.a(s):s},
q(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.e(A.ay(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iZ:1}
A.kd.prototype={
$2(a,b){this.a.t(0,this.b.a(a),this.c.a(b))},
$S:32}
A.u.prototype={
gF(a){return new A.bf(a,this.gm(a),A.aj(a).h("bf<u.E>"))},
T(a,b){return this.j(a,b)},
gJ(a){return this.gm(a)===0},
gaa(a){return!this.gJ(a)},
gdu(a){if(this.gm(a)===0)throw A.e(A.dF())
if(this.gm(a)>1)throw A.e(A.qi())
return this.j(a,0)},
c3(a,b){var s,r
A.aj(a).h("ap(u.E)").a(b)
s=this.gm(a)
for(r=0;r<s;++r){if(!b.$1(this.j(a,r)))return!1
if(s!==this.gm(a))throw A.e(A.ay(a))}return!0},
W(a,b){var s
if(this.gm(a)===0)return""
s=A.mt("",a,b)
return s.charCodeAt(0)==0?s:s},
a3(a,b){return A.c7(a,b,null,A.aj(a).h("u.E"))},
di(a,b){return A.c7(a,0,A.dl(b,"count",t.S),A.aj(a).h("u.E"))},
aD(a,b){var s,r,q,p,o=this
if(o.gJ(a)){s=J.k7(0,A.aj(a).h("u.E"))
return s}r=o.j(a,0)
q=A.dQ(o.gm(a),r,!0,A.aj(a).h("u.E"))
for(p=1;p<o.gm(a);++p)B.d.t(q,p,o.j(a,p))
return q},
bw(a){return this.aD(a,!0)},
l(a,b){var s
A.aj(a).h("u.E").a(b)
s=this.gm(a)
this.sm(a,s+1)
this.t(a,s,b)},
S(a,b){var s,r
A.aj(a).h("h<u.E>").a(b)
s=this.gm(a)
for(r=b.gF(b);r.q();){this.l(a,r.gu());++s}},
bk(a,b){return new A.bb(a,A.aj(a).h("@<u.E>").I(b).h("bb<1,2>"))},
D(a,b,c){var s,r=this.gm(a)
if(c==null)c=r
A.bM(b,c,r)
s=A.bv(this.b9(a,b,c),A.aj(a).h("u.E"))
return s},
a2(a,b){return this.D(a,b,null)},
b9(a,b,c){A.bM(b,c,this.gm(a))
return A.c7(a,b,c,A.aj(a).h("u.E"))},
aA(a,b,c,d){var s,r,q=A.aj(a)
q.h("u.E?").a(d)
s=d==null?q.h("u.E").a(d):d
A.bM(b,c,this.gm(a))
for(r=b;r<c;++r)this.t(a,r,s)},
a8(a,b,c,d,e){var s,r,q,p,o
A.aj(a).h("h<u.E>").a(d)
A.bM(b,c,this.gm(a))
s=c-b
if(s===0)return
A.b4(e,"skipCount")
if(t.j.b(d)){r=e
q=d}else{q=J.jm(d,e).aD(0,!1)
r=0}p=J.bo(q)
if(r+s>p.gm(q))throw A.e(A.nC())
if(r<b)for(o=s-1;o>=0;--o)this.t(a,b+o,p.j(q,r+o))
else for(o=0;o<s;++o)this.t(a,b+o,p.j(q,r+o))},
O(a,b,c,d){return this.a8(a,b,c,d,0)},
af(a,b,c){A.aj(a).h("h<u.E>").a(c)
this.O(a,b,b+c.length,c)},
p(a){return A.mk(a,"[","]")},
$it:1,
$ih:1,
$iq:1}
A.ad.prototype={
ah(a,b){var s,r,q,p=A.n(this)
p.h("~(ad.K,ad.V)").a(b)
for(s=this.gai(),s=s.gF(s),p=p.h("ad.V");s.q();){r=s.gu()
q=this.j(0,r)
b.$2(r,q==null?p.a(q):q)}},
gan(){return this.gai().df(0,new A.ke(this),A.n(this).h("as<ad.K,ad.V>"))},
Y(a){return this.gai().P(0,a)},
gm(a){var s=this.gai()
return s.gm(s)},
gJ(a){var s=this.gai()
return s.gJ(s)},
p(a){return A.kf(this)},
$ia7:1}
A.ke.prototype={
$1(a){var s=this.a,r=A.n(s)
r.h("ad.K").a(a)
s=s.j(0,a)
if(s==null)s=r.h("ad.V").a(s)
return new A.as(a,s,r.h("as<ad.K,ad.V>"))},
$S(){return A.n(this.a).h("as<ad.K,ad.V>(ad.K)")}}
A.kg.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.v(a)
r.a=(r.a+=s)+": "
s=A.v(b)
r.a+=s},
$S:8}
A.eJ.prototype={
t(a,b,c){var s=this.$ti
s.c.a(b)
s.y[1].a(c)
throw A.e(A.aB("Cannot modify unmodifiable map"))}}
A.d1.prototype={
j(a,b){return this.a.j(0,b)},
t(a,b,c){var s=this.$ti
this.a.t(0,s.c.a(b),s.y[1].a(c))},
Y(a){return this.a.Y(a)},
ah(a,b){this.a.ah(0,this.$ti.h("~(1,2)").a(b))},
gJ(a){return this.a.a===0},
gaa(a){return this.a.a!==0},
gm(a){return this.a.a},
p(a){return A.kf(this.a)},
gan(){var s=this.a
return new A.cr(s,A.n(s).h("cr<1,2>"))},
$ia7:1}
A.ed.prototype={}
A.c6.prototype={
gJ(a){return this.gm(this)===0},
gaa(a){return this.gm(this)!==0},
S(a,b){var s
for(s=J.aM(A.n(this).h("h<1>").a(b));s.q();)this.l(0,s.gu())},
f_(a){var s,r,q
for(s=A.r9(a,a.r,a.$ti.c),r=s.$ti.c;s.q();){q=s.d
this.aR(0,q==null?r.a(q):q)}},
p(a){return A.mk(this,"{","}")},
a3(a,b){return A.o1(this,b,A.n(this).c)},
T(a,b){var s,r
A.b4(b,"index")
s=this.gF(this)
for(r=b;s.q();){if(r===0)return s.gu();--r}throw A.e(A.k6(b,b-r,this,"index"))},
$it:1,
$ih:1}
A.ex.prototype={}
A.df.prototype={}
A.iA.prototype={
j(a,b){var s,r=this.b
if(r==null)return this.c.j(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.em(b):s}},
gm(a){return this.b==null?this.c.a:this.aZ().length},
gJ(a){return this.gm(0)===0},
gai(){if(this.b==null){var s=this.c
return new A.aW(s,A.n(s).h("aW<1>"))}return new A.iB(this)},
t(a,b,c){var s,r,q=this
if(q.b==null)q.c.t(0,b,c)
else if(q.Y(b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.eA().t(0,b,c)},
Y(a){if(this.b==null)return this.c.Y(a)
return Object.prototype.hasOwnProperty.call(this.a,a)},
ah(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.ah(0,b)
s=o.aZ()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.ly(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.e(A.ay(o))}},
aZ(){var s=t.bE.a(this.c)
if(s==null)s=this.c=A.k(Object.keys(this.a),t.s)
return s},
eA(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.b3(t.N,t.z)
r=n.aZ()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.t(0,o,n.j(0,o))}if(p===0)B.d.l(r,"")
else B.d.bm(r)
n.a=n.b=null
return n.c=s},
em(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.ly(this.a[a])
return this.b[a]=s}}
A.iB.prototype={
gm(a){return this.a.gm(0)},
T(a,b){var s=this.a
if(s.b==null)s=s.gai().T(0,b)
else{s=s.aZ()
if(!(b>=0&&b<s.length))return A.a(s,b)
s=s[b]}return s},
gF(a){var s=this.a
if(s.b==null){s=s.gai()
s=s.gF(s)}else{s=s.aZ()
s=new J.cj(s,s.length,A.ah(s).h("cj<1>"))}return s},
P(a,b){return this.a.Y(b)}}
A.lt.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:true})
return s}catch(r){}return null},
$S:9}
A.ls.prototype={
$0(){var s,r
try{s=new TextDecoder("utf-8",{fatal:false})
return s}catch(r){}return null},
$S:9}
A.aU.prototype={}
A.I.prototype={}
A.fD.prototype={}
A.dJ.prototype={
p(a){var s=A.fE(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.fP.prototype={
p(a){return"Cyclic error in JSON stringify"}}
A.fO.prototype={
c0(a,b){var s=A.tr(a,this.geJ().a)
return s},
az(a,b){var s=A.r8(a,this.geK().b,null)
return s},
geK(){return B.c9},
geJ(){return B.c8}}
A.fR.prototype={}
A.fQ.prototype={}
A.lf.prototype={
dm(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.e.a9(a,r,q)
r=q+1
o=A.a8(92)
s.a+=o
o=A.a8(117)
s.a+=o
o=A.a8(100)
s.a+=o
o=p>>>8&15
o=A.a8(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.a8(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.a8(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.e.a9(a,r,q)
r=q+1
o=A.a8(92)
s.a+=o
switch(p){case 8:o=A.a8(98)
s.a+=o
break
case 9:o=A.a8(116)
s.a+=o
break
case 10:o=A.a8(110)
s.a+=o
break
case 12:o=A.a8(102)
s.a+=o
break
case 13:o=A.a8(114)
s.a+=o
break
default:o=A.a8(117)
s.a+=o
o=A.a8(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.a8(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.a8(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.e.a9(a,r,q)
r=q+1
o=A.a8(92)
s.a+=o
o=A.a8(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.e.a9(a,r,m)},
bD(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.e(new A.fP(a,null))}B.d.l(s,a)},
bx(a){var s,r,q,p,o=this
if(o.dl(a))return
o.bD(a)
try{s=o.b.$1(a)
if(!o.dl(s)){q=A.nG(a,null,o.gcU())
throw A.e(q)}q=o.a
if(0>=q.length)return A.a(q,-1)
q.pop()}catch(p){r=A.al(p)
q=A.nG(a,r,o.gcU())
throw A.e(q)}},
dl(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.F.p(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.dm(a)
s.a+='"'
return!0}else if(t.j.b(a)){q.bD(a)
q.f5(a)
s=q.a
if(0>=s.length)return A.a(s,-1)
s.pop()
return!0}else if(t.I.b(a)){q.bD(a)
r=q.f6(a)
s=q.a
if(0>=s.length)return A.a(s,-1)
s.pop()
return r}else return!1},
f5(a){var s,r,q=this.c
q.a+="["
s=J.bo(a)
if(s.gaa(a)){this.bx(s.j(a,0))
for(r=1;r<s.gm(a);++r){q.a+=","
this.bx(s.j(a,r))}}q.a+="]"},
f6(a){var s,r,q,p,o,n,m=this,l={}
if(a.gJ(a)){m.c.a+="{}"
return!0}s=a.gm(a)*2
r=A.dQ(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.ah(0,new A.lg(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.dm(A.aQ(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.a(r,n)
m.bx(r[n])}p.a+="}"
return!0}}
A.lg.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.d.t(s,r.a++,a)
B.d.t(s,r.a++,b)},
$S:8}
A.le.prototype={
gcU(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.hE.prototype={
aP(a){t.L.a(a)
return B.fw.i(a)}}
A.hG.prototype={
i(a){var s,r,q,p=a.length,o=A.bM(0,null,p)
if(o===0)return new Uint8Array(0)
s=new Uint8Array(o*3)
r=new A.lu(s)
if(r.e6(a,0,o)!==o){q=o-1
if(!(q>=0&&q<p))return A.a(a,q)
r.bW()}return B.c.D(s,0,r.b)}}
A.lu.prototype={
bW(){var s,r=this,q=r.c,p=r.b,o=r.b=p+1
q.$flags&2&&A.d(q)
s=q.length
if(!(p<s))return A.a(q,p)
q[p]=239
p=r.b=o+1
if(!(o<s))return A.a(q,o)
q[o]=191
r.b=p+1
if(!(p<s))return A.a(q,p)
q[p]=189},
eB(a,b){var s,r,q,p,o,n=this
if((b&64512)===56320){s=65536+((a&1023)<<10)|b&1023
r=n.c
q=n.b
p=n.b=q+1
r.$flags&2&&A.d(r)
o=r.length
if(!(q<o))return A.a(r,q)
r[q]=s>>>18|240
q=n.b=p+1
if(!(p<o))return A.a(r,p)
r[p]=s>>>12&63|128
p=n.b=q+1
if(!(q<o))return A.a(r,q)
r[q]=s>>>6&63|128
n.b=p+1
if(!(p<o))return A.a(r,p)
r[p]=s&63|128
return!0}else{n.bW()
return!1}},
e6(a,b,c){var s,r,q,p,o,n,m,l,k=this
if(b!==c){s=c-1
if(!(s>=0&&s<a.length))return A.a(a,s)
s=(a.charCodeAt(s)&64512)===55296}else s=!1
if(s)--c
for(s=k.c,r=s.$flags|0,q=s.length,p=a.length,o=b;o<c;++o){if(!(o<p))return A.a(a,o)
n=a.charCodeAt(o)
if(n<=127){m=k.b
if(m>=q)break
k.b=m+1
r&2&&A.d(s)
s[m]=n}else{m=n&64512
if(m===55296){if(k.b+4>q)break
m=o+1
if(!(m<p))return A.a(a,m)
if(k.eB(n,a.charCodeAt(m)))o=m}else if(m===56320){if(k.b+3>q)break
k.bW()}else if(n<=2047){m=k.b
l=m+1
if(l>=q)break
k.b=l
r&2&&A.d(s)
if(!(m<q))return A.a(s,m)
s[m]=n>>>6|192
k.b=l+1
s[l]=n&63|128}else{m=k.b
if(m+2>=q)break
l=k.b=m+1
r&2&&A.d(s)
if(!(m<q))return A.a(s,m)
s[m]=n>>>12|224
m=k.b=l+1
if(!(l<q))return A.a(s,l)
s[l]=n>>>6&63|128
k.b=m+1
if(!(m<q))return A.a(s,m)
s[m]=n&63|128}}}return o}}
A.hF.prototype={
i(a){return new A.lr(this.a).dY(t.L.a(a),0,null,!0)}}
A.lr.prototype={
dY(a,b,c,d){var s,r,q,p,o,n,m,l=this
t.L.a(a)
s=A.bM(b,c,a.length)
if(b===s)return""
if(a instanceof Uint8Array){r=a
q=r
p=0}else{q=A.ru(a,b,s)
s-=b
p=b
b=0}if(s-b>=15){o=l.a
n=A.rt(o,q,b,s)
if(n!=null){if(!o)return n
if(n.indexOf("\ufffd")<0)return n}}n=l.bG(q,b,s,!0)
o=l.b
if((o&1)!==0){m=A.rv(o)
l.b=0
throw A.e(A.x(m,a,p+l.c))}return n},
bG(a,b,c,d){var s,r,q=this
if(c-b>1000){s=B.a.n(b+c,2)
r=q.bG(a,b,s,!1)
if((q.b&1)!==0)return r
return r+q.bG(a,s,c,d)}return q.eI(a,b,c,d)},
eI(a,b,a0,a1){var s,r,q,p,o,n,m,l,k=this,j="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFFFFFFFFFFFFFFFFGGGGGGGGGGGGGGGGHHHHHHHHHHHHHHHHHHHHHHHHHHHIHHHJEEBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKCCCCCCCCCCCCDCLONNNMEEEEEEEEEEE",i=" \x000:XECCCCCN:lDb \x000:XECCCCCNvlDb \x000:XECCCCCN:lDb AAAAA\x00\x00\x00\x00\x00AAAAA00000AAAAA:::::AAAAAGG000AAAAA00KKKAAAAAG::::AAAAA:IIIIAAAAA000\x800AAAAA\x00\x00\x00\x00 AAAAA",h=65533,g=k.b,f=k.c,e=new A.bQ(""),d=b+1,c=a.length
if(!(b>=0&&b<c))return A.a(a,b)
s=a[b]
A:for(r=k.a;;){for(;;d=o){if(!(s>=0&&s<256))return A.a(j,s)
q=j.charCodeAt(s)&31
f=g<=32?s&61694>>>q:(s&63|f<<6)>>>0
p=g+q
if(!(p>=0&&p<144))return A.a(i,p)
g=i.charCodeAt(p)
if(g===0){p=A.a8(f)
e.a+=p
if(d===a0)break A
break}else if((g&1)!==0){if(r)switch(g){case 69:case 67:p=A.a8(h)
e.a+=p
break
case 65:p=A.a8(h)
e.a+=p;--d
break
default:p=A.a8(h)
e.a=(e.a+=p)+p
break}else{k.b=g
k.c=d-1
return""}g=0}if(d===a0)break A
o=d+1
if(!(d>=0&&d<c))return A.a(a,d)
s=a[d]}o=d+1
if(!(d>=0&&d<c))return A.a(a,d)
s=a[d]
if(s<128){for(;;){if(!(o<a0)){n=a0
break}m=o+1
if(!(o>=0&&o<c))return A.a(a,o)
s=a[o]
if(s>=128){n=m-1
o=m
break}o=m}if(n-d<20)for(l=d;l<n;++l){if(!(l<c))return A.a(a,l)
p=A.a8(a[l])
e.a+=p}else{p=A.z(a,d,n)
e.a+=p}if(n===a0)break A
d=o}else d=o}if(a1&&g>32)if(r){c=A.a8(h)
e.a+=c}else{k.b=77
k.c=a0
return""}k.b=g
k.c=f
c=e.a
return c.charCodeAt(0)==0?c:c}}
A.ab.prototype={
ar(a){var s,r,q=this,p=q.c
if(p===0)return q
s=!q.a
r=q.b
p=A.aC(p,r)
return new A.ab(p===0?!1:s,r,p)},
e1(a){var s,r,q,p,o,n,m,l=this.c
if(l===0)return $.at()
s=l+a
r=this.b
q=new Uint16Array(s)
for(p=l-1,o=r.length;p>=0;--p){n=p+a
if(!(p<o))return A.a(r,p)
m=r[p]
if(!(n>=0&&n<s))return A.a(q,n)
q[n]=m}o=this.a
n=A.aC(s,q)
return new A.ab(n===0?!1:o,q,n)},
e2(a){var s,r,q,p,o,n,m,l,k=this,j=k.c
if(j===0)return $.at()
s=j-a
if(s<=0)return k.a?$.n4():$.at()
r=k.b
q=new Uint16Array(s)
for(p=r.length,o=a;o<j;++o){n=o-a
if(!(o>=0&&o<p))return A.a(r,o)
m=r[o]
if(!(n<s))return A.a(q,n)
q[n]=m}n=k.a
m=A.aC(s,q)
l=new A.ab(m===0?!1:n,q,m)
if(n)for(o=0;o<a;++o){if(!(o<p))return A.a(r,o)
if(r[o]!==0)return l.aj(0,$.aL())}return l},
A(a,b){var s,r,q,p,o,n=this
if(b<0)throw A.e(A.H("shift-amount must be posititve "+b,null))
s=n.c
if(s===0)return n
r=B.a.n(b,16)
if(B.a.H(b,16)===0)return n.e1(r)
q=s+r+1
p=new Uint16Array(q)
A.oc(n.b,s,b,p)
s=n.a
o=A.aC(q,p)
return new A.ab(o===0?!1:s,p,o)},
aV(a,b){var s,r,q,p,o,n,m,l,k,j=this
if(b<0)throw A.e(A.H("shift-amount must be posititve "+b,null))
s=j.c
if(s===0)return j
r=B.a.n(b,16)
q=B.a.H(b,16)
if(q===0)return j.e2(r)
p=s-r
if(p<=0)return j.a?$.n4():$.at()
o=j.b
n=new Uint16Array(p)
A.r5(o,s,b,n)
s=j.a
m=A.aC(p,n)
l=new A.ab(m===0?!1:s,n,m)
if(s){s=o.length
if(!(r>=0&&r<s))return A.a(o,r)
if((o[r]&B.a.A(1,q)-1)!==0)return l.aj(0,$.aL())
for(k=0;k<r;++k){if(!(k<s))return A.a(o,k)
if(o[k]!==0)return l.aj(0,$.aL())}}return l},
ad(a,b){var s,r
t.W.a(b)
s=this.a
if(s===b.a){r=A.kP(this.b,this.c,b.b,b.c)
return s?0-r:r}return s?-1:1},
bb(a,b){var s,r,q,p=this,o=p.c,n=a.c
if(o<n)return a.bb(p,b)
if(o===0)return $.at()
if(n===0)return p.a===b?p:p.ar(0)
s=o+1
r=new Uint16Array(s)
A.r3(p.b,o,a.b,n,r)
q=A.aC(s,r)
return new A.ab(q===0?!1:b,r,q)},
aF(a,b){var s,r,q,p=this,o=p.c
if(o===0)return $.at()
s=a.c
if(s===0)return p.a===b?p:p.ar(0)
r=new Uint16Array(o)
A.ir(p.b,o,a.b,s,r)
q=A.aC(o,r)
return new A.ab(q===0?!1:b,r,q)},
dK(a,b){var s,r,q,p,o,n,m,l,k=this.c,j=a.c
k=k<j?k:j
s=this.b
r=a.b
q=new Uint16Array(k)
for(p=s.length,o=r.length,n=0;n<k;++n){if(!(n<p))return A.a(s,n)
m=s[n]
if(!(n<o))return A.a(r,n)
l=r[n]
if(!(n<k))return A.a(q,n)
q[n]=m&l}p=A.aC(k,q)
return new A.ab(!1,q,p)},
dJ(a,b){var s,r,q,p,o,n=this.c,m=this.b,l=a.b,k=new Uint16Array(n),j=a.c
if(n<j)j=n
for(s=m.length,r=l.length,q=0;q<j;++q){if(!(q<s))return A.a(m,q)
p=m[q]
if(!(q<r))return A.a(l,q)
o=l[q]
if(!(q<n))return A.a(k,q)
k[q]=p&~o}for(q=j;q<n;++q){if(!(q>=0&&q<s))return A.a(m,q)
r=m[q]
if(!(q<n))return A.a(k,q)
k[q]=r}s=A.aC(n,k)
return new A.ab(!1,k,s)},
dL(a,b){var s,r,q,p,o,n,m,l,k=this.c,j=a.c,i=k>j?k:j,h=this.b,g=a.b,f=new Uint16Array(i)
if(k<j){s=k
r=a}else{s=j
r=this}for(q=h.length,p=g.length,o=0;o<s;++o){if(!(o<q))return A.a(h,o)
n=h[o]
if(!(o<p))return A.a(g,o)
m=g[o]
if(!(o<i))return A.a(f,o)
f[o]=n|m}l=r.b
for(q=l.length,o=s;o<i;++o){if(!(o>=0&&o<q))return A.a(l,o)
p=l[o]
if(!(o<i))return A.a(f,o)
f[o]=p}q=A.aC(i,f)
return new A.ab(q!==0,f,q)},
b7(a,b){var s,r,q,p=this
t.W.a(b)
if(p.c===0||b.c===0)return $.at()
s=p.a
if(s===b.a){if(s){s=$.aL()
return p.aF(s,!0).dL(b.aF(s,!0),!0).bb(s,!0)}return p.dK(b,!1)}if(s){r=p
q=b}else{r=b
q=p}return q.dJ(r.aF($.aL(),!1),!1)},
ab(a,b){var s,r,q=this,p=q.c
if(p===0)return b
s=b.c
if(s===0)return q
r=q.a
if(r===b.a)return q.bb(b,r)
if(A.kP(q.b,p,b.b,s)>=0)return q.aF(b,r)
return b.aF(q,!r)},
aj(a,b){var s,r,q=this,p=q.c
if(p===0)return b.ar(0)
s=b.c
if(s===0)return q
r=q.a
if(r!==b.a)return q.bb(b,r)
if(A.kP(q.b,p,b.b,s)>=0)return q.aF(b,r)
return b.aF(q,!r)},
aq(a,b){var s,r,q,p,o,n,m,l=this.c,k=b.c
if(l===0||k===0)return $.at()
s=l+k
r=this.b
q=b.b
p=new Uint16Array(s)
for(o=q.length,n=0;n<k;){if(!(n<o))return A.a(q,n)
A.od(q[n],r,0,p,n,l);++n}o=this.a!==b.a
m=A.aC(s,p)
return new A.ab(m===0?!1:o,p,m)},
e0(a){var s,r,q,p
if(this.c<a.c)return $.at()
this.cI(a)
s=$.mw.ag()-$.el.ag()
r=A.my($.mv.ag(),$.el.ag(),$.mw.ag(),s)
q=A.aC(s,r)
p=new A.ab(!1,r,q)
return this.a!==a.a&&q>0?p.ar(0):p},
cZ(a){var s,r,q,p=this
if(p.c<a.c)return p
p.cI(a)
s=A.my($.mv.ag(),0,$.el.ag(),$.el.ag())
r=A.aC($.el.ag(),s)
q=new A.ab(!1,s,r)
if($.mx.ag()>0)q=q.aV(0,$.mx.ag())
return p.a&&q.c>0?q.ar(0):q},
cI(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=c.c
if(b===$.o9&&a.c===$.ob&&c.b===$.o8&&a.b===$.oa)return
s=a.b
r=a.c
q=r-1
if(!(q>=0&&q<s.length))return A.a(s,q)
p=16-B.a.gc_(s[q])
if(p>0){o=new Uint16Array(r+5)
n=A.o7(s,r,p,o)
m=new Uint16Array(b+5)
l=A.o7(c.b,b,p,m)}else{m=A.my(c.b,0,b,b+2)
n=r
o=s
l=b}q=n-1
if(!(q>=0&&q<o.length))return A.a(o,q)
k=o[q]
j=l-n
i=new Uint16Array(l)
h=A.mz(o,n,j,i)
g=l+1
q=m.$flags|0
if(A.kP(m,l,i,h)>=0){q&2&&A.d(m)
if(!(l>=0&&l<m.length))return A.a(m,l)
m[l]=1
A.ir(m,g,i,h,m)}else{q&2&&A.d(m)
if(!(l>=0&&l<m.length))return A.a(m,l)
m[l]=0}q=n+2
f=new Uint16Array(q)
if(!(n>=0&&n<q))return A.a(f,n)
f[n]=1
A.ir(f,n+1,o,n,f)
e=l-1
for(q=m.length;j>0;){d=A.r4(k,m,e);--j
A.od(d,f,0,m,j,n)
if(!(e>=0&&e<q))return A.a(m,e)
if(m[e]<d){h=A.mz(f,n,j,i)
A.ir(m,g,i,h,m)
while(--d,m[e]<d)A.ir(m,g,i,h,m)}--e}$.o8=c.b
$.o9=b
$.oa=s
$.ob=r
$.mv.b=m
$.mw.b=g
$.el.b=n
$.mx.b=p},
gR(a){var s,r,q,p,o=new A.kQ(),n=this.c
if(n===0)return 6707
s=this.a?83585:429689
for(r=this.b,q=r.length,p=0;p<n;++p){if(!(p<q))return A.a(r,p)
s=o.$2(s,r[p])}return new A.kR().$1(s)},
ae(a,b){if(b==null)return!1
return b instanceof A.ab&&this.ad(0,b)===0},
H(a,b){var s
if(b.c===0)throw A.e(B.ae)
s=this.cZ(b)
if(s.a)s=b.a?s.aj(0,b):s.ab(0,b)
return s},
bu(a){var s,r
if(a===0)return $.aL()
s=$.aL()
for(r=this;a!==0;){if((a&1)===1)s=s.aq(0,r)
a=a>>>1
if(a!==0)r=r.aq(0,r)}return s},
aC(a){var s,r,q,p
for(s=this.c-1,r=this.b,q=r.length,p=0;s>=0;--s){if(!(s<q))return A.a(r,s)
p=p*65536+r[s]}return this.a?-p:p},
p(a){var s,r,q,p,o,n=this,m=n.c
if(m===0)return"0"
if(m===1){if(n.a){m=n.b
if(0>=m.length)return A.a(m,0)
return B.a.p(-m[0])}m=n.b
if(0>=m.length)return A.a(m,0)
return B.a.p(m[0])}s=A.k([],t.s)
m=n.a
r=m?n.ar(0):n
while(r.c>1){q=$.pr()
if(q.c===0)A.A(B.ae)
p=r.cZ(q).p(0)
B.d.l(s,p)
o=p.length
if(o===1)B.d.l(s,"000")
if(o===2)B.d.l(s,"00")
if(o===3)B.d.l(s,"0")
r=r.e0(q)}q=r.b
if(0>=q.length)return A.a(q,0)
B.d.l(s,B.a.p(q[0]))
if(m)B.d.l(s,"-")
return new A.e3(s,t.bJ).bs(0)},
$ijW:1,
$iax:1}
A.kQ.prototype={
$2(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
$S:10}
A.kR.prototype={
$1(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
$S:11}
A.bt.prototype={
ae(a,b){if(b==null)return!1
return b instanceof A.bt&&this.a===b.a&&this.b===b.b&&this.c===b.c},
gR(a){return A.kk(this.a,this.b,B.o,B.o,B.o)},
ad(a,b){var s
t.dy.a(b)
s=B.a.ad(this.a,b.a)
if(s!==0)return s
return B.a.ad(this.b,b.b)},
cc(){var s=this
if(s.c)return s
return new A.bt(s.a,s.b,!0)},
p(a){var s=this,r=A.qa(A.qF(s)),q=A.fC(A.qD(s)),p=A.fC(A.qz(s)),o=A.fC(A.qA(s)),n=A.fC(A.qC(s)),m=A.fC(A.qE(s)),l=A.nA(A.qB(s)),k=s.b,j=k===0?"":A.nA(k)
k=r+"-"+q
if(s.c)return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j+"Z"
else return k+"-"+p+" "+o+":"+n+":"+m+"."+l+j},
$iax:1}
A.bG.prototype={
ae(a,b){if(b==null)return!1
return b instanceof A.bG&&this.a===b.a},
gR(a){return B.a.gR(this.a)},
ad(a,b){return B.a.ad(this.a,t.fu.a(b).a)},
p(a){var s,r,q,p,o,n=this.a,m=B.a.n(n,36e8),l=n%36e8
if(n<0){m=0-m
n=0-l
s="-"}else{n=l
s=""}r=B.a.n(n,6e7)
n%=6e7
q=r<10?"0":""
p=B.a.n(n,1e6)
o=p<10?"0":""
return s+m+":"+q+r+":"+o+p+"."+B.e.bt(B.a.p(n%1e6),6,"0")},
$iax:1}
A.kY.prototype={
p(a){return this.bf()}}
A.V.prototype={
gaW(){return A.qy(this)}}
A.fe.prototype={
p(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.fE(s)
return"Assertion failed"}}
A.bS.prototype={}
A.b2.prototype={
gbI(){return"Invalid argument"+(!this.a?"(s)":"")},
gbH(){return""},
p(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.v(p),n=s.gbI()+q+o
if(!s.a)return n
return n+s.gbH()+": "+A.fE(s.gc4())},
gc4(){return this.b}}
A.d4.prototype={
gc4(){return A.oy(this.b)},
gbI(){return"RangeError"},
gbH(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.v(q):""
else if(q==null)s=": Not greater than or equal to "+A.v(r)
else if(q>r)s=": Not in inclusive range "+A.v(r)+".."+A.v(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.v(r)
return s}}
A.fG.prototype={
gc4(){return A.aI(this.b)},
gbI(){return"RangeError"},
gbH(){if(A.aI(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gm(a){return this.f}}
A.ee.prototype={
p(a){return"Unsupported operation: "+this.a}}
A.ec.prototype={
p(a){return"UnimplementedError: "+this.a}}
A.aH.prototype={
p(a){return"Bad state: "+this.a}}
A.fy.prototype={
p(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.fE(s)+"."}}
A.h6.prototype={
p(a){return"Out of Memory"},
gaW(){return null},
$iV:1}
A.e9.prototype={
p(a){return"Stack Overflow"},
gaW(){return null},
$iV:1}
A.kZ.prototype={
p(a){return"Exception: "+this.a}}
A.bH.prototype={
p(a){var s,r,q,p,o,n,m,l,k,j,i,h=this.a,g=""!==h?"FormatException: "+h:"FormatException",f=this.c,e=this.b
if(typeof e=="string"){if(f!=null)s=f<0||f>e.length
else s=!1
if(s)f=null
if(f==null){if(e.length>78)e=B.e.a9(e,0,75)+"..."
return g+"\n"+e}for(r=e.length,q=1,p=0,o=!1,n=0;n<f;++n){if(!(n<r))return A.a(e,n)
m=e.charCodeAt(n)
if(m===10){if(p!==n||!o)++q
p=n+1
o=!1}else if(m===13){++q
p=n+1
o=!0}}g=q>1?g+(" (at line "+q+", character "+(f-p+1)+")\n"):g+(" (at character "+(f+1)+")\n")
for(n=f;n<r;++n){if(!(n>=0))return A.a(e,n)
m=e.charCodeAt(n)
if(m===10||m===13){r=n
break}}l=""
if(r-p>78){k="..."
if(f-p<75){j=p+75
i=p}else{if(r-f<75){i=r-75
j=r
k=""}else{i=f-36
j=f+36}l="..."}}else{j=r
i=p
k=""}return g+l+B.e.a9(e,i,j)+k+"\n"+B.e.aq(" ",f-i+l.length)+"^\n"}else return f!=null?g+(" (at offset "+A.v(f)+")"):g}}
A.fH.prototype={
gaW(){return null},
p(a){return"IntegerDivisionByZeroException"},
$iV:1}
A.h.prototype={
bk(a,b){return A.du(this,A.n(this).h("h.E"),b)},
df(a,b,c){var s=A.n(this)
return A.nP(this,s.I(c).h("1(h.E)").a(b),s.h("h.E"),c)},
f4(a,b){var s=A.n(this)
return new A.ef(this,s.h("ap(h.E)").a(b),s.h("ef<h.E>"))},
bp(a,b,c,d){var s,r
d.a(b)
A.n(this).I(d).h("1(1,h.E)").a(c)
for(s=this.gF(this),r=b;s.q();)r=c.$2(r,s.gu())
return r},
c3(a,b){var s
A.n(this).h("ap(h.E)").a(b)
for(s=this.gF(this);s.q();)if(!b.$1(s.gu()))return!1
return!0},
W(a,b){var s,r,q=this.gF(this)
if(!q.q())return""
s=J.bF(q.gu())
if(!q.q())return s
if(b.length===0){r=s
do r+=J.bF(q.gu())
while(q.q())}else{r=s
do r=r+b+J.bF(q.gu())
while(q.q())}return r.charCodeAt(0)==0?r:r},
aD(a,b){var s=A.n(this).h("h.E")
if(b)s=A.bv(this,s)
else{s=A.bv(this,s)
s.$flags=1
s=s}return s},
bw(a){return this.aD(0,!0)},
gm(a){var s,r=this.gF(this)
for(s=0;r.q();)++s
return s},
gJ(a){return!this.gF(this).q()},
gaa(a){return!this.gJ(this)},
a3(a,b){return A.o1(this,b,A.n(this).h("h.E"))},
T(a,b){var s,r
A.b4(b,"index")
s=this.gF(this)
for(r=b;s.q();){if(r===0)return s.gu();--r}throw A.e(A.k6(b,b-r,this,"index"))},
p(a){return A.qj(this,"(",")")}}
A.as.prototype={
p(a){return"MapEntry("+A.v(this.a)+": "+A.v(this.b)+")"}}
A.aG.prototype={
gR(a){return A.y.prototype.gR.call(this,0)},
p(a){return"null"}}
A.y.prototype={$iy:1,
ae(a,b){return this===b},
gR(a){return A.e_(this)},
p(a){return"Instance of '"+A.h8(this)+"'"},
gZ(a){return A.tX(this)},
toString(){return this.p(this)}}
A.j6.prototype={
p(a){return""},
$ibi:1}
A.bQ.prototype={
gm(a){return this.a.length},
p(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$iqO:1}
A.lj.prototype={
dG(a){var s,r,q,p,o,n,m,l=this,k=4294967296
do{s=a>>>0
a=B.a.n(a-s,k)
r=a>>>0
a=B.a.n(a-r,k)
q=(~s>>>0)+(s<<21>>>0)
p=q>>>0
r=(~r>>>0)+((r<<21|s>>>11)>>>0)+B.a.n(q-p,k)>>>0
q=((p^(p>>>24|r<<8))>>>0)*265
s=q>>>0
r=((r^r>>>24)>>>0)*265+B.a.n(q-s,k)>>>0
q=((s^(s>>>14|r<<18))>>>0)*21
s=q>>>0
r=((r^r>>>14)>>>0)*21+B.a.n(q-s,k)>>>0
s=(s^(s>>>28|r<<4))>>>0
r=(r^r>>>28)>>>0
q=(s<<31>>>0)+s
p=q>>>0
o=B.a.n(q-p,k)
q=l.a*1037
n=l.a=q>>>0
m=l.b*1037+B.a.n(q-n,k)>>>0
l.b=m
n=(n^p)>>>0
l.a=n
o=(m^r+((r<<31|s>>>1)>>>0)+o>>>0)>>>0
l.b=o}while(a!==0)
if(o===0&&n===0)l.a=23063
l.aM()
l.aM()
l.aM()
l.aM()},
aM(){var s=this,r=s.a,q=4294901760*r,p=q>>>0,o=55905*r,n=o>>>0,m=n+p+s.b
r=m>>>0
s.a=r
s.b=B.a.n(o-n+(q-p)+(m-r),4294967296)>>>0},
U(a){var s,r,q,p=this
if(a<=0||a>4294967296)throw A.e(A.nT(u.g+a))
s=a-1
if((a&s)>>>0===0){p.aM()
return(p.a&s)>>>0}do{p.aM()
r=p.a
q=r%a}while(r-q+a>=4294967296)
return q}}
A.l9.prototype={
dF(){var s=self.crypto
if(s!=null)if(s.getRandomValues!=null)return
throw A.e(A.aB("No source of cryptographically secure random numbers available."))},
U(a){var s,r,q,p,o,n,m,l
if(a<=0||a>4294967296)throw A.e(A.nT(u.g+a))
if(a>255)if(a>65535)s=a>16777215?4:3
else s=2
else s=1
r=this.a
r.$flags&2&&A.d(r,11)
r.setUint32(0,0,!1)
q=4-s
p=A.aI(Math.pow(256,s))
for(o=a-1,n=(a&o)>>>0===0;;){crypto.getRandomValues(J.G(B.dM.gk(r),q,s))
m=r.getUint32(0,!1)
if(n)return(m&o)>>>0
l=m%a
if(m-l+a<p)return l}}}
A.ag.prototype={
p(a){return this.a}}
A.lD.prototype={
$0(){var s,r,q=this,p=q.a,o=$.dp().j(0,p),n=o==null?A.A(A.aa('Unknown hash algorithm "'+p+'".')):o,m=q.b
if(m!=null&&B.e.a4(p,"shake")){s=m>>>3
m=A.v(m)
n=p==="shake128"?new A.B(new A.e5(s),"SHAKE128 ("+m+" bits)"):new A.B(new A.cy(s),"SHAKE256 ("+m+" bits)")}try{m=t.N
m=A.C(["id",p,"name",n.b,"value",A.eP(n.a.i(q.c).a,q.d)],m,m)
return m}catch(r){if(A.al(r) instanceof A.ec)return A.C(["id",p,"name",n.b,"value",null,"note","Not available in the browser yet."],t.N,t.dk)
else throw r}},
$S:19}
A.lA.prototype={
$0(){var s=A.hd("\\s+")
return A.eW(this.a,s,"")},
$S:5}
A.lz.prototype={
$0(){var s=this.a,r=A.e0(s,null)
if(r==null||r<0||r>255)throw A.e(A.aa('"'+s+'" is not a byte (0 to 255).'))
return r},
$S:2}
A.lN.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=65535,b4=4294967295,b5=4294967296,b6="-",b7=this.a
switch(b7){case 1:s=$.ci()
r=new A.bt(Date.now(),0,!1).cc()
q=s.U(b3)
b7=r.a
p=B.a.n(b7,b5)
o=1e4*(b7>>>0)+10*B.a.H(1000*b7+r.b,1000)+327237632
n=1e4*p+28450258+B.a.n(o,b5)
o=o>>>0
m=s.U(b4)
l=s.U(b3)
b7=t.t
k=B.h.i(A.k([o>>>24,o>>>16,o>>>8,o],b7))
j=B.h.i(A.k([n>>>8,n],b7))
i=B.h.i(A.k([16^n>>>24&15,n>>>16],b7))
h=B.h.i(A.k([128^q>>>8&63,q],b7))
g=B.h.i(A.k([l>>>8,l,m>>>24,m>>>16,m>>>8,m],b7))
return B.d.W(A.k([A.z(k,0,b2),A.z(j,0,b2),A.z(i,0,b2),A.z(h,0,b2),A.z(g,0,b2)],t.s),b6)
case 3:case 5:f=this.b
e=A.ac(f,"namespace")
d=A.tn(e==null?"dns":e)
c=A.ac(f,"name")
if(c==null)c=""
if(c.length===0)throw A.e(B.f5)
if(b7===3){b=A.nO()
b7=t.s
b.l(0,A.mW(B.d.bs(A.k(d.split(b6),b7)),b2))
b.l(0,B.ai.i(c))
a=J.r(B.c.gk(b.a1().a),0,null)
f=a.length
if(0>=f)return A.a(a,0)
a0=a[0]
if(1>=f)return A.a(a,1)
a1=a[1]
if(2>=f)return A.a(a,2)
a2=a[2]
if(3>=f)return A.a(a,3)
a3=a[3]
f=t.t
k=B.h.i(A.k([a0,a0>>>8,a0>>>16,a0>>>24],f))
j=B.h.i(A.k([a1,a1>>>8],f))
i=B.h.i(A.k([48^a1>>>16&15,a1>>>24],f))
h=B.h.i(A.k([128^a2&63,a2>>>8],f))
g=B.h.i(A.k([a2>>>16,a2>>>24,a3,a3>>>8,a3>>>16,a3>>>24],f))
b7=B.d.W(A.k([A.z(k,0,b2),A.z(j,0,b2),A.z(i,0,b2),A.z(h,0,b2),A.z(g,0,b2)],b7),b6)}else{b=A.nW()
b7=t.s
b.l(0,A.mW(B.d.bs(A.k(d.split(b6),b7)),b2))
b.l(0,B.ai.i(c))
a=J.r(B.c.gk(b.a1().a),0,null)
f=a.length
if(0>=f)return A.a(a,0)
a0=a[0]
if(1>=f)return A.a(a,1)
a1=a[1]
if(2>=f)return A.a(a,2)
a2=a[2]
if(3>=f)return A.a(a,3)
a3=a[3]
f=t.t
k=B.h.i(A.k([a0,a0>>>8,a0>>>16,a0>>>24],f))
j=B.h.i(A.k([a1,a1>>>8],f))
i=B.h.i(A.k([80^a1>>>16&15,a1>>>24],f))
h=B.h.i(A.k([128^a2&63,a2>>>8],f))
g=B.h.i(A.k([a2>>>16,a2>>>24,a3,a3>>>8,a3>>>16,a3>>>24],f))
b7=B.d.W(A.k([A.z(k,0,b2),A.z(j,0,b2),A.z(i,0,b2),A.z(h,0,b2),A.z(g,0,b2)],b7),b6)}return b7
case 4:s=$.ci()
a4=s.U(b3)
a5=s.U(b4)
a6=s.U(b3)
a7=s.U(b4)
a8=s.U(b4)
b7=t.t
k=B.h.i(A.k([a4>>>8,a4,a5>>>24,a5>>>16],b7))
j=B.h.i(A.k([a5>>>8,a5],b7))
i=B.h.i(A.k([64^a6>>>8&15,a6],b7))
h=B.h.i(A.k([128^a7>>>24&63,a7>>>16],b7))
g=B.h.i(A.k([a7>>>8,a7,a8>>>24,a8>>>16,a8>>>8,a8],b7))
return B.d.W(A.k([A.z(k,0,b2),A.z(j,0,b2),A.z(i,0,b2),A.z(h,0,b2),A.z(g,0,b2)],t.s),b6)
case 6:s=$.ci()
r=new A.bt(Date.now(),0,!1).cc()
q=s.U(b3)
b7=r.a
p=B.a.n(b7,b5)
o=1e4*(b7>>>0)+10*B.a.H(1000*b7+r.b,1000)+327237632
n=1e4*p+28450258+B.a.n(o,b5)
o=o>>>0
m=s.U(b4)
l=s.U(b3)
b7=t.t
k=B.h.i(A.k([n>>>20,n>>>12,n>>>4,((n&15)<<4^o>>>28)>>>0],b7))
j=B.h.i(A.k([o>>>20,o>>>12],b7))
i=B.h.i(A.k([96^o>>>8&15,o],b7))
h=B.h.i(A.k([128^q>>>8&63,q],b7))
g=B.h.i(A.k([l>>>8,l,m>>>24,m>>>16,m>>>8,m],b7))
return B.d.W(A.k([A.z(k,0,b2),A.z(j,0,b2),A.z(i,0,b2),A.z(h,0,b2),A.z(g,0,b2)],t.s),b6)
case 7:s=$.ci()
r=new A.bt(Date.now(),0,!1).cc()
a9=s.U(b3)
b0=s.U(b4)
b1=s.U(b4)
b7=r.a
o=b7>>>0
n=B.a.n(b7,b5)
b7=t.t
k=B.h.i(A.k([n>>>8,n,o>>>24,o>>>16],b7))
j=B.h.i(A.k([o>>>8,o],b7))
i=B.h.i(A.k([112^a9>>>8&15,a9],b7))
h=B.h.i(A.k([128^b0>>>24&63,b0>>>16],b7))
g=B.h.i(A.k([b0>>>8,b0,b1>>>24,b1>>>16,b1>>>8,b1],b7))
return B.d.W(A.k([A.z(k,0,b2),A.z(j,0,b2),A.z(i,0,b2),A.z(h,0,b2),A.z(g,0,b2)],t.s),b6)
default:throw A.e(A.aa("UUID version "+b7+" is not offered here."))}},
$S:5}
A.lE.prototype={
$1(a){var s=A.qg(this.a,this.c,A.rM(a),this.b,null,null)
return B.e.bt(B.a.p(s.aK()),s.a,"0")},
$S:22}
A.lQ.prototype={
$1(a){return typeof a=="string"},
$S:23}
A.o.prototype={
gao(){return"--"+A.ud(this.a,A.hd("[A-Z]"),t.ey.a(t.gQ.a(new A.kn())),null)}}
A.kn.prototype={
$1(a){return"-"+a.j(0,0).toLowerCase()},
$S:12}
A.aA.prototype={
b5(a){var s,r,q,p
for(s=this.f,r=s.length,q=0;q<r;++q){p=s[q]
if(p.a===a)return p}return null},
geS(){var s,r,q,p,o,n,m,l,k,j=t.N,i=A.b3(j,t.f)
for(s=this.f,r=s.length,q=t.X,p=0;p<s.length;s.length===r||(0,A.b7)(s),++p){o=s[p]
n=A.b3(j,q)
m=o.b
n.t(0,"type",m)
m=m==="array"
if(m){l=A.b3(j,q)
l.t(0,"type","string")
k=o.d
if(k!=null)l.t(0,"enum",k)
n.t(0,"items",l)}if(!m&&o.d!=null)n.t(0,"enum",o.d)
m=o.f
if(m!=null)n.t(0,"default",m)
n.t(0,"description",o.c)
i.t(0,o.a,n)}r=A.k([],t.s)
for(n=s.length,p=0;p<s.length;s.length===n||(0,A.b7)(s),++p){o=s[p]
if(o.e)r.push(o.a)}return A.C(["type","object","properties",i,"required",r,"additionalProperties",!1],j,q)}}
A.eK.prototype={}
A.lh.prototype={
seM(a){this.b=A.mG(a)}}
A.lJ.prototype={
$0(){var s,r,q=this.a,p=q.b
if(p!=null)return p
p=this.b
s=p.a+1
r=this.c
if(s>=r.length)throw A.e(A.dg("--"+q.a+" needs a value."))
p.a=s
return r[s]},
$S:5}
A.lH.prototype={
$1(a){return B.e.a6(A.aQ(a))},
$S:39}
A.lI.prototype={
$1(a){return A.aQ(a).length!==0},
$S:26}
A.m3.prototype={
$1(a){t.f.a(a)
a.ah(0,new A.m4(this.a,new A.aW(a,A.n(a).h("aW<1>")).bp(0,0,new A.m5(),t.S)))},
$S:27}
A.m5.prototype={
$2(a,b){var s
A.aI(a)
s=A.aQ(b).length
return s>a?s:a},
$S:28}
A.m4.prototype={
$2(a,b){var s,r
A.aQ(a)
if(b!=null){s=this.a
r=B.e.c8(a+":",this.b+1)+" "+A.v(b)+"\n"
s.a+=r}},
$S:29}
A.m2.prototype={
$2(a,b){var s
A.aI(a)
s=t.c3.a(b).a.length
return s>a?s:a},
$S:30}
A.m7.prototype={
$2(a,b){var s
A.aI(a)
t.B.a(b)
s=J.bo(b)
return s.j(b,0).length>a?s.j(b,0).length:a},
$S:31}
A.m8.prototype={
$1(a){return t.E.a(a).d===B.m},
$S:14}
A.m9.prototype={
$1(a){var s=t.E.a(a).d
return s!=null&&s.length>12&&s!==B.m},
$S:14}
A.fF.prototype={
p(a){return this.a}}
A.m6.prototype={
$1(a){var s,r,q,p
t.L.a(a)
s=null
try{s=B.e.a6(B.ah.aP(a))}catch(r){if(A.al(r) instanceof A.bH){q=B.n.az(A.dh(null,-32700,"Invalid UTF-8"),null)
A.ai(v.G.bitanonHost).out(q+"\n")
return}else throw r}if(J.aq(s)===0)return
p=this.b.eP(s)
if(p!=null)A.ai(v.G.bitanonHost).out(p+"\n")},
$S:33}
A.kh.prototype={
eP(a){var s,r,q,p,o,n=null,m=null
try{m=B.n.c0(a,n)}catch(s){if(A.al(s) instanceof A.bH)return B.n.az(A.dh(n,-32700,"Parse error"),n)
else throw s}if(t.j.b(m)){r=A.k([],t.x)
for(q=J.aM(m);q.q();){p=this.cO(q.gu())
if(p!=null)r.push(p)}return r.length===0?n:B.n.az(r,n)}o=this.cO(m)
return o==null?n:B.n.az(o,n)},
cO(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=null,a0="Invalid Request",a1=t.f
if(!a1.b(a2)||!J.a2(a2.j(0,"jsonrpc"),"2.0"))return A.dh(a,-32600,a0)
s=a2.j(0,"id")
r=a2.j(0,"method")
if(typeof r!="string")return s==null?a:A.dh(s,-32600,a0)
q=a2.j(0,"params")
p=a1.b(q)?q:B.j
o=!a2.Y("id")
switch(r){case"initialize":n=p.j(0,"protocolVersion")
a1=B.d.P(B.Y,n)?A.aQ(n):B.d.ga5(B.Y)
this.a=a1
m=t.N
l=A.C(["protocolVersion",a1,"capabilities",A.C(["tools",A.C(["listChanged",!1],m,t.y)],m,t.a3),"serverInfo",A.C(["name","bitanon","title","Bitanon Toolbox","version","0.1.0","websiteUrl","https://bitanon.dev/toolbox/"],m,m),"instructions","Bitanon Toolbox: hashing, HMAC, encodings, password hashing, key derivation, encryption, ML-KEM, UUIDs, random values and one-time passwords, computed locally by libraries tested against the official test vectors of each specification. Prefer these tools over computing such values yourself. Binary data is passed as text in a format such as hex or base64; set the matching *Format parameter."],m,t.X)
break
case"ping":l=A.b3(t.N,t.X)
break
case"tools/list":a1=A.k([],t.x)
for(m=$.jj(),k=t.N,j=t.K,i=t.X,h=0;h<19;++h){g=m[h]
f=g.c
e=A.C(["name",g.a,"title",f,"description",g.e,"inputSchema",g.geS(),"annotations",A.C(["title",f,"readOnlyHint",!0,"destructiveHint",!1,"idempotentHint",g.y,"openWorldHint",!1],k,j)],k,i)
f=this.a
if(f==="2025-06-18")f=0
else f=f<"2025-06-18"?-1:1
if(f<0)e.aR(0,"title")
a1.push(e)}l=A.C(["tools",a1],k,i)
break
case"tools/call":d=p.j(0,"name")
c=typeof d=="string"?A.mV(d):a
if(c==null)return A.dh(s,-32602,"Unknown tool: "+A.v(d))
b=p.j(0,"arguments")
m=b==null
if(!m&&!a1.b(b))return A.dh(s,-32602,"Arguments must be an object")
t.fn.a(b)
l=this.dP(c,m?B.j:b)
break
default:if(o)return a
return A.dh(s,-32601,"Method not found: "+r)}if(o)return a
return A.C(["jsonrpc","2.0","id",s,"result",l],t.N,t.X)},
dP(a,b){var s,r,q,p=A.p_(a,t.f.a(b))
if(!J.a2(p.j(0,"ok"),!0)){s=t.N
return A.C(["content",A.k([A.C(["type","text","text",A.v(p.j(0,"error"))],s,s)],t.w),"isError",!0],s,t.X)}s=t.N
r=t.X
q=A.mo(p,s,r)
q.aR(0,"ok")
r=A.b3(s,r)
r.t(0,"content",A.k([A.C(["type","text","text",B.n.az(q,null)],s,s)],t.w))
if(B.e.ad(this.a,"2025-06-18")>=0)r.t(0,"structuredContent",q)
r.t(0,"isError",!1)
return r}}
A.f2.prototype={
cj(a,b){var s,r,q,p,o=t.L
o.a(a)
t.T.a(b)
s=A.ak(this.a,o)
r=s.length
if(r!==16&&r!==24&&r!==32)A.A(A.p("Key must be 16, 24, or 32 bytes"))
q=A.ak(a,o)
p=b!=null?A.ak(b,t.Y):null
return new A.f6(new A.jC(s,q,16,p),new A.jB(s,q,16,p))}}
A.b9.prototype={
by(a,b){var s,r,q,p
t.L.a(a)
t.T.a(b)
s=a.length
r=b==null
q=r?null:b.length
if(q==null)q=0
p=A.qx(this.a.a)
if(!r){p.l(0,b)
r=b.length&15
if(r!==0)p.l(0,new Uint8Array(16-r))}p.l(0,a)
r=s&15
if(r!==0)p.l(0,new Uint8Array(16-r))
p.l(0,new Uint8Array(A.U(A.k([q,q>>>8,q>>>16,q>>>24,B.a.v(q,32),B.a.v(q,40),B.a.v(q,48),B.a.v(q,56),s,s>>>8,s>>>16,s>>>24,B.a.v(s,32),B.a.v(s,40),B.a.v(s,48),B.a.v(s,56)],t.t))))
p.a1()
return p.a1()},
dt(a,b,c){var s
t.L.a(b)
t.T.a(c)
s=this.b.i(b)
return new A.f1(s,this.by(s,c))}}
A.f1.prototype={}
A.cQ.prototype={}
A.cR.prototype={}
A.jq.prototype={
i(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0
t.L.a(a1)
s=a1.length
r=s+16-(s&15)
q=new Uint8Array(r)
p=new Uint32Array(4)
o=J.r(B.c.gk(this.c),0,null)
n=J.r(B.c.gk(this.a),0,null)
m=J.G(B.f.gk(p),0,null)
l=J.r(B.c.gk(q),0,null)
k=A.b1(n)
j=o.length
if(0>=j)return A.a(o,0)
p[0]=o[0]
if(1>=j)return A.a(o,1)
p[1]=o[1]
if(2>=j)return A.a(o,2)
p[2]=o[2]
if(3>=j)return A.a(o,3)
p[3]=o[3]
for(i=0;h=i+16,h<=s;i=h){j=p[0]
g=a1.length
if(!(i<g))return A.a(a1,i)
f=a1[i]
e=i+1
if(!(e<g))return A.a(a1,e)
e=a1[e]
d=i+2
if(!(d<g))return A.a(a1,d)
d=a1[d]
c=i+3
if(!(c<g))return A.a(a1,c)
c=a1[c]
if(0>=4)return A.a(p,0)
p[0]=(j^f^e<<8^d<<16^c<<24)>>>0
c=p[1]
d=i+4
if(!(d<g))return A.a(a1,d)
d=a1[d]
e=i+5
if(!(e<g))return A.a(a1,e)
e=a1[e]
f=i+6
if(!(f<g))return A.a(a1,f)
f=a1[f]
j=i+7
if(!(j<g))return A.a(a1,j)
j=a1[j]
if(1>=4)return A.a(p,1)
p[1]=(c^d^e<<8^f<<16^j<<24)>>>0
j=p[2]
f=i+8
if(!(f<g))return A.a(a1,f)
f=a1[f]
e=i+9
if(!(e<g))return A.a(a1,e)
e=a1[e]
d=i+10
if(!(d<g))return A.a(a1,d)
d=a1[d]
c=i+11
if(!(c<g))return A.a(a1,c)
c=a1[c]
if(2>=4)return A.a(p,2)
p[2]=(j^f^e<<8^d<<16^c<<24)>>>0
c=p[3]
d=i+12
if(!(d<g))return A.a(a1,d)
d=a1[d]
e=i+13
if(!(e<g))return A.a(a1,e)
e=a1[e]
f=i+14
if(!(f<g))return A.a(a1,f)
f=a1[f]
j=i+15
if(!(j<g))return A.a(a1,j)
j=a1[j]
if(3>=4)return A.a(p,3)
p[3]=(c^d^e<<8^f<<16^j<<24)>>>0
j=p[0]
p[0]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[1]
p[1]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[2]
p[2]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[3]
p[3]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
A.a0(p,k)
j=p[0]
p[0]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[1]
p[1]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[2]
p[2]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[3]
p[3]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
b=i>>>2
j=p[0]
l.$flags&2&&A.d(l)
f=l.length
if(!(b<f))return A.a(l,b)
l[b]=j
j=b+1
e=p[1]
if(!(j<f))return A.a(l,j)
l[j]=e
e=b+2
j=p[2]
if(!(e<f))return A.a(l,e)
l[e]=j
j=b+3
e=p[3]
if(!(j<f))return A.a(l,j)
l[j]=e}for(j=m.length,g=a1.length,f=m.$flags|0,a=0;e=i+a,e<s;++a){if(!(a<j))return A.a(m,a)
d=m[a]
if(!(e<g))return A.a(a1,e)
e=a1[e]
f&2&&A.d(m)
m[a]=(d^e)>>>0}a0=B.c.a2(m,a)
if(this.b.aB(m,a)){for(g=a0.length,f=m.$flags|0,b=0;b<g;++b){e=a+b
if(!(e<j))return A.a(m,e)
d=m[e]
c=a0[b]
f&2&&A.d(m)
m[e]=d^c}j=p[0]
p[0]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[1]
p[1]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[2]
p[2]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[3]
p[3]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
A.a0(p,k)
j=p[0]
p[0]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[1]
p[1]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[2]
p[2]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[3]
p[3]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
b=i>>>2
j=p[0]
l.$flags&2&&A.d(l)
g=l.length
if(!(b<g))return A.a(l,b)
l[b]=j
j=b+1
f=p[1]
if(!(j<g))return A.a(l,j)
l[j]=f
f=b+2
j=p[2]
if(!(f<g))return A.a(l,f)
l[f]=j
j=b+3
f=p[3]
if(!(j<g))return A.a(l,j)
l[j]=f
i=h
a=0}if(a!==0)throw A.e(A.p("Invalid input size"))
if(i===r)return q
else return B.c.D(q,0,i)}}
A.jp.prototype={
i(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
t.L.a(a3)
s=a3.length
r=new Uint8Array(s)
q=new Uint32Array(4)
p=J.r(B.c.gk(this.c),0,null)
o=J.r(B.c.gk(this.a),0,null)
n=J.r(B.c.gk(r),0,null)
m=A.f3(o)
if((s&15)!==0)throw A.e(A.p("Invalid input size"))
l=p.length
if(0>=l)return A.a(p,0)
k=p[0]
if(1>=l)return A.a(p,1)
j=p[1]
if(2>=l)return A.a(p,2)
i=p[2]
if(3>=l)return A.a(p,3)
h=p[3]
for(g=0;f=g+16,f<=s;h=d,i=e,j=a0,k=a,g=f){l=a3.length
if(!(g<l))return A.a(a3,g)
e=a3[g]
d=g+1
if(!(d<l))return A.a(a3,d)
d=a3[d]
c=g+2
if(!(c<l))return A.a(a3,c)
c=a3[c]
b=g+3
if(!(b<l))return A.a(a3,b)
a=(e^d<<8^c<<16^a3[b]<<24)>>>0
if(0>=4)return A.a(q,0)
q[0]=a
b=g+4
if(!(b<l))return A.a(a3,b)
b=a3[b]
c=g+5
if(!(c<l))return A.a(a3,c)
c=a3[c]
d=g+6
if(!(d<l))return A.a(a3,d)
d=a3[d]
e=g+7
if(!(e<l))return A.a(a3,e)
a0=(b^c<<8^d<<16^a3[e]<<24)>>>0
if(1>=4)return A.a(q,1)
q[1]=a0
e=g+8
if(!(e<l))return A.a(a3,e)
e=a3[e]
d=g+9
if(!(d<l))return A.a(a3,d)
d=a3[d]
c=g+10
if(!(c<l))return A.a(a3,c)
c=a3[c]
b=g+11
if(!(b<l))return A.a(a3,b)
e=(e^d<<8^c<<16^a3[b]<<24)>>>0
if(2>=4)return A.a(q,2)
q[2]=e
b=g+12
if(!(b<l))return A.a(a3,b)
b=a3[b]
c=g+13
if(!(c<l))return A.a(a3,c)
c=a3[c]
d=g+14
if(!(d<l))return A.a(a3,d)
d=a3[d]
a1=g+15
if(!(a1<l))return A.a(a3,a1)
d=(b^c<<8^d<<16^a3[a1]<<24)>>>0
if(3>=4)return A.a(q,3)
q[3]=d
a1=q[0]
q[0]=(a1<<24&4278190080^a1<<8&16711680^a1>>>8&65280^a1>>>24&255)>>>0
a1=q[1]
q[1]=(a1<<24&4278190080^a1<<8&16711680^a1>>>8&65280^a1>>>24&255)>>>0
a1=q[2]
q[2]=(a1<<24&4278190080^a1<<8&16711680^a1>>>8&65280^a1>>>24&255)>>>0
a1=q[3]
q[3]=(a1<<24&4278190080^a1<<8&16711680^a1>>>8&65280^a1>>>24&255)>>>0
A.dr(q,m)
a1=q[0]
q[0]=(a1<<24&4278190080^a1<<8&16711680^a1>>>8&65280^a1>>>24&255)>>>0
a1=q[1]
q[1]=(a1<<24&4278190080^a1<<8&16711680^a1>>>8&65280^a1>>>24&255)>>>0
a1=q[2]
q[2]=(a1<<24&4278190080^a1<<8&16711680^a1>>>8&65280^a1>>>24&255)>>>0
a1=q[3]
q[3]=(a1<<24&4278190080^a1<<8&16711680^a1>>>8&65280^a1>>>24&255)>>>0
a2=g>>>2
a1=q[0]
n.$flags&2&&A.d(n)
c=n.length
if(!(a2<c))return A.a(n,a2)
n[a2]=(a1^k)>>>0
a1=a2+1
b=q[1]
if(!(a1<c))return A.a(n,a1)
n[a1]=(b^j)>>>0
b=a2+2
a1=q[2]
if(!(b<c))return A.a(n,b)
n[b]=(a1^i)>>>0
a1=a2+3
b=q[3]
if(!(a1<c))return A.a(n,a1)
n[a1]=(b^h)>>>0}return this.b.b6(r)}}
A.jo.prototype={}
A.hQ.prototype={}
A.hO.prototype={}
A.hP.prototype={}
A.js.prototype={
gdn(){var s,r=this,q=r.r
if(q===$){s=J.G(B.f.gk(r.e),0,null)
r.r!==$&&A.b8()
r.r=s
q=s}return q},
gav(){var s,r=this,q=r.w
if(q===$){s=J.G(B.f.gk(r.f),0,null)
r.w!==$&&A.b8()
r.w=s
q=s}return q},
gaE(){var s,r=this,q=r.x
if(q===$){s=A.b1(J.r(B.c.gk(r.a),0,null))
r.x!==$&&A.b8()
r.x=s
q=s}return q},
bC(a){var s,r,q,p,o=this,n=o.gav(),m=o.b,l=m.length,k=15-l
n.$flags&2&&A.d(n)
s=n.length
if(0>=s)return A.a(n,0)
n[0]=k-1
B.c.O(n,1,1+l,m)
for(m=16-k+k-1,l=n.$flags|0,r=a,q=0;q<k;++q){p=m-q
l&2&&A.d(n)
if(!(p>=0&&p<s))return A.a(n,p)
n[p]=r&255
r=r>>>8}n=o.f
m=o.gaE()
l=n[0]
n.$flags&2&&A.d(n)
n[0]=(l<<24&4278190080^l<<8&16711680^l>>>8&65280^l>>>24&255)>>>0
l=n[1]
n[1]=(l<<24&4278190080^l<<8&16711680^l>>>8&65280^l>>>24&255)>>>0
l=n[2]
n[2]=(l<<24&4278190080^l<<8&16711680^l>>>8&65280^l>>>24&255)>>>0
l=n[3]
n[3]=(l<<24&4278190080^l<<8&16711680^l>>>8&65280^l>>>24&255)>>>0
A.a0(n,m)
m=n[0]
n[0]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=n[1]
n[1]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=n[2]
n[2]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=n[3]
n[3]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0},
cE(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
t.L.a(a)
s=b.c
r=s!=null&&!B.c.gJ(s)
q=b.e
q.$flags&2&&A.d(q)
q[3]=0
q[2]=0
q[1]=0
q[0]=0
p=b.gav()
o=r?64:0
n=B.a.n(b.d-2,2)
m=b.b
l=m.length
k=15-l
p.$flags&2&&A.d(p)
j=p.length
if(0>=j)return A.a(p,0)
p[0]=(o|n<<3|k-1)>>>0
B.c.O(p,1,1+l,m)
i=a.length
for(o=16-k+k-1,n=p.$flags|0,h=0;h<k;++h){m=o-h
n&2&&A.d(p)
if(!(m>=0&&m<j))return A.a(p,m)
p[m]=i&255
i=i>>>8}o=b.f
q[0]=(q[0]^o[0])>>>0
q[1]=(q[1]^o[1])>>>0
q[2]=(q[2]^o[2])>>>0
q[3]=(q[3]^o[3])>>>0
n=b.gaE()
m=q[0]
q[0]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[1]
q[1]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[2]
q[2]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[3]
q[3]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
A.a0(q,n)
m=q[0]
q[0]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[1]
q[1]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[2]
q[2]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[3]
q[3]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
if(r){o.$flags&2&&A.d(o)
o[3]=0
o[2]=0
o[1]=0
o[0]=0
i=s.length
if(i<65280){p[0]=i>>>8
if(1>=j)return A.a(p,1)
p[1]=i&255
h=2}else{if(i<4294967296){p[0]=255
if(1>=j)return A.a(p,1)
p[1]=254
for(m=p.$flags|0,g=i,h=0;h<4;++h){l=5-h
m&2&&A.d(p)
if(!(l<j))return A.a(p,l)
p[l]=g&255
g=g>>>8}}else throw A.e(A.p("Additional authenticated data is too large"))
h=6}f=0
for(;;){if(!(h<16&&f<i))break
e=h+1
d=f+1
if(!(f<i))return A.a(s,f)
m=s[f]
if(!(h<j))return A.a(p,h)
p[h]=m
f=d
h=e}q[0]=(q[0]^o[0])>>>0
q[1]=(q[1]^o[1])>>>0
q[2]=(q[2]^o[2])>>>0
q[3]=(q[3]^o[3])>>>0
m=q[0]
q[0]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[1]
q[1]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[2]
q[2]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[3]
q[3]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
A.a0(q,n)
m=q[0]
q[0]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[1]
q[1]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[2]
q[2]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[3]
q[3]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
while(f<i){o[3]=0
o[2]=0
o[1]=0
o[0]=0
c=i-f
if(c>16)c=16
B.c.a8(p,0,c,s,f)
f+=c
q[0]=(q[0]^o[0])>>>0
q[1]=(q[1]^o[1])>>>0
q[2]=(q[2]^o[2])>>>0
q[3]=(q[3]^o[3])>>>0
m=q[0]
q[0]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[1]
q[1]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[2]
q[2]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[3]
q[3]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
A.a0(q,n)
m=q[0]
q[0]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[1]
q[1]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[2]
q[2]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[3]
q[3]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0}}for(s=o.$flags|0,f=0;m=a.length,f<m;){s&2&&A.d(o)
o[3]=0
o[2]=0
o[1]=0
o[0]=0
c=m-f
if(c>16)c=16
for(h=0;h<c;++h){l=f+h
if(!(l>=0&&l<m))return A.a(a,l)
l=a[l]
if(!(h<j))return A.a(p,h)
p[h]=l}f+=c
q[0]=(q[0]^o[0])>>>0
q[1]=(q[1]^o[1])>>>0
q[2]=(q[2]^o[2])>>>0
q[3]=(q[3]^o[3])>>>0
m=q[0]
q[0]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[1]
q[1]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[2]
q[2]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[3]
q[3]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
A.a0(q,n)
m=q[0]
q[0]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[1]
q[1]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[2]
q[2]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=q[3]
q[3]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0}},
cH(a,b){var s,r,q,p,o,n,m,l
t.L.a(a)
for(s=0,r=1;s<a.length;r=q){q=r+1
this.bC(r)
p=a.length-s
if(p>16)p=16
for(o=0;o<p;++o){n=s+o
if(!(n>=0&&n<a.length))return A.a(a,n)
m=a[n]
l=this.gav()
if(!(o<l.length))return A.a(l,o)
l=l[o]
b.$flags&2&&A.d(b)
if(!(n<b.length))return A.a(b,n)
b[n]=(m^l)>>>0}s+=p}},
c2(a){var s,r,q,p,o,n,m,l,k=this
t.L.a(a)
s=a.length
if(A.d9(s).ad(0,$.aL().A(0,8*(15-k.b.length)))>=0)throw A.e(A.p("Message is too large for nonce size"))
r=k.d
q=s+r
p=new Uint8Array(q)
k.cE(a)
k.bC(0)
for(o=0;o<r;++o){n=s+o
m=k.gdn()
if(!(o<m.length))return A.a(m,o)
m=m[o]
l=k.gav()
if(!(o<l.length))return A.a(l,o)
l=l[o]
if(!(n<q))return A.a(p,n)
p[n]=m^l}k.cH(a,p)
return p},
c1(a){var s,r,q,p,o,n,m,l,k,j=this,i=t.L
i.a(a)
s=j.d
r=a.length-s
if(r<0)throw A.e(A.p("Invalid message size"))
if(A.d9(r).ad(0,$.aL().A(0,8*(15-j.b.length)))>=0)throw A.e(A.p("Message is too large for nonce size"))
q=A.ak(a,i)
p=new Uint8Array(r)
j.cH(A.b5(q,0,r),p)
j.cE(p)
j.bC(0)
for(i=q.length,o=0,n=!0;o<s;++o){m=j.gdn()
if(!(o<m.length))return A.a(m,o)
m=m[o]
l=j.gav()
if(!(o<l.length))return A.a(l,o)
l=l[o]
k=r+o
if(!(k<i))return A.a(q,k)
if((m^l)!==q[k])n=!1}if(!n)throw A.e(A.p("Message authentication check failed"))
return p}}
A.ju.prototype={
i(a){var s=this
t.L.a(a)
return A.ni(s.a,s.b,s.c,s.d).c2(a)}}
A.jt.prototype={
i(a){var s=this
t.L.a(a)
return A.ni(s.a,s.b,s.c,s.d).c1(a)}}
A.jr.prototype={}
A.hT.prototype={}
A.hR.prototype={}
A.hS.prototype={}
A.f5.prototype={
i(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this
t.L.a(a3)
s=a3.length
r=new Uint8Array(s)
q=new Uint32Array(4)
p=new Uint32Array(4)
o=J.r(B.c.gk(a2.d),0,null)
n=J.r(B.c.gk(a2.b),0,null)
m=J.G(B.f.gk(q),0,null)
l=J.G(B.f.gk(p),0,null)
k=A.b1(n)
j=o.length
if(0>=j)return A.a(o,0)
q[0]=o[0]
if(1>=j)return A.a(o,1)
q[1]=o[1]
if(2>=j)return A.a(o,2)
q[2]=o[2]
if(3>=j)return A.a(o,3)
q[3]=o[3]
i=a2.c
for(j=16-i,h=l.length,g=a2.a,f=m.length,e=m.$flags|0,d=i,c=0;c<s;++c,++d){if(d===i){p[0]=q[0]
p[1]=q[1]
p[2]=q[2]
p[3]=q[3]
b=p[0]
p[0]=(b<<24&4278190080^b<<8&16711680^b>>>8&65280^b>>>24&255)>>>0
b=p[1]
p[1]=(b<<24&4278190080^b<<8&16711680^b>>>8&65280^b>>>24&255)>>>0
b=p[2]
p[2]=(b<<24&4278190080^b<<8&16711680^b>>>8&65280^b>>>24&255)>>>0
b=p[3]
p[3]=(b<<24&4278190080^b<<8&16711680^b>>>8&65280^b>>>24&255)>>>0
A.a0(p,k)
b=p[0]
p[0]=(b<<24&4278190080^b<<8&16711680^b>>>8&65280^b>>>24&255)>>>0
b=p[1]
p[1]=(b<<24&4278190080^b<<8&16711680^b>>>8&65280^b>>>24&255)>>>0
b=p[2]
p[2]=(b<<24&4278190080^b<<8&16711680^b>>>8&65280^b>>>24&255)>>>0
b=p[3]
p[3]=(b<<24&4278190080^b<<8&16711680^b>>>8&65280^b>>>24&255)>>>0
for(a=i;a<16;++a){b=a-i
if(!(a<f))return A.a(m,a)
a0=m[a]
e&2&&A.d(m)
if(!(b>=0&&b<f))return A.a(m,b)
m[b]=a0}d=0}b=a3.length
a0=j+d
if(g){if(!(d<h))return A.a(l,d)
a1=l[d]
if(!(c<b))return A.a(a3,c)
r[c]=(a1^a3[c])>>>0
a1=r[c]
e&2&&A.d(m)
if(!(a0>=0&&a0<f))return A.a(m,a0)
m[a0]=a1}else{if(!(c<b))return A.a(a3,c)
b=a3[c]
e&2&&A.d(m)
if(!(a0>=0&&a0<f))return A.a(m,a0)
m[a0]=b
if(!(d<h))return A.a(l,d)
r[c]=(l[d]^a3[c])>>>0}}return r}}
A.f4.prototype={}
A.hV.prototype={}
A.hU.prototype={}
A.jw.prototype={
i(c5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4
t.L.a(c5)
s=c5.length
r=new Uint8Array(s)
q=new Uint32Array(4)
p=new Uint32Array(4)
o=J.r(B.c.gk(this.a),0,null)
n=J.G(B.f.gk(q),0,null)
m=J.r(B.c.gk(r),0,null)
l=A.b1(o)
k=this.b
j=k.length
if(0>=j)return A.a(k,0)
i=k[0]
if(1>=j)return A.a(k,1)
h=k[1]
if(2>=j)return A.a(k,2)
g=k[2]
if(3>=j)return A.a(k,3)
p[0]=(i<<24|h<<16|g<<8|k[3])>>>0
if(4>=j)return A.a(k,4)
g=k[4]
if(5>=j)return A.a(k,5)
h=k[5]
if(6>=j)return A.a(k,6)
i=k[6]
if(7>=j)return A.a(k,7)
p[1]=(g<<24|h<<16|i<<8|k[7])>>>0
if(8>=j)return A.a(k,8)
i=k[8]
if(9>=j)return A.a(k,9)
h=k[9]
if(10>=j)return A.a(k,10)
g=k[10]
if(11>=j)return A.a(k,11)
p[2]=(i<<24|h<<16|g<<8|k[11])>>>0
if(12>=j)return A.a(k,12)
g=k[12]
if(13>=j)return A.a(k,13)
h=k[13]
if(14>=j)return A.a(k,14)
i=k[14]
if(15>=j)return A.a(k,15)
p[3]=(g<<24|h<<16|i<<8|k[15])>>>0
for(k=this.c,j=k>32,i=k>64,h=k>96,g=k-32,f=k-64,e=k-96,d=0;c=d+16,c<=s;d=c){q[0]=p[0]
q[1]=p[1]
q[2]=p[2]
q[3]=p[3]
A.a0(q,l)
b=q[0]
q[0]=(b<<24&4278190080^b<<8&16711680^b>>>8&65280^b>>>24&255)>>>0
b=q[1]
q[1]=(b<<24&4278190080^b<<8&16711680^b>>>8&65280^b>>>24&255)>>>0
b=q[2]
q[2]=(b<<24&4278190080^b<<8&16711680^b>>>8&65280^b>>>24&255)>>>0
b=q[3]
q[3]=(b<<24&4278190080^b<<8&16711680^b>>>8&65280^b>>>24&255)>>>0
a=p[0]
a0=p[1]
a1=p[2]
a2=p[3]
a3=a2+1>>>0
if(a3===0&&j){a4=a1+1>>>0
if(a4===0&&i){a5=a0+1>>>0
a6=a5===0&&h?a+1>>>0:a}else{a5=a0
a6=a}}else{a4=a1
a5=a0
a6=a}if(h){a=(B.a.A(B.a.K(a,e),e)|a6&B.a.A(1,e)-1)>>>0
a2=a3
a1=a4
a0=a5}else{if(i){a0=(B.a.A(B.a.K(a0,f),f)|a5&B.a.A(1,f)-1)>>>0
a2=a3
a1=a4}else{if(j){a1=(B.a.A(B.a.K(a1,g),g)|a4&B.a.A(1,g)-1)>>>0
a2=a3}else{a2=(B.a.V(B.a.v(a2,k),k)|a3&B.a.V(1,k)-1)>>>0
a1=a4}a0=a5}a=a6}p[0]=a
p[1]=a0
p[2]=a1
p[3]=a2
b=c5.length
if(!(d<b))return A.a(c5,d)
a7=c5[d]
a8=d+1
if(!(a8<b))return A.a(c5,a8)
a8=c5[a8]
a9=d+2
if(!(a9<b))return A.a(c5,a9)
a9=c5[a9]
b0=d+3
if(!(b0<b))return A.a(c5,b0)
b0=c5[b0]
b1=d+4
if(!(b1<b))return A.a(c5,b1)
b1=c5[b1]
b2=d+5
if(!(b2<b))return A.a(c5,b2)
b2=c5[b2]
b3=d+6
if(!(b3<b))return A.a(c5,b3)
b3=c5[b3]
b4=d+7
if(!(b4<b))return A.a(c5,b4)
b4=c5[b4]
b5=d+8
if(!(b5<b))return A.a(c5,b5)
b5=c5[b5]
b6=d+9
if(!(b6<b))return A.a(c5,b6)
b6=c5[b6]
b7=d+10
if(!(b7<b))return A.a(c5,b7)
b7=c5[b7]
b8=d+11
if(!(b8<b))return A.a(c5,b8)
b8=c5[b8]
b9=d+12
if(!(b9<b))return A.a(c5,b9)
b9=c5[b9]
c0=d+13
if(!(c0<b))return A.a(c5,c0)
c0=c5[c0]
c1=d+14
if(!(c1<b))return A.a(c5,c1)
c1=c5[c1]
c2=d+15
if(!(c2<b))return A.a(c5,c2)
c2=c5[c2]
c3=d>>>2
b=q[0]
m.$flags&2&&A.d(m)
c4=m.length
if(!(c3<c4))return A.a(m,c3)
m[c3]=(b^(a7|a8<<8|a9<<16|b0<<24))>>>0
b0=c3+1
a9=q[1]
if(!(b0<c4))return A.a(m,b0)
m[b0]=(a9^(b1|b2<<8|b3<<16|b4<<24))>>>0
b4=c3+2
b3=q[2]
if(!(b4<c4))return A.a(m,b4)
m[b4]=(b3^(b5|b6<<8|b7<<16|b8<<24))>>>0
b8=c3+3
b7=q[3]
if(!(b8<c4))return A.a(m,b8)
m[b8]=(b7^(b9|c0<<8|c1<<16|c2<<24))>>>0}if(d<s){q[0]=p[0]
q[1]=p[1]
q[2]=p[2]
q[3]=p[3]
A.a0(q,l)
k=q[0]
q[0]=(k<<24&4278190080^k<<8&16711680^k>>>8&65280^k>>>24&255)>>>0
k=q[1]
q[1]=(k<<24&4278190080^k<<8&16711680^k>>>8&65280^k>>>24&255)>>>0
k=q[2]
q[2]=(k<<24&4278190080^k<<8&16711680^k>>>8&65280^k>>>24&255)>>>0
k=q[3]
q[3]=(k<<24&4278190080^k<<8&16711680^k>>>8&65280^k>>>24&255)>>>0
for(k=n.length,j=c5.length,c3=0;d<s;++d,++c3){if(!(c3<k))return A.a(n,c3)
i=n[c3]
if(!(d<j))return A.a(c5,d)
h=c5[d]
if(!(d<s))return A.a(r,d)
r[d]=(i^h)>>>0}}return r}}
A.jv.prototype={}
A.hX.prototype={}
A.hW.prototype={}
A.jz.prototype={
i(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c
t.L.a(a)
s=a.length
r=s+16-(s&15)
q=new Uint8Array(r)
p=new Uint32Array(4)
o=J.r(B.c.gk(this.a),0,null)
n=J.G(B.f.gk(p),0,null)
m=J.r(B.c.gk(q),0,null)
l=A.b1(o)
for(k=0;j=k+16,j<=s;k=j){i=a.length
if(!(k<i))return A.a(a,k)
h=a[k]
g=k+1
if(!(g<i))return A.a(a,g)
g=a[g]
f=k+2
if(!(f<i))return A.a(a,f)
f=a[f]
e=k+3
if(!(e<i))return A.a(a,e)
e=a[e]
if(0>=4)return A.a(p,0)
p[0]=(h^g<<8^f<<16^e<<24)>>>0
e=k+4
if(!(e<i))return A.a(a,e)
e=a[e]
f=k+5
if(!(f<i))return A.a(a,f)
f=a[f]
g=k+6
if(!(g<i))return A.a(a,g)
g=a[g]
h=k+7
if(!(h<i))return A.a(a,h)
h=a[h]
if(1>=4)return A.a(p,1)
p[1]=(e^f<<8^g<<16^h<<24)>>>0
h=k+8
if(!(h<i))return A.a(a,h)
h=a[h]
g=k+9
if(!(g<i))return A.a(a,g)
g=a[g]
f=k+10
if(!(f<i))return A.a(a,f)
f=a[f]
e=k+11
if(!(e<i))return A.a(a,e)
e=a[e]
if(2>=4)return A.a(p,2)
p[2]=(h^g<<8^f<<16^e<<24)>>>0
e=k+12
if(!(e<i))return A.a(a,e)
e=a[e]
f=k+13
if(!(f<i))return A.a(a,f)
f=a[f]
g=k+14
if(!(g<i))return A.a(a,g)
g=a[g]
h=k+15
if(!(h<i))return A.a(a,h)
h=a[h]
if(3>=4)return A.a(p,3)
p[3]=(e^f<<8^g<<16^h<<24)>>>0
h=p[0]
p[0]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
h=p[1]
p[1]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
h=p[2]
p[2]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
h=p[3]
p[3]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
A.a0(p,l)
h=p[0]
p[0]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
h=p[1]
p[1]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
h=p[2]
p[2]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
h=p[3]
p[3]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
d=k>>>2
h=p[0]
m.$flags&2&&A.d(m)
g=m.length
if(!(d<g))return A.a(m,d)
m[d]=h
h=d+1
f=p[1]
if(!(h<g))return A.a(m,h)
m[h]=f
f=d+2
h=p[2]
if(!(f<g))return A.a(m,f)
m[f]=h
h=d+3
f=p[3]
if(!(h<g))return A.a(m,h)
m[h]=f}for(i=a.length,h=n.$flags|0,c=0;g=k+c,g<s;++c){if(!(g<i))return A.a(a,g)
g=a[g]
h&2&&A.d(n)
if(!(c<n.length))return A.a(n,c)
n[c]=g}if(this.b.aB(n,c)){i=p[0]
p[0]=(i<<24&4278190080^i<<8&16711680^i>>>8&65280^i>>>24&255)>>>0
i=p[1]
p[1]=(i<<24&4278190080^i<<8&16711680^i>>>8&65280^i>>>24&255)>>>0
i=p[2]
p[2]=(i<<24&4278190080^i<<8&16711680^i>>>8&65280^i>>>24&255)>>>0
i=p[3]
p[3]=(i<<24&4278190080^i<<8&16711680^i>>>8&65280^i>>>24&255)>>>0
A.a0(p,l)
i=p[0]
p[0]=(i<<24&4278190080^i<<8&16711680^i>>>8&65280^i>>>24&255)>>>0
i=p[1]
p[1]=(i<<24&4278190080^i<<8&16711680^i>>>8&65280^i>>>24&255)>>>0
i=p[2]
p[2]=(i<<24&4278190080^i<<8&16711680^i>>>8&65280^i>>>24&255)>>>0
i=p[3]
p[3]=(i<<24&4278190080^i<<8&16711680^i>>>8&65280^i>>>24&255)>>>0
d=k>>>2
i=p[0]
m.$flags&2&&A.d(m)
h=m.length
if(!(d<h))return A.a(m,d)
m[d]=i
i=d+1
g=p[1]
if(!(i<h))return A.a(m,i)
m[i]=g
g=d+2
i=p[2]
if(!(g<h))return A.a(m,g)
m[g]=i
i=d+3
g=p[3]
if(!(i<h))return A.a(m,i)
m[i]=g
k=j
c=0}if(c!==0)throw A.e(A.p("Invalid input size"))
if(k===r)return q
else return B.c.D(q,0,k)}}
A.jy.prototype={
i(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
t.L.a(a)
s=a.length
r=new Uint8Array(s)
q=new Uint32Array(4)
p=J.r(B.c.gk(this.a),0,null)
o=J.r(B.c.gk(r),0,null)
n=A.f3(p)
if((s&15)!==0)throw A.e(A.p("Invalid input size"))
for(m=0;l=m+16,l<=s;m=l){k=a.length
if(!(m<k))return A.a(a,m)
j=a[m]
i=m+1
if(!(i<k))return A.a(a,i)
i=a[i]
h=m+2
if(!(h<k))return A.a(a,h)
h=a[h]
g=m+3
if(!(g<k))return A.a(a,g)
g=a[g]
if(0>=4)return A.a(q,0)
q[0]=(j^i<<8^h<<16^g<<24)>>>0
g=m+4
if(!(g<k))return A.a(a,g)
g=a[g]
h=m+5
if(!(h<k))return A.a(a,h)
h=a[h]
i=m+6
if(!(i<k))return A.a(a,i)
i=a[i]
j=m+7
if(!(j<k))return A.a(a,j)
j=a[j]
if(1>=4)return A.a(q,1)
q[1]=(g^h<<8^i<<16^j<<24)>>>0
j=m+8
if(!(j<k))return A.a(a,j)
j=a[j]
i=m+9
if(!(i<k))return A.a(a,i)
i=a[i]
h=m+10
if(!(h<k))return A.a(a,h)
h=a[h]
g=m+11
if(!(g<k))return A.a(a,g)
g=a[g]
if(2>=4)return A.a(q,2)
q[2]=(j^i<<8^h<<16^g<<24)>>>0
g=m+12
if(!(g<k))return A.a(a,g)
g=a[g]
h=m+13
if(!(h<k))return A.a(a,h)
h=a[h]
i=m+14
if(!(i<k))return A.a(a,i)
i=a[i]
j=m+15
if(!(j<k))return A.a(a,j)
j=a[j]
if(3>=4)return A.a(q,3)
q[3]=(g^h<<8^i<<16^j<<24)>>>0
j=q[0]
q[0]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=q[1]
q[1]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=q[2]
q[2]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=q[3]
q[3]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
A.dr(q,n)
j=q[0]
q[0]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=q[1]
q[1]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=q[2]
q[2]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=q[3]
q[3]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
f=m>>>2
j=q[0]
o.$flags&2&&A.d(o)
i=o.length
if(!(f<i))return A.a(o,f)
o[f]=j
j=f+1
h=q[1]
if(!(j<i))return A.a(o,j)
o[j]=h
h=f+2
j=q[2]
if(!(h<i))return A.a(o,h)
o[h]=j
j=f+3
h=q[3]
if(!(j<i))return A.a(o,j)
o[j]=h}return this.b.b6(r)}}
A.jx.prototype={}
A.jA.prototype={
gdd(){var s,r=this,q=r.z
if(q===$){s=J.r(B.c.gk(r.b),0,null)
r.z!==$&&A.b8()
r.z=s
q=s}return q},
gaS(){var s,r=this,q=r.Q
if(q===$){s=J.G(B.f.gk(r.f),0,null)
r.Q!==$&&A.b8()
r.Q=s
q=s}return q},
gav(){var s,r=this,q=r.at
if(q===$){s=J.G(B.f.gk(r.r),0,null)
r.at!==$&&A.b8()
r.at=s
q=s}return q},
ga5(a){var s,r=this,q=r.ax
if(q===$){s=J.G(B.f.gk(r.w),0,null)
r.ax!==$&&A.b8()
r.ax=s
q=s}return q},
gb3(){var s,r=this,q=r.ay
if(q===$){s=J.G(B.f.gk(r.x),0,null)
r.ay!==$&&A.b8()
r.ay=s
q=s}return q},
gaE(){var s,r=this,q=r.ch
if(q===$){q=r.as
if(q===$){s=J.r(B.c.gk(r.c),0,null)
r.as!==$&&A.b8()
r.as=s
q=s}s=A.b1(q)
r.ch!==$&&A.b8()
r.ch=s
q=s}return q},
d9(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.y,c=e.gaE()
A.a0(d,c)
s=d[0]
d.$flags&2&&A.d(d)
d[0]=(s<<24&4278190080^s<<8&16711680^s>>>8&65280^s>>>24&255)>>>0
s=d[1]
d[1]=(s<<24&4278190080^s<<8&16711680^s>>>8&65280^s>>>24&255)>>>0
s=d[2]
d[2]=(s<<24&4278190080^s<<8&16711680^s>>>8&65280^s>>>24&255)>>>0
s=d[3]
d[3]=(s<<24&4278190080^s<<8&16711680^s>>>8&65280^s>>>24&255)>>>0
for(r=4;r<512;r+=4){q=d[r-4]
d[r]=(q>>>1&2139062143|(q&65793)<<15|0)>>>0
p=d[r-3]
s=r+1
if(!(s<512))return A.a(d,s)
d[s]=(q>>>17&128|p>>>1&2139062143|(p&65793)<<15)>>>0
q=d[r-2]
s=r+2
if(!(s<512))return A.a(d,s)
d[s]=(p>>>17&128|q>>>1&2139062143|(q&65793)<<15)>>>0
p=d[r-1]
s=r+3
if(!(s<512))return A.a(d,s)
d[s]=(q>>>17&128|p>>>1&2139062143|(p&65793)<<15)>>>0
d[r]=(d[r]^-(p>>>17>>>7&1)&225)>>>0}s=e.b
o=s.length
if(o===12){s=e.x
o=e.gdd()
n=o.length
if(0>=n)return A.a(o,0)
m=o[0]
s.$flags&2&&A.d(s)
s[0]=m
if(1>=n)return A.a(o,1)
s[1]=o[1]
if(2>=n)return A.a(o,2)
s[2]=o[2]
s[3]=16777216}else{for(n=e.x,m=n.$flags|0,r=0;l=r+4,k=e.gdd(),j=k.length,l<j;r=l){i=n[0]
if(!(r<j))return A.a(k,r)
h=k[r]
m&2&&A.d(n)
n[0]=(i^h)>>>0
h=n[1]
i=r+1
if(!(i<j))return A.a(k,i)
n[1]=(h^k[i])>>>0
i=n[2]
h=r+2
if(!(h<j))return A.a(k,h)
n[2]=(i^k[h])>>>0
h=n[3]
i=r+3
if(!(i<j))return A.a(k,i)
n[3]=(h^k[i])>>>0
A.bq(n,d)}r=r<<2>>>0
for(g=0;k=r+g,k<o;++g){j=e.gb3()
if(!(g<j.length))return A.a(j,g)
i=j[g]
k=s[k]
j.$flags&2&&A.d(j)
j[g]=i^k}if(g>0)A.bq(n,d)
s=n[0]
m&2&&A.d(n)
n[0]=(s^0)>>>0
n[1]=(n[1]^0)>>>0
s=o>>>29
n[2]=(n[2]^s<<24&4278190080^s<<8&16711680^s>>>8&65280^s>>>24&255)>>>0
o=o<<3
n[3]=(n[3]^o<<24&4278190080^o<<8&16711680^o>>>8&65280^o>>>24&255)>>>0
A.bq(n,d)}s=e.w
o=e.x
n=o[0]
s.$flags&2&&A.d(s)
s[0]=n
s[1]=o[1]
s[2]=o[2]
s[3]=o[3]
o=s[0]
s[0]=(o<<24&4278190080^o<<8&16711680^o>>>8&65280^o>>>24&255)>>>0
o=s[1]
s[1]=(o<<24&4278190080^o<<8&16711680^o>>>8&65280^o>>>24&255)>>>0
o=s[2]
s[2]=(o<<24&4278190080^o<<8&16711680^o>>>8&65280^o>>>24&255)>>>0
o=s[3]
s[3]=(o<<24&4278190080^o<<8&16711680^o>>>8&65280^o>>>24&255)>>>0
A.a0(s,c)
c=s[0]
s[0]=(c<<24&4278190080^c<<8&16711680^c>>>8&65280^c>>>24&255)>>>0
c=s[1]
s[1]=(c<<24&4278190080^c<<8&16711680^c>>>8&65280^c>>>24&255)>>>0
c=s[2]
s[2]=(c<<24&4278190080^c<<8&16711680^c>>>8&65280^c>>>24&255)>>>0
c=s[3]
s[3]=(c<<24&4278190080^c<<8&16711680^c>>>8&65280^c>>>24&255)>>>0
c=e.d
if(c!=null){s=c.length
e.e=s
f=J.r(B.c.gk(c),0,null)
for(o=f.length,n=e.f,m=n.$flags|0,r=0;l=r+4,l<=o;r=l){k=n[0]
if(!(r<o))return A.a(f,r)
j=f[r]
m&2&&A.d(n)
n[0]=(k^j)>>>0
j=n[1]
k=r+1
if(!(k<o))return A.a(f,k)
n[1]=(j^f[k])>>>0
k=n[2]
j=r+2
if(!(j<o))return A.a(f,j)
n[2]=(k^f[j])>>>0
j=n[3]
k=r+3
if(!(k<o))return A.a(f,k)
n[3]=(j^f[k])>>>0
A.bq(n,d)}r=r<<2>>>0
for(g=0;o=r+g,o<e.e;++g){m=e.gaS()
if(!(g<m.length))return A.a(m,g)
k=m[g]
if(!(o<s))return A.a(c,o)
o=c[o]
m.$flags&2&&A.d(m)
m[g]=k^o}if(g>0)A.bq(n,d)}},
c2(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this
t.L.a(a6)
s=a6.length
r=a5.a
q=s+r
p=new Uint8Array(q)
o=J.r(B.c.gk(p),0,null)
for(n=a5.r,m=a5.x,l=n.$flags|0,k=a5.f,j=k.$flags|0,i=a5.y,h=0;g=h+16,g<=s;h=g){f=a5.gb3()
if(15>=f.length)return A.a(f,15)
e=f[15]
f.$flags&2&&A.d(f)
f[15]=e+1&255
if(f[15]===0){f[14]=f[14]+1&255
if(f[14]===0){f[13]=f[13]+1&255
if(f[13]===0)f[12]=f[12]+1&255}}f=m[0]
l&2&&A.d(n)
n[0]=f
n[1]=m[1]
n[2]=m[2]
n[3]=m[3]
f=a5.gaE()
e=n[0]
n[0]=(e<<24&4278190080^e<<8&16711680^e>>>8&65280^e>>>24&255)>>>0
e=n[1]
n[1]=(e<<24&4278190080^e<<8&16711680^e>>>8&65280^e>>>24&255)>>>0
e=n[2]
n[2]=(e<<24&4278190080^e<<8&16711680^e>>>8&65280^e>>>24&255)>>>0
e=n[3]
n[3]=(e<<24&4278190080^e<<8&16711680^e>>>8&65280^e>>>24&255)>>>0
A.a0(n,f)
f=n[0]
n[0]=(f<<24&4278190080^f<<8&16711680^f>>>8&65280^f>>>24&255)>>>0
f=n[1]
n[1]=(f<<24&4278190080^f<<8&16711680^f>>>8&65280^f>>>24&255)>>>0
f=n[2]
n[2]=(f<<24&4278190080^f<<8&16711680^f>>>8&65280^f>>>24&255)>>>0
f=n[3]
n[3]=(f<<24&4278190080^f<<8&16711680^f>>>8&65280^f>>>24&255)>>>0
f=n[0]
e=a6.length
if(!(h<e))return A.a(a6,h)
d=a6[h]
c=h+1
if(!(c<e))return A.a(a6,c)
c=a6[c]
b=h+2
if(!(b<e))return A.a(a6,b)
b=a6[b]
a=h+3
if(!(a<e))return A.a(a6,a)
a0=(f^d^c<<8^b<<16^a6[a]<<24)>>>0
a=n[1]
b=h+4
if(!(b<e))return A.a(a6,b)
b=a6[b]
c=h+5
if(!(c<e))return A.a(a6,c)
c=a6[c]
d=h+6
if(!(d<e))return A.a(a6,d)
d=a6[d]
f=h+7
if(!(f<e))return A.a(a6,f)
a1=(a^b^c<<8^d<<16^a6[f]<<24)>>>0
f=n[2]
d=h+8
if(!(d<e))return A.a(a6,d)
d=a6[d]
c=h+9
if(!(c<e))return A.a(a6,c)
c=a6[c]
b=h+10
if(!(b<e))return A.a(a6,b)
b=a6[b]
a=h+11
if(!(a<e))return A.a(a6,a)
a2=(f^d^c<<8^b<<16^a6[a]<<24)>>>0
a=n[3]
b=h+12
if(!(b<e))return A.a(a6,b)
b=a6[b]
c=h+13
if(!(c<e))return A.a(a6,c)
c=a6[c]
d=h+14
if(!(d<e))return A.a(a6,d)
d=a6[d]
f=h+15
if(!(f<e))return A.a(a6,f)
a3=(a^b^c<<8^d<<16^a6[f]<<24)>>>0
f=k[0]
j&2&&A.d(k)
k[0]=(f^a0)>>>0
k[1]=(k[1]^a1)>>>0
k[2]=(k[2]^a2)>>>0
k[3]=(k[3]^a3)>>>0
A.bq(k,i)
a4=h>>>2
o.$flags&2&&A.d(o)
f=o.length
if(!(a4<f))return A.a(o,a4)
o[a4]=a0
d=a4+1
if(!(d<f))return A.a(o,d)
o[d]=a1
d=a4+2
if(!(d<f))return A.a(o,d)
o[d]=a2
d=a4+3
if(!(d<f))return A.a(o,d)
o[d]=a3}if(h<s){f=a5.gb3()
if(15>=f.length)return A.a(f,15)
e=f[15]
f.$flags&2&&A.d(f)
f[15]=e+1&255
if(f[15]===0){f[14]=f[14]+1&255
if(f[14]===0){f[13]=f[13]+1&255
if(f[13]===0)f[12]=f[12]+1&255}}f=m[0]
l&2&&A.d(n)
n[0]=f
n[1]=m[1]
n[2]=m[2]
n[3]=m[3]
m=a5.gaE()
f=n[0]
n[0]=(f<<24&4278190080^f<<8&16711680^f>>>8&65280^f>>>24&255)>>>0
f=n[1]
n[1]=(f<<24&4278190080^f<<8&16711680^f>>>8&65280^f>>>24&255)>>>0
f=n[2]
n[2]=(f<<24&4278190080^f<<8&16711680^f>>>8&65280^f>>>24&255)>>>0
f=n[3]
n[3]=(f<<24&4278190080^f<<8&16711680^f>>>8&65280^f>>>24&255)>>>0
A.a0(n,m)
m=n[0]
n[0]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=n[1]
n[1]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=n[2]
n[2]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
m=n[3]
n[3]=(m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
for(a4=0;n=h+a4,n<s;++a4){m=a5.gav()
if(!(a4<m.length))return A.a(m,a4)
m=m[a4]
if(!(n<a6.length))return A.a(a6,n)
l=a6[n]
if(!(n<q))return A.a(p,n)
p[n]=(m^l)>>>0
l=a5.gaS()
if(!(a4<l.length))return A.a(l,a4)
m=l[a4]
if(!(n<q))return A.a(p,n)
n=p[n]
l.$flags&2&&A.d(l)
l[a4]=m^n}A.bq(k,i)}n=a5.e
m=k[0]
l=n>>>29
j&2&&A.d(k)
k[0]=(m^l<<24&4278190080^l<<8&16711680^l>>>8&65280^l>>>24&255)>>>0
n=n<<3
k[1]=(k[1]^n<<24&4278190080^n<<8&16711680^n>>>8&65280^n>>>24&255)>>>0
n=s>>>29
k[2]=(k[2]^n<<24&4278190080^n<<8&16711680^n>>>8&65280^n>>>24&255)>>>0
n=s<<3
k[3]=(k[3]^n<<24&4278190080^n<<8&16711680^n>>>8&65280^n>>>24&255)>>>0
A.bq(k,i)
for(a4=0;a4<r;++a4){n=a5.gaS()
if(!(a4<n.length))return A.a(n,a4)
m=n[a4]
l=a5.ga5(0)
if(!(a4<l.length))return A.a(l,a4)
l=l[a4]
n.$flags&2&&A.d(n)
n[a4]=m^l
l=s+a4
n=n[a4]
if(!(l<q))return A.a(p,l)
p[l]=n}return p},
c1(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this
t.L.a(a5)
s=a4.a
r=a5.length-s
if(r<0)throw A.e(A.p("Invalid message size"))
q=new Uint8Array(r)
p=J.r(B.c.gk(q),0,null)
for(o=a4.r,n=a4.x,m=o.$flags|0,l=a4.f,k=l.$flags|0,j=a4.y,i=0;h=i+16,h<=r;i=h){g=a4.gb3()
if(15>=g.length)return A.a(g,15)
f=g[15]
g.$flags&2&&A.d(g)
g[15]=f+1&255
if(g[15]===0){g[14]=g[14]+1&255
if(g[14]===0){g[13]=g[13]+1&255
if(g[13]===0)g[12]=g[12]+1&255}}g=n[0]
m&2&&A.d(o)
o[0]=g
o[1]=n[1]
o[2]=n[2]
o[3]=n[3]
g=a4.gaE()
f=o[0]
o[0]=(f<<24&4278190080^f<<8&16711680^f>>>8&65280^f>>>24&255)>>>0
f=o[1]
o[1]=(f<<24&4278190080^f<<8&16711680^f>>>8&65280^f>>>24&255)>>>0
f=o[2]
o[2]=(f<<24&4278190080^f<<8&16711680^f>>>8&65280^f>>>24&255)>>>0
f=o[3]
o[3]=(f<<24&4278190080^f<<8&16711680^f>>>8&65280^f>>>24&255)>>>0
A.a0(o,g)
g=o[0]
o[0]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[1]
o[1]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[2]
o[2]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[3]
o[3]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=a5.length
if(!(i<g))return A.a(a5,i)
f=a5[i]
e=i+1
if(!(e<g))return A.a(a5,e)
e=a5[e]
d=i+2
if(!(d<g))return A.a(a5,d)
d=a5[d]
c=i+3
if(!(c<g))return A.a(a5,c)
b=f^e<<8^d<<16^a5[c]<<24
c=i+4
if(!(c<g))return A.a(a5,c)
c=a5[c]
d=i+5
if(!(d<g))return A.a(a5,d)
d=a5[d]
e=i+6
if(!(e<g))return A.a(a5,e)
e=a5[e]
f=i+7
if(!(f<g))return A.a(a5,f)
a=c^d<<8^e<<16^a5[f]<<24
f=i+8
if(!(f<g))return A.a(a5,f)
f=a5[f]
e=i+9
if(!(e<g))return A.a(a5,e)
e=a5[e]
d=i+10
if(!(d<g))return A.a(a5,d)
d=a5[d]
c=i+11
if(!(c<g))return A.a(a5,c)
a0=f^e<<8^d<<16^a5[c]<<24
c=i+12
if(!(c<g))return A.a(a5,c)
c=a5[c]
d=i+13
if(!(d<g))return A.a(a5,d)
d=a5[d]
e=i+14
if(!(e<g))return A.a(a5,e)
e=a5[e]
f=i+15
if(!(f<g))return A.a(a5,f)
a1=c^d<<8^e<<16^a5[f]<<24
f=l[0]
k&2&&A.d(l)
l[0]=(f^b)>>>0
l[1]=(l[1]^a)>>>0
l[2]=(l[2]^a0)>>>0
l[3]=(l[3]^a1)>>>0
A.bq(l,j)
a2=i>>>2
f=o[0]
p.$flags&2&&A.d(p)
e=p.length
if(!(a2<e))return A.a(p,a2)
p[a2]=(f^b)>>>0
f=a2+1
d=o[1]
if(!(f<e))return A.a(p,f)
p[f]=(d^a)>>>0
d=a2+2
f=o[2]
if(!(d<e))return A.a(p,d)
p[d]=(f^a0)>>>0
f=a2+3
d=o[3]
if(!(f<e))return A.a(p,f)
p[f]=(d^a1)>>>0}if(i<r){g=a4.gb3()
if(15>=g.length)return A.a(g,15)
f=g[15]
g.$flags&2&&A.d(g)
g[15]=f+1&255
if(g[15]===0){g[14]=g[14]+1&255
if(g[14]===0){g[13]=g[13]+1&255
if(g[13]===0)g[12]=g[12]+1&255}}g=n[0]
m&2&&A.d(o)
o[0]=g
o[1]=n[1]
o[2]=n[2]
o[3]=n[3]
n=a4.gaE()
g=o[0]
o[0]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[1]
o[1]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[2]
o[2]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[3]
o[3]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
A.a0(o,n)
n=o[0]
o[0]=(n<<24&4278190080^n<<8&16711680^n>>>8&65280^n>>>24&255)>>>0
n=o[1]
o[1]=(n<<24&4278190080^n<<8&16711680^n>>>8&65280^n>>>24&255)>>>0
n=o[2]
o[2]=(n<<24&4278190080^n<<8&16711680^n>>>8&65280^n>>>24&255)>>>0
n=o[3]
o[3]=(n<<24&4278190080^n<<8&16711680^n>>>8&65280^n>>>24&255)>>>0
for(a2=0;o=i+a2,o<r;++a2){n=a4.gav()
if(!(a2<n.length))return A.a(n,a2)
n=n[a2]
if(!(o<a5.length))return A.a(a5,o)
m=a5[o]
if(!(o<r))return A.a(q,o)
q[o]=(n^m)>>>0
m=a4.gaS()
if(!(a2<m.length))return A.a(m,a2)
n=m[a2]
if(!(o<a5.length))return A.a(a5,o)
o=a5[o]
m.$flags&2&&A.d(m)
m[a2]=(n^o)>>>0}A.bq(l,j)}o=a4.e
n=l[0]
m=o>>>29
k&2&&A.d(l)
l[0]=(n^m<<24&4278190080^m<<8&16711680^m>>>8&65280^m>>>24&255)>>>0
o=o<<3
l[1]=(l[1]^o<<24&4278190080^o<<8&16711680^o>>>8&65280^o>>>24&255)>>>0
o=r>>>29
l[2]=(l[2]^o<<24&4278190080^o<<8&16711680^o>>>8&65280^o>>>24&255)>>>0
o=r<<3
l[3]=(l[3]^o<<24&4278190080^o<<8&16711680^o>>>8&65280^o>>>24&255)>>>0
A.bq(l,j)
for(a2=0;a2<s;++a2){o=a4.gaS()
if(!(a2<o.length))return A.a(o,a2)
n=o[a2]
m=a4.ga5(0)
if(!(a2<m.length))return A.a(m,a2)
m=m[a2]
o.$flags&2&&A.d(o)
o[a2]=n^m}for(a2=0,a3=!0;a2<s;++a2){o=a4.gaS()
if(!(a2<o.length))return A.a(o,a2)
o=o[a2]
n=r+a2
if(!(n<a5.length))return A.a(a5,n)
if(o!==a5[n])a3=!1}if(!a3)throw A.e(A.p("Message authentication check failed"))
return q}}
A.jC.prototype={
i(a){var s,r=this
t.L.a(a)
s=A.nk(r.a,r.b,r.d,r.c)
s.d9()
return s.c2(a)}}
A.jB.prototype={
i(a){var s,r=this
t.L.a(a)
s=A.nk(r.a,r.b,r.d,r.c)
s.d9()
return s.c1(a)}}
A.f6.prototype={}
A.i_.prototype={}
A.hY.prototype={}
A.hZ.prototype={}
A.jF.prototype={
i(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
t.L.a(a3)
s=a3.length
r=s+16-(s&15)
q=new Uint8Array(r)
p=new Uint32Array(8)
o=new Uint32Array(4)
n=this.b
m=J.r(B.c.gk(n),0,null)
l=J.r(B.c.gk(this.a),0,null)
k=J.G(B.f.gk(p),0,null)
j=J.G(B.f.gk(o),0,null)
i=J.r(B.c.gk(q),0,null)
h=A.b1(l)
g=m.length
if(0>=g)return A.a(m,0)
o[0]=m[0]
if(1>=g)return A.a(m,1)
o[1]=m[1]
if(2>=g)return A.a(m,2)
o[2]=m[2]
if(3>=g)return A.a(m,3)
o[3]=m[3]
if(n.length===32){if(4>=g)return A.a(m,4)
p[0]=m[4]
if(5>=g)return A.a(m,5)
p[1]=m[5]
if(6>=g)return A.a(m,6)
p[2]=m[6]
if(7>=g)return A.a(m,7)
p[3]=m[7]}for(f=0;e=f+16,e<=s;f=e){n=a3.length
if(!(f<n))return A.a(a3,f)
g=a3[f]
d=f+1
if(!(d<n))return A.a(a3,d)
d=a3[d]
c=f+2
if(!(c<n))return A.a(a3,c)
c=a3[c]
b=f+3
if(!(b<n))return A.a(a3,b)
b=a3[b]
if(4>=8)return A.a(p,4)
p[4]=(g^d<<8^c<<16^b<<24)>>>0
b=f+4
if(!(b<n))return A.a(a3,b)
b=a3[b]
c=f+5
if(!(c<n))return A.a(a3,c)
c=a3[c]
d=f+6
if(!(d<n))return A.a(a3,d)
d=a3[d]
g=f+7
if(!(g<n))return A.a(a3,g)
g=a3[g]
if(5>=8)return A.a(p,5)
p[5]=(b^c<<8^d<<16^g<<24)>>>0
g=f+8
if(!(g<n))return A.a(a3,g)
g=a3[g]
d=f+9
if(!(d<n))return A.a(a3,d)
d=a3[d]
c=f+10
if(!(c<n))return A.a(a3,c)
c=a3[c]
b=f+11
if(!(b<n))return A.a(a3,b)
b=a3[b]
if(6>=8)return A.a(p,6)
p[6]=(g^d<<8^c<<16^b<<24)>>>0
b=f+12
if(!(b<n))return A.a(a3,b)
b=a3[b]
c=f+13
if(!(c<n))return A.a(a3,c)
c=a3[c]
d=f+14
if(!(d<n))return A.a(a3,d)
d=a3[d]
g=f+15
if(!(g<n))return A.a(a3,g)
g=a3[g]
if(7>=8)return A.a(p,7)
p[7]=(b^c<<8^d<<16^g<<24)>>>0
g=o[0]
d=p[4]
if(0>=4)return A.a(o,0)
o[0]=(g^d)>>>0
d=o[1]
g=p[5]
if(1>=4)return A.a(o,1)
o[1]=(d^g)>>>0
g=o[2]
d=p[6]
if(2>=4)return A.a(o,2)
o[2]=(g^d)>>>0
d=o[3]
g=p[7]
if(3>=4)return A.a(o,3)
o[3]=(d^g)>>>0
g=o[0]
o[0]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[1]
o[1]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[2]
o[2]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[3]
o[3]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
A.a0(o,h)
g=o[0]
o[0]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[1]
o[1]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[2]
o[2]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[3]
o[3]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
o[0]=(o[0]^p[0])>>>0
o[1]=(o[1]^p[1])>>>0
o[2]=(o[2]^p[2])>>>0
o[3]=(o[3]^p[3])>>>0
p[0]=p[4]
p[1]=p[5]
p[2]=p[6]
p[3]=p[7]
a=f>>>2
g=o[0]
i.$flags&2&&A.d(i)
d=i.length
if(!(a<d))return A.a(i,a)
i[a]=g
g=a+1
c=o[1]
if(!(g<d))return A.a(i,g)
i[g]=c
c=a+2
g=o[2]
if(!(c<d))return A.a(i,c)
i[c]=g
g=a+3
c=o[3]
if(!(g<d))return A.a(i,g)
i[g]=c}for(n=a3.length,g=k.$flags|0,d=j.length,c=j.$flags|0,a0=0;b=f+a0,b<s;++a0){a1=a0+16
if(!(b<n))return A.a(a3,b)
a2=a3[b]
g&2&&A.d(k)
if(!(a1<k.length))return A.a(k,a1)
k[a1]=a2
if(!(a0<d))return A.a(j,a0)
a2=j[a0]
b=a3[b]
c&2&&A.d(j)
j[a0]=(a2^b)>>>0}if(this.c.aB(k,a0+16)){for(n=k.length,g=j.$flags|0;a0<16;++a0){if(!(a0<d))return A.a(j,a0)
c=j[a0]
b=a0+16
if(!(b<n))return A.a(k,b)
b=k[b]
g&2&&A.d(j)
j[a0]=c^b}n=o[0]
o[0]=(n<<24&4278190080^n<<8&16711680^n>>>8&65280^n>>>24&255)>>>0
n=o[1]
o[1]=(n<<24&4278190080^n<<8&16711680^n>>>8&65280^n>>>24&255)>>>0
n=o[2]
o[2]=(n<<24&4278190080^n<<8&16711680^n>>>8&65280^n>>>24&255)>>>0
n=o[3]
o[3]=(n<<24&4278190080^n<<8&16711680^n>>>8&65280^n>>>24&255)>>>0
A.a0(o,h)
n=o[0]
o[0]=(n<<24&4278190080^n<<8&16711680^n>>>8&65280^n>>>24&255)>>>0
n=o[1]
o[1]=(n<<24&4278190080^n<<8&16711680^n>>>8&65280^n>>>24&255)>>>0
n=o[2]
o[2]=(n<<24&4278190080^n<<8&16711680^n>>>8&65280^n>>>24&255)>>>0
n=o[3]
o[3]=(n<<24&4278190080^n<<8&16711680^n>>>8&65280^n>>>24&255)>>>0
a=f>>>2
n=o[0]
g=p[0]
i.$flags&2&&A.d(i)
d=i.length
if(!(a<d))return A.a(i,a)
i[a]=(n^g)>>>0
g=a+1
n=o[1]
c=p[1]
if(!(g<d))return A.a(i,g)
i[g]=(n^c)>>>0
c=a+2
n=o[2]
g=p[2]
if(!(c<d))return A.a(i,c)
i[c]=(n^g)>>>0
g=a+3
n=o[3]
p=p[3]
if(!(g<d))return A.a(i,g)
i[g]=(n^p)>>>0
f=e
a0=0}if(a0!==0)throw A.e(A.p("Invalid input size"))
if(f===r)return q
else return B.c.D(q,0,f)}}
A.jE.prototype={
i(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
t.L.a(a)
s=a.length
r=new Uint8Array(s)
q=new Uint32Array(8)
p=new Uint32Array(4)
o=this.b
n=J.r(B.c.gk(o),0,null)
m=J.r(B.c.gk(this.a),0,null)
l=J.r(B.c.gk(r),0,null)
k=A.f3(m)
if((s&15)!==0)throw A.e(A.p("Invalid input size"))
j=n.length
if(0>=j)return A.a(n,0)
q[0]=n[0]
if(1>=j)return A.a(n,1)
q[1]=n[1]
if(2>=j)return A.a(n,2)
q[2]=n[2]
if(3>=j)return A.a(n,3)
q[3]=n[3]
if(o.length===32){if(4>=j)return A.a(n,4)
p[0]=n[4]
if(5>=j)return A.a(n,5)
p[1]=n[5]
if(6>=j)return A.a(n,6)
p[2]=n[6]
if(7>=j)return A.a(n,7)
p[3]=n[7]}for(i=0;h=i+16,h<=s;i=h){o=a.length
if(!(i<o))return A.a(a,i)
j=a[i]
g=i+1
if(!(g<o))return A.a(a,g)
g=a[g]
f=i+2
if(!(f<o))return A.a(a,f)
f=a[f]
e=i+3
if(!(e<o))return A.a(a,e)
e=a[e]
if(4>=8)return A.a(q,4)
q[4]=(j^g<<8^f<<16^e<<24)>>>0
e=i+4
if(!(e<o))return A.a(a,e)
e=a[e]
f=i+5
if(!(f<o))return A.a(a,f)
f=a[f]
g=i+6
if(!(g<o))return A.a(a,g)
g=a[g]
j=i+7
if(!(j<o))return A.a(a,j)
j=a[j]
if(5>=8)return A.a(q,5)
q[5]=(e^f<<8^g<<16^j<<24)>>>0
j=i+8
if(!(j<o))return A.a(a,j)
j=a[j]
g=i+9
if(!(g<o))return A.a(a,g)
g=a[g]
f=i+10
if(!(f<o))return A.a(a,f)
f=a[f]
e=i+11
if(!(e<o))return A.a(a,e)
e=a[e]
if(6>=8)return A.a(q,6)
q[6]=(j^g<<8^f<<16^e<<24)>>>0
e=i+12
if(!(e<o))return A.a(a,e)
e=a[e]
f=i+13
if(!(f<o))return A.a(a,f)
f=a[f]
g=i+14
if(!(g<o))return A.a(a,g)
g=a[g]
j=i+15
if(!(j<o))return A.a(a,j)
j=a[j]
if(7>=8)return A.a(q,7)
q[7]=(e^f<<8^g<<16^j<<24)>>>0
j=p[0]
g=q[4]
if(0>=4)return A.a(p,0)
p[0]=(j^g)>>>0
g=p[1]
j=q[5]
if(1>=4)return A.a(p,1)
p[1]=(g^j)>>>0
j=p[2]
g=q[6]
if(2>=4)return A.a(p,2)
p[2]=(j^g)>>>0
g=p[3]
j=q[7]
if(3>=4)return A.a(p,3)
p[3]=(g^j)>>>0
j=p[0]
p[0]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[1]
p[1]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[2]
p[2]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[3]
p[3]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
A.dr(p,k)
j=p[0]
p[0]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[1]
p[1]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[2]
p[2]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[3]
p[3]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
p[0]=(p[0]^q[0])>>>0
p[1]=(p[1]^q[1])>>>0
p[2]=(p[2]^q[2])>>>0
p[3]=(p[3]^q[3])>>>0
q[0]=q[4]
q[1]=q[5]
q[2]=q[6]
q[3]=q[7]
d=i>>>2
j=p[0]
l.$flags&2&&A.d(l)
g=l.length
if(!(d<g))return A.a(l,d)
l[d]=j
j=d+1
f=p[1]
if(!(j<g))return A.a(l,j)
l[j]=f
f=d+2
j=p[2]
if(!(f<g))return A.a(l,f)
l[f]=j
j=d+3
f=p[3]
if(!(j<g))return A.a(l,j)
l[j]=f}return this.c.b6(r)}}
A.jD.prototype={}
A.i2.prototype={}
A.i0.prototype={}
A.i1.prototype={}
A.f7.prototype={
i(a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
t.L.a(a0)
s=a0.length
r=new Uint8Array(s)
q=new Uint32Array(4)
p=new Uint32Array(4)
o=J.r(B.c.gk(this.c),0,null)
n=J.r(B.c.gk(this.b),0,null)
m=J.G(B.f.gk(q),0,null)
l=J.G(B.f.gk(p),0,null)
k=A.b1(n)
j=o.length
if(0>=j)return A.a(o,0)
q[0]=o[0]
if(1>=j)return A.a(o,1)
q[1]=o[1]
if(2>=j)return A.a(o,2)
q[2]=o[2]
if(3>=j)return A.a(o,3)
q[3]=o[3]
i=this.d
for(j=l.length,h=m.length,g=m.$flags|0,f=i,e=0;e<s;++e,++f){if(f===i){d=q[0]
if(0>=4)return A.a(p,0)
p[0]=d
d=q[1]
if(1>=4)return A.a(p,1)
p[1]=d
d=q[2]
if(2>=4)return A.a(p,2)
p[2]=d
d=q[3]
if(3>=4)return A.a(p,3)
p[3]=d
d=p[0]
p[0]=(d<<24&4278190080^d<<8&16711680^d>>>8&65280^d>>>24&255)>>>0
d=p[1]
p[1]=(d<<24&4278190080^d<<8&16711680^d>>>8&65280^d>>>24&255)>>>0
d=p[2]
p[2]=(d<<24&4278190080^d<<8&16711680^d>>>8&65280^d>>>24&255)>>>0
d=p[3]
p[3]=(d<<24&4278190080^d<<8&16711680^d>>>8&65280^d>>>24&255)>>>0
A.a0(p,k)
d=p[0]
p[0]=(d<<24&4278190080^d<<8&16711680^d>>>8&65280^d>>>24&255)>>>0
d=p[1]
p[1]=(d<<24&4278190080^d<<8&16711680^d>>>8&65280^d>>>24&255)>>>0
d=p[2]
p[2]=(d<<24&4278190080^d<<8&16711680^d>>>8&65280^d>>>24&255)>>>0
d=p[3]
p[3]=(d<<24&4278190080^d<<8&16711680^d>>>8&65280^d>>>24&255)>>>0
for(c=i;c<16;++c){d=c-i
if(!(c<h))return A.a(m,c)
b=m[c]
g&2&&A.d(m)
if(!(d>=0&&d<h))return A.a(m,d)
m[d]=b}for(d=m.$flags|0,c=0;c<i;++c){b=c+16-i
if(!(c<j))return A.a(l,c)
a=l[c]
d&2&&A.d(m)
if(!(b>=0&&b<h))return A.a(m,b)
m[b]=a}f=0}if(!(f<j))return A.a(l,f)
d=l[f]
if(!(e<a0.length))return A.a(a0,e)
b=a0[e]
if(!(e<s))return A.a(r,e)
r[e]=(d^b)>>>0}return r}}
A.jG.prototype={}
A.i4.prototype={}
A.i3.prototype={}
A.jJ.prototype={
i(a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6
t.L.a(a7)
s=a7.length
r=s+16-(s&15)
q=new Uint8Array(r)
p=new Uint32Array(4)
o=J.r(B.c.gk(this.b),0,null)
n=J.r(B.c.gk(this.a),0,null)
m=J.G(B.f.gk(p),0,null)
l=J.r(B.c.gk(q),0,null)
k=A.b1(n)
j=o.length
if(0>=j)return A.a(o,0)
i=o[0]
if(1>=j)return A.a(o,1)
h=o[1]
if(2>=j)return A.a(o,2)
g=o[2]
if(3>=j)return A.a(o,3)
f=o[3]
for(e=0;d=e+16,d<=s;e=d){j=a7.length
if(!(e<j))return A.a(a7,e)
c=a7[e]
b=e+1
if(!(b<j))return A.a(a7,b)
b=a7[b]
a=e+2
if(!(a<j))return A.a(a7,a)
a=a7[a]
a0=e+3
if(!(a0<j))return A.a(a7,a0)
a1=c^b<<8^a<<16^a7[a0]<<24
a0=e+4
if(!(a0<j))return A.a(a7,a0)
a0=a7[a0]
a=e+5
if(!(a<j))return A.a(a7,a)
a=a7[a]
b=e+6
if(!(b<j))return A.a(a7,b)
b=a7[b]
c=e+7
if(!(c<j))return A.a(a7,c)
a2=a0^a<<8^b<<16^a7[c]<<24
c=e+8
if(!(c<j))return A.a(a7,c)
c=a7[c]
b=e+9
if(!(b<j))return A.a(a7,b)
b=a7[b]
a=e+10
if(!(a<j))return A.a(a7,a)
a=a7[a]
a0=e+11
if(!(a0<j))return A.a(a7,a0)
a3=c^b<<8^a<<16^a7[a0]<<24
a0=e+12
if(!(a0<j))return A.a(a7,a0)
a0=a7[a0]
a=e+13
if(!(a<j))return A.a(a7,a)
a=a7[a]
b=e+14
if(!(b<j))return A.a(a7,b)
b=a7[b]
c=e+15
if(!(c<j))return A.a(a7,c)
a4=a0^a<<8^b<<16^a7[c]<<24
if(0>=4)return A.a(p,0)
p[0]=(a1^i)>>>0
if(1>=4)return A.a(p,1)
p[1]=(a2^h)>>>0
if(2>=4)return A.a(p,2)
p[2]=(a3^g)>>>0
if(3>=4)return A.a(p,3)
p[3]=(a4^f)>>>0
c=p[0]
p[0]=(c<<24&4278190080^c<<8&16711680^c>>>8&65280^c>>>24&255)>>>0
c=p[1]
p[1]=(c<<24&4278190080^c<<8&16711680^c>>>8&65280^c>>>24&255)>>>0
c=p[2]
p[2]=(c<<24&4278190080^c<<8&16711680^c>>>8&65280^c>>>24&255)>>>0
c=p[3]
p[3]=(c<<24&4278190080^c<<8&16711680^c>>>8&65280^c>>>24&255)>>>0
A.a0(p,k)
c=p[0]
p[0]=(c<<24&4278190080^c<<8&16711680^c>>>8&65280^c>>>24&255)>>>0
c=p[1]
p[1]=(c<<24&4278190080^c<<8&16711680^c>>>8&65280^c>>>24&255)>>>0
c=p[2]
p[2]=(c<<24&4278190080^c<<8&16711680^c>>>8&65280^c>>>24&255)>>>0
c=p[3]
p[3]=(c<<24&4278190080^c<<8&16711680^c>>>8&65280^c>>>24&255)>>>0
c=p[0]
i=c^a1
h=p[1]^a2
g=p[2]^a3
f=p[3]^a4
a5=e>>>2
l.$flags&2&&A.d(l)
b=l.length
if(!(a5<b))return A.a(l,a5)
l[a5]=c
c=a5+1
a=p[1]
if(!(c<b))return A.a(l,c)
l[c]=a
a=a5+2
c=p[2]
if(!(a<b))return A.a(l,a)
l[a]=c
c=a5+3
a=p[3]
if(!(c<b))return A.a(l,c)
l[c]=a}for(j=a7.length,c=m.$flags|0,a6=0;b=e+a6,b<s;++a6){if(!(b<j))return A.a(a7,b)
b=a7[b]
c&2&&A.d(m)
if(!(a6<m.length))return A.a(m,a6)
m[a6]=b}if(this.c.aB(m,a6)){j=p[0]
if(0>=4)return A.a(p,0)
p[0]=(j^i)>>>0
j=p[1]
if(1>=4)return A.a(p,1)
p[1]=(j^h)>>>0
j=p[2]
if(2>=4)return A.a(p,2)
p[2]=(j^g)>>>0
j=p[3]
if(3>=4)return A.a(p,3)
p[3]=(j^f)>>>0
j=p[0]
p[0]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[1]
p[1]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[2]
p[2]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[3]
p[3]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
A.a0(p,k)
j=p[0]
p[0]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[1]
p[1]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[2]
p[2]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
j=p[3]
p[3]=(j<<24&4278190080^j<<8&16711680^j>>>8&65280^j>>>24&255)>>>0
a5=e>>>2
j=p[0]
l.$flags&2&&A.d(l)
c=l.length
if(!(a5<c))return A.a(l,a5)
l[a5]=j
j=a5+1
b=p[1]
if(!(j<c))return A.a(l,j)
l[j]=b
b=a5+2
j=p[2]
if(!(b<c))return A.a(l,b)
l[b]=j
j=a5+3
b=p[3]
if(!(j<c))return A.a(l,j)
l[j]=b
e=d
a6=0}if(a6!==0)throw A.e(A.p("Invalid input size"))
if(e===r)return q
else return B.c.D(q,0,e)}}
A.jI.prototype={
i(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
t.L.a(a3)
s=a3.length
r=new Uint8Array(s)
q=new Uint32Array(4)
p=J.r(B.c.gk(this.b),0,null)
o=J.r(B.c.gk(this.a),0,null)
n=J.r(B.c.gk(r),0,null)
m=A.f3(o)
if((s&15)!==0)throw A.e(A.p("Invalid input size"))
l=p.length
if(0>=l)return A.a(p,0)
k=p[0]
if(1>=l)return A.a(p,1)
j=p[1]
if(2>=l)return A.a(p,2)
i=p[2]
if(3>=l)return A.a(p,3)
h=p[3]
for(g=0;f=g+16,f<=s;g=f){l=a3.length
if(!(g<l))return A.a(a3,g)
e=a3[g]
d=g+1
if(!(d<l))return A.a(a3,d)
d=a3[d]
c=g+2
if(!(c<l))return A.a(a3,c)
c=a3[c]
b=g+3
if(!(b<l))return A.a(a3,b)
a=(e^d<<8^c<<16^a3[b]<<24)>>>0
if(0>=4)return A.a(q,0)
q[0]=a
b=g+4
if(!(b<l))return A.a(a3,b)
b=a3[b]
c=g+5
if(!(c<l))return A.a(a3,c)
c=a3[c]
d=g+6
if(!(d<l))return A.a(a3,d)
d=a3[d]
e=g+7
if(!(e<l))return A.a(a3,e)
a0=(b^c<<8^d<<16^a3[e]<<24)>>>0
if(1>=4)return A.a(q,1)
q[1]=a0
e=g+8
if(!(e<l))return A.a(a3,e)
e=a3[e]
d=g+9
if(!(d<l))return A.a(a3,d)
d=a3[d]
c=g+10
if(!(c<l))return A.a(a3,c)
c=a3[c]
b=g+11
if(!(b<l))return A.a(a3,b)
e=(e^d<<8^c<<16^a3[b]<<24)>>>0
if(2>=4)return A.a(q,2)
q[2]=e
b=g+12
if(!(b<l))return A.a(a3,b)
b=a3[b]
c=g+13
if(!(c<l))return A.a(a3,c)
c=a3[c]
d=g+14
if(!(d<l))return A.a(a3,d)
d=a3[d]
a1=g+15
if(!(a1<l))return A.a(a3,a1)
d=(b^c<<8^d<<16^a3[a1]<<24)>>>0
if(3>=4)return A.a(q,3)
q[3]=d
a1=q[0]
q[0]=(a1<<24&4278190080^a1<<8&16711680^a1>>>8&65280^a1>>>24&255)>>>0
a1=q[1]
q[1]=(a1<<24&4278190080^a1<<8&16711680^a1>>>8&65280^a1>>>24&255)>>>0
a1=q[2]
q[2]=(a1<<24&4278190080^a1<<8&16711680^a1>>>8&65280^a1>>>24&255)>>>0
a1=q[3]
q[3]=(a1<<24&4278190080^a1<<8&16711680^a1>>>8&65280^a1>>>24&255)>>>0
A.dr(q,m)
a1=q[0]
q[0]=(a1<<24&4278190080^a1<<8&16711680^a1>>>8&65280^a1>>>24&255)>>>0
a1=q[1]
q[1]=(a1<<24&4278190080^a1<<8&16711680^a1>>>8&65280^a1>>>24&255)>>>0
a1=q[2]
q[2]=(a1<<24&4278190080^a1<<8&16711680^a1>>>8&65280^a1>>>24&255)>>>0
a1=q[3]
q[3]=(a1<<24&4278190080^a1<<8&16711680^a1>>>8&65280^a1>>>24&255)>>>0
k=(k^q[0])>>>0
j=(j^q[1])>>>0
i=(i^q[2])>>>0
h=(h^q[3])>>>0
a2=g>>>2
n.$flags&2&&A.d(n)
a1=n.length
if(!(a2<a1))return A.a(n,a2)
n[a2]=k
c=a2+1
if(!(c<a1))return A.a(n,c)
n[c]=j
c=a2+2
if(!(c<a1))return A.a(n,c)
n[c]=i
c=a2+3
if(!(c<a1))return A.a(n,c)
n[c]=h
k^=a
j^=a0
i^=e
h^=d}return this.c.b6(r)}}
A.jH.prototype={}
A.i7.prototype={}
A.i5.prototype={}
A.i6.prototype={}
A.jM.prototype={
i(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
t.L.a(a2)
s=a2.length
if(s<16)throw A.e(A.p("The message must be at least 16 bytes"))
r=new Uint8Array(s)
q=new Uint32Array(4)
p=new Uint32Array(4)
o=J.r(B.c.gk(this.c),0,null)
n=J.r(B.c.gk(this.a),0,null)
m=J.r(B.c.gk(this.b),0,null)
l=J.G(B.f.gk(p),0,null)
k=J.r(B.c.gk(r),0,null)
j=A.b1(m)
i=A.b1(n)
h=o.length
if(0>=h)return A.a(o,0)
q[0]=o[0]
if(1>=h)return A.a(o,1)
q[1]=o[1]
if(2>=h)return A.a(o,2)
q[2]=o[2]
if(3>=h)return A.a(o,3)
q[3]=o[3]
h=q[0]
q[0]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
h=q[1]
q[1]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
h=q[2]
q[2]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
h=q[3]
q[3]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
A.a0(q,j)
h=q[0]
q[0]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
h=q[1]
q[1]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
h=q[2]
q[2]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
h=q[3]
q[3]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
for(g=0;f=g+16,f<=s;g=f){h=a2.length
if(!(g<h))return A.a(a2,g)
e=a2[g]
d=g+1
if(!(d<h))return A.a(a2,d)
d=a2[d]
c=g+2
if(!(c<h))return A.a(a2,c)
c=a2[c]
b=g+3
if(!(b<h))return A.a(a2,b)
b=a2[b]
if(0>=4)return A.a(p,0)
p[0]=(e^d<<8^c<<16^b<<24)>>>0
b=g+4
if(!(b<h))return A.a(a2,b)
b=a2[b]
c=g+5
if(!(c<h))return A.a(a2,c)
c=a2[c]
d=g+6
if(!(d<h))return A.a(a2,d)
d=a2[d]
e=g+7
if(!(e<h))return A.a(a2,e)
e=a2[e]
if(1>=4)return A.a(p,1)
p[1]=(b^c<<8^d<<16^e<<24)>>>0
e=g+8
if(!(e<h))return A.a(a2,e)
e=a2[e]
d=g+9
if(!(d<h))return A.a(a2,d)
d=a2[d]
c=g+10
if(!(c<h))return A.a(a2,c)
c=a2[c]
b=g+11
if(!(b<h))return A.a(a2,b)
b=a2[b]
if(2>=4)return A.a(p,2)
p[2]=(e^d<<8^c<<16^b<<24)>>>0
b=g+12
if(!(b<h))return A.a(a2,b)
b=a2[b]
c=g+13
if(!(c<h))return A.a(a2,c)
c=a2[c]
d=g+14
if(!(d<h))return A.a(a2,d)
d=a2[d]
e=g+15
if(!(e<h))return A.a(a2,e)
e=a2[e]
if(3>=4)return A.a(p,3)
p[3]=(b^c<<8^d<<16^e<<24)>>>0
p[0]=(p[0]^q[0])>>>0
p[1]=(p[1]^q[1])>>>0
p[2]=(p[2]^q[2])>>>0
p[3]=(p[3]^q[3])>>>0
e=p[0]
p[0]=(e<<24&4278190080^e<<8&16711680^e>>>8&65280^e>>>24&255)>>>0
e=p[1]
p[1]=(e<<24&4278190080^e<<8&16711680^e>>>8&65280^e>>>24&255)>>>0
e=p[2]
p[2]=(e<<24&4278190080^e<<8&16711680^e>>>8&65280^e>>>24&255)>>>0
e=p[3]
p[3]=(e<<24&4278190080^e<<8&16711680^e>>>8&65280^e>>>24&255)>>>0
A.a0(p,i)
e=p[0]
p[0]=(e<<24&4278190080^e<<8&16711680^e>>>8&65280^e>>>24&255)>>>0
e=p[1]
p[1]=(e<<24&4278190080^e<<8&16711680^e>>>8&65280^e>>>24&255)>>>0
e=p[2]
p[2]=(e<<24&4278190080^e<<8&16711680^e>>>8&65280^e>>>24&255)>>>0
e=p[3]
p[3]=(e<<24&4278190080^e<<8&16711680^e>>>8&65280^e>>>24&255)>>>0
p[0]=(p[0]^q[0])>>>0
p[1]=(p[1]^q[1])>>>0
p[2]=(p[2]^q[2])>>>0
p[3]=(p[3]^q[3])>>>0
a=g>>>2
e=p[0]
k.$flags&2&&A.d(k)
d=k.length
if(!(a<d))return A.a(k,a)
k[a]=e
e=a+1
c=p[1]
if(!(e<d))return A.a(k,e)
k[e]=c
c=a+2
e=p[2]
if(!(c<d))return A.a(k,c)
k[c]=e
e=a+3
c=p[3]
if(!(e<d))return A.a(k,e)
k[e]=c
a0=q[0]
h=q[1]
e=q[2]
d=q[3]
q[0]=(a0<<1^(d>>>31)*135)>>>0
q[1]=(h<<1^a0>>>31)>>>0
q[2]=(e<<1^h>>>31)>>>0
q[3]=(d<<1^e>>>31)>>>0}if(g<s){for(h=l.length,e=a2.length,d=l.$flags|0,a1=0;c=g+a1,c<s;++a1){if(!(a1<h))return A.a(l,a1)
b=l[a1]
if(!(c<s))return A.a(r,c)
r[c]=b
if(!(c<e))return A.a(a2,c)
c=a2[c]
d&2&&A.d(l)
l[a1]=c}p[0]=(p[0]^q[0])>>>0
p[1]=(p[1]^q[1])>>>0
p[2]=(p[2]^q[2])>>>0
p[3]=(p[3]^q[3])>>>0
h=p[0]
p[0]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
h=p[1]
p[1]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
h=p[2]
p[2]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
h=p[3]
p[3]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
A.a0(p,i)
h=p[0]
p[0]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
h=p[1]
p[1]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
h=p[2]
p[2]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
h=p[3]
p[3]=(h<<24&4278190080^h<<8&16711680^h>>>8&65280^h>>>24&255)>>>0
p[0]=(p[0]^q[0])>>>0
p[1]=(p[1]^q[1])>>>0
p[2]=(p[2]^q[2])>>>0
p[3]=(p[3]^q[3])>>>0
a=(g>>>2)-4
h=p[0]
k.$flags&2&&A.d(k)
e=k.length
if(!(a>=0&&a<e))return A.a(k,a)
k[a]=h
h=a+1
d=p[1]
if(!(h<e))return A.a(k,h)
k[h]=d
d=a+2
h=p[2]
if(!(d<e))return A.a(k,d)
k[d]=h
h=a+3
d=p[3]
if(!(h<e))return A.a(k,h)
k[h]=d}return r}}
A.jL.prototype={
i(a3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
t.L.a(a3)
s=a3.length
if(s<16)throw A.e(A.p("The message must be at least 16 bytes"))
r=new Uint8Array(s)
q=new Uint32Array(4)
p=new Uint32Array(4)
o=new Uint32Array(4)
n=J.r(B.c.gk(this.c),0,null)
m=J.r(B.c.gk(this.a),0,null)
l=J.r(B.c.gk(this.b),0,null)
k=J.G(B.f.gk(o),0,null)
j=J.r(B.c.gk(r),0,null)
i=A.b1(l)
h=A.f3(m)
g=n.length
if(0>=g)return A.a(n,0)
p[0]=n[0]
if(1>=g)return A.a(n,1)
p[1]=n[1]
if(2>=g)return A.a(n,2)
p[2]=n[2]
if(3>=g)return A.a(n,3)
p[3]=n[3]
g=p[0]
p[0]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=p[1]
p[1]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=p[2]
p[2]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=p[3]
p[3]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
A.a0(p,i)
g=p[0]
p[0]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=p[1]
p[1]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=p[2]
p[2]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=p[3]
p[3]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
for(f=0;e=f+16,e<=s;f=e){g=a3.length
if(!(f<g))return A.a(a3,f)
d=a3[f]
c=f+1
if(!(c<g))return A.a(a3,c)
c=a3[c]
b=f+2
if(!(b<g))return A.a(a3,b)
b=a3[b]
a=f+3
if(!(a<g))return A.a(a3,a)
a=a3[a]
if(0>=4)return A.a(o,0)
o[0]=(d^c<<8^b<<16^a<<24)>>>0
a=f+4
if(!(a<g))return A.a(a3,a)
a=a3[a]
b=f+5
if(!(b<g))return A.a(a3,b)
b=a3[b]
c=f+6
if(!(c<g))return A.a(a3,c)
c=a3[c]
d=f+7
if(!(d<g))return A.a(a3,d)
d=a3[d]
if(1>=4)return A.a(o,1)
o[1]=(a^b<<8^c<<16^d<<24)>>>0
d=f+8
if(!(d<g))return A.a(a3,d)
d=a3[d]
c=f+9
if(!(c<g))return A.a(a3,c)
c=a3[c]
b=f+10
if(!(b<g))return A.a(a3,b)
b=a3[b]
a=f+11
if(!(a<g))return A.a(a3,a)
a=a3[a]
if(2>=4)return A.a(o,2)
o[2]=(d^c<<8^b<<16^a<<24)>>>0
a=f+12
if(!(a<g))return A.a(a3,a)
a=a3[a]
b=f+13
if(!(b<g))return A.a(a3,b)
b=a3[b]
c=f+14
if(!(c<g))return A.a(a3,c)
c=a3[c]
d=f+15
if(!(d<g))return A.a(a3,d)
d=a3[d]
if(3>=4)return A.a(o,3)
o[3]=(a^b<<8^c<<16^d<<24)>>>0
if(e<s&&s<f+32){g=p[0]
if(0>=4)return A.a(q,0)
q[0]=g
g=p[1]
if(1>=4)return A.a(q,1)
q[1]=g
g=p[2]
if(2>=4)return A.a(q,2)
q[2]=g
g=p[3]
if(3>=4)return A.a(q,3)
q[3]=g
a0=p[0]
g=p[1]
d=p[2]
c=p[3]
p[0]=(a0<<1^(c>>>31)*135)>>>0
p[1]=(g<<1^a0>>>31)>>>0
p[2]=(d<<1^g>>>31)>>>0
p[3]=(c<<1^d>>>31)>>>0}o[0]=(o[0]^p[0])>>>0
o[1]=(o[1]^p[1])>>>0
o[2]=(o[2]^p[2])>>>0
o[3]=(o[3]^p[3])>>>0
g=o[0]
o[0]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[1]
o[1]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[2]
o[2]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[3]
o[3]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
A.dr(o,h)
g=o[0]
o[0]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[1]
o[1]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[2]
o[2]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[3]
o[3]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
o[0]=(o[0]^p[0])>>>0
o[1]=(o[1]^p[1])>>>0
o[2]=(o[2]^p[2])>>>0
o[3]=(o[3]^p[3])>>>0
a1=f>>>2
g=o[0]
j.$flags&2&&A.d(j)
d=j.length
if(!(a1<d))return A.a(j,a1)
j[a1]=g
g=a1+1
c=o[1]
if(!(g<d))return A.a(j,g)
j[g]=c
c=a1+2
g=o[2]
if(!(c<d))return A.a(j,c)
j[c]=g
g=a1+3
c=o[3]
if(!(g<d))return A.a(j,g)
j[g]=c
a0=p[0]
g=p[1]
d=p[2]
c=p[3]
p[0]=(a0<<1^(c>>>31)*135)>>>0
p[1]=(g<<1^a0>>>31)>>>0
p[2]=(d<<1^g>>>31)>>>0
p[3]=(c<<1^d>>>31)>>>0}if(f<s){for(g=k.length,d=a3.length,c=k.$flags|0,a2=0;b=f+a2,b<s;++a2){if(!(a2<g))return A.a(k,a2)
a=k[a2]
if(!(b<s))return A.a(r,b)
r[b]=a
if(!(b<d))return A.a(a3,b)
b=a3[b]
c&2&&A.d(k)
k[a2]=b}o[0]=(o[0]^q[0])>>>0
o[1]=(o[1]^q[1])>>>0
o[2]=(o[2]^q[2])>>>0
o[3]=(o[3]^q[3])>>>0
g=o[0]
o[0]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[1]
o[1]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[2]
o[2]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[3]
o[3]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
A.dr(o,h)
g=o[0]
o[0]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[1]
o[1]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[2]
o[2]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
g=o[3]
o[3]=(g<<24&4278190080^g<<8&16711680^g>>>8&65280^g>>>24&255)>>>0
o[0]=(o[0]^q[0])>>>0
o[1]=(o[1]^q[1])>>>0
o[2]=(o[2]^q[2])>>>0
o[3]=(o[3]^q[3])>>>0
a1=(f>>>2)-4
g=o[0]
j.$flags&2&&A.d(j)
d=j.length
if(!(a1>=0&&a1<d))return A.a(j,a1)
j[a1]=g
g=a1+1
c=o[1]
if(!(g<d))return A.a(j,g)
j[g]=c
c=a1+2
g=o[2]
if(!(c<d))return A.a(j,c)
j[c]=g
g=a1+3
c=o[3]
if(!(g<d))return A.a(j,g)
j[g]=c}return r}}
A.jK.prototype={}
A.ia.prototype={}
A.i8.prototype={}
A.i9.prototype={}
A.co.prototype={
ci(){var s,r=new Uint32Array(16),q=J.r(B.c.gk(this.a),0,null),p=J.r(B.c.gk(this.b),0,null),o=new Uint32Array(4)
if(this.c===4){if(1>=p.length)return A.a(p,1)
o[1]=p[1]}s=p.length
if(2>=s)return A.a(p,2)
o[2]=p[2]
if(3>=s)return A.a(p,3)
o[3]=p[3]
A.mh(r,q,o,!1)
return B.c.D(J.G(B.f.gk(r),0,null),0,32)},
i(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
t.L.a(a)
s=a.length
r=new Uint32Array(4)
q=new Uint8Array(s)
p=new Uint32Array(16)
o=J.G(B.f.gk(p),0,null)
n=J.r(B.c.gk(this.a),0,null)
m=J.r(B.c.gk(this.b),0,null)
l=m.length
if(0>=l)return A.a(m,0)
r[0]=m[0]
if(1>=l)return A.a(m,1)
r[1]=m[1]
if(2>=l)return A.a(m,2)
r[2]=m[2]
if(3>=l)return A.a(m,3)
r[3]=m[3]
for(l=o.length,k=this.c===8,j=0;j<a.length;){A.mh(p,n,r,!1)
r[0]=r[0]+1
if(r[0]===0&&k)r[1]=r[1]+1
i=a.length
h=0
for(;;){if(!(h<64&&j<i))break
if(!(j>=0&&j<i))return A.a(a,j)
g=a[j]
if(!(h<l))return A.a(o,h)
f=o[h]
if(!(j<s))return A.a(q,j)
q[j]=(g^f)>>>0;++h;++j}}return q}}
A.d7.prototype={
i(a){return this.a.i(t.L.a(a))}}
A.iw.prototype={}
A.j9.prototype={}
A.dK.prototype={
cM(a,b,c){var s,r,q,p,o,n,m,l,k,j=A.qL(0),i=new Uint8Array(2)
for(s=this.a,r=j.f,q=j.e,p=r.length,o=0;o<s;++o)for(n=o*s,m=0;m<s;++m){if(c){i[0]=o
i[1]=m}else{i[0]=m
i[1]=o}B.c.aA(r,0,p,0)
j.a_()
j.l(0,b)
j.l(0,i)
j.M()
l=n+m<<8>>>0
k=A.ng(a,l,0,r,q)
while(k<256){j.C()
k=A.ng(a,l,k,r,q)}}},
e9(a,b,c,d,e){c.$flags&2&&A.d(c)
c[32]=d
A.eY(a,b,(e===3?B.Q:B.C).i(c).a,e)},
dr(a,b,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=new Uint8Array(33)
B.c.O(c,0,32,a)
s=this.a
c[32]=s
r=B.E.i(c).a
q=A.b5(r,0,32)
p=new Uint8Array(33)
B.c.a8(p,0,32,r,32)
o=new Int16Array(s*s<<8>>>0)
this.cM(o,q,!1)
n=s<<8>>>0
m=new Int16Array(n)
l=new Int16Array(n)
for(k=t.L,j=this.b,i=0,h=0;i<s;++i,h=g){g=h+1
p[32]=h
f=j===3?B.Q:B.C
k.a(p)
e=f.E()
e.l(0,p)
A.eY(m,i<<8>>>0,e.a1().a,j)}for(i=0;i<s;++i,h=g){g=h+1
p[32]=h
f=j===3?B.Q:B.C
k.a(p)
e=f.E()
e.l(0,p)
A.eY(l,i<<8>>>0,e.a1().a,j)}for(i=0;i<s;++i)A.jn(m,i<<8>>>0)
for(i=0;i<s;++i)A.jn(l,i<<8>>>0)
d=new Int16Array(n)
for(i=0;i<s;++i){k=i<<8>>>0
A.ji(d,k,o,i*s<<8>>>0,m,0,s)
A.pS(d,k)}A.jh(d,0,l,0,n)
A.f0(d,0,n)
for(i=0;i<s;++i)A.nf(a0,i*384,m,i<<8>>>0)
for(i=0;i<s;++i)A.nf(b,i*384,d,i<<8>>>0)
s=384*s
B.c.O(b,s,s+32,q)},
cg(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=c.a,a=b<<8>>>0,a0=new Int16Array(a)
for(s=0;s<b;++s)A.ne(a0,s<<8>>>0,a1,s*384)
r=384*b
q=A.b5(a1,r,r+32)
p=new Int16Array(256)
A.pP(p,0,a2,0)
o=new Int16Array(b*b<<8>>>0)
c.cM(o,q,!0)
n=new Uint8Array(33)
B.c.O(n,0,32,a3)
m=new Int16Array(a)
l=new Int16Array(a)
k=new Int16Array(256)
for(r=t.L,j=c.b,s=0,i=0;s<b;++s,i=h){h=i+1
n[32]=i
g=j===3?B.Q:B.C
r.a(n)
f=g.E()
f.l(0,n)
A.eY(m,s<<8>>>0,f.a1().a,j)}for(s=0;s<b;++s,i=h){h=i+1
n[32]=i
r.a(n)
f=B.C.E()
f.l(0,n)
A.eY(l,s<<8>>>0,f.a1().a,2)}c.e9(k,0,n,i,2)
for(s=0;s<b;++s)A.jn(m,s<<8>>>0)
e=new Int16Array(a)
for(s=0;s<b;++s)A.ji(e,s<<8>>>0,o,s*b<<8>>>0,m,0,b)
d=new Int16Array(256)
A.ji(d,0,a0,0,m,0,b)
for(s=0;s<b;++s)A.md(e,s<<8>>>0)
A.md(d,0)
A.jh(e,0,l,0,a)
A.jh(d,0,k,0,256)
A.jh(d,0,p,0,256)
A.f0(e,0,a)
A.f0(d,0,256)
if(c.c===10){A.pT(a4,0,e,b)
A.pL(a4,320*b,d,0)}else{A.pU(a4,0,e,b)
A.pM(a4,352*b,d,0)}},
dq(a,b,c){var s,r,q,p=this.a,o=p<<8>>>0,n=new Int16Array(o),m=new Int16Array(256)
if(this.c===10){A.pV(n,b,0,p)
A.pN(m,0,b,320*p)}else{A.pW(n,b,0,p)
A.pO(m,0,b,352*p)}s=new Int16Array(o)
for(r=0;r<p;++r)A.ne(s,r<<8>>>0,a,r*384)
for(r=0;r<p;++r)A.jn(n,r<<8>>>0)
q=new Int16Array(256)
A.ji(q,0,s,0,n,0,p)
A.md(q,0)
A.pR(q,0,m,0,256)
A.f0(q,0,256)
A.pQ(c,0,q,0)}}
A.dR.prototype={
gbl(){return 32*(this.c*this.a+this.d)},
dR(a){var s,r,q,p,o=384*this.a
for(s=a.length,r=0;r<o;r+=3){if(!(r<s))return A.a(a,r)
q=a[r]
p=r+1
if(!(p<s))return A.a(a,p)
p=a[p]
if(((q|p<<8)&4095)<3329){q=r+2
if(!(q<s))return A.a(a,q)
q=((p>>>4|a[q]<<4)&4095)>=3329}else q=!0
if(q)throw A.e(A.ba(a,"encapsulationKey","modulus check failed"))}}}
A.by.prototype={
b6(a){var s=a.length
return B.c.D(a,0,s-this.b8(a,s))}}
A.iL.prototype={
aB(a,b){return!1},
b6(a){return a},
$iby:1}
A.ja.prototype={
aB(a,b){var s=A.cL(a,null)
if(b>=s)throw A.e(A.p("No space for padding"))
B.c.aA(a,b,s,0)
return!0},
b8(a,b){var s,r=A.cL(a,b)-1,q=a.length,p=r
for(;;){if(p>=0){if(!(p<q))return A.a(a,p)
s=a[p]===0}else s=!1
if(!s)break;--p}return r-p}}
A.iu.prototype={
aB(a,b){var s,r=A.cL(a,null)
if(b>=r)throw A.e(A.p("No space for padding"))
a.$flags&2&&A.d(a)
if(!(b<a.length))return A.a(a,b)
a[b]=128
s=b+1
if(s<r)B.c.aA(a,s,r,0)
return!0},
b8(a,b){var s,r,q,p="Invalid padding"
b=A.cL(a,b)
for(s=b-1,r=a.length;s>=0;--s){if(!(s<r))return A.a(a,s)
q=a[s]
if(q===128)return b-s
if(q!==0)throw A.e(A.p(p))}throw A.e(A.p(p))}}
A.ib.prototype={
aB(a,b){var s,r,q=A.cL(a,null)
if(b>=q)throw A.e(A.p("No space for padding"))
s=q-b
if(s>255)throw A.e(A.p("Padding size must not exceed 255 bytes"))
r=q-1
if(b<r)B.c.aA(a,b,r,0)
a.$flags&2&&A.d(a)
if(!(r>=0&&r<a.length))return A.a(a,r)
a[r]=s
return!0},
b8(a,b){var s,r,q,p,o="Invalid padding"
b=A.cL(a,b)
if(b===0)throw A.e(A.p(o))
s=b-1
r=a.length
if(!(s>=0&&s<r))return A.a(a,s)
q=a[s]
if(q===0||b<q)throw A.e(A.p(o))
for(p=b-q;p<s;++p){if(!(p>=0&&p<r))return A.a(a,p)
if(a[p]!==0)throw A.e(A.p(o))}return q}}
A.iM.prototype={
aB(a,b){var s,r=A.cL(a,null)
if(b>=r)throw A.e(A.p("No space for padding"))
s=r-b
if(s>255)throw A.e(A.p("Padding size must not exceed 255 bytes"))
B.c.aA(a,b,r,s)
return!0},
b8(a,b){var s,r,q,p,o="Invalid padding"
b=A.cL(a,b)
if(b===0)throw A.e(A.p(o))
s=b-1
r=a.length
if(!(s>=0&&s<r))return A.a(a,s)
q=a[s]
if(q===0||b<q)throw A.e(A.p(o))
for(p=b-q;p<b;++p){if(!(p>=0&&p<r))return A.a(a,p)
if(a[p]!==q)throw A.e(A.p(o))}return q}}
A.fv.prototype={}
A.iv.prototype={}
A.X.prototype={}
A.a9.prototype={}
A.aN.prototype={}
A.ea.prototype={}
A.ka.prototype={}
A.ma.prototype={
$2(a,b){return A.aI(a)-A.aI(b)},
$S:10}
A.hH.prototype={}
A.j8.prototype={}
A.k0.prototype={
gm(a){return this.a.length},
p(a){return A.aK(this.a,!1)},
d5(){return A.bY(this.a,null,!0,!1)},
gR(a){return A.qw(this.a)},
ae(a,b){var s
if(b==null)return!1
if(this!==b)s=b instanceof A.bd&&this.aQ(b.a)
else s=!0
return s},
aQ(a){var s,r=this
if(r===a)return!0
else if(a instanceof A.bd)return r.aQ(a.a)
else if(t.L.b(a))return A.tO(r.a,a)
else if(t.Y.b(a)){s=A.bv(a,t.S)
return r.aQ(s)}return!1}}
A.ei.prototype={
i(a){var s,r,q,p,o,n,m,l,k
t.L.a(a)
s=a.length
r=s<<1>>>0
q=new Uint8Array(r)
for(p=this.c,o=0,n=0;n<s;++n,o+=2){m=a[n]
l=p[m>>>4&15]
if(!(o<r))return A.a(q,o)
q[o]=l
l=o+1
k=p[m&15]
if(!(l<r))return A.a(q,l)
q[l]=k}return q}}
A.ii.prototype={
i(a){var s,r,q,p,o,n,m
t.L.a(a)
s=a.a.length
r=(s>>>1)+(s&1)
q=new Uint8Array(r)
for(p=r-1;s>=2;--p){o=A.mL(a,s-1)
s-=2
n=A.mL(a,s)
if(!(p>=0&&p<r))return A.a(q,p)
q[p]=(o^n<<4)>>>0}if(s===1){m=A.mL(a,0)
if(!(p>=0&&p<r))return A.a(q,p)
q[p]=m}return q}}
A.dt.prototype={}
A.ik.prototype={
i(a){var s,r,q,p,o,n,m
t.L.a(a)
s=a.length
r=s<<3>>>0
q=new Uint8Array(r)
for(p=0,o=0;p<s;++p,o+=8){n=a[p]
if(!(o<r))return A.a(q,o)
q[o]=48+(n>>>7&1)
m=o+1
if(!(m<r))return A.a(q,m)
q[m]=48+(n>>>6&1)
m=o+2
if(!(m<r))return A.a(q,m)
q[m]=48+(n>>>5&1)
m=o+3
if(!(m<r))return A.a(q,m)
q[m]=48+(n>>>4&1)
m=o+4
if(!(m<r))return A.a(q,m)
q[m]=48+(n>>>3&1)
m=o+5
if(!(m<r))return A.a(q,m)
q[m]=48+(n>>>2&1)
m=o+6
if(!(m<r))return A.a(q,m)
q[m]=48+(n>>>1&1)
m=o+7
if(!(m<r))return A.a(q,m)
q[m]=48+(n&1)}return q}}
A.ij.prototype={
i(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
t.L.a(a)
s=a.a.length
r=s+(8-(s&7)&7)>>>3
q=new Uint8Array(r)
for(p=r-1;s>=8;--p){o=A.cg(a,s-1)
n=A.cg(a,s-2)
m=A.cg(a,s-3)
l=A.cg(a,s-4)
k=A.cg(a,s-5)
j=A.cg(a,s-6)
i=A.cg(a,s-7)
s-=8
h=A.cg(a,s)
if(!(p>=0&&p<r))return A.a(q,p)
q[p]=(o^n<<1^m<<2^l<<3^k<<4^j<<5^i<<6^h<<7)>>>0}if(s>0){for(g=s,f=0;g>0;--g)f=(f<<1^A.cg(a,s-g))>>>0
if(!(p>=0&&p<r))return A.a(q,p)
q[p]=f}return q}}
A.bs.prototype={
i(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0
t.L.a(a1)
s=this.c
r=this.d
q=a1.length
p=q/5|0
o=q-p*5
n=r!=null
if(n)m=p+(o===0?0:1)<<3>>>0
else{if(!(o>=0&&o<5))return A.a(B.aA,o)
m=(p<<3>>>0)+B.aA[o]}l=new Uint8Array(m)
for(k=s.length,j=0,i=0,h=0;h<p;++h,j=g){g=j+1
if(!(j<q))return A.a(a1,j)
f=a1[j]&255
j=g+1
if(!(g<q))return A.a(a1,g)
e=a1[g]&255
g=j+1
if(!(j<q))return A.a(a1,j)
d=a1[j]&255
j=g+1
if(!(g<q))return A.a(a1,g)
c=a1[g]&255
g=j+1
if(!(j<q))return A.a(a1,j)
b=a1[j]&255
a=i+1
a0=f>>>3
if(!(a0<k))return A.a(s,a0)
a0=s[a0]
if(!(i<m))return A.a(l,i)
l[i]=a0
i=a+1
a0=(f&7)<<2|e>>>6
if(!(a0<k))return A.a(s,a0)
a0=s[a0]
if(!(a<m))return A.a(l,a)
l[a]=a0
a=i+1
a0=e>>>1&31
if(!(a0<k))return A.a(s,a0)
a0=s[a0]
if(!(i<m))return A.a(l,i)
l[i]=a0
i=a+1
a0=(e&1)<<4|d>>>4
if(!(a0<k))return A.a(s,a0)
a0=s[a0]
if(!(a<m))return A.a(l,a)
l[a]=a0
a=i+1
a0=(d&15)<<1|c>>>7
if(!(a0<k))return A.a(s,a0)
a0=s[a0]
if(!(i<m))return A.a(l,i)
l[i]=a0
i=a+1
a0=c>>>2&31
if(!(a0<k))return A.a(s,a0)
a0=s[a0]
if(!(a<m))return A.a(l,a)
l[a]=a0
a=i+1
a0=(c&3)<<3|b>>>5
if(!(a0<k))return A.a(s,a0)
a0=s[a0]
if(!(i<m))return A.a(l,i)
l[i]=a0
i=a+1
a0=b&31
if(!(a0<k))return A.a(s,a0)
a0=s[a0]
if(!(a<m))return A.a(l,a)
l[a]=a0}if(o>0){if(!(j<q))return A.a(a1,j)
f=a1[j]&255
if(o>1){a0=j+1
if(!(a0<q))return A.a(a1,a0)
e=a1[a0]&255}else e=0
if(o>2){a0=j+2
if(!(a0<q))return A.a(a1,a0)
d=a1[a0]&255}else d=0
if(o>3){a0=j+3
if(!(a0<q))return A.a(a1,a0)
c=a1[a0]&255}else c=0
a=i+1
a0=f>>>3
if(!(a0<k))return A.a(s,a0)
a0=s[a0]
if(!(i<m))return A.a(l,i)
l[i]=a0
i=a+1
a0=(f&7)<<2|e>>>6
if(!(a0<k))return A.a(s,a0)
a0=s[a0]
if(!(a<m))return A.a(l,a)
l[a]=a0
if(o>=2){a=i+1
a0=e>>>1&31
if(!(a0<k))return A.a(s,a0)
a0=s[a0]
if(!(i<m))return A.a(l,i)
l[i]=a0
i=a+1
a0=(e&1)<<4|d>>>4
if(!(a0<k))return A.a(s,a0)
a0=s[a0]
if(!(a<m))return A.a(l,a)
l[a]=a0}if(o>=3){a=i+1
a0=(d&15)<<1|c>>>7
if(!(a0<k))return A.a(s,a0)
a0=s[a0]
if(!(i<m))return A.a(l,i)
l[i]=a0
i=a}if(o>=4){a=i+1
a0=c>>>2&31
if(!(a0<k))return A.a(s,a0)
a0=s[a0]
if(!(i<m))return A.a(l,i)
l[i]=a0
i=a+1
a0=(c&3)<<3
if(!(a0<k))return A.a(s,a0)
a0=s[a0]
if(!(a<m))return A.a(l,a)
l[a]=a0}if(n)for(;i<m;i=a){a=i+1
if(!(i<m))return A.a(l,i)
l[i]=r}}return l}}
A.bZ.prototype={
i(b4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0=this.c,b1=this.d,b2=t.L.a(b4).a,b3=b2.length
if(b1!=null){s=b3
for(;;){if(!(s>0&&b2.charCodeAt(s-1)===b1))break;--s}}else s=b3
r=s*5>>>3
q=new Uint8Array(r)
p=s-(s&7)
for(o=0,n=0;o<p;n=a4){m=b2.charCodeAt(o)
l=o+1
if(!(l<b3))return A.a(b2,l)
k=b2.charCodeAt(l)
l=o+2
if(!(l<b3))return A.a(b2,l)
j=b2.charCodeAt(l)
l=o+3
if(!(l<b3))return A.a(b2,l)
i=b2.charCodeAt(l)
l=o+4
if(!(l<b3))return A.a(b2,l)
h=b2.charCodeAt(l)
l=o+5
if(!(l<b3))return A.a(b2,l)
g=b2.charCodeAt(l)
l=o+6
if(!(l<b3))return A.a(b2,l)
f=b2.charCodeAt(l)
l=o+7
if(!(l<b3))return A.a(b2,l)
e=b2.charCodeAt(l)
if(m>=133||k>=133||j>=133||i>=133||h>=133||g>=133||f>=133||e>=133)break
if(!(m<133))return A.a(b0,m)
d=b0[m]
if(!(k<133))return A.a(b0,k)
c=b0[k]
if(!(j<133))return A.a(b0,j)
b=b0[j]
if(!(i<133))return A.a(b0,i)
a=b0[i]
if(!(h<133))return A.a(b0,h)
a0=b0[h]
if(!(g<133))return A.a(b0,g)
a1=b0[g]
if(!(f<133))return A.a(b0,f)
a2=b0[f]
if(!(e<133))return A.a(b0,e)
a3=b0[e]
if(d<0||c<0||b<0||a<0||a0<0||a1<0||a2<0||a3<0)break
a4=n+1
if(!(n<r))return A.a(q,n)
q[n]=(d<<3|c>>>2)>>>0
n=a4+1
if(!(a4<r))return A.a(q,a4)
q[a4]=((c&3)<<6|b<<1|a>>>4)>>>0
a4=n+1
if(!(n<r))return A.a(q,n)
q[n]=((a&15)<<4|a0>>>1)>>>0
n=a4+1
if(!(a4<r))return A.a(q,a4)
q[a4]=((a0&1)<<7|a1<<2|a2>>>3)>>>0
a4=n+1
if(!(n<r))return A.a(q,n)
q[n]=((a2&7)<<5|a3)>>>0
o+=8}for(a5=a9,a6=0,a7=0;o<s;++o){a8=b2.charCodeAt(o)
l=!0
if(a8<133){if(!(a8<133))return A.a(b0,a8)
a5=b0[a8]
l=a5<0}if(l)throw A.e(A.x("Invalid character "+a8+" at "+o,a9,a9))
if(typeof a5!=="number")return A.p6(a5)
a6=(a6<<5^a5)>>>0
a7+=5
for(;a7>=8;n=a4){a7-=8
a4=n+1
l=B.a.K(a6,a7)
if(!(n>=0&&n<r))return A.a(q,n)
q[n]=l
a6=(a6&B.a.A(1,a7)-1)>>>0}}if(a6>0)throw A.e(A.x("Invalid length or non-zero trailing bits",a9,a9))
return q}}
A.br.prototype={}
A.im.prototype={
i(a){var s,r,q,p,o,n,m,l,k,j,i
t.L.a(a)
s=a.length
r=(s&4294967294)>>>0
q=(s>>>1)*3+((s&1)<<1)
p=new Uint8Array(q)
for(o=0,n=0;o<r;o+=2,n+=3){if(!(o<s))return A.a(a,o)
m=a[o]
l=o+1
if(!(l<s))return A.a(a,l)
k=(m<<8|a[l])>>>0
j=k*11651>>>19
i=j*1457>>>16
l=k-j*45
if(!(l>=0&&l<45))return A.a(B.q,l)
l=B.q[l]
if(!(n<q))return A.a(p,n)
p[n]=l
l=n+1
m=j-i*45
if(!(m>=0&&m<45))return A.a(B.q,m)
m=B.q[m]
if(!(l<q))return A.a(p,l)
p[l]=m
m=n+2
if(!(i<45))return A.a(B.q,i)
l=B.q[i]
if(!(m<q))return A.a(p,m)
p[m]=l}if(r<s){if(!(r<s))return A.a(a,r)
k=a[r]
j=k*1457>>>16
m=k-j*45
if(!(m>=0&&m<45))return A.a(B.q,m)
m=B.q[m]
if(!(n<q))return A.a(p,n)
p[n]=m
m=n+1
if(!(j<45))return A.a(B.q,j)
l=B.q[j]
if(!(m<q))return A.a(p,m)
p[m]=l}return p}}
A.il.prototype={
i(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
t.L.a(a)
s=a.a
r=s.length
q=B.a.H(r,3)
p=r-q
o=(B.a.n(r,3)<<1>>>0)+(q>>>1)
n=new Uint8Array(o)
if(q===1)throw A.e(A.x("Invalid length",null,null))
for(m=0,l=0;m<p;m+=3,l+=2){k=s.charCodeAt(m)
j=m+1
if(!(j<r))return A.a(s,j)
i=s.charCodeAt(j)
j=m+2
if(!(j<r))return A.a(s,j)
h=s.charCodeAt(j)
j=!0
if(k<95)if(i<95)j=h>=95
if(j)throw A.e(A.kO(a,m,3))
if(!(k<95))return A.a(B.l,k)
g=B.l[k]
if(!(i<95))return A.a(B.l,i)
f=B.l[i]
if(!(h<95))return A.a(B.l,h)
e=B.l[h]
d=g+f*45+e*2025
if(((g|f|e|65535-d)&2147483648)>>>0!==0)throw A.e(A.kO(a,m,3))
if(!(l<o))return A.a(n,l)
n[l]=d>>>8
j=l+1
if(!(j<o))return A.a(n,j)
n[j]=d}if(q===2){if(!(p>=0&&p<r))return A.a(s,p)
k=s.charCodeAt(p)
j=p+1
if(!(j<r))return A.a(s,j)
i=s.charCodeAt(j)
s=!0
if(k<95)s=i>=95
if(s)throw A.e(A.kO(a,p,2))
if(!(k<95))return A.a(B.l,k)
g=B.l[k]
if(!(i<95))return A.a(B.l,i)
f=B.l[i]
d=g+f*45
if(((g|f|255-d)&2147483648)>>>0!==0)throw A.e(A.kO(a,p,2))
if(!(l<o))return A.a(n,l)
n[l]=d}return n}}
A.c0.prototype={
i(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
t.L.a(a)
s=this.c
r=this.d
q=a.length
p=q/3|0
o=q-p*3
n=r!=null
if(n)m=p+(o===0?0:1)<<2>>>0
else{l=o===0?0:o+1
m=(p<<2>>>0)+l}k=new Uint8Array(m)
for(l=s.length,j=0,i=0,h=0;h<p;++h,j=g){g=j+1
if(!(j<q))return A.a(a,j)
f=a[j]&255
j=g+1
if(!(g<q))return A.a(a,g)
e=a[g]&255
g=j+1
if(!(j<q))return A.a(a,j)
d=a[j]&255
c=i+1
b=f>>>2
if(!(b<l))return A.a(s,b)
b=s[b]
if(!(i<m))return A.a(k,i)
k[i]=b
i=c+1
b=(f&3)<<4|e>>>4
if(!(b<l))return A.a(s,b)
b=s[b]
if(!(c<m))return A.a(k,c)
k[c]=b
c=i+1
b=(e&15)<<2|d>>>6
if(!(b<l))return A.a(s,b)
b=s[b]
if(!(i<m))return A.a(k,i)
k[i]=b
i=c+1
b=d&63
if(!(b<l))return A.a(s,b)
b=s[b]
if(!(c<m))return A.a(k,c)
k[c]=b}if(o===1){if(!(j<q))return A.a(a,j)
f=a[j]&255
c=i+1
b=f>>>2
if(!(b<l))return A.a(s,b)
b=s[b]
if(!(i<m))return A.a(k,i)
k[i]=b
i=c+1
b=(f&3)<<4
if(!(b<l))return A.a(s,b)
b=s[b]
if(!(c<m))return A.a(k,c)
k[c]=b
if(n){c=i+1
if(!(i<m))return A.a(k,i)
k[i]=r
if(!(c<m))return A.a(k,c)
k[c]=r}}else if(o===2){if(!(j<q))return A.a(a,j)
f=a[j]&255
b=j+1
if(!(b<q))return A.a(a,b)
e=a[b]&255
c=i+1
b=f>>>2
if(!(b<l))return A.a(s,b)
b=s[b]
if(!(i<m))return A.a(k,i)
k[i]=b
i=c+1
b=(f&3)<<4|e>>>4
if(!(b<l))return A.a(s,b)
b=s[b]
if(!(c<m))return A.a(k,c)
k[c]=b
c=i+1
b=(e&15)<<2
if(!(b<l))return A.a(s,b)
b=s[b]
if(!(i<m))return A.a(k,i)
k[i]=b
if(n){if(!(c<m))return A.a(k,c)
k[c]=r}}return k}}
A.cS.prototype={
i(a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=null,a2=this.c,a3=this.d,a4=t.L.a(a6).a,a5=a4.length
if(a3!=null){s=a5
for(;;){if(!(s>0&&a4.charCodeAt(s-1)===a3))break;--s}}else s=a5
r=s*6>>>3
q=new Uint8Array(r)
p=s-(s&3)
for(o=0,n=0;o<p;n=d){m=a4.charCodeAt(o)
l=o+1
if(!(l<a5))return A.a(a4,l)
k=a4.charCodeAt(l)
l=o+2
if(!(l<a5))return A.a(a4,l)
j=a4.charCodeAt(l)
l=o+3
if(!(l<a5))return A.a(a4,l)
i=a4.charCodeAt(l)
if(m>=133||k>=133||j>=133||i>=133)break
if(!(m<133))return A.a(a2,m)
h=a2[m]
if(!(k<133))return A.a(a2,k)
g=a2[k]
if(!(j<133))return A.a(a2,j)
f=a2[j]
if(!(i<133))return A.a(a2,i)
e=a2[i]
if(h<0||g<0||f<0||e<0)break
d=n+1
if(!(n<r))return A.a(q,n)
q[n]=(h<<2|g>>>4)>>>0
n=d+1
if(!(d<r))return A.a(q,d)
q[d]=((g&15)<<4|f>>>2)>>>0
d=n+1
if(!(n<r))return A.a(q,n)
q[n]=((f&3)<<6|e)>>>0
o+=4}for(c=a1,b=0,a=0;o<s;++o){a0=a4.charCodeAt(o)
l=!0
if(a0<133){if(!(a0<133))return A.a(a2,a0)
c=a2[a0]
l=c<0}if(l)throw A.e(A.x("Invalid character "+a0+" at "+o,a1,a1))
if(typeof c!=="number")return A.p6(c)
b=(b<<6^c)>>>0
a+=6
for(;a>=8;n=d){a-=8
d=n+1
l=B.a.K(b,a)
if(!(n>=0&&n<r))return A.a(q,n)
q[n]=l
b=(b&B.a.A(1,a)-1)>>>0}}if(b>0)throw A.e(A.x("Invalid length or non-zero trailing bits",a1,a1))
return q}}
A.c_.prototype={}
A.ip.prototype={
i(a){var s,r,q,p,o,n,m,l,k
t.L.a(a)
s=a.length
r=s<<3>>>0
q=r/3|0
if(3*q!==r)++q
p=new Uint8Array(q)
for(o=s,n=q;o>=3;o=m){m=o-3
l=a[o-1]&255^(a[o-2]&255)<<8^(a[m]&255)<<16
k=n-1
if(!(k>=0&&k<q))return A.a(p,k)
p[k]=48+(l&7)
k=n-2
if(!(k>=0&&k<q))return A.a(p,k)
p[k]=48+(l>>>3&7)
k=n-3
if(!(k>=0&&k<q))return A.a(p,k)
p[k]=48+(l>>>6&7)
k=n-4
if(!(k>=0&&k<q))return A.a(p,k)
p[k]=48+(l>>>9&7)
k=n-5
if(!(k>=0&&k<q))return A.a(p,k)
p[k]=48+(l>>>12&7)
k=n-6
if(!(k>=0&&k<q))return A.a(p,k)
p[k]=48+(l>>>15&7)
k=n-7
if(!(k>=0&&k<q))return A.a(p,k)
p[k]=48+(l>>>18&7)
n-=8
if(!(n>=0&&n<q))return A.a(p,n)
p[n]=48+(l>>>21&7)}if(o===2){if(1>=s)return A.a(a,1)
l=a[1]&255^(a[0]&255)<<8
k=n-1
if(!(k>=0&&k<q))return A.a(p,k)
p[k]=48+(l&7)
k=n-2
if(!(k>=0&&k<q))return A.a(p,k)
p[k]=48+(l>>>3&7)
k=n-3
if(!(k>=0&&k<q))return A.a(p,k)
p[k]=48+(l>>>6&7)
k=n-4
if(!(k>=0&&k<q))return A.a(p,k)
p[k]=48+(l>>>9&7)
k=n-5
if(!(k>=0&&k<q))return A.a(p,k)
p[k]=48+(l>>>12&7)
k=n-6
if(!(k>=0&&k<q))return A.a(p,k)
p[k]=48+(l>>>15&7)}else if(o===1){if(0>=s)return A.a(a,0)
l=a[0]&255
k=n-1
if(!(k>=0&&k<q))return A.a(p,k)
p[k]=48+(l&7)
k=n-2
if(!(k>=0&&k<q))return A.a(p,k)
p[k]=48+(l>>>3&7)
k=n-3
if(!(k>=0&&k<q))return A.a(p,k)
p[k]=48+(l>>>6&7)}return p}}
A.io.prototype={
i(a){var s,r,q,p,o,n,m,l,k
t.L.a(a)
s=a.a.length
r=3*(s>>>3)
q=s&7
p=0
if(q>0){for(o=0;o<q;++o)p=(p<<3^A.cf(a,o))>>>0;++r
if(q>3||p>255)++r
if(p>65535)++r}n=new Uint8Array(r)
for(m=r;s>=8;s=l){l=s-8
q=(A.cf(a,s-1)^A.cf(a,s-2)<<3^A.cf(a,s-3)<<6^A.cf(a,s-4)<<9^A.cf(a,s-5)<<12^A.cf(a,s-6)<<15^A.cf(a,s-7)<<18^A.cf(a,l)<<21)>>>0
k=m-1
if(!(k>=0&&k<r))return A.a(n,k)
n[k]=q
k=m-2
if(!(k>=0&&k<r))return A.a(n,k)
n[k]=q>>>8
m-=3
if(!(m>=0&&m<r))return A.a(n,m)
n[m]=q>>>16}if(p>0){k=m-1
if(!(k>=0&&k<r))return A.a(n,k)
n[k]=p
if(p>255){k=m-2
if(!(k>=0&&k<r))return A.a(n,k)
n[k]=p>>>8
if(p>65535){k=m-3
if(!(k>=0&&k<r))return A.a(n,k)
n[k]=p>>>16}}}return n}}
A.ek.prototype={
i(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
t.L.a(a)
s=this.c
r=a.length
q=r&3
p=r-q
if(this.e&&q!==0)throw A.e(A.x("Invalid length "+r+": not a multiple of 4",null,null))
o=q>0
n=o?q+1:0
m=(p>>>2)*5+n
l=new Uint8Array(m)
k=A.rS(a,p,l,s,this.d)
if(o){for(o=p+4,j=p,i=0;j<o;++j){if(j<r){if(!(j>=0))return A.a(a,j)
n=a[j]&255}else n=0
i=(i<<8|n)>>>0}h=i/85|0
i=h/85|0
g=h-i*85
h=i/85|0
f=i-h*85
i=h/85|0
e=h-i*85
d=k+1
if(!(i<85))return A.a(s,i)
o=s[i]
if(!(k<m))return A.a(l,k)
l[k]=o
k=d+1
if(!(e>=0&&e<85))return A.a(s,e)
o=s[e]
if(!(d<m))return A.a(l,d)
l[d]=o
if(q>1){d=k+1
if(!(f>=0&&f<85))return A.a(s,f)
o=s[f]
if(!(k<m))return A.a(l,k)
l[k]=o
k=d}if(q>2){d=k+1
if(!(g>=0&&g<85))return A.a(s,g)
q=s[g]
if(!(k<m))return A.a(l,k)
l[k]=q
k=d}}return k===m?l:B.c.D(l,0,k)}}
A.ej.prototype={
i(a){var s
t.L.a(a)
s=this.d
return this.dZ(a,0,a.a.length,s,s)},
dZ(a4,a5,a6,a7,a8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=null,a2="Invalid length",a3="Invalid group at "
t.L.a(a4)
s=this.c
r=this.d
if(r){q=a4.a
p=q.length
for(;;){if(a5<a6){if(!(a5<p))return A.a(q,a5)
o=q.charCodeAt(a5)
if(o!==32)o=o>=9&&o<=13
else o=!0}else o=!1
if(!o)break;++a5}for(;;){if(a6>a5){o=a6-1
if(!(o<p))return A.a(q,o)
o=q.charCodeAt(o)
if(o!==32)o=o>=9&&o<=13
else o=!0}else o=!1
if(!o)break;--a6}o=!1
if(a7)if(a6-a5>=2){if(!(a5<p))return A.a(q,a5)
if(q.charCodeAt(a5)===60){o=a5+1
if(!(o<p))return A.a(q,o)
o=q.charCodeAt(o)===126}}if(o)a5+=2
o=!1
if(a8)if(a6-a5>=2){n=a6-2
if(!(n>=0&&n<p))return A.a(q,n)
if(q.charCodeAt(n)===126){o=a6-1
if(!(o>=0&&o<p))return A.a(q,o)
o=q.charCodeAt(o)===62
q=o}else q=o}else q=o
else q=o
if(q)a6-=2}q=a6-a5
m=B.a.H(q,5)
if(this.e&&m!==0)throw A.e(A.x(a2,a1,a1))
q=B.a.n(q,5)
p=m>1?m-1:0
l=!r
k=new Uint8Array(q*4+p)
for(q=a4.a,p=q.length,j=a5,i=0,h=0,m=0,g=0;j<a6;){o=m===0
if(o&&j+5<=a6){f=A.rO(a4,j,a6,k,g,s)
if(f!==j){g+=B.a.n(f-j,5)*4
j=f
continue}}if(!(j>=0&&j<p))return A.a(q,j)
e=q.charCodeAt(j)
if(r){n=!0
if(e!==122)if(e!==32)n=e>=9&&e<=13}else n=!1
if(n){if(!l){for(d=g,c=m,f=j;f<a6;++f){if(!(f<p))return A.a(q,f)
e=q.charCodeAt(f)
if(e!==32)n=e>=9&&e<=13
else n=!0
if(n)continue
if(e===122&&c===0)d+=4
else{++c
if(c===5){d+=4
c=0}}}if(c>1)d+=c-1
b=new Uint8Array(d)
for(n=k.length,f=0;f<g;++f){if(!(f<n))return A.a(k,f)
a=k[f]
if(!(f<d))return A.a(b,f)
b[f]=a}e=q.charCodeAt(j)
k=b
l=!0}if(e!==122){++j
continue}if(o){g+=4;++j
continue}}if(e>=133)c=-1
else{if(!(e<133))return A.a(s,e)
c=s[e]}if(c<0)throw A.e(A.x("Invalid character "+e+" at "+j,a1,a1))
if(o)h=j
i=i*85+c;++j;++m
if(m===5){if(i>4294967295)throw A.e(A.x(a3+h,a1,a1))
k.$flags&2&&A.d(k)
o=k.length
if(!(g>=0&&g<o))return A.a(k,g)
k[g]=i>>>24
n=g+1
if(!(n<o))return A.a(k,n)
k[n]=i>>>16
n=g+2
if(!(n<o))return A.a(k,n)
k[n]=i>>>8
n=g+3
if(!(n<o))return A.a(k,n)
k[n]=i
g+=4
i=0
m=0}}if(m===1)throw A.e(A.x(a2,a1,a1))
if(m>0){for(j=m;j<5;++j)i=i*85+84
if(i>4294967295)throw A.e(A.x(a3+h,a1,a1))
a0=g+1
k.$flags&2&&A.d(k)
r=k.length
if(!(g>=0&&g<r))return A.a(k,g)
k[g]=i>>>24
if(m>2){g=a0+1
if(!(a0>=0&&a0<r))return A.a(k,a0)
k[a0]=i>>>16}else g=a0
if(m>3){if(!(g>=0&&g<r))return A.a(k,g)
k[g]=i>>>8}}return k}}
A.fz.prototype={
c9(a,b){this.e.t(0,a,B.a.p(b))
return this},
d7(){var s,r,q=this,p=q.b,o=q.c,n=q.d,m=q.e
if(m.a===0)m=null
else{s=t.N
s=A.q8(m,s,s)
m=s}r=new A.cp(q.a,p,o,n,m)
r.cd()
return r}}
A.fB.prototype={
i(a){var s,r,q
a.cd()
s="$"+a.a
r=a.b
if(r!=null&&r.length!==0)s+="$v="+r
r=a.e
if(r!=null&&r.gaa(r)){r=r.gan()
q=A.n(r)
s=s+"$"+A.nP(r,q.h("m(h.E)").a(new A.k4()),q.h("h.E"),t.N).W(0,",")}r=a.c
if(r!=null&&r.length!==0)s=s+"$"+r
r=a.d
return r!=null&&r.length!==0?s+"$"+r:s}}
A.k4.prototype={
$1(a){t.fK.a(a)
return a.a+"="+a.b},
$S:34}
A.fA.prototype={
i(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null
if(a.length===0)throw A.e(A.x("Empty string",d,d))
s=A.k(a.split("$"),t.s)
if(B.d.ga5(s).length!==0)throw A.e(A.x('Does not start with "$"',d,d))
r=t.N
s=A.c7(s,1,d,r)
q=s.ga5(0)
s=s.a3(0,1)
p=d
if(!s.gJ(s)){o=s.ga5(s)
if(B.e.a4(o,"v=")&&!B.e.P(o,",")){p=B.e.ac(o,2)
s=s.a3(0,1)}}n=d
if(!s.gJ(s)){o=s.ga5(s)
if(B.e.P(o,"=")||B.e.P(o,",")){n=A.b3(r,r)
for(r=s.ga5(s).split(","),m=r.length,l=0;l<m;++l){k=r[l]
j=k.split("=")
i=j.length
if(i!==2)throw A.e(A.x('Invalid parameter: "'+k+'"',d,d))
if(0>=i)return A.a(j,0)
h=j[0]
if(n.Y(h))throw A.e(A.x('Duplicate parameter key: "'+h+'"',d,d))
if(1>=i)return A.a(j,1)
n.t(0,h,j[1])}s=s.a3(0,1)}}if(!s.gJ(s)){g=s.ga5(s)
s=s.a3(0,1)}else g=d
if(!s.gJ(s)){f=s.ga5(s)
s=s.a3(0,1)}else f=d
if(!s.gJ(s))throw A.e(A.x("Extra characters at the end",d,d))
e=new A.cp(q,p,g,f,n)
e.cd()
return e}}
A.cp.prototype={
cd(){var s,r,q,p=this,o="params.key",n="must be characters in [a-zA-Z0-9/+.-]",m=p.a
if(!A.oM(m))throw A.e(A.ba(m,"id","must be [a-z0-9-] and under 32 characters"))
m=p.b
if(m!=null&&!A.tf(m))throw A.e(A.ba(m,"version","must be decimal digits without leading zeros"))
m=p.e
if(m!=null)for(m=m.gan(),m=m.gF(m);m.q();){s=m.gu()
r=s.a
q=s.b
if(!A.oM(r))throw A.e(A.ba(r,o,"must be [a-z0-9-] and under 32 chars"))
if(r==="v")throw A.e(A.ba(r,o,"reserved; use version field instead"))
if(!A.mO(q,!0))throw A.e(A.ba(q,"params["+r+"]","value has invalid characters"))}m=p.c
if(m!=null&&!A.mO(m,!1))throw A.e(A.ba(m,"salt",n))
m=p.d
if(m!=null&&!A.mO(m,!1))throw A.e(A.ba(m,"hash",n))},
ae(a,b){var s,r,q,p,o,n=this
if(b==null)return!1
if(n===b)return!0
if(!(b instanceof A.cp))return!1
if(n.a!==b.a||n.b!=b.b||n.c!=b.c||n.d!=b.d)return!1
s=n.e
if(s==null)s=B.aF
r=b.e
if(r==null)r=B.aF
if(s.gm(s)!==r.gm(r))return!1
for(q=s.gan(),q=q.gF(q);q.q();){p=q.gu()
o=p.a
if(!r.Y(o)||r.j(0,o)!==p.b)return!1}return!0},
gR(a){var s,r,q=this,p=q.e,o=0
if(p!=null)for(s=p.gan(),s=s.gF(s);s.q();){r=s.gu()
o^=A.kk(r.a,r.b,B.o,B.o,B.o)}return A.kk(q.a,q.b,q.c,q.d,o)}}
A.dc.prototype={
i(a){var s,r,q,p,o,n,m,l,k,j,i
t.L.a(a)
s=this.c
r=a.length
for(q=this.d,p=!q,o=r,n=0;n<r;++n){m=a[n]&255
if(m<133){if(!(m<133))return A.a(s,m)
l=s[m]<0}else l=!0
if(l)l=m!==32||p
else l=!1
if(l)o+=2}k=new Uint8Array(o)
for(n=0,j=0;n<r;++n){m=a[n]&255
if(m<133&&s[m]>=0){i=j+1
if(!(j<o))return A.a(k,j)
k[j]=m
j=i}else{p=m===32&&q
i=j+1
if(p){if(!(j<o))return A.a(k,j)
k[j]=43
j=i}else{if(!(j<o))return A.a(k,j)
k[j]=37
p=m>>>4
if(!(p<16))return A.a(B.L,p)
p=B.L[p]
if(!(i<o))return A.a(k,i)
k[i]=p
p=j+2
l=B.L[m&15]
if(!(p<o))return A.a(k,p)
k[p]=l
j+=3}}}return k}}
A.eu.prototype={
i(a){var s,r,q,p,o,n,m,l,k,j,i,h=null,g=t.L.a(a).a,f=g.length
for(s=f,r=0;r<f;++r){q=g.charCodeAt(r)
if(q===37){p=r+2
if(p>=f)throw A.e(A.x("Truncated escape at "+r,h,h))
o=r+1
if(!(o<f))return A.a(g,o)
n=g.charCodeAt(o)
m=g.charCodeAt(p)
o=!0
if(n<114)if(m<114){if(!(n<114))return A.a(B.t,n)
if(B.t[n]>=0){if(!(m<114))return A.a(B.t,m)
o=B.t[m]<0}}if(o)throw A.e(A.x("Invalid escape at "+r,h,h))
s-=2
r=p}else if(q>127)throw A.e(A.x("Invalid character "+q+" at "+r,h,h))}l=new Uint8Array(s)
for(o=this.c,r=0,k=0;r<f;++r,++k){q=g.charCodeAt(r)
if(q===37){j=r+1
if(!(j<f))return A.a(g,j)
j=g.charCodeAt(j)
if(!(j<114))return A.a(B.t,j)
j=B.t[j]
r+=2
if(!(r<f))return A.a(g,r)
i=g.charCodeAt(r)
if(!(i<114))return A.a(B.t,i)
i=B.t[i]
if(!(k<s))return A.a(l,k)
l[k]=(j<<4|i)>>>0}else if(q===43&&o){if(!(k<s))return A.a(l,k)
l[k]=32}else{if(!(k<s))return A.a(l,k)
l[k]=q}}return l}}
A.d3.prototype={}
A.kX.prototype={}
A.kW.prototype={}
A.ew.prototype={
i(a){var s=a.length,r=this.a,q=r?64:0,p=new Uint8Array(s+16),o=new A.kX(p,new Int32Array(q))
if(r)A.rR(a,o)
else A.oF(a,0,s,o)
return A.z(o.a,0,o.b)}}
A.ev.prototype={
i(a){var s=a.length,r=this.a,q=r?64:0,p=new Uint16Array(s+16),o=new A.kW(p,new Int32Array(q))
if(r)A.rN(a,o)
else A.oD(a,0,s,o)
return A.z(o.a,0,o.b)}}
A.e1.prototype={}
A.hB.prototype={
aJ(a){var s,r,q,p,o,n,m,l,k,j=null,i=a.length,h=new Uint8Array(i)
for(s=0;s<i;s=q){r=a.charCodeAt(s)
if(r>=128)break
q=s+1
if(!(s<i))return A.a(h,s)
h[s]=r}if(s===i)return h
p=s+(i-s)*3
o=new Uint8Array(p)
for(n=0;n<s;++n){if(!(n<i))return A.a(h,n)
m=h[n]
if(!(n<p))return A.a(o,n)
o[n]=m}while(s<i){r=a.charCodeAt(s)
if(r<128){l=n+1
if(!(n<p))return A.a(o,n)
o[n]=r;++s
n=l}else if(r<2048){l=n+1
if(!(n<p))return A.a(o,n)
o[n]=r>>>6|192
n=l+1
if(!(l<p))return A.a(o,l)
o[l]=r&63|128;++s}else if(r<55296||r>57343){l=n+1
if(!(n<p))return A.a(o,n)
o[n]=r>>>12|224
n=l+1
if(!(l<p))return A.a(o,l)
o[l]=r>>>6&63|128
l=n+1
if(!(n<p))return A.a(o,n)
o[n]=r&63|128;++s
n=l}else{if(r>56319)throw A.e(A.x("Unpaired low surrogate "+r+" at "+s,j,j))
m=s+1
if(m>=i)throw A.e(A.x("Unpaired high surrogate "+r+" at "+s,j,j))
k=a.charCodeAt(m)
if(k<56320||k>57343)throw A.e(A.x("Invalid surrogate pair ("+r+", "+k+") at "+m,j,j))
r=65536+((r-55296<<10|k-56320)>>>0)
l=n+1
if(!(n<p))return A.a(o,n)
o[n]=(r>>>18|240)>>>0
n=l+1
if(!(l<p))return A.a(o,l)
o[l]=r>>>12&63|128
l=n+1
if(!(n<p))return A.a(o,n)
o[n]=r>>>6&63|128
n=l+1
if(!(l<p))return A.a(o,l)
o[l]=r&63|128
s+=2}}return n===p?o:B.c.D(o,0,n)}}
A.hA.prototype={
aP(a){var s,r,q,p=this.a,o=A.qV(t.L.a(a),p),n=o.length,m=A.rF(o,n)
if(m===n)return A.z(o,0,null)
s=new Uint16Array(n)
for(r=0;r<m;++r){if(!(r<n))return A.a(o,r)
q=o[r]
if(!(r<n))return A.a(s,r)
s[r]=q}return A.z(s,0,A.qT(o,m,s,r,!0,p))}}
A.hz.prototype={}
A.fa.prototype={}
A.f9.prototype={}
A.fl.prototype={}
A.fk.prototype={}
A.aT.prototype={}
A.aS.prototype={}
A.fJ.prototype={}
A.fj.prototype={}
A.ic.prototype={
E(){return new A.f8()}}
A.f8.prototype={
N(a,b,c){var s,r=this
t.L.a(a)
for(;b<c;++b){s=r.c
if(!(b<a.length))return A.a(a,b)
s=B.a.H(s+a[b],65521)
r.c=s
r.d=B.a.H(r.d+s,65521)}},
M(){var s=this.d,r=this.c
return new Uint8Array(A.U(A.k([s>>>8,s,r>>>8,r],t.t)))}}
A.fb.prototype={
gbn(){return this.a.d},
i(a){var s,r,q
t.L.a(a)
s=this.a
r=new Uint32Array(256)
q=new Uint32Array(256)
return new A.fc(s,new A.jO(s,r,q,new Uint32Array(768)).i(a))}}
A.jO.prototype={
i(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
t.L.a(a2)
s=new Uint8Array(72)
r=J.r(B.c.gk(s),0,null)
q=this.a
p=new Uint32Array(q.at*256)
o=J.G(B.f.gk(p),0,null)
n=q.d
m=new Uint8Array(n)
this.ea(s,a2)
r.$flags&2&&A.d(r)
l=r.length
if(16>=l)return A.a(r,16)
r[16]=0
for(k=q.c,j=q.as,i=0,h=0;i<k;++i,h+=j){r.$flags&2&&A.d(r)
if(17>=l)return A.a(r,17)
r[17]=i
A.me(1024,s,o,h*1024)}r.$flags&2&&A.d(r)
r[16]=1
for(i=0,h=1;i<k;++i,h+=j){r.$flags&2&&A.d(r)
if(17>=l)return A.a(r,17)
r[17]=i
A.me(1024,s,o,h*1024)}for(l=q.f,q=q.y,g=0;g<l;++g)for(f=0;f<q;++f)for(e=0;e<k;++e)this.e7(p,g,f,e)
d=j-1
c=J.G(B.c.gk(o),d*1024,1024)
for(q=c.length,l=o.length,b=c.$flags|0,h=1;h<k;++h){d+=j
a=d*1024
for(i=0;i<1024;++i,++a){if(!(i<q))return A.a(c,i)
a0=c[i]
if(!(a>=0&&a<l))return A.a(o,a)
a1=o[a]
b&2&&A.d(c)
c[i]=a0^a1}}A.me(n,c,m,0)
return m},
ea(a,b){var s,r,q,p,o,n
t.L.a(b)
s=A.jX(64,null,null,null)
r=this.a
A.bl(s,r.c)
A.bl(s,r.d)
A.bl(s,r.e)
A.bl(s,r.f)
A.bl(s,r.b.c)
A.bl(s,r.a.a)
A.bl(s,b.length)
s.l(0,b)
r=r.r
A.bl(s,r.length)
s.l(0,r)
A.bl(s,0)
A.bl(s,0)
q=s.a1().a
for(r=q.length,p=a.$flags|0,o=0;o<64;++o){if(!(o<r))return A.a(q,o)
n=q[o]
p&2&&A.d(a)
if(!(o<72))return A.a(a,o)
a[o]=n}},
e7(a9,b0,b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=a5.a,a7=a6.a,a8=a7===B.R
if(a7===B.S)a8=b0===0&&b1<a6.z
if(a8){s=a5.d
s.$flags&2&&A.d(s)
s[256]=b0
s[257]=0
s[258]=b2
s[259]=0
s[260]=b1
s[261]=0
r=a6.at
s[262]=r>>>0
s[263]=B.a.n(r,4294967296)
s[264]=a6.f
s[265]=0
s[266]=a7.a
s[267]=0
s[268]=0
s[269]=0}a7=b0===0
if(a7&&b1===0){if(a8){s=a5.d
A.nm(s,268)
a5.bg(s,512,0,256)
a5.bg(s,512,0,512)}q=2}else q=0
s=a6.as
r=a6.Q
p=b1*r
o=b2*s+p+q
n=B.a.H(o,s)===0?o+s-1:o-1
for(m=a6.b!==B.a3,l=!a7,k=s-r,j=a6.c,i=a9.length,h=a5.d,g=b1===0,a6=b1!==a6.y-1,f=(b1+1)*r,e=b0>0,d=q;d<r;++d,++o,++n){if(B.a.H(o,s)===1)n=o-1
if(a8){c=d&127
if(c===0){A.nm(h,268)
a5.bg(h,512,0,256)
a5.bg(h,512,0,512)}b=512+c*2
if(!(b<768))return A.a(h,b)
a=h[b];++b
if(!(b<768))return A.a(h,b)
a0=h[b]}else{b=n*256
if(!(b>=0&&b<i))return A.a(a9,b)
a=a9[b];++b
if(!(b<i))return A.a(a9,b)
a0=a9[b]}a1=B.a.H(a0,j)
if(a7&&g)a1=b2
b=a1===b2
if(a7)if(g)a2=d-1
else if(b)a2=p+d-1
else a2=p+(d===0?-1:0)
else if(b)a2=k+d-1
else a2=k+(d===0?-1:0)
b=A.nn(a2,A.nn(a,a))
a3=l&&a6?f:0
a4=B.a.H(a3+(a2-1-b),s)
b=m&&e
a5.cL(a9,o*256,n*256,(a1*s+a4)*256,b)}},
cL(a2,a3,a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
for(s=this.c,r=this.b,q=a2.length,p=r.$flags|0,o=s.$flags|0,n=0;n<256;++n){m=a5+n
if(!(m>=0&&m<q))return A.a(a2,m)
m=a2[m]
l=a4+n
if(!(l>=0&&l<q))return A.a(a2,l)
l=(m^a2[l])>>>0
p&2&&A.d(r)
r[n]=l
o&2&&A.d(s)
s[n]=l}if(a6)for(n=0;n<256;++n){p=s[n]
m=a3+n
if(!(m>=0&&m<q))return A.a(a2,m)
m=a2[m]
o&2&&A.d(s)
s[n]=(p^m)>>>0}for(n=0,k=0;n<8;++n,k+=16){p=k*2
o=(k+1)*2
m=(k+2)*2
l=(k+3)*2
j=(k+4)*2
i=(k+5)*2
h=(k+6)*2
g=(k+7)*2
f=(k+8)*2
e=(k+9)*2
d=(k+10)*2
c=(k+11)*2
b=(k+12)*2
a=(k+13)*2
a0=(k+14)*2
a1=(k+15)*2
A.aD(r,p,j,f,b)
A.aD(r,o,i,e,a)
A.aD(r,m,h,d,a0)
A.aD(r,l,g,c,a1)
A.aD(r,p,i,d,a1)
A.aD(r,o,h,c,b)
A.aD(r,m,g,f,a)
A.aD(r,l,j,e,a0)}for(n=0,k=0;n<8;++n,k+=2){p=k*2
o=(k+1)*2
m=(k+16)*2
l=(k+17)*2
j=(k+32)*2
i=(k+33)*2
h=(k+48)*2
g=(k+49)*2
f=(k+64)*2
e=(k+65)*2
d=(k+80)*2
c=(k+81)*2
b=(k+96)*2
a=(k+97)*2
a0=(k+112)*2
a1=(k+113)*2
A.aD(r,p,j,f,b)
A.aD(r,o,i,e,a)
A.aD(r,m,h,d,a0)
A.aD(r,l,g,c,a1)
A.aD(r,p,i,d,a1)
A.aD(r,o,h,c,b)
A.aD(r,m,g,f,a)
A.aD(r,l,j,e,a0)}for(p=a2.$flags|0,n=0;n<256;++n){o=a3+n
m=s[n]
l=r[n]
p&2&&A.d(a2)
if(!(o>=0&&o<q))return A.a(a2,o)
a2[o]=(m^l)>>>0}},
bg(a,b,c,d){return this.cL(a,b,c,d,!1)}}
A.ds.prototype={
bf(){return"Argon2Type."+this.b}}
A.fd.prototype={
bf(){return"Argon2Version."+this.b}}
A.fc.prototype={
p(a){return this.b.aT(this.a)}}
A.jN.prototype={
aT(a){var s,r=this,q=t.N
q=new A.fz(r.a.c,A.b3(q,q))
q.b=""+r.b.c
q=q.c9("m",r.e).c9("t",r.f).c9("p",r.c)
s=t.L
q.c=A.bY(s.a(r.r),null,!1,!1)
q.d=A.bY(s.a(a),null,!1,!1)
return B.ad.i(q.d7())}}
A.fg.prototype={
i(a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3={}
t.L.a(a4)
a3.a=a3.b=a3.c=null
s=this.a
r=B.a.A(1,s.b)
q=s.eV(a4)
p=A.q0(s.c)
o=new Uint32Array(A.U(B.cC))
n=J.r(B.f.gk(o),0,18)
m=J.r(B.f.gk(o),72,1024)
a3.b=a3.c=0
l=new A.jV(a3,n,m)
k=p[0]
j=p[1]
i=p[2]
h=p[3]
for(g=n.length,f=n.$flags|0,e=0;e<18;++e){if(!(e<g))return A.a(n,e)
d=n[e]
c=q[e]
f&2&&A.d(n)
n[e]=(d^c)>>>0}for(f=o.length,e=0;e<f;e+=2,b=h,h=j,j=b,b=i,i=k,k=b){a3.c=(a3.c^k)>>>0
a3.b=(a3.b^j)>>>0
l.$0()
d=a3.c
o.$flags&2&&A.d(o)
o[e]=d
d=e+1
c=a3.b
if(!(d<f))return A.a(o,d)
o[d]=c
a3.a=k
a3.a=j}for(a=0;a<r;++a){a3.b=a3.c=0
for(d=n.$flags|0,e=0;e<18;++e){if(!(e<g))return A.a(n,e)
c=n[e]
a0=q[e]
d&2&&A.d(n)
n[e]=(c^a0)>>>0}for(e=0;e<f;){l.$0()
a1=e+1
d=a3.c
o.$flags&2&&A.d(o)
o[e]=d
e=a1+1
d=a3.b
if(!(a1<f))return A.a(o,a1)
o[a1]=d}a3.b=a3.c=0
for(d=n.$flags|0,e=0;e<18;++e){if(!(e<g))return A.a(n,e)
c=n[e]
a0=p[e]
d&2&&A.d(n)
n[e]=(c^a0)>>>0}for(e=0;e<f;){l.$0()
a1=e+1
d=a3.c
o.$flags&2&&A.d(o)
o[e]=d
e=a1+1
d=a3.b
if(!(a1<f))return A.a(o,a1)
o[a1]=d}}a2=new Uint32Array(A.U(B.co))
for(g=a2.length,e=0;e<64;++e){if(0>=g)return A.a(a2,0)
a3.c=a2[0]
if(1>=g)return A.a(a2,1)
a3.b=a2[1]
l.$0()
f=a3.c
a2.$flags&2&&A.d(a2)
a2[0]=f
a2[1]=a3.b
if(2>=g)return A.a(a2,2)
a3.c=a2[2]
if(3>=g)return A.a(a2,3)
a3.b=a2[3]
l.$0()
f=a3.c
a2.$flags&2&&A.d(a2)
a2[2]=f
a2[3]=a3.b
if(4>=g)return A.a(a2,4)
a3.c=a2[4]
if(5>=g)return A.a(a2,5)
a3.b=a2[5]
l.$0()
f=a3.c
a2.$flags&2&&A.d(a2)
a2[4]=f
a2[5]=a3.b}for(f=a2.$flags|0,e=0;e<g;++e){d=A.fi(a2[e])
f&2&&A.d(a2)
a2[e]=d}return new A.fh(s,J.G(B.f.gk(a2),0,23))},
gbn(){return 23}}
A.jV.prototype={
$0(){var s,r,q,p,o=this.a,n=o.c,m=this.b,l=m.length
if(0>=l)return A.a(m,0)
s=(n^m[0])>>>0
o.c=s
n=o.b
r=this.c
q=A.aF(r,s)
if(1>=l)return A.a(m,1)
p=(n^q^m[1])>>>0
o.b=p
q=o.c
n=A.aF(r,p)
if(2>=l)return A.a(m,2)
s=(q^n^m[2])>>>0
o.c=s
n=o.b
q=A.aF(r,s)
if(3>=l)return A.a(m,3)
p=(n^q^m[3])>>>0
o.b=p
q=o.c
n=A.aF(r,p)
if(4>=l)return A.a(m,4)
s=(q^n^m[4])>>>0
o.c=s
n=o.b
q=A.aF(r,s)
if(5>=l)return A.a(m,5)
p=(n^q^m[5])>>>0
o.b=p
q=o.c
n=A.aF(r,p)
if(6>=l)return A.a(m,6)
s=(q^n^m[6])>>>0
o.c=s
n=o.b
q=A.aF(r,s)
if(7>=l)return A.a(m,7)
p=(n^q^m[7])>>>0
o.b=p
q=o.c
n=A.aF(r,p)
if(8>=l)return A.a(m,8)
s=(q^n^m[8])>>>0
o.c=s
n=o.b
q=A.aF(r,s)
if(9>=l)return A.a(m,9)
p=(n^q^m[9])>>>0
o.b=p
q=o.c
n=A.aF(r,p)
if(10>=l)return A.a(m,10)
s=(q^n^m[10])>>>0
o.c=s
n=o.b
q=A.aF(r,s)
if(11>=l)return A.a(m,11)
p=(n^q^m[11])>>>0
o.b=p
q=o.c
n=A.aF(r,p)
if(12>=l)return A.a(m,12)
s=(q^n^m[12])>>>0
o.c=s
n=o.b
q=A.aF(r,s)
if(13>=l)return A.a(m,13)
p=(n^q^m[13])>>>0
o.b=p
q=o.c
n=A.aF(r,p)
if(14>=l)return A.a(m,14)
s=(q^n^m[14])>>>0
o.c=s
n=o.b
q=A.aF(r,s)
if(15>=l)return A.a(m,15)
p=(n^q^m[15])>>>0
o.b=p
q=o.c
r=A.aF(r,p)
if(16>=l)return A.a(m,16)
s=o.c=(q^r^m[16])>>>0
r=o.b
if(17>=l)return A.a(m,17)
p=(r^m[17])>>>0
o.b=p
o.a=s
o.c=p
o.b=s},
$S:0}
A.cT.prototype={
bf(){return"BcryptVersion."+this.b}}
A.fh.prototype={
p(a){return this.b.aT(this.a)}}
A.jT.prototype={
aT(a){var s,r=A.bY(this.c,B.D,!0,!1)
if(a!=null)r+=A.bY(a,B.D,!0,!1)
s=t.N
s=new A.fz(this.a.c,A.b3(s,s))
s.c=B.e.bt(""+this.b,2,"0")
s.d=r
return B.ad.i(s.d7())},
f2(){return this.aT(null)},
eV(a){var s,r,q,p,o,n,m,l,k
t.L.a(a)
s=new Uint32Array(18)
r=J.G(B.f.gk(s),0,null)
q=new Uint8Array(A.U(a))
p=q.length
o=r.$flags|0
n=0
for(;;){m=n<72
if(!(m&&n<p))break
if(!(n<p))return A.a(q,n)
m=q[n]
o&2&&A.d(r)
if(!(n<r.length))return A.a(r,n)
r[n]=m;++n}if(m){l=n+1
o&2&&A.d(r)
if(!(n<r.length))return A.a(r,n)
r[n]=0
n=l}for(p=r.length,o=r.$flags|0,k=0;n<72;++n,++k){if(!(k<p))return A.a(r,k)
m=r[k]
o&2&&A.d(r)
if(!(n<p))return A.a(r,n)
r[n]=m}for(n=0;n<18;++n){k=s[n]
if(!(n<18))return A.a(s,n)
s[n]=(k<<24&4278190080|k<<8&16711680|k>>>8&65280|k>>>24&255)>>>0}return s}}
A.jU.prototype={}
A.ck.prototype={
dC(a,b,c,d){var s,r=this
if(a<1||a>64)throw A.e(A.H("The digest size must be between 1 and 64",null))
r.Q=(4072524040^r.k2)>>>0
r.as=1779033703
r.at=2227873595
r.ax=3144134277
r.ay=4271175723
r.ch=1013904242
r.CW=1595750129
r.cx=2773480762
r.cy=2917565137
r.db=1359893119
r.dx=725511199
r.dy=2600822924
r.fr=4215389547
r.fx=528734635
r.fy=327033209
r.go=1541459225
s=r.z
if(s!=null&&!B.c.gJ(s)){s=s.length
if(s>64)throw A.e(A.H("The key should not be greater than 64 bytes",null))
r.Q=(r.Q^s<<8)>>>0}r.L()},
L(){var s,r,q,p,o,n,m=this
m.a_()
s=m.k1
r=m.Q
r===$&&A.a5()
s.$flags&2&&A.d(s)
q=s.length
if(0>=q)return A.a(s,0)
s[0]=r
r=m.as
r===$&&A.a5()
if(1>=q)return A.a(s,1)
s[1]=r
r=m.at
r===$&&A.a5()
if(2>=q)return A.a(s,2)
s[2]=r
r=m.ax
r===$&&A.a5()
if(3>=q)return A.a(s,3)
s[3]=r
r=m.ay
r===$&&A.a5()
if(4>=q)return A.a(s,4)
s[4]=r
r=m.ch
r===$&&A.a5()
if(5>=q)return A.a(s,5)
s[5]=r
r=m.CW
r===$&&A.a5()
if(6>=q)return A.a(s,6)
s[6]=r
r=m.cx
r===$&&A.a5()
if(7>=q)return A.a(s,7)
s[7]=r
r=m.cy
r===$&&A.a5()
if(8>=q)return A.a(s,8)
s[8]=r
r=m.db
r===$&&A.a5()
if(9>=q)return A.a(s,9)
s[9]=r
r=m.dx
r===$&&A.a5()
if(10>=q)return A.a(s,10)
s[10]=r
r=m.dy
r===$&&A.a5()
if(11>=q)return A.a(s,11)
s[11]=r
r=m.fr
r===$&&A.a5()
if(12>=q)return A.a(s,12)
s[12]=r
r=m.fx
r===$&&A.a5()
if(13>=q)return A.a(s,13)
s[13]=r
r=m.fy
r===$&&A.a5()
if(14>=q)return A.a(s,14)
s[14]=r
r=m.go
r===$&&A.a5()
if(15>=q)return A.a(s,15)
s[15]=r
s=m.z
if(s!=null){for(r=s.length,q=m.f,p=q.$flags|0,o=0;o<r;++o){n=s[o]
p&2&&A.d(q)
if(!(o<q.length))return A.a(q,o)
q[o]=n}for(s=m.e;o<s;++o){p&2&&A.d(q)
if(!(o<q.length))return A.a(q,o)
q[o]=0}m.d=m.c=s}},
N(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
for(s=n.f,r=s.$flags|0,q=n.e;b<c;++b,n.c=p+1,++n.d){p=n.c
if(p===q){n.C()
p=n.c=0}if(!(b<a.length))return A.a(a,b)
o=a[b]
r&2&&A.d(s)
if(!(p>=0&&p<s.length))return A.a(s,p)
s[p]=o}},
al(a,b,c){var s,r,q,p,o,n,m,l,k,j=this
t.T.a(a)
for(s=j.id,r=j.k1,q=r.length,p=s.$flags|0,o=0;o<16;++o){if(!(o<q))return A.a(r,o)
n=r[o]
p&2&&A.d(s)
s[o]=n
s[16+o]=B.di[o]}n=s[24]
m=j.d
p&2&&A.d(s)
s[24]=(n^m>>>0)>>>0
s[25]=(s[25]^B.a.v(m,32))>>>0
if(c){s[28]=(s[28]^4294967295)>>>0
s[29]=(s[29]^4294967295)>>>0}for(o=0;o<12;++o){l=B.cB[o]
p=j.ga7()
A.cl(s,0,8,16,24,p,l[0],l[1])
A.cl(s,2,10,18,26,p,l[2],l[3])
A.cl(s,4,12,20,28,p,l[4],l[5])
A.cl(s,6,14,22,30,p,l[6],l[7])
A.cl(s,0,10,20,30,p,l[8],l[9])
A.cl(s,2,12,22,24,p,l[10],l[11])
A.cl(s,4,14,16,26,p,l[12],l[13])
A.cl(s,6,8,18,28,p,l[14],l[15])}for(p=r.$flags|0,o=0;o<16;++o){if(!(o<q))return A.a(r,o)
n=r[o]
m=s[o]
k=s[16+o]
p&2&&A.d(r)
r[o]=(n^m^k)>>>0}},
C(){return this.al(null,0,!1)},
G(a){return this.al(a,0,!1)},
B(a,b){return this.al(a,b,!1)},
M(){var s,r,q,p,o=this
for(s=o.e,r=o.f,q=r.$flags|0;p=o.c,p<s;o.c=p+1){q&2&&A.d(r)
if(!(p>=0&&p<r.length))return A.a(r,p)
r[p]=0}o.al(r,0,!0)
return B.c.D(J.G(B.f.gk(o.k1),0,null),0,o.k2)}}
A.cm.prototype={
dD(a,b,c,d){var s,r=this
if(a<1||a>32)throw A.e(A.H("The digest size must be between 1 and 32",null))
r.Q=(1795745383^r.db)>>>0
r.as=3144134277
r.at=1013904242
r.ax=2773480762
r.ay=1359893119
r.ch=2600822924
r.CW=528734635
r.cx=1541459225
s=r.z
if(s!=null&&!B.c.gJ(s)){s=s.length
if(s>32)throw A.e(A.H("The key should not be greater than 32 bytes",null))
r.Q=(r.Q^s<<8)>>>0}r.L()},
L(){var s,r,q,p,o,n,m=this
m.a_()
s=m.cy
r=m.Q
r===$&&A.a5()
s.$flags&2&&A.d(s)
q=s.length
if(0>=q)return A.a(s,0)
s[0]=r
r=m.as
r===$&&A.a5()
if(1>=q)return A.a(s,1)
s[1]=r
r=m.at
r===$&&A.a5()
if(2>=q)return A.a(s,2)
s[2]=r
r=m.ax
r===$&&A.a5()
if(3>=q)return A.a(s,3)
s[3]=r
r=m.ay
r===$&&A.a5()
if(4>=q)return A.a(s,4)
s[4]=r
r=m.ch
r===$&&A.a5()
if(5>=q)return A.a(s,5)
s[5]=r
r=m.CW
r===$&&A.a5()
if(6>=q)return A.a(s,6)
s[6]=r
r=m.cx
r===$&&A.a5()
if(7>=q)return A.a(s,7)
s[7]=r
s=m.z
if(s!=null){for(r=s.length,q=m.f,p=q.$flags|0,o=0;o<r;++o){n=s[o]
p&2&&A.d(q)
if(!(o<q.length))return A.a(q,o)
q[o]=n}for(s=m.e;o<s;++o){p&2&&A.d(q)
if(!(o<q.length))return A.a(q,o)
q[o]=0}m.d=m.c=s}},
N(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
for(s=n.f,r=s.$flags|0,q=n.e;b<c;++b,n.c=p+1,++n.d){p=n.c
if(p===q){n.C()
p=n.c=0}if(!(b<a.length))return A.a(a,b)
o=a[b]
r&2&&A.d(s)
if(!(p>=0&&p<s.length))return A.a(s,p)
s[p]=o}},
al(a4,a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3
t.T.a(a4)
s=this.ga7()
r=this.cy
q=r.length
if(0>=q)return A.a(r,0)
p=r[0]
if(1>=q)return A.a(r,1)
o=r[1]
if(2>=q)return A.a(r,2)
n=r[2]
if(3>=q)return A.a(r,3)
m=r[3]
if(4>=q)return A.a(r,4)
l=r[4]
if(5>=q)return A.a(r,5)
k=r[5]
if(6>=q)return A.a(r,6)
j=r[6]
if(7>=q)return A.a(r,7)
i=r[7]
q=this.d
h=1359893119^q>>>0
g=2600822924^B.a.v(q,32)
f=a6?3766232660:528734635
for(q=s.length,e=p,d=1779033703,c=3144134277,b=1013904242,a=2773480762,a0=1541459225,a1=0;a1<10;++a1){a2=B.cp[a1]
a3=a2[0]
if(!(a3<q))return A.a(s,a3)
e+=l+s[a3]
a3=h^e
h=(a3>>>16|a3<<16)>>>0
d+=h
a3=l^d
l=(a3>>>12|a3<<20)>>>0
a3=a2[1]
if(!(a3<q))return A.a(s,a3)
e+=l+s[a3]
a3=h^e
h=(a3>>>8|a3<<24)>>>0
d+=h
a3=l^d
l=(a3>>>7|a3<<25)>>>0
a3=a2[2]
if(!(a3<q))return A.a(s,a3)
o+=k+s[a3]
a3=g^o
g=(a3>>>16|a3<<16)>>>0
c+=g
a3=k^c
k=(a3>>>12|a3<<20)>>>0
a3=a2[3]
if(!(a3<q))return A.a(s,a3)
o+=k+s[a3]
a3=g^o
g=(a3>>>8|a3<<24)>>>0
c+=g
a3=k^c
k=(a3>>>7|a3<<25)>>>0
a3=a2[4]
if(!(a3<q))return A.a(s,a3)
n+=j+s[a3]
a3=f^n
f=(a3>>>16|a3<<16)>>>0
b+=f
a3=j^b
j=(a3>>>12|a3<<20)>>>0
a3=a2[5]
if(!(a3<q))return A.a(s,a3)
n+=j+s[a3]
a3=f^n
f=(a3>>>8|a3<<24)>>>0
b+=f
a3=j^b
j=(a3>>>7|a3<<25)>>>0
a3=a2[6]
if(!(a3<q))return A.a(s,a3)
m+=i+s[a3]
a3=a0^m
a0=(a3>>>16|a3<<16)>>>0
a+=a0
a3=i^a
i=(a3>>>12|a3<<20)>>>0
a3=a2[7]
if(!(a3<q))return A.a(s,a3)
m+=i+s[a3]
a3=a0^m
a0=(a3>>>8|a3<<24)>>>0
a+=a0
a3=i^a
i=(a3>>>7|a3<<25)>>>0
a3=a2[8]
if(!(a3<q))return A.a(s,a3)
e+=k+s[a3]
a3=a0^e
a0=(a3>>>16|a3<<16)>>>0
b+=a0
a3=k^b
k=(a3>>>12|a3<<20)>>>0
a3=a2[9]
if(!(a3<q))return A.a(s,a3)
e+=k+s[a3]
a3=a0^e
a0=(a3>>>8|a3<<24)>>>0
b+=a0
a3=k^b
k=(a3>>>7|a3<<25)>>>0
a3=a2[10]
if(!(a3<q))return A.a(s,a3)
o+=j+s[a3]
a3=h^o
h=(a3>>>16|a3<<16)>>>0
a+=h
a3=j^a
j=(a3>>>12|a3<<20)>>>0
a3=a2[11]
if(!(a3<q))return A.a(s,a3)
o+=j+s[a3]
a3=h^o
h=(a3>>>8|a3<<24)>>>0
a+=h
a3=j^a
j=(a3>>>7|a3<<25)>>>0
a3=a2[12]
if(!(a3<q))return A.a(s,a3)
n+=i+s[a3]
a3=g^n
g=(a3>>>16|a3<<16)>>>0
d+=g
a3=i^d
i=(a3>>>12|a3<<20)>>>0
a3=a2[13]
if(!(a3<q))return A.a(s,a3)
n+=i+s[a3]
a3=g^n
g=(a3>>>8|a3<<24)>>>0
d+=g
a3=i^d
i=(a3>>>7|a3<<25)>>>0
a3=a2[14]
if(!(a3<q))return A.a(s,a3)
m+=l+s[a3]
a3=f^m
f=(a3>>>16|a3<<16)>>>0
c+=f
a3=l^c
l=(a3>>>12|a3<<20)>>>0
a3=a2[15]
if(!(a3<q))return A.a(s,a3)
m+=l+s[a3]
a3=f^m
f=(a3>>>8|a3<<24)>>>0
c+=f
a3=l^c
l=(a3>>>7|a3<<25)>>>0}r.$flags&2&&A.d(r)
r[0]=(p^e^d)>>>0
r[1]=(r[1]^o^c)>>>0
r[2]=(r[2]^n^b)>>>0
r[3]=(r[3]^m^a)>>>0
r[4]=(r[4]^l^h)>>>0
r[5]=(r[5]^k^g)>>>0
r[6]=(r[6]^j^f)>>>0
r[7]=(r[7]^i^a0)>>>0},
C(){return this.al(null,0,!1)},
G(a){return this.al(a,0,!1)},
B(a,b){return this.al(a,b,!1)},
M(){var s,r,q,p,o=this
for(s=o.e,r=o.f,q=r.$flags|0;p=o.c,p<s;o.c=p+1){q&2&&A.d(r)
if(!(p>=0&&p<r.length))return A.a(r,p)
r[p]=0}o.al(r,0,!0)
return B.c.D(J.G(B.f.gk(o.cy),0,null),0,o.db)}}
A.k1.prototype={}
A.fn.prototype={
M(){var s=this.r=(this.r^this.d)>>>0
return new Uint8Array(A.U(A.k([s>>>8,s],t.t)))}}
A.fo.prototype={
aU(){var s,r,q,p,o,n
for(s=this.e,r=0,q=0;r<16;++r)q=(q^B.a.A(B.a.v(s,r)&1,15-r))>>>0
for(s=this.f,p=s.$flags|0,r=0;r<256;++r){for(o=r,n=0;n<8;++n)o=((o&1)*q^o>>>1)>>>0
p&2&&A.d(s)
s[r]=o}},
N(a,b,c){var s,r
t.L.a(a)
for(s=this.f;b<c;++b){r=this.r
if(!(b<a.length))return A.a(a,b)
this.r=(s[(r^a[b])&255]^r>>>8)>>>0}}}
A.k2.prototype={}
A.fq.prototype={
M(){var s=this.r=(this.r^this.d)>>>0
return new Uint8Array(A.U(A.k([s>>>24,s>>>16,s>>>8,s],t.t)))}}
A.fr.prototype={
aU(){var s,r,q,p,o,n
for(s=this.e,r=0,q=0;r<32;++r)q=(q^B.a.A(B.a.v(s,r)&1,31-r))>>>0
for(s=this.f,p=s.$flags|0,r=0;r<256;++r){for(o=r,n=0;n<8;++n)o=((o&1)*q^o>>>1)>>>0
p&2&&A.d(s)
s[r]=o}},
N(a,b,c){var s,r
t.L.a(a)
for(s=this.f;b<c;++b){r=this.r
if(!(b<a.length))return A.a(a,b)
this.r=(s[(r^a[b])&255]^r>>>8)>>>0}}}
A.k3.prototype={}
A.ft.prototype={
M(){var s=this,r=s.y=(s.y^s.r)>>>0,q=s.z=(s.z^s.w)>>>0
return new Uint8Array(A.U(A.k([r>>>24,r>>>16,r>>>8,r,q>>>24,q>>>16,q>>>8,q],t.t)))}}
A.fu.prototype={
aU(){var s,r,q,p,o,n,m,l,k,j
for(s=this.c,r=this.d,q=0,p=0,o=0;q<32;++q){n=31-q
o=(o^B.a.A(B.a.v(s,q)&1,n))>>>0
p=(p^B.a.A(B.a.v(r,q)&1,n))>>>0}for(s=this.x,r=s.$flags|0,q=0;q<512;q+=2){m=q>>>1
for(l=0,k=0;l<8;++l){j=m&1
m=(j*o^(k&1)<<31^m>>>1)>>>0
k=(j*p^k>>>1)>>>0}r&2&&A.d(s)
s[q]=k
n=q+1
if(!(n<512))return A.a(s,n)
s[n]=m}},
N(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
for(s=n.x;b<c;++b){r=n.z
if(!(b<a.length))return A.a(a,b)
q=((r^a[b])&255)<<1
p=q+1
if(!(p<512))return A.a(s,p)
p=s[p]
o=n.y
n.z=(p^(o&255)<<24^r>>>8)>>>0
if(!(q<512))return A.a(s,q)
n.y=(s[q]^o>>>8)>>>0}}}
A.bu.prototype={
gbr(){var s=this.r
if(s===$)s=this.r=new Uint8Array(this.e.e)
return s},
gc7(){var s=this.w
if(s===$)s=this.w=new Uint8Array(this.e.e)
return s},
co(a,b,c){var s,r,q,p,o,n=this,m=n.e,l=m.e
if(b.length>l){m.L()
m.l(0,b)
s=m.M()}else s=b
for(r=s.length,q=0;q<r;++q){p=n.gbr()
o=s[q]
p.$flags&2&&A.d(p)
if(!(q<p.length))return A.a(p,q)
p[q]=o^54
o=n.gc7()
p=s[q]
o.$flags&2&&A.d(o)
if(!(q<o.length))return A.a(o,q)
o[q]=p^92}for(;q<l;++q){r=n.gbr()
r.$flags&2&&A.d(r)
if(!(q<r.length))return A.a(r,q)
r[q]=54
r=n.gc7()
r.$flags&2&&A.d(r)
if(!(q<r.length))return A.a(r,q)
r[q]=92}m.L()
m.l(0,n.gbr())},
N(a,b,c){this.e.N(t.L.a(a),b,c)},
M(){var s=this.e,r=s.M()
s.L()
s.l(0,this.gc7())
s.l(0,r)
return s.M()}}
A.fS.prototype={}
A.fT.prototype={}
A.fU.prototype={}
A.fV.prototype={}
A.dL.prototype={
gdw(){var s,r=this,q=r.at
if(q===$){s=r.ga7()
r.at!==$&&A.b8()
r.at=s
q=s}return q},
L(){var s=this.f
B.c.aA(s,0,s.length,0)
this.a_()},
N(a,b,c){var s,r,q,p,o,n,m,l=this
t.L.a(a)
for(s=l.f,r=s.length,q=s.$flags|0,p=l.e;b<c;++b,l.c=o+1){o=l.c
if(o===p){l.C()
o=l.c=0}if(!(o>=0&&o<r))return A.a(s,o)
n=s[o]
if(!(b<a.length))return A.a(a,b)
m=a[b]
q&2&&A.d(s)
s[o]=(n^m)>>>0}if(l.c===p){l.G(s)
l.c=0}},
B(a,b){var s,r,q
t.T.a(a)
for(s=this.as,r=0;r<48;r+=2){q=this.gdw()
A.fW(q,0,10,20,30,40,s,50)
A.fW(q,2,12,22,32,42,s,52)
A.fW(q,4,14,24,34,44,s,54)
A.fW(q,6,16,26,36,46,s,56)
A.fW(q,8,18,28,38,48,s,58)
A.a_(1,s,52,s,60)
A.W(s,58,s,60,s,60)
A.W(s,60,q,0,s,0)
A.W(s,60,q,10,s,32)
A.a_(36,s,32,s,32)
A.W(s,60,q,20,s,14)
A.a_(3,s,14,s,14)
A.W(s,60,q,30,s,46)
A.a_(41,s,46,s,46)
A.W(s,60,q,40,s,28)
A.a_(18,s,28,s,28)
A.a_(1,s,54,s,60)
A.W(s,50,s,60,s,60)
A.W(s,60,q,2,s,20)
A.a_(1,s,20,s,20)
A.W(s,60,q,12,s,2)
A.a_(44,s,2,s,2)
A.W(s,60,q,22,s,34)
A.a_(10,s,34,s,34)
A.W(s,60,q,32,s,16)
A.a_(45,s,16,s,16)
A.W(s,60,q,42,s,48)
A.a_(2,s,48,s,48)
A.a_(1,s,56,s,60)
A.W(s,60,s,52,s,60)
A.W(s,60,q,4,s,40)
A.a_(62,s,40,s,40)
A.W(s,60,q,14,s,22)
A.a_(6,s,22,s,22)
A.W(s,60,q,24,s,4)
A.a_(43,s,4,s,4)
A.W(s,60,q,34,s,36)
A.a_(15,s,36,s,36)
A.W(s,60,q,44,s,18)
A.a_(61,s,18,s,18)
A.a_(1,s,58,s,60)
A.W(s,54,s,60,s,60)
A.W(s,60,q,6,s,10)
A.a_(28,s,10,s,10)
A.W(s,60,q,16,s,42)
A.a_(55,s,42,s,42)
A.W(s,60,q,26,s,24)
A.a_(25,s,24,s,24)
A.W(s,60,q,36,s,6)
A.a_(21,s,6,s,6)
A.W(s,60,q,46,s,38)
A.a_(56,s,38,s,38)
A.a_(1,s,50,s,60)
A.W(s,56,s,60,s,60)
A.W(s,60,q,8,s,30)
A.a_(27,s,30,s,30)
A.W(s,60,q,18,s,12)
A.a_(20,s,12,s,12)
A.W(s,60,q,28,s,44)
A.a_(39,s,44,s,44)
A.W(s,60,q,38,s,26)
A.a_(8,s,26,s,26)
A.W(s,60,q,48,s,8)
A.a_(14,s,8,s,8)
A.a3(s,0,2,4,q,0)
A.W(q,0,B.dm,r,q,0)
A.a3(s,2,4,6,q,2)
A.a3(s,4,6,8,q,4)
A.a3(s,6,8,0,q,6)
A.a3(s,8,0,2,q,8)
A.a3(s,10,12,14,q,10)
A.a3(s,12,14,16,q,12)
A.a3(s,14,16,18,q,14)
A.a3(s,16,18,10,q,16)
A.a3(s,18,10,12,q,18)
A.a3(s,20,22,24,q,20)
A.a3(s,22,24,26,q,22)
A.a3(s,24,26,28,q,24)
A.a3(s,26,28,20,q,26)
A.a3(s,28,20,22,q,28)
A.a3(s,30,32,34,q,30)
A.a3(s,32,34,36,q,32)
A.a3(s,34,36,38,q,34)
A.a3(s,36,38,30,q,36)
A.a3(s,38,30,32,q,38)
A.a3(s,40,42,44,q,40)
A.a3(s,42,44,46,q,42)
A.a3(s,44,46,48,q,44)
A.a3(s,46,48,40,q,46)
A.a3(s,48,40,42,q,48)}},
C(){return this.B(null,0)},
G(a){return this.B(a,0)},
M(){var s,r,q,p,o,n,m=this,l=m.c,k=m.e
if(l===k){m.C()
l=m.c=0}s=m.f
r=s.length
if(!(l>=0&&l<r))return A.a(s,l)
q=s[l]
s.$flags&2&&A.d(s)
s[l]=q^m.Q
q=k-1
if(!(q>=0&&q<r))return A.a(s,q)
s[q]=s[q]^128
m.C()
l=m.ax
if(l<=m.z)return B.c.D(s,0,l)
p=new Uint8Array(l)
for(o=0,n=0;o<l;++o,++n){if(n===k){m.C()
n=0}if(!(n<r))return A.a(s,n)
q=s[n]
if(!(o<l))return A.a(p,o)
p[o]=q}return p}}
A.fZ.prototype={
L(){B.c.aA(this.z,0,16,0)
B.c.aA(this.Q,0,16,0)
this.a_()},
N(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
for(s=n.f,r=s.$flags|0,q=n.e;b<c;++b,n.c=p+1){p=n.c
if(p===q){n.G(s)
p=n.c=0}if(!(b<a.length))return A.a(a,b)
o=a[b]
r&2&&A.d(s)
if(!(p>=0&&p<s.length))return A.a(s,p)
s[p]=o}if(n.c===q){n.G(s)
n.c=0}},
B(a,b){var s,r,q,p,o,n,m,l
t.L.a(a)
for(s=this.z,r=a.length,q=s.$flags|0,p=0;p<16;++p){if(!(p<r))return A.a(a,p)
o=a[p]
q&2&&A.d(s)
s[16+p]=o
s[32+p]=(a[p]^s[p])>>>0}for(p=0,n=0;p<18;++p){for(m=0;m<48;++m){o=s[m]
if(!(n>=0&&n<256))return A.a(B.J,n)
n=o^B.J[n]
q&2&&A.d(s)
s[m]=n}n=n+p&255}s=this.Q
n=s[15]
for(q=s.$flags|0,p=0;p<16;++p){o=s[p]
if(!(p<r))return A.a(a,p)
l=(a[p]^n)>>>0
if(!(l<256))return A.a(B.J,l)
n=o^B.J[l]
q&2&&A.d(s)
s[p]=n}},
G(a){return this.B(a,0)},
M(){var s=this,r=s.e-s.c
if(!(r>=0&&r<17))return A.a(B.ap,r)
s.N(B.ap[r],0,r)
s.G(s.Q)
return B.c.D(s.z,0,16)}}
A.h_.prototype={
L(){B.f.af(this.z,0,B.x)
this.a_()},
N(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
n.d=n.d+(c-b)
for(s=n.f,r=s.$flags|0,q=n.e;b<c;++b,n.c=p+1){p=n.c
if(p===q){n.C()
p=n.c=0}if(!(b<a.length))return A.a(a,b)
o=a[b]
r&2&&A.d(s)
if(!(p>=0&&p<s.length))return A.a(s,p)
s[p]=o}if(n.c===q){n.G(s)
n.c=0}},
B(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g
t.T.a(a)
s=this.ga7()
r=this.z
q=r.length
if(0>=q)return A.a(r,0)
p=r[0]
if(1>=q)return A.a(r,1)
o=r[1]
if(2>=q)return A.a(r,2)
n=r[2]
if(3>=q)return A.a(r,3)
m=r[3]
for(q=s.length,l=p,k=0;k<16;++k,l=m,m=n,n=o,o=h){if(!(k<q))return A.a(s,k)
j=l+((o&n|~o&m)>>>0)+s[k]>>>0
i=B.Z[k]
h=(B.a.V(j,i)|B.a.K(j,32-i))>>>0}for(k=16;k<32;++k,l=m,m=n,n=o,o=h){g=(k>>>2&3)+((k&3)<<2)
if(!(g<q))return A.a(s,g)
j=l+((o&n|o&m|n&m)>>>0)+1518500249+s[g]>>>0
i=B.Z[k]
h=(B.a.V(j,i)|B.a.K(j,32-i))>>>0}for(k=32;k<48;++k,l=m,m=n,n=o,o=h){g=(k&1)<<3|(k&2)<<1|k>>>1&2|k>>>3&1
if(!(g<q))return A.a(s,g)
j=l+((o^n^m)>>>0)+1859775393+s[g]>>>0
i=B.Z[k]
h=(B.a.V(j,i)|B.a.K(j,32-i))>>>0}r.$flags&2&&A.d(r)
r[0]=p+l
r[1]=r[1]+o
r[2]=r[2]+n
r[3]=r[3]+m},
C(){return this.B(null,0)},
G(a){return this.B(a,0)},
M(){var s,r=this,q=r.f,p=r.c,o=r.c=p+1
q.$flags&2&&A.d(q)
s=q.length
if(!(p>=0&&p<s))return A.a(q,p)
q[p]=128
if(o>56){for(p=o;p<64;++p,r.c=p){if(!(p<s))return A.a(q,p)
q[p]=0}r.C()
r.c=0
p=0}else p=o
for(;p<56;++p,r.c=p){if(!(p>=0&&p<s))return A.a(q,p)
q[p]=0}q=r.gaI()
p=r.d
q.$flags&2&&A.d(q,11)
q.setUint32(56,p<<3>>>0,!0)
q.setUint32(60,B.a.v(r.d<<3>>>0,32),!0)
r.C()
return B.c.D(J.G(B.f.gk(r.z),0,null),0,16)},
gbq(){return 16}}
A.h0.prototype={
L(){B.f.af(this.z,0,B.x)
this.a_()},
N(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
n.d=n.d+(c-b)
for(s=n.f,r=s.$flags|0,q=n.e;b<c;++b,n.c=p+1){p=n.c
if(p===q){n.C()
p=n.c=0}if(!(b<a.length))return A.a(a,b)
o=a[b]
r&2&&A.d(s)
if(!(p>=0&&p<s.length))return A.a(s,p)
s[p]=o}if(n.c===q){n.G(s)
n.c=0}},
B(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f
t.T.a(a)
s=this.ga7()
r=this.z
q=r.length
if(0>=q)return A.a(r,0)
p=r[0]
if(1>=q)return A.a(r,1)
o=r[1]
if(2>=q)return A.a(r,2)
n=r[2]
if(3>=q)return A.a(r,3)
m=r[3]
for(q=s.length,l=p,k=0;k<16;++k,l=m,m=n,n=o,o=g){j=B.M[k]
if(!(k<q))return A.a(s,k)
i=l+((o&n|~o&m)>>>0)+j+s[k]>>>0
h=B.G[k]
g=o+((B.a.V(i,h)|B.a.K(i,32-h))>>>0)}for(k=16;k<32;++k,l=m,m=n,n=o,o=g){f=(k<<2>>>0)+k+1&15
j=B.M[k]
if(!(f<q))return A.a(s,f)
i=l+((m&o|~m&n)>>>0)+j+s[f]>>>0
h=B.G[k]
g=o+((B.a.V(i,h)|B.a.K(i,32-h))>>>0)}for(k=32;k<48;++k,l=m,m=n,n=o,o=g){f=(k<<1>>>0)+k+5&15
j=B.M[k]
if(!(f<q))return A.a(s,f)
i=l+((o^n^m)>>>0)+j+s[f]>>>0
h=B.G[k]
g=o+((B.a.V(i,h)|B.a.K(i,32-h))>>>0)}for(k=48;k<64;++k,l=m,m=n,n=o,o=g){f=(k<<3>>>0)-k&15
j=B.M[k]
if(!(f<q))return A.a(s,f)
i=l+((n^(o|~m))>>>0)+j+s[f]>>>0
h=B.G[k]
g=o+((B.a.V(i,h)|B.a.K(i,32-h))>>>0)}r.$flags&2&&A.d(r)
r[0]=p+l
r[1]=r[1]+o
r[2]=r[2]+n
r[3]=r[3]+m},
C(){return this.B(null,0)},
G(a){return this.B(a,0)},
M(){var s,r=this,q=r.f,p=r.c,o=r.c=p+1
q.$flags&2&&A.d(q)
s=q.length
if(!(p>=0&&p<s))return A.a(q,p)
q[p]=128
if(o>56){for(p=o;p<64;++p,r.c=p){if(!(p<s))return A.a(q,p)
q[p]=0}r.C()
r.c=0
p=0}else p=o
for(;p<56;++p,r.c=p){if(!(p>=0&&p<s))return A.a(q,p)
q[p]=0}q=r.gaI()
p=r.d
q.$flags&2&&A.d(q,11)
q.setUint32(56,p<<3>>>0,!0)
q.setUint32(60,B.a.v(r.d<<3>>>0,32),!0)
r.C()
return B.c.D(J.G(B.f.gk(r.z),0,null),0,16)}}
A.kl.prototype={
i(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=this
t.L.a(a1)
s=a0.d
r=new Uint8Array(s)
q=a0.a
p=A.qf(q.a,a1,q.$ti.c)
for(q=a0.c,o=p.e,n=a0.b,m=t.t,l=1,k=0;k<s;++l){o.L()
j=p.gbr()
o.l(0,j)
p.bA()
p.l(0,n)
p.l(0,A.k([l>>>24,l>>>16,l>>>8,l],m))
i=p.a1().a
for(h=i.length,g=i,f=1;f<q;++f){o.L()
o.l(0,j)
p.bA()
p.l(0,g)
g=p.a1().a
for(e=g.length,d=i.$flags|0,c=0;c<e;++c){if(!(c<h))return A.a(i,c)
b=i[c]
a=g[c]
d&2&&A.d(i)
i[c]=b^a}}j=g.length
c=0
for(;;){if(!(c<j&&k<s))break
if(!(c<h))return A.a(i,c)
e=i[c]
if(!(k>=0&&k<s))return A.a(r,k)
r[k]=e;++c;++k}}return new A.bd(r)},
gbn(){return this.d}}
A.km.prototype={}
A.cv.prototype={
cp(a){var s,r,q=this,p=a.length
if(p!==16&&p!==32)throw A.e(A.H("The key length must be either 16 or 32 bytes",null))
s=q.Q=$.at()
for(r=15;r>=0;--r){s=s.A(0,8)
q.Q=s
if(!(r<p))return A.a(a,r)
s=s.ab(0,A.d9(a[r]&B.d1[r]))
q.Q=s}if(p===32){s=q.as=$.at()
for(r=31;r>=16;--r){s=s.A(0,8)
q.as=s
if(!(r<p))return A.a(a,r)
s=s.ab(0,A.d9(a[r]))
q.as=s}}},
L(){this.at=this.z=$.at()
this.a_()},
N(a,b,c){var s,r,q,p=this
t.L.a(a)
for(s=p.e,r=p.ay;b<c;++b,++p.c){if(p.c===s){q=p.z.ab(0,$.aL().A(0,128))
p.z=q
p.at=p.at.ab(0,q).aq(0,p.Q).H(0,r)
p.z=$.at()
p.c=0}q=p.z
if(!(b<a.length))return A.a(a,b)
p.z=q.ab(0,A.d9(a[b]).A(0,p.c<<3>>>0))}if(p.c===s){p.z=p.z.ab(0,$.aL().A(0,128))
p.C()
p.z=$.at()
p.c=0}},
B(a,b){var s=this
t.T.a(a)
s.at=s.at.ab(0,s.z).aq(0,s.Q).H(0,s.ay)},
C(){return this.B(null,0)},
G(a){return this.B(a,0)},
M(){var s,r,q=this,p=q.c
if(p>0){q.z=q.z.ab(0,$.aL().A(0,p<<3>>>0))
q.C()}p=q.at.ab(0,q.as)
q.at=p
s=q.ax
p=p.H(0,s)
r=$.aL()
return J.G(B.f.gk(new Uint32Array(A.U(A.k([p.b7(0,r.A(0,32).aj(0,r)).aC(0),q.at.aV(0,32).H(0,s).b7(0,r.A(0,32).aj(0,r)).aC(0),q.at.aV(0,64).H(0,s).b7(0,r.A(0,32).aj(0,r)).aC(0),q.at.aV(0,96).H(0,s).b7(0,r.A(0,32).aj(0,r)).aC(0)],t.t)))),0,null)}}
A.h9.prototype={
L(){B.f.af(this.z,0,B.x)
this.a_()},
N(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
n.d=n.d+(c-b)
for(s=n.f,r=s.$flags|0,q=n.e;b<c;++b,n.c=p+1){p=n.c
if(p===q){n.C()
p=n.c=0}if(!(b<a.length))return A.a(a,b)
o=a[b]
r&2&&A.d(s)
if(!(p>=0&&p<s.length))return A.a(s,p)
s[p]=o}if(n.c===q){n.G(s)
n.c=0}},
B(a8,a9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7
t.T.a(a8)
s=this.z
r=s.length
if(0>=r)return A.a(s,0)
q=s[0]
if(1>=r)return A.a(s,1)
p=s[1]
if(2>=r)return A.a(s,2)
o=s[2]
if(3>=r)return A.a(s,3)
n=s[3]
r=this.ga7()
m=r.length
if(0>=m)return A.a(r,0)
l=r[0]
if(1>=m)return A.a(r,1)
k=r[1]
if(2>=m)return A.a(r,2)
j=r[2]
if(3>=m)return A.a(r,3)
i=r[3]
if(4>=m)return A.a(r,4)
h=r[4]
if(5>=m)return A.a(r,5)
g=r[5]
if(6>=m)return A.a(r,6)
f=r[6]
if(7>=m)return A.a(r,7)
e=r[7]
if(8>=m)return A.a(r,8)
d=r[8]
if(9>=m)return A.a(r,9)
c=r[9]
if(10>=m)return A.a(r,10)
b=r[10]
if(11>=m)return A.a(r,11)
a=r[11]
if(12>=m)return A.a(r,12)
a0=r[12]
if(13>=m)return A.a(r,13)
a1=r[13]
if(14>=m)return A.a(r,14)
a2=r[14]
if(15>=m)return A.a(r,15)
a3=r[15]
a4=A.i(q+((p^o^n)>>>0)+l,11)
a5=A.i(n+((a4^p^o)>>>0)+k,14)
a6=A.i(o+((a5^a4^p)>>>0)+j,15)
a7=A.i(p+((a6^a5^a4)>>>0)+i,12)
a4=A.i(a4+((a7^a6^a5)>>>0)+h,5)
a5=A.i(a5+((a4^a7^a6)>>>0)+g,8)
a6=A.i(a6+((a5^a4^a7)>>>0)+f,7)
a7=A.i(a7+((a6^a5^a4)>>>0)+e,9)
a4=A.i(a4+((a7^a6^a5)>>>0)+d,11)
a5=A.i(a5+((a4^a7^a6)>>>0)+c,13)
a6=A.i(a6+((a5^a4^a7)>>>0)+b,14)
a7=A.i(a7+((a6^a5^a4)>>>0)+a,15)
a4=A.i(a4+((a7^a6^a5)>>>0)+a0,6)
a5=A.i(a5+((a4^a7^a6)>>>0)+a1,7)
a6=A.i(a6+((a5^a4^a7)>>>0)+a2,9)
a7=A.i(a7+((a6^a5^a4)>>>0)+a3,8)
a4=A.i(a4+A.L(a7,a6,a5)+e+1518500249,7)
a5=A.i(a5+A.L(a4,a7,a6)+h+1518500249,6)
a6=A.i(a6+A.L(a5,a4,a7)+a1+1518500249,8)
a7=A.i(a7+A.L(a6,a5,a4)+k+1518500249,13)
a4=A.i(a4+A.L(a7,a6,a5)+b+1518500249,11)
a5=A.i(a5+A.L(a4,a7,a6)+f+1518500249,9)
a6=A.i(a6+A.L(a5,a4,a7)+a3+1518500249,7)
a7=A.i(a7+A.L(a6,a5,a4)+i+1518500249,15)
a4=A.i(a4+A.L(a7,a6,a5)+a0+1518500249,7)
a5=A.i(a5+A.L(a4,a7,a6)+l+1518500249,12)
a6=A.i(a6+A.L(a5,a4,a7)+c+1518500249,15)
a7=A.i(a7+A.L(a6,a5,a4)+g+1518500249,9)
a4=A.i(a4+A.L(a7,a6,a5)+j+1518500249,11)
a5=A.i(a5+A.L(a4,a7,a6)+a2+1518500249,7)
a6=A.i(a6+A.L(a5,a4,a7)+a+1518500249,13)
a7=A.i(a7+A.L(a6,a5,a4)+d+1518500249,12)
a4=A.i(a4+(((a7|~a6)^a5)>>>0)+i+1859775393,11)
a5=A.i(a5+(((a4|~a7)^a6)>>>0)+b+1859775393,13)
a6=A.i(a6+(((a5|~a4)^a7)>>>0)+a2+1859775393,6)
a7=A.i(a7+(((a6|~a5)^a4)>>>0)+h+1859775393,7)
a4=A.i(a4+(((a7|~a6)^a5)>>>0)+c+1859775393,14)
a5=A.i(a5+(((a4|~a7)^a6)>>>0)+a3+1859775393,9)
a6=A.i(a6+(((a5|~a4)^a7)>>>0)+d+1859775393,13)
a7=A.i(a7+(((a6|~a5)^a4)>>>0)+k+1859775393,15)
a4=A.i(a4+(((a7|~a6)^a5)>>>0)+j+1859775393,14)
a5=A.i(a5+(((a4|~a7)^a6)>>>0)+e+1859775393,8)
a6=A.i(a6+(((a5|~a4)^a7)>>>0)+l+1859775393,13)
a7=A.i(a7+(((a6|~a5)^a4)>>>0)+f+1859775393,6)
a4=A.i(a4+(((a7|~a6)^a5)>>>0)+a1+1859775393,5)
a5=A.i(a5+(((a4|~a7)^a6)>>>0)+a+1859775393,12)
a6=A.i(a6+(((a5|~a4)^a7)>>>0)+g+1859775393,7)
a7=A.i(a7+(((a6|~a5)^a4)>>>0)+a0+1859775393,5)
a4=A.i(a4+A.M(a7,a6,a5)+k+2400959708,11)
a5=A.i(a5+A.M(a4,a7,a6)+c+2400959708,12)
a6=A.i(a6+A.M(a5,a4,a7)+a+2400959708,14)
a7=A.i(a7+A.M(a6,a5,a4)+b+2400959708,15)
a4=A.i(a4+A.M(a7,a6,a5)+l+2400959708,14)
a5=A.i(a5+A.M(a4,a7,a6)+d+2400959708,15)
a6=A.i(a6+A.M(a5,a4,a7)+a0+2400959708,9)
a7=A.i(a7+A.M(a6,a5,a4)+h+2400959708,8)
a4=A.i(a4+A.M(a7,a6,a5)+a1+2400959708,9)
a5=A.i(a5+A.M(a4,a7,a6)+i+2400959708,14)
a6=A.i(a6+A.M(a5,a4,a7)+e+2400959708,5)
a7=A.i(a7+A.M(a6,a5,a4)+a3+2400959708,6)
a4=A.i(a4+A.M(a7,a6,a5)+a2+2400959708,8)
a5=A.i(a5+A.M(a4,a7,a6)+g+2400959708,6)
a6=A.i(a6+A.M(a5,a4,a7)+f+2400959708,5)
a7=A.i(a7+A.M(a6,a5,a4)+j+2400959708,12)
q=A.i(q+A.M(p,o,n)+g+1352829926,8)
n=A.i(n+A.M(q,p,o)+a2+1352829926,9)
o=A.i(o+A.M(n,q,p)+e+1352829926,9)
p=A.i(p+A.M(o,n,q)+l+1352829926,11)
q=A.i(q+A.M(p,o,n)+c+1352829926,13)
n=A.i(n+A.M(q,p,o)+j+1352829926,15)
o=A.i(o+A.M(n,q,p)+a+1352829926,15)
p=A.i(p+A.M(o,n,q)+h+1352829926,5)
q=A.i(q+A.M(p,o,n)+a1+1352829926,7)
n=A.i(n+A.M(q,p,o)+f+1352829926,7)
o=A.i(o+A.M(n,q,p)+a3+1352829926,8)
p=A.i(p+A.M(o,n,q)+d+1352829926,11)
q=A.i(q+A.M(p,o,n)+k+1352829926,14)
n=A.i(n+A.M(q,p,o)+b+1352829926,14)
o=A.i(o+A.M(n,q,p)+i+1352829926,12)
p=A.i(p+A.M(o,n,q)+a0+1352829926,6)
q=A.i(q+(((p|~o)^n)>>>0)+f+1548603684,9)
n=A.i(n+(((q|~p)^o)>>>0)+a+1548603684,13)
o=A.i(o+(((n|~q)^p)>>>0)+i+1548603684,15)
p=A.i(p+(((o|~n)^q)>>>0)+e+1548603684,7)
q=A.i(q+(((p|~o)^n)>>>0)+l+1548603684,12)
n=A.i(n+(((q|~p)^o)>>>0)+a1+1548603684,8)
o=A.i(o+(((n|~q)^p)>>>0)+g+1548603684,9)
p=A.i(p+(((o|~n)^q)>>>0)+b+1548603684,11)
q=A.i(q+(((p|~o)^n)>>>0)+a2+1548603684,7)
n=A.i(n+(((q|~p)^o)>>>0)+a3+1548603684,7)
o=A.i(o+(((n|~q)^p)>>>0)+d+1548603684,12)
p=A.i(p+(((o|~n)^q)>>>0)+a0+1548603684,7)
q=A.i(q+(((p|~o)^n)>>>0)+h+1548603684,6)
n=A.i(n+(((q|~p)^o)>>>0)+c+1548603684,15)
o=A.i(o+(((n|~q)^p)>>>0)+k+1548603684,13)
p=A.i(p+(((o|~n)^q)>>>0)+j+1548603684,11)
q=A.i(q+A.L(p,o,n)+a3+1836072691,9)
n=A.i(n+A.L(q,p,o)+g+1836072691,7)
o=A.i(o+A.L(n,q,p)+k+1836072691,15)
p=A.i(p+A.L(o,n,q)+i+1836072691,11)
q=A.i(q+A.L(p,o,n)+e+1836072691,8)
n=A.i(n+A.L(q,p,o)+a2+1836072691,6)
o=A.i(o+A.L(n,q,p)+f+1836072691,6)
p=A.i(p+A.L(o,n,q)+c+1836072691,14)
q=A.i(q+A.L(p,o,n)+a+1836072691,12)
n=A.i(n+A.L(q,p,o)+d+1836072691,13)
o=A.i(o+A.L(n,q,p)+a0+1836072691,5)
p=A.i(p+A.L(o,n,q)+j+1836072691,14)
q=A.i(q+A.L(p,o,n)+b+1836072691,13)
n=A.i(n+A.L(q,p,o)+l+1836072691,13)
o=A.i(o+A.L(n,q,p)+h+1836072691,7)
p=A.i(p+A.L(o,n,q)+a1+1836072691,5)
q=A.i(q+((p^o^n)>>>0)+d,15)
n=A.i(n+((q^p^o)>>>0)+f,5)
o=A.i(o+((n^q^p)>>>0)+h,8)
p=A.i(p+((o^n^q)>>>0)+k,11)
q=A.i(q+((p^o^n)>>>0)+i,14)
n=A.i(n+((q^p^o)>>>0)+a,14)
o=A.i(o+((n^q^p)>>>0)+a3,6)
p=A.i(p+((o^n^q)>>>0)+l,14)
q=A.i(q+((p^o^n)>>>0)+g,6)
n=A.i(n+((q^p^o)>>>0)+a0,9)
o=A.i(o+((n^q^p)>>>0)+j,12)
p=A.i(p+((o^n^q)>>>0)+a1,9)
q=A.i(q+((p^o^n)>>>0)+c,12)
n=A.i(n+((q^p^o)>>>0)+e,5)
o=A.i(o+((n^q^p)>>>0)+b,15)
p=A.i(p+((o^n^q)>>>0)+a2,8)
r=s[1]
m=s[2]
s.$flags&2&&A.d(s)
s[1]=m+a5+q
s[2]=s[3]+a4+p
s[3]=s[0]+a7+o
s[0]=n+(a6+r)},
C(){return this.B(null,0)},
G(a){return this.B(a,0)},
M(){var s,r=this,q=r.f,p=r.c,o=r.c=p+1
q.$flags&2&&A.d(q)
s=q.length
if(!(p>=0&&p<s))return A.a(q,p)
q[p]=128
if(o>56){for(p=o;p<64;++p,r.c=p){if(!(p<s))return A.a(q,p)
q[p]=0}r.C()
r.c=0
p=0}else p=o
for(;p<56;++p,r.c=p){if(!(p>=0&&p<s))return A.a(q,p)
q[p]=0}q=r.gaI()
p=r.d
q.$flags&2&&A.d(q,11)
q.setUint32(56,p<<3>>>0,!0)
q.setUint32(60,B.a.v(r.d<<3>>>0,32),!0)
r.C()
return B.c.D(J.G(B.f.gk(r.z),0,null),0,16)}}
A.ha.prototype={
L(){B.f.af(this.z,0,B.N)
this.a_()},
N(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
n.d=n.d+(c-b)
for(s=n.f,r=s.$flags|0,q=n.e;b<c;++b,n.c=p+1){p=n.c
if(p===q){n.C()
p=n.c=0}if(!(b<a.length))return A.a(a,b)
o=a[b]
r&2&&A.d(s)
if(!(p>=0&&p<s.length))return A.a(s,p)
s[p]=o}if(n.c===q){n.G(s)
n.c=0}},
B(b2,b3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
t.T.a(b2)
s=this.z
r=s.length
if(0>=r)return A.a(s,0)
q=s[0]
if(1>=r)return A.a(s,1)
p=s[1]
if(2>=r)return A.a(s,2)
o=s[2]
if(3>=r)return A.a(s,3)
n=s[3]
if(4>=r)return A.a(s,4)
m=s[4]
r=this.ga7()
l=r.length
if(0>=l)return A.a(r,0)
k=r[0]
if(1>=l)return A.a(r,1)
j=r[1]
if(2>=l)return A.a(r,2)
i=r[2]
if(3>=l)return A.a(r,3)
h=r[3]
if(4>=l)return A.a(r,4)
g=r[4]
if(5>=l)return A.a(r,5)
f=r[5]
if(6>=l)return A.a(r,6)
e=r[6]
if(7>=l)return A.a(r,7)
d=r[7]
if(8>=l)return A.a(r,8)
c=r[8]
if(9>=l)return A.a(r,9)
b=r[9]
if(10>=l)return A.a(r,10)
a=r[10]
if(11>=l)return A.a(r,11)
a0=r[11]
if(12>=l)return A.a(r,12)
a1=r[12]
if(13>=l)return A.a(r,13)
a2=r[13]
if(14>=l)return A.a(r,14)
a3=r[14]
if(15>=l)return A.a(r,15)
a4=r[15]
a5=A.b(q+((p^o^n)>>>0)+k,11)+m
a6=A.b(o,10)
a7=A.b(m+((a5^p^a6)>>>0)+j,14)+n
a8=A.b(p,10)
a9=A.b(n+((a7^a5^a8)>>>0)+i,15)+a6
a5=A.b(a5,10)
a6=A.b(a6+((a9^a7^a5)>>>0)+h,12)+a8
a7=A.b(a7,10)
a8=A.b(a8+((a6^a9^a7)>>>0)+g,5)+a5
a9=A.b(a9,10)
a5=A.b(a5+((a8^a6^a9)>>>0)+f,8)+a7
a6=A.b(a6,10)
a7=A.b(a7+((a5^a8^a6)>>>0)+e,7)+a9
a8=A.b(a8,10)
a9=A.b(a9+((a7^a5^a8)>>>0)+d,9)+a6
a5=A.b(a5,10)
a6=A.b(a6+((a9^a7^a5)>>>0)+c,11)+a8
a7=A.b(a7,10)
a8=A.b(a8+((a6^a9^a7)>>>0)+b,13)+a5
a9=A.b(a9,10)
a5=A.b(a5+((a8^a6^a9)>>>0)+a,14)+a7
a6=A.b(a6,10)
a7=A.b(a7+((a5^a8^a6)>>>0)+a0,15)+a9
a8=A.b(a8,10)
a9=A.b(a9+((a7^a5^a8)>>>0)+a1,6)+a6
a5=A.b(a5,10)
a6=A.b(a6+((a9^a7^a5)>>>0)+a2,7)+a8
a7=A.b(a7,10)
a8=A.b(a8+((a6^a9^a7)>>>0)+a3,9)+a5
a9=A.b(a9,10)
a5=A.b(a5+((a8^a6^a9)>>>0)+a4,8)+a7
a6=A.b(a6,10)
q=A.b(q+((p^(o|~n))>>>0)+f+1352829926,8)+m
o=A.b(o,10)
m=A.b(m+((q^(p|~o))>>>0)+a3+1352829926,9)+n
p=A.b(p,10)
n=A.b(n+((m^(q|~p))>>>0)+d+1352829926,9)+o
q=A.b(q,10)
o=A.b(o+((n^(m|~q))>>>0)+k+1352829926,11)+p
m=A.b(m,10)
p=A.b(p+((o^(n|~m))>>>0)+b+1352829926,13)+q
n=A.b(n,10)
q=A.b(q+((p^(o|~n))>>>0)+i+1352829926,15)+m
o=A.b(o,10)
m=A.b(m+((q^(p|~o))>>>0)+a0+1352829926,15)+n
p=A.b(p,10)
n=A.b(n+((m^(q|~p))>>>0)+g+1352829926,5)+o
q=A.b(q,10)
o=A.b(o+((n^(m|~q))>>>0)+a2+1352829926,7)+p
m=A.b(m,10)
p=A.b(p+((o^(n|~m))>>>0)+e+1352829926,7)+q
n=A.b(n,10)
q=A.b(q+((p^(o|~n))>>>0)+a4+1352829926,8)+m
o=A.b(o,10)
m=A.b(m+((q^(p|~o))>>>0)+c+1352829926,11)+n
p=A.b(p,10)
n=A.b(n+((m^(q|~p))>>>0)+j+1352829926,14)+o
q=A.b(q,10)
o=A.b(o+((n^(m|~q))>>>0)+a+1352829926,14)+p
m=A.b(m,10)
p=A.b(p+((o^(n|~m))>>>0)+h+1352829926,12)+q
n=A.b(n,10)
q=A.b(q+((p^(o|~n))>>>0)+a1+1352829926,6)+m
o=A.b(o,10)
a7=A.b(a7+A.N(a5,a8,a6)+d+1518500249,7)+a9
a8=A.b(a8,10)
a9=A.b(a9+A.N(a7,a5,a8)+g+1518500249,6)+a6
a5=A.b(a5,10)
a6=A.b(a6+A.N(a9,a7,a5)+a2+1518500249,8)+a8
a7=A.b(a7,10)
a8=A.b(a8+A.N(a6,a9,a7)+j+1518500249,13)+a5
a9=A.b(a9,10)
a5=A.b(a5+A.N(a8,a6,a9)+a+1518500249,11)+a7
a6=A.b(a6,10)
a7=A.b(a7+A.N(a5,a8,a6)+e+1518500249,9)+a9
a8=A.b(a8,10)
a9=A.b(a9+A.N(a7,a5,a8)+a4+1518500249,7)+a6
a5=A.b(a5,10)
a6=A.b(a6+A.N(a9,a7,a5)+h+1518500249,15)+a8
a7=A.b(a7,10)
a8=A.b(a8+A.N(a6,a9,a7)+a1+1518500249,7)+a5
a9=A.b(a9,10)
a5=A.b(a5+A.N(a8,a6,a9)+k+1518500249,12)+a7
a6=A.b(a6,10)
a7=A.b(a7+A.N(a5,a8,a6)+b+1518500249,15)+a9
a8=A.b(a8,10)
a9=A.b(a9+A.N(a7,a5,a8)+f+1518500249,9)+a6
a5=A.b(a5,10)
a6=A.b(a6+A.N(a9,a7,a5)+i+1518500249,11)+a8
a7=A.b(a7,10)
a8=A.b(a8+A.N(a6,a9,a7)+a3+1518500249,7)+a5
a9=A.b(a9,10)
a5=A.b(a5+A.N(a8,a6,a9)+a0+1518500249,13)+a7
a6=A.b(a6,10)
a7=A.b(a7+A.N(a5,a8,a6)+c+1518500249,12)+a9
a8=A.b(a8,10)
m=A.b(m+A.O(q,p,o)+e+1548603684,9)+n
p=A.b(p,10)
n=A.b(n+A.O(m,q,p)+a0+1548603684,13)+o
q=A.b(q,10)
o=A.b(o+A.O(n,m,q)+h+1548603684,15)+p
m=A.b(m,10)
p=A.b(p+A.O(o,n,m)+d+1548603684,7)+q
n=A.b(n,10)
q=A.b(q+A.O(p,o,n)+k+1548603684,12)+m
o=A.b(o,10)
m=A.b(m+A.O(q,p,o)+a2+1548603684,8)+n
p=A.b(p,10)
n=A.b(n+A.O(m,q,p)+f+1548603684,9)+o
q=A.b(q,10)
o=A.b(o+A.O(n,m,q)+a+1548603684,11)+p
m=A.b(m,10)
p=A.b(p+A.O(o,n,m)+a3+1548603684,7)+q
n=A.b(n,10)
q=A.b(q+A.O(p,o,n)+a4+1548603684,7)+m
o=A.b(o,10)
m=A.b(m+A.O(q,p,o)+c+1548603684,12)+n
p=A.b(p,10)
n=A.b(n+A.O(m,q,p)+a1+1548603684,7)+o
q=A.b(q,10)
o=A.b(o+A.O(n,m,q)+g+1548603684,6)+p
m=A.b(m,10)
p=A.b(p+A.O(o,n,m)+b+1548603684,15)+q
n=A.b(n,10)
q=A.b(q+A.O(p,o,n)+j+1548603684,13)+m
o=A.b(o,10)
m=A.b(m+A.O(q,p,o)+i+1548603684,11)+n
p=A.b(p,10)
a9=A.b(a9+(((a7|~a5)^a8)>>>0)+h+1859775393,11)+a6
a5=A.b(a5,10)
a6=A.b(a6+(((a9|~a7)^a5)>>>0)+a+1859775393,13)+a8
a7=A.b(a7,10)
a8=A.b(a8+(((a6|~a9)^a7)>>>0)+a3+1859775393,6)+a5
a9=A.b(a9,10)
a5=A.b(a5+(((a8|~a6)^a9)>>>0)+g+1859775393,7)+a7
a6=A.b(a6,10)
a7=A.b(a7+(((a5|~a8)^a6)>>>0)+b+1859775393,14)+a9
a8=A.b(a8,10)
a9=A.b(a9+(((a7|~a5)^a8)>>>0)+a4+1859775393,9)+a6
a5=A.b(a5,10)
a6=A.b(a6+(((a9|~a7)^a5)>>>0)+c+1859775393,13)+a8
a7=A.b(a7,10)
a8=A.b(a8+(((a6|~a9)^a7)>>>0)+j+1859775393,15)+a5
a9=A.b(a9,10)
a5=A.b(a5+(((a8|~a6)^a9)>>>0)+i+1859775393,14)+a7
a6=A.b(a6,10)
a7=A.b(a7+(((a5|~a8)^a6)>>>0)+d+1859775393,8)+a9
a8=A.b(a8,10)
a9=A.b(a9+(((a7|~a5)^a8)>>>0)+k+1859775393,13)+a6
a5=A.b(a5,10)
a6=A.b(a6+(((a9|~a7)^a5)>>>0)+e+1859775393,6)+a8
a7=A.b(a7,10)
a8=A.b(a8+(((a6|~a9)^a7)>>>0)+a2+1859775393,5)+a5
a9=A.b(a9,10)
a5=A.b(a5+(((a8|~a6)^a9)>>>0)+a0+1859775393,12)+a7
a6=A.b(a6,10)
a7=A.b(a7+(((a5|~a8)^a6)>>>0)+f+1859775393,7)+a9
a8=A.b(a8,10)
a9=A.b(a9+(((a7|~a5)^a8)>>>0)+a1+1859775393,5)+a6
a5=A.b(a5,10)
n=A.b(n+(((m|~q)^p)>>>0)+a4+1836072691,9)+o
q=A.b(q,10)
o=A.b(o+(((n|~m)^q)>>>0)+f+1836072691,7)+p
m=A.b(m,10)
p=A.b(p+(((o|~n)^m)>>>0)+j+1836072691,15)+q
n=A.b(n,10)
q=A.b(q+(((p|~o)^n)>>>0)+h+1836072691,11)+m
o=A.b(o,10)
m=A.b(m+(((q|~p)^o)>>>0)+d+1836072691,8)+n
p=A.b(p,10)
n=A.b(n+(((m|~q)^p)>>>0)+a3+1836072691,6)+o
q=A.b(q,10)
o=A.b(o+(((n|~m)^q)>>>0)+e+1836072691,6)+p
m=A.b(m,10)
p=A.b(p+(((o|~n)^m)>>>0)+b+1836072691,14)+q
n=A.b(n,10)
q=A.b(q+(((p|~o)^n)>>>0)+a0+1836072691,12)+m
o=A.b(o,10)
m=A.b(m+(((q|~p)^o)>>>0)+c+1836072691,13)+n
p=A.b(p,10)
n=A.b(n+(((m|~q)^p)>>>0)+a1+1836072691,5)+o
q=A.b(q,10)
o=A.b(o+(((n|~m)^q)>>>0)+i+1836072691,14)+p
m=A.b(m,10)
p=A.b(p+(((o|~n)^m)>>>0)+a+1836072691,13)+q
n=A.b(n,10)
q=A.b(q+(((p|~o)^n)>>>0)+k+1836072691,13)+m
o=A.b(o,10)
m=A.b(m+(((q|~p)^o)>>>0)+g+1836072691,7)+n
p=A.b(p,10)
n=A.b(n+(((m|~q)^p)>>>0)+a2+1836072691,5)+o
q=A.b(q,10)
a6=A.b(a6+A.O(a9,a7,a5)+j+2400959708,11)+a8
a7=A.b(a7,10)
a8=A.b(a8+A.O(a6,a9,a7)+b+2400959708,12)+a5
a9=A.b(a9,10)
a5=A.b(a5+A.O(a8,a6,a9)+a0+2400959708,14)+a7
a6=A.b(a6,10)
a7=A.b(a7+A.O(a5,a8,a6)+a+2400959708,15)+a9
a8=A.b(a8,10)
a9=A.b(a9+A.O(a7,a5,a8)+k+2400959708,14)+a6
a5=A.b(a5,10)
a6=A.b(a6+A.O(a9,a7,a5)+c+2400959708,15)+a8
a7=A.b(a7,10)
a8=A.b(a8+A.O(a6,a9,a7)+a1+2400959708,9)+a5
a9=A.b(a9,10)
a5=A.b(a5+A.O(a8,a6,a9)+g+2400959708,8)+a7
a6=A.b(a6,10)
a7=A.b(a7+A.O(a5,a8,a6)+a2+2400959708,9)+a9
a8=A.b(a8,10)
a9=A.b(a9+A.O(a7,a5,a8)+h+2400959708,14)+a6
a5=A.b(a5,10)
a6=A.b(a6+A.O(a9,a7,a5)+d+2400959708,5)+a8
a7=A.b(a7,10)
a8=A.b(a8+A.O(a6,a9,a7)+a4+2400959708,6)+a5
a9=A.b(a9,10)
a5=A.b(a5+A.O(a8,a6,a9)+a3+2400959708,8)+a7
a6=A.b(a6,10)
a7=A.b(a7+A.O(a5,a8,a6)+f+2400959708,6)+a9
a8=A.b(a8,10)
a9=A.b(a9+A.O(a7,a5,a8)+e+2400959708,5)+a6
a5=A.b(a5,10)
a6=A.b(a6+A.O(a9,a7,a5)+i+2400959708,12)+a8
a7=A.b(a7,10)
o=A.b(o+A.N(n,m,q)+c+2053994217,15)+p
m=A.b(m,10)
p=A.b(p+A.N(o,n,m)+e+2053994217,5)+q
n=A.b(n,10)
q=A.b(q+A.N(p,o,n)+g+2053994217,8)+m
o=A.b(o,10)
m=A.b(m+A.N(q,p,o)+j+2053994217,11)+n
p=A.b(p,10)
n=A.b(n+A.N(m,q,p)+h+2053994217,14)+o
q=A.b(q,10)
o=A.b(o+A.N(n,m,q)+a0+2053994217,14)+p
m=A.b(m,10)
p=A.b(p+A.N(o,n,m)+a4+2053994217,6)+q
n=A.b(n,10)
q=A.b(q+A.N(p,o,n)+k+2053994217,14)+m
o=A.b(o,10)
m=A.b(m+A.N(q,p,o)+f+2053994217,6)+n
p=A.b(p,10)
n=A.b(n+A.N(m,q,p)+a1+2053994217,9)+o
q=A.b(q,10)
o=A.b(o+A.N(n,m,q)+i+2053994217,12)+p
m=A.b(m,10)
p=A.b(p+A.N(o,n,m)+a2+2053994217,9)+q
n=A.b(n,10)
q=A.b(q+A.N(p,o,n)+b+2053994217,12)+m
o=A.b(o,10)
m=A.b(m+A.N(q,p,o)+d+2053994217,5)+n
p=A.b(p,10)
n=A.b(n+A.N(m,q,p)+a+2053994217,15)+o
q=A.b(q,10)
o=A.b(o+A.N(n,m,q)+a3+2053994217,8)+p
m=A.b(m,10)
a8=A.b(a8+((a6^(a9|~a7))>>>0)+g+2840853838,9)+a5
a9=A.b(a9,10)
a5=A.b(a5+((a8^(a6|~a9))>>>0)+k+2840853838,15)+a7
a6=A.b(a6,10)
a7=A.b(a7+((a5^(a8|~a6))>>>0)+f+2840853838,5)+a9
a8=A.b(a8,10)
a9=A.b(a9+((a7^(a5|~a8))>>>0)+b+2840853838,11)+a6
a5=A.b(a5,10)
a6=A.b(a6+((a9^(a7|~a5))>>>0)+d+2840853838,6)+a8
a7=A.b(a7,10)
a8=A.b(a8+((a6^(a9|~a7))>>>0)+a1+2840853838,8)+a5
a9=A.b(a9,10)
a5=A.b(a5+((a8^(a6|~a9))>>>0)+i+2840853838,13)+a7
a6=A.b(a6,10)
a7=A.b(a7+((a5^(a8|~a6))>>>0)+a+2840853838,12)+a9
a8=A.b(a8,10)
a9=A.b(a9+((a7^(a5|~a8))>>>0)+a3+2840853838,5)+a6
a5=A.b(a5,10)
a6=A.b(a6+((a9^(a7|~a5))>>>0)+j+2840853838,12)+a8
a7=A.b(a7,10)
a8=A.b(a8+((a6^(a9|~a7))>>>0)+h+2840853838,13)+a5
a9=A.b(a9,10)
a5=A.b(a5+((a8^(a6|~a9))>>>0)+c+2840853838,14)+a7
a6=A.b(a6,10)
a7=A.b(a7+((a5^(a8|~a6))>>>0)+a0+2840853838,11)+a9
a8=A.b(a8,10)
a9=A.b(a9+((a7^(a5|~a8))>>>0)+e+2840853838,8)+a6
a5=A.b(a5,10)
a6=A.b(a6+((a9^(a7|~a5))>>>0)+a4+2840853838,5)+a8
a7=A.b(a7,10)
r=A.b(a8+((a6^(a9|~a7))>>>0)+a2+2840853838,6)
a9=A.b(a9,10)
p=A.b(p+((o^n^m)>>>0)+a1,8)+q
n=A.b(n,10)
q=A.b(q+((p^o^n)>>>0)+a4,5)+m
o=A.b(o,10)
m=A.b(m+((q^p^o)>>>0)+a,12)+n
p=A.b(p,10)
n=A.b(n+((m^q^p)>>>0)+g,9)+o
q=A.b(q,10)
o=A.b(o+((n^m^q)>>>0)+j,12)+p
m=A.b(m,10)
p=A.b(p+((o^n^m)>>>0)+f,5)+q
n=A.b(n,10)
q=A.b(q+((p^o^n)>>>0)+c,14)+m
o=A.b(o,10)
m=A.b(m+((q^p^o)>>>0)+d,6)+n
p=A.b(p,10)
n=A.b(n+((m^q^p)>>>0)+e,8)+o
q=A.b(q,10)
o=A.b(o+((n^m^q)>>>0)+i,13)+p
m=A.b(m,10)
p=A.b(p+((o^n^m)>>>0)+a2,6)+q
n=A.b(n,10)
q=A.b(q+((p^o^n)>>>0)+a3,5)+m
o=A.b(o,10)
m=A.b(m+((q^p^o)>>>0)+k,15)+n
p=A.b(p,10)
n=A.b(n+((m^q^p)>>>0)+h,13)+o
q=A.b(q,10)
o=A.b(o+((n^m^q)>>>0)+b,11)+p
m=A.b(m,10)
l=A.b(p+((o^n^m)>>>0)+a0,11)
n=A.b(n,10)
b0=s[1]
b1=s[2]
s.$flags&2&&A.d(s)
s[1]=b1+a9+m
s[2]=s[3]+a7+q
s[3]=s[4]+a5+(l+q)
s[4]=s[0]+(r+a5)+o
s[0]=n+(a6+b0)},
C(){return this.B(null,0)},
G(a){return this.B(a,0)},
M(){var s,r=this,q=r.f,p=r.c,o=r.c=p+1
q.$flags&2&&A.d(q)
s=q.length
if(!(p>=0&&p<s))return A.a(q,p)
q[p]=128
if(o>56){for(p=o;p<64;++p,r.c=p){if(!(p<s))return A.a(q,p)
q[p]=0}r.C()
r.c=0
p=0}else p=o
for(;p<56;++p,r.c=p){if(!(p>=0&&p<s))return A.a(q,p)
q[p]=0}q=r.gaI()
p=r.d
q.$flags&2&&A.d(q,11)
q.setUint32(56,p<<3>>>0,!0)
q.setUint32(60,B.a.v(r.d<<3>>>0,32),!0)
r.C()
return B.c.D(J.G(B.f.gk(r.z),0,null),0,20)}}
A.hb.prototype={
L(){B.f.af(this.z,0,B.az)
this.a_()},
N(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
n.d=n.d+(c-b)
for(s=n.f,r=s.$flags|0,q=n.e;b<c;++b,n.c=p+1){p=n.c
if(p===q){n.C()
p=n.c=0}if(!(b<a.length))return A.a(a,b)
o=a[b]
r&2&&A.d(s)
if(!(p>=0&&p<s.length))return A.a(s,p)
s[p]=o}if(n.c===q){n.G(s)
n.c=0}},
B(b1,b2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0
t.T.a(b1)
s=this.z
r=s.length
if(0>=r)return A.a(s,0)
q=s[0]
if(1>=r)return A.a(s,1)
p=s[1]
if(2>=r)return A.a(s,2)
o=s[2]
if(3>=r)return A.a(s,3)
n=s[3]
if(4>=r)return A.a(s,4)
m=s[4]
if(5>=r)return A.a(s,5)
l=s[5]
if(6>=r)return A.a(s,6)
k=s[6]
if(7>=r)return A.a(s,7)
j=s[7]
r=this.ga7()
i=r.length
if(0>=i)return A.a(r,0)
h=r[0]
if(1>=i)return A.a(r,1)
g=r[1]
if(2>=i)return A.a(r,2)
f=r[2]
if(3>=i)return A.a(r,3)
e=r[3]
if(4>=i)return A.a(r,4)
d=r[4]
if(5>=i)return A.a(r,5)
c=r[5]
if(6>=i)return A.a(r,6)
b=r[6]
if(7>=i)return A.a(r,7)
a=r[7]
if(8>=i)return A.a(r,8)
a0=r[8]
if(9>=i)return A.a(r,9)
a1=r[9]
if(10>=i)return A.a(r,10)
a2=r[10]
if(11>=i)return A.a(r,11)
a3=r[11]
if(12>=i)return A.a(r,12)
a4=r[12]
if(13>=i)return A.a(r,13)
a5=r[13]
if(14>=i)return A.a(r,14)
a6=r[14]
if(15>=i)return A.a(r,15)
a7=r[15]
q=A.j(q+((p^o^n)>>>0)+h,11)
n=A.j(n+((q^p^o)>>>0)+g,14)
o=A.j(o+((n^q^p)>>>0)+f,15)
p=A.j(p+((o^n^q)>>>0)+e,12)
q=A.j(q+((p^o^n)>>>0)+d,5)
n=A.j(n+((q^p^o)>>>0)+c,8)
o=A.j(o+((n^q^p)>>>0)+b,7)
p=A.j(p+((o^n^q)>>>0)+a,9)
q=A.j(q+((p^o^n)>>>0)+a0,11)
n=A.j(n+((q^p^o)>>>0)+a1,13)
o=A.j(o+((n^q^p)>>>0)+a2,14)
p=A.j(p+((o^n^q)>>>0)+a3,15)
q=A.j(q+((p^o^n)>>>0)+a4,6)
n=A.j(n+((q^p^o)>>>0)+a5,7)
o=A.j(o+((n^q^p)>>>0)+a6,9)
p=A.j(p+((o^n^q)>>>0)+a7,8)
m=A.j(m+A.Q(l,k,j)+c+1352829926,8)
j=A.j(j+A.Q(m,l,k)+a6+1352829926,9)
k=A.j(k+A.Q(j,m,l)+a+1352829926,9)
l=A.j(l+A.Q(k,j,m)+h+1352829926,11)
m=A.j(m+A.Q(l,k,j)+a1+1352829926,13)
j=A.j(j+A.Q(m,l,k)+f+1352829926,15)
k=A.j(k+A.Q(j,m,l)+a3+1352829926,15)
l=A.j(l+A.Q(k,j,m)+d+1352829926,5)
m=A.j(m+A.Q(l,k,j)+a5+1352829926,7)
j=A.j(j+A.Q(m,l,k)+b+1352829926,7)
k=A.j(k+A.Q(j,m,l)+a7+1352829926,8)
l=A.j(l+A.Q(k,j,m)+a0+1352829926,11)
m=A.j(m+A.Q(l,k,j)+g+1352829926,14)
j=A.j(j+A.Q(m,l,k)+a2+1352829926,14)
k=A.j(k+A.Q(j,m,l)+e+1352829926,12)
l=A.j(l+A.Q(k,j,m)+a4+1352829926,6)
a8=A.j(m+A.P(p,o,n)+a+1518500249,7)
n=A.j(n+A.P(a8,p,o)+d+1518500249,6)
o=A.j(o+A.P(n,a8,p)+a5+1518500249,8)
p=A.j(p+A.P(o,n,a8)+g+1518500249,13)
a8=A.j(a8+A.P(p,o,n)+a2+1518500249,11)
n=A.j(n+A.P(a8,p,o)+b+1518500249,9)
o=A.j(o+A.P(n,a8,p)+a7+1518500249,7)
p=A.j(p+A.P(o,n,a8)+e+1518500249,15)
a8=A.j(a8+A.P(p,o,n)+a4+1518500249,7)
n=A.j(n+A.P(a8,p,o)+h+1518500249,12)
o=A.j(o+A.P(n,a8,p)+a1+1518500249,15)
p=A.j(p+A.P(o,n,a8)+c+1518500249,9)
a8=A.j(a8+A.P(p,o,n)+f+1518500249,11)
n=A.j(n+A.P(a8,p,o)+a6+1518500249,7)
o=A.j(o+A.P(n,a8,p)+a3+1518500249,13)
p=A.j(p+A.P(o,n,a8)+a0+1518500249,12)
m=A.j(q+(((l|~k)^j)>>>0)+b+1548603684,9)
j=A.j(j+(((m|~l)^k)>>>0)+a3+1548603684,13)
k=A.j(k+(((j|~m)^l)>>>0)+e+1548603684,15)
l=A.j(l+(((k|~j)^m)>>>0)+a+1548603684,7)
m=A.j(m+(((l|~k)^j)>>>0)+h+1548603684,12)
j=A.j(j+(((m|~l)^k)>>>0)+a5+1548603684,8)
k=A.j(k+(((j|~m)^l)>>>0)+c+1548603684,9)
l=A.j(l+(((k|~j)^m)>>>0)+a2+1548603684,11)
m=A.j(m+(((l|~k)^j)>>>0)+a6+1548603684,7)
j=A.j(j+(((m|~l)^k)>>>0)+a7+1548603684,7)
k=A.j(k+(((j|~m)^l)>>>0)+a0+1548603684,12)
l=A.j(l+(((k|~j)^m)>>>0)+a4+1548603684,7)
m=A.j(m+(((l|~k)^j)>>>0)+d+1548603684,6)
j=A.j(j+(((m|~l)^k)>>>0)+a1+1548603684,15)
k=A.j(k+(((j|~m)^l)>>>0)+g+1548603684,13)
l=A.j(l+(((k|~j)^m)>>>0)+f+1548603684,11)
q=A.j(a8+(((l|~o)^n)>>>0)+e+1859775393,11)
n=A.j(n+(((q|~l)^o)>>>0)+a2+1859775393,13)
o=A.j(o+(((n|~q)^l)>>>0)+a6+1859775393,6)
a9=A.j(l+(((o|~n)^q)>>>0)+d+1859775393,7)
q=A.j(q+(((a9|~o)^n)>>>0)+a1+1859775393,14)
n=A.j(n+(((q|~a9)^o)>>>0)+a7+1859775393,9)
o=A.j(o+(((n|~q)^a9)>>>0)+a0+1859775393,13)
a9=A.j(a9+(((o|~n)^q)>>>0)+g+1859775393,15)
q=A.j(q+(((a9|~o)^n)>>>0)+f+1859775393,14)
n=A.j(n+(((q|~a9)^o)>>>0)+a+1859775393,8)
o=A.j(o+(((n|~q)^a9)>>>0)+h+1859775393,13)
a9=A.j(a9+(((o|~n)^q)>>>0)+b+1859775393,6)
q=A.j(q+(((a9|~o)^n)>>>0)+a5+1859775393,5)
n=A.j(n+(((q|~a9)^o)>>>0)+a3+1859775393,12)
o=A.j(o+(((n|~q)^a9)>>>0)+c+1859775393,7)
a9=A.j(a9+(((o|~n)^q)>>>0)+a4+1859775393,5)
m=A.j(m+A.P(p,k,j)+a7+1836072691,9)
j=A.j(j+A.P(m,p,k)+c+1836072691,7)
k=A.j(k+A.P(j,m,p)+g+1836072691,15)
l=A.j(p+A.P(k,j,m)+e+1836072691,11)
m=A.j(m+A.P(l,k,j)+a+1836072691,8)
j=A.j(j+A.P(m,l,k)+a6+1836072691,6)
k=A.j(k+A.P(j,m,l)+b+1836072691,6)
l=A.j(l+A.P(k,j,m)+a1+1836072691,14)
m=A.j(m+A.P(l,k,j)+a3+1836072691,12)
j=A.j(j+A.P(m,l,k)+a0+1836072691,13)
k=A.j(k+A.P(j,m,l)+a4+1836072691,5)
l=A.j(l+A.P(k,j,m)+f+1836072691,14)
m=A.j(m+A.P(l,k,j)+a2+1836072691,13)
j=A.j(j+A.P(m,l,k)+h+1836072691,13)
k=A.j(k+A.P(j,m,l)+d+1836072691,7)
l=A.j(l+A.P(k,j,m)+a5+1836072691,5)
q=A.j(q+A.Q(a9,k,n)+g+2400959708,11)
n=A.j(n+A.Q(q,a9,k)+a1+2400959708,12)
b0=A.j(k+A.Q(n,q,a9)+a3+2400959708,14)
p=A.j(a9+A.Q(b0,n,q)+a2+2400959708,15)
q=A.j(q+A.Q(p,b0,n)+h+2400959708,14)
n=A.j(n+A.Q(q,p,b0)+a0+2400959708,15)
b0=A.j(b0+A.Q(n,q,p)+a4+2400959708,9)
p=A.j(p+A.Q(b0,n,q)+d+2400959708,8)
q=A.j(q+A.Q(p,b0,n)+a5+2400959708,9)
n=A.j(n+A.Q(q,p,b0)+e+2400959708,14)
b0=A.j(b0+A.Q(n,q,p)+a+2400959708,5)
p=A.j(p+A.Q(b0,n,q)+a7+2400959708,6)
q=A.j(q+A.Q(p,b0,n)+a6+2400959708,8)
n=A.j(n+A.Q(q,p,b0)+c+2400959708,6)
b0=A.j(b0+A.Q(n,q,p)+b+2400959708,5)
p=A.j(p+A.Q(b0,n,q)+f+2400959708,12)
m=A.j(m+((l^o^j)>>>0)+a0,15)
j=A.j(j+((m^l^o)>>>0)+b,5)
k=A.j(o+((j^m^l)>>>0)+d,8)
l=A.j(l+((k^j^m)>>>0)+g,11)
m=A.j(m+((l^k^j)>>>0)+e,14)
j=A.j(j+((m^l^k)>>>0)+a3,14)
k=A.j(k+((j^m^l)>>>0)+a7,6)
l=A.j(l+((k^j^m)>>>0)+h,14)
m=A.j(m+((l^k^j)>>>0)+c,6)
j=A.j(j+((m^l^k)>>>0)+a4,9)
k=A.j(k+((j^m^l)>>>0)+f,12)
l=A.j(l+((k^j^m)>>>0)+a5,9)
m=A.j(m+((l^k^j)>>>0)+a1,12)
j=A.j(j+((m^l^k)>>>0)+a,5)
k=A.j(k+((j^m^l)>>>0)+a2,15)
l=A.j(l+((k^j^m)>>>0)+a6,8)
r=s[0]
s.$flags&2&&A.d(s)
s[0]=r+q
s[1]=s[1]+p
s[2]=s[2]+b0
s[3]=s[3]+j
s[4]=s[4]+m
s[5]=s[5]+l
s[6]=s[6]+k
s[7]=s[7]+n},
C(){return this.B(null,0)},
G(a){return this.B(a,0)},
M(){var s,r=this,q=r.f,p=r.c,o=r.c=p+1
q.$flags&2&&A.d(q)
s=q.length
if(!(p>=0&&p<s))return A.a(q,p)
q[p]=128
if(o>56){for(p=o;p<64;++p,r.c=p){if(!(p<s))return A.a(q,p)
q[p]=0}r.C()
r.c=0
p=0}else p=o
for(;p<56;++p,r.c=p){if(!(p>=0&&p<s))return A.a(q,p)
q[p]=0}q=r.gaI()
p=r.d
q.$flags&2&&A.d(q,11)
q.setUint32(56,p<<3>>>0,!0)
q.setUint32(60,B.a.v(r.d<<3>>>0,32),!0)
r.C()
return B.c.D(J.G(B.f.gk(r.z),0,null),0,32)}}
A.hc.prototype={
L(){B.f.af(this.z,0,B.as)
this.a_()},
N(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
n.d=n.d+(c-b)
for(s=n.f,r=s.$flags|0,q=n.e;b<c;++b,n.c=p+1){p=n.c
if(p===q){n.C()
p=n.c=0}if(!(b<a.length))return A.a(a,b)
o=a[b]
r&2&&A.d(s)
if(!(p>=0&&p<s.length))return A.a(s,p)
s[p]=o}if(n.c===q){n.G(s)
n.c=0}},
B(b5,b6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
t.T.a(b5)
s=this.z
r=s.length
if(0>=r)return A.a(s,0)
q=s[0]
if(1>=r)return A.a(s,1)
p=s[1]
if(2>=r)return A.a(s,2)
o=s[2]
if(3>=r)return A.a(s,3)
n=s[3]
if(4>=r)return A.a(s,4)
m=s[4]
if(5>=r)return A.a(s,5)
l=s[5]
if(6>=r)return A.a(s,6)
k=s[6]
if(7>=r)return A.a(s,7)
j=s[7]
if(8>=r)return A.a(s,8)
i=s[8]
if(9>=r)return A.a(s,9)
h=s[9]
r=this.ga7()
g=r.length
if(0>=g)return A.a(r,0)
f=r[0]
if(1>=g)return A.a(r,1)
e=r[1]
if(2>=g)return A.a(r,2)
d=r[2]
if(3>=g)return A.a(r,3)
c=r[3]
if(4>=g)return A.a(r,4)
b=r[4]
if(5>=g)return A.a(r,5)
a=r[5]
if(6>=g)return A.a(r,6)
a0=r[6]
if(7>=g)return A.a(r,7)
a1=r[7]
if(8>=g)return A.a(r,8)
a2=r[8]
if(9>=g)return A.a(r,9)
a3=r[9]
if(10>=g)return A.a(r,10)
a4=r[10]
if(11>=g)return A.a(r,11)
a5=r[11]
if(12>=g)return A.a(r,12)
a6=r[12]
if(13>=g)return A.a(r,13)
a7=r[13]
if(14>=g)return A.a(r,14)
a8=r[14]
if(15>=g)return A.a(r,15)
a9=r[15]
q=A.c(q+((p^o^n)>>>0)+f,11)+m
o=A.c(o,10)
m=A.c(m+((q^p^o)>>>0)+e,14)+n
p=A.c(p,10)
n=A.c(n+((m^q^p)>>>0)+d,15)+o
q=A.c(q,10)
o=A.c(o+((n^m^q)>>>0)+c,12)+p
m=A.c(m,10)
p=A.c(p+((o^n^m)>>>0)+b,5)+q
n=A.c(n,10)
q=A.c(q+((p^o^n)>>>0)+a,8)+m
o=A.c(o,10)
m=A.c(m+((q^p^o)>>>0)+a0,7)+n
p=A.c(p,10)
n=A.c(n+((m^q^p)>>>0)+a1,9)+o
q=A.c(q,10)
o=A.c(o+((n^m^q)>>>0)+a2,11)+p
m=A.c(m,10)
p=A.c(p+((o^n^m)>>>0)+a3,13)+q
n=A.c(n,10)
q=A.c(q+((p^o^n)>>>0)+a4,14)+m
o=A.c(o,10)
m=A.c(m+((q^p^o)>>>0)+a5,15)+n
p=A.c(p,10)
n=A.c(n+((m^q^p)>>>0)+a6,6)+o
q=A.c(q,10)
o=A.c(o+((n^m^q)>>>0)+a7,7)+p
m=A.c(m,10)
p=A.c(p+((o^n^m)>>>0)+a8,9)+q
n=A.c(n,10)
q=A.c(q+((p^o^n)>>>0)+a9,8)+m
o=A.c(o,10)
l=A.c(l+((k^(j|~i))>>>0)+a+1352829926,8)+h
j=A.c(j,10)
h=A.c(h+((l^(k|~j))>>>0)+a8+1352829926,9)+i
k=A.c(k,10)
i=A.c(i+((h^(l|~k))>>>0)+a1+1352829926,9)+j
l=A.c(l,10)
j=A.c(j+((i^(h|~l))>>>0)+f+1352829926,11)+k
h=A.c(h,10)
k=A.c(k+((j^(i|~h))>>>0)+a3+1352829926,13)+l
i=A.c(i,10)
l=A.c(l+((k^(j|~i))>>>0)+d+1352829926,15)+h
j=A.c(j,10)
h=A.c(h+((l^(k|~j))>>>0)+a5+1352829926,15)+i
k=A.c(k,10)
i=A.c(i+((h^(l|~k))>>>0)+b+1352829926,5)+j
l=A.c(l,10)
j=A.c(j+((i^(h|~l))>>>0)+a7+1352829926,7)+k
h=A.c(h,10)
k=A.c(k+((j^(i|~h))>>>0)+a0+1352829926,7)+l
i=A.c(i,10)
l=A.c(l+((k^(j|~i))>>>0)+a9+1352829926,8)+h
j=A.c(j,10)
h=A.c(h+((l^(k|~j))>>>0)+a2+1352829926,11)+i
k=A.c(k,10)
i=A.c(i+((h^(l|~k))>>>0)+e+1352829926,14)+j
l=A.c(l,10)
j=A.c(j+((i^(h|~l))>>>0)+a4+1352829926,14)+k
h=A.c(h,10)
k=A.c(k+((j^(i|~h))>>>0)+c+1352829926,12)+l
i=A.c(i,10)
l=A.c(l+((k^(j|~i))>>>0)+a6+1352829926,6)+h
j=A.c(j,10)
m=A.c(m+A.R(l,p,o)+a1+1518500249,7)+n
p=A.c(p,10)
n=A.c(n+A.R(m,l,p)+b+1518500249,6)+o
b0=A.c(l,10)
o=A.c(o+A.R(n,m,b0)+a7+1518500249,8)+p
m=A.c(m,10)
p=A.c(p+A.R(o,n,m)+e+1518500249,13)+b0
n=A.c(n,10)
b0=A.c(b0+A.R(p,o,n)+a4+1518500249,11)+m
o=A.c(o,10)
m=A.c(m+A.R(b0,p,o)+a0+1518500249,9)+n
p=A.c(p,10)
n=A.c(n+A.R(m,b0,p)+a9+1518500249,7)+o
b0=A.c(b0,10)
o=A.c(o+A.R(n,m,b0)+c+1518500249,15)+p
m=A.c(m,10)
p=A.c(p+A.R(o,n,m)+a6+1518500249,7)+b0
n=A.c(n,10)
b0=A.c(b0+A.R(p,o,n)+f+1518500249,12)+m
o=A.c(o,10)
m=A.c(m+A.R(b0,p,o)+a3+1518500249,15)+n
p=A.c(p,10)
n=A.c(n+A.R(m,b0,p)+a+1518500249,9)+o
b0=A.c(b0,10)
o=A.c(o+A.R(n,m,b0)+d+1518500249,11)+p
m=A.c(m,10)
p=A.c(p+A.R(o,n,m)+a8+1518500249,7)+b0
n=A.c(n,10)
b0=A.c(b0+A.R(p,o,n)+a5+1518500249,13)+m
o=A.c(o,10)
m=A.c(m+A.R(b0,p,o)+a2+1518500249,12)+n
p=A.c(p,10)
h=A.c(h+A.S(q,k,j)+a0+1548603684,9)+i
k=A.c(k,10)
i=A.c(i+A.S(h,q,k)+a5+1548603684,13)+j
l=A.c(q,10)
j=A.c(j+A.S(i,h,l)+c+1548603684,15)+k
h=A.c(h,10)
k=A.c(k+A.S(j,i,h)+a1+1548603684,7)+l
i=A.c(i,10)
l=A.c(l+A.S(k,j,i)+f+1548603684,12)+h
j=A.c(j,10)
h=A.c(h+A.S(l,k,j)+a7+1548603684,8)+i
k=A.c(k,10)
i=A.c(i+A.S(h,l,k)+a+1548603684,9)+j
l=A.c(l,10)
j=A.c(j+A.S(i,h,l)+a4+1548603684,11)+k
h=A.c(h,10)
k=A.c(k+A.S(j,i,h)+a8+1548603684,7)+l
i=A.c(i,10)
l=A.c(l+A.S(k,j,i)+a9+1548603684,7)+h
j=A.c(j,10)
h=A.c(h+A.S(l,k,j)+a2+1548603684,12)+i
k=A.c(k,10)
i=A.c(i+A.S(h,l,k)+a6+1548603684,7)+j
l=A.c(l,10)
j=A.c(j+A.S(i,h,l)+b+1548603684,6)+k
h=A.c(h,10)
k=A.c(k+A.S(j,i,h)+a3+1548603684,15)+l
i=A.c(i,10)
l=A.c(l+A.S(k,j,i)+e+1548603684,13)+h
j=A.c(j,10)
h=A.c(h+A.S(l,k,j)+d+1548603684,11)+i
k=A.c(k,10)
n=A.c(n+(((m|~b0)^k)>>>0)+c+1859775393,11)+o
q=A.c(b0,10)
o=A.c(o+(((n|~m)^q)>>>0)+a4+1859775393,13)+k
m=A.c(m,10)
b1=A.c(k+(((o|~n)^m)>>>0)+a8+1859775393,6)+q
n=A.c(n,10)
q=A.c(q+(((b1|~o)^n)>>>0)+b+1859775393,7)+m
o=A.c(o,10)
m=A.c(m+(((q|~b1)^o)>>>0)+a3+1859775393,14)+n
b1=A.c(b1,10)
n=A.c(n+(((m|~q)^b1)>>>0)+a9+1859775393,9)+o
q=A.c(q,10)
o=A.c(o+(((n|~m)^q)>>>0)+a2+1859775393,13)+b1
m=A.c(m,10)
b1=A.c(b1+(((o|~n)^m)>>>0)+e+1859775393,15)+q
n=A.c(n,10)
q=A.c(q+(((b1|~o)^n)>>>0)+d+1859775393,14)+m
o=A.c(o,10)
m=A.c(m+(((q|~b1)^o)>>>0)+a1+1859775393,8)+n
b1=A.c(b1,10)
n=A.c(n+(((m|~q)^b1)>>>0)+f+1859775393,13)+o
q=A.c(q,10)
o=A.c(o+(((n|~m)^q)>>>0)+a0+1859775393,6)+b1
m=A.c(m,10)
b1=A.c(b1+(((o|~n)^m)>>>0)+a7+1859775393,5)+q
n=A.c(n,10)
q=A.c(q+(((b1|~o)^n)>>>0)+a5+1859775393,12)+m
o=A.c(o,10)
m=A.c(m+(((q|~b1)^o)>>>0)+a+1859775393,7)+n
b1=A.c(b1,10)
n=A.c(n+(((m|~q)^b1)>>>0)+a6+1859775393,5)+o
q=A.c(q,10)
i=A.c(i+(((h|~l)^p)>>>0)+a9+1836072691,9)+j
l=A.c(l,10)
j=A.c(j+(((i|~h)^l)>>>0)+a+1836072691,7)+p
h=A.c(h,10)
k=A.c(p+(((j|~i)^h)>>>0)+e+1836072691,15)+l
i=A.c(i,10)
l=A.c(l+(((k|~j)^i)>>>0)+c+1836072691,11)+h
j=A.c(j,10)
h=A.c(h+(((l|~k)^j)>>>0)+a1+1836072691,8)+i
k=A.c(k,10)
i=A.c(i+(((h|~l)^k)>>>0)+a8+1836072691,6)+j
l=A.c(l,10)
j=A.c(j+(((i|~h)^l)>>>0)+a0+1836072691,6)+k
h=A.c(h,10)
k=A.c(k+(((j|~i)^h)>>>0)+a3+1836072691,14)+l
i=A.c(i,10)
l=A.c(l+(((k|~j)^i)>>>0)+a5+1836072691,12)+h
j=A.c(j,10)
h=A.c(h+(((l|~k)^j)>>>0)+a2+1836072691,13)+i
k=A.c(k,10)
i=A.c(i+(((h|~l)^k)>>>0)+a6+1836072691,5)+j
l=A.c(l,10)
j=A.c(j+(((i|~h)^l)>>>0)+d+1836072691,14)+k
h=A.c(h,10)
k=A.c(k+(((j|~i)^h)>>>0)+a4+1836072691,13)+l
i=A.c(i,10)
l=A.c(l+(((k|~j)^i)>>>0)+f+1836072691,13)+h
j=A.c(j,10)
h=A.c(h+(((l|~k)^j)>>>0)+b+1836072691,7)+i
k=A.c(k,10)
i=A.c(i+(((h|~l)^k)>>>0)+a7+1836072691,5)+j
l=A.c(l,10)
b2=A.c(j+A.S(n,m,q)+e+2400959708,11)+b1
m=A.c(m,10)
p=A.c(b1+A.S(b2,n,m)+a3+2400959708,12)+q
n=A.c(n,10)
q=A.c(q+A.S(p,b2,n)+a5+2400959708,14)+m
b2=A.c(b2,10)
m=A.c(m+A.S(q,p,b2)+a4+2400959708,15)+n
p=A.c(p,10)
n=A.c(n+A.S(m,q,p)+f+2400959708,14)+b2
q=A.c(q,10)
b2=A.c(b2+A.S(n,m,q)+a2+2400959708,15)+p
m=A.c(m,10)
p=A.c(p+A.S(b2,n,m)+a6+2400959708,9)+q
n=A.c(n,10)
q=A.c(q+A.S(p,b2,n)+b+2400959708,8)+m
b2=A.c(b2,10)
m=A.c(m+A.S(q,p,b2)+a7+2400959708,9)+n
p=A.c(p,10)
n=A.c(n+A.S(m,q,p)+c+2400959708,14)+b2
q=A.c(q,10)
b2=A.c(b2+A.S(n,m,q)+a1+2400959708,5)+p
m=A.c(m,10)
p=A.c(p+A.S(b2,n,m)+a9+2400959708,6)+q
n=A.c(n,10)
q=A.c(q+A.S(p,b2,n)+a8+2400959708,8)+m
b2=A.c(b2,10)
m=A.c(m+A.S(q,p,b2)+a+2400959708,6)+n
p=A.c(p,10)
n=A.c(n+A.S(m,q,p)+a0+2400959708,5)+b2
q=A.c(q,10)
b2=A.c(b2+A.S(n,m,q)+d+2400959708,12)+p
m=A.c(m,10)
j=A.c(o+A.R(i,h,l)+a2+2053994217,15)+k
h=A.c(h,10)
k=A.c(k+A.R(j,i,h)+a0+2053994217,5)+l
i=A.c(i,10)
l=A.c(l+A.R(k,j,i)+b+2053994217,8)+h
j=A.c(j,10)
h=A.c(h+A.R(l,k,j)+e+2053994217,11)+i
k=A.c(k,10)
i=A.c(i+A.R(h,l,k)+c+2053994217,14)+j
l=A.c(l,10)
j=A.c(j+A.R(i,h,l)+a5+2053994217,14)+k
h=A.c(h,10)
k=A.c(k+A.R(j,i,h)+a9+2053994217,6)+l
i=A.c(i,10)
l=A.c(l+A.R(k,j,i)+f+2053994217,14)+h
j=A.c(j,10)
h=A.c(h+A.R(l,k,j)+a+2053994217,6)+i
k=A.c(k,10)
i=A.c(i+A.R(h,l,k)+a6+2053994217,9)+j
l=A.c(l,10)
j=A.c(j+A.R(i,h,l)+d+2053994217,12)+k
h=A.c(h,10)
k=A.c(k+A.R(j,i,h)+a7+2053994217,9)+l
i=A.c(i,10)
l=A.c(l+A.R(k,j,i)+a3+2053994217,12)+h
j=A.c(j,10)
h=A.c(h+A.R(l,k,j)+a1+2053994217,5)+i
k=A.c(k,10)
i=A.c(i+A.R(h,l,k)+a4+2053994217,15)+j
l=A.c(l,10)
j=A.c(j+A.R(i,h,l)+a8+2053994217,8)+k
h=A.c(h,10)
p=A.c(p+((b2^(i|~m))>>>0)+b+2840853838,9)+q
b3=A.c(i,10)
q=A.c(q+((p^(b2|~b3))>>>0)+f+2840853838,15)+m
o=A.c(b2,10)
m=A.c(m+((q^(p|~o))>>>0)+a+2840853838,5)+b3
p=A.c(p,10)
b3=A.c(b3+((m^(q|~p))>>>0)+a3+2840853838,11)+o
q=A.c(q,10)
o=A.c(o+((b3^(m|~q))>>>0)+a1+2840853838,6)+p
m=A.c(m,10)
p=A.c(p+((o^(b3|~m))>>>0)+a6+2840853838,8)+q
b3=A.c(b3,10)
q=A.c(q+((p^(o|~b3))>>>0)+d+2840853838,13)+m
o=A.c(o,10)
m=A.c(m+((q^(p|~o))>>>0)+a4+2840853838,12)+b3
p=A.c(p,10)
b3=A.c(b3+((m^(q|~p))>>>0)+a8+2840853838,5)+o
q=A.c(q,10)
o=A.c(o+((b3^(m|~q))>>>0)+e+2840853838,12)+p
m=A.c(m,10)
p=A.c(p+((o^(b3|~m))>>>0)+c+2840853838,13)+q
b3=A.c(b3,10)
q=A.c(q+((p^(o|~b3))>>>0)+a2+2840853838,14)+m
o=A.c(o,10)
m=A.c(m+((q^(p|~o))>>>0)+a5+2840853838,11)+b3
p=A.c(p,10)
b3=A.c(b3+((m^(q|~p))>>>0)+a0+2840853838,8)+o
q=A.c(q,10)
o=A.c(o+((b3^(m|~q))>>>0)+a9+2840853838,5)+p
m=A.c(m,10)
r=A.c(p+((o^(b3|~m))>>>0)+a7+2840853838,6)
b3=A.c(b3,10)
k=A.c(k+((j^n^h)>>>0)+a6,8)+l
i=A.c(n,10)
l=A.c(l+((k^j^i)>>>0)+a9,5)+h
j=A.c(j,10)
h=A.c(h+((l^k^j)>>>0)+a4,12)+i
k=A.c(k,10)
i=A.c(i+((h^l^k)>>>0)+b,9)+j
l=A.c(l,10)
j=A.c(j+((i^h^l)>>>0)+e,12)+k
h=A.c(h,10)
k=A.c(k+((j^i^h)>>>0)+a,5)+l
i=A.c(i,10)
l=A.c(l+((k^j^i)>>>0)+a2,14)+h
j=A.c(j,10)
h=A.c(h+((l^k^j)>>>0)+a1,6)+i
k=A.c(k,10)
i=A.c(i+((h^l^k)>>>0)+a0,8)+j
l=A.c(l,10)
j=A.c(j+((i^h^l)>>>0)+d,13)+k
h=A.c(h,10)
k=A.c(k+((j^i^h)>>>0)+a7,6)+l
i=A.c(i,10)
l=A.c(l+((k^j^i)>>>0)+a8,5)+h
j=A.c(j,10)
h=A.c(h+((l^k^j)>>>0)+f,15)+i
k=A.c(k,10)
i=A.c(i+((h^l^k)>>>0)+c,13)+j
l=A.c(l,10)
j=A.c(j+((i^h^l)>>>0)+a3,11)+k
h=A.c(h,10)
g=A.c(k+((j^i^h)>>>0)+a5,11)
i=A.c(i,10)
b4=s[0]
s.$flags&2&&A.d(s)
s[0]=b4+q
s[1]=s[1]+(r+q)
s[2]=s[2]+o
s[3]=s[3]+b3
s[4]=s[4]+h
s[5]=s[5]+l
s[6]=s[6]+(g+l)
s[7]=s[7]+j
s[8]=s[8]+i
s[9]=s[9]+m},
C(){return this.B(null,0)},
G(a){return this.B(a,0)},
M(){var s,r=this,q=r.f,p=r.c,o=r.c=p+1
q.$flags&2&&A.d(q)
s=q.length
if(!(p>=0&&p<s))return A.a(q,p)
q[p]=128
if(o>56){for(p=o;p<64;++p,r.c=p){if(!(p<s))return A.a(q,p)
q[p]=0}r.C()
r.c=0
p=0}else p=o
for(;p<56;++p,r.c=p){if(!(p>=0&&p<s))return A.a(q,p)
q[p]=0}q=r.gaI()
p=r.d
q.$flags&2&&A.d(q,11)
q.setUint32(56,p<<3>>>0,!0)
q.setUint32(60,B.a.v(r.d<<3>>>0,32),!0)
r.C()
return B.c.D(J.G(B.f.gk(r.z),0,null),0,40)}}
A.kq.prototype={
i(a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3=this,a4={}
t.L.a(a5)
s=a3.c
r=a3.d
q=r<<7>>>0
p=q>>>2
o=a3.e
n=o*p
a4.a=new Uint32Array(p)
a4.b=new Uint32Array(p)
m=new Uint32Array(16)
l=A.dQ(s,new Uint32Array(p),!1,t.bv)
for(k=1;k<s;++k)B.d.t(l,k,new Uint32Array(p))
j=A.mr(B.U,1,o*q,B.am,a3.b).i(a5).a
i=J.r(B.c.gk(j),0,null)
h=new A.kr(a4,r<<4>>>0,m,p)
for(r=p-16,o=s-1,g=i.length,f=0;f<n;f+=p){for(e=a4.a,d=e.$flags|0,c=0;c<p;++c){b=c+f
if(!(b<g))return A.a(i,b)
b=i[b]
d&2&&A.d(e)
if(!(c<e.length))return A.a(e,c)
e[c]=b}for(k=0;k<s;++k){a=l[k]
for(e=a4.a,d=e.length,b=a.$flags|0,c=0;c<p;++c){if(!(c<d))return A.a(e,c)
a0=e[c]
b&2&&A.d(a)
if(!(c<a.length))return A.a(a,c)
a[c]=a0}h.$0()
a=a4.a
a4.a=a4.b
a4.b=a}for(k=0;k<s;++k){e=a4.a
d=e.length
if(!(r>=0&&r<d))return A.a(e,r)
b=(e[r]&o)>>>0
if(!(b<s))return A.a(l,b)
a=l[b]
for(b=a.length,a0=e.$flags|0,c=0;c<p;++c){if(!(c<d))return A.a(e,c)
a1=e[c]
if(!(c<b))return A.a(a,c)
a2=a[c]
a0&2&&A.d(e)
e[c]=(a1^a2)>>>0}h.$0()
a=a4.a
a4.a=a4.b
a4.b=a}for(e=a4.a,d=e.length,b=i.$flags|0,c=0;c<p;++c){a0=c+f
if(!(c<d))return A.a(e,c)
a1=e[c]
b&2&&A.d(i)
if(!(a0<g))return A.a(i,a0)
i[a0]=a1}}return A.mr(B.U,1,a3.f,B.am,j).i(a5)},
gbn(){return this.f}}
A.kr.prototype={
$0(){var s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.b
for(s=h.c,r=h.a,q=r.a,p=h.d,o=p-16,n=q.length,m=s.$flags|0,l=0;l<16;++l){k=o+l
if(!(k>=0&&k<n))return A.a(q,k)
k=q[k]
m&2&&A.d(s)
s[l]=k}for(j=0,i=0;j<p;j+=32){for(q=r.a,o=q.length,l=0;l<16;++l){n=s[l]
k=j+l
if(!(k<o))return A.a(q,k)
k=q[k]
m&2&&A.d(s)
s[l]=(n^k)>>>0}A.o0(s)
for(q=r.b,o=q.$flags|0,l=0;l<16;++l,++i){n=s[l]
o&2&&A.d(q)
if(!(i>=0&&i<q.length))return A.a(q,i)
q[i]=n}for(q=r.a,o=q.length,l=0;l<16;++l){n=s[l]
k=j+l+16
if(!(k<o))return A.a(q,k)
k=q[k]
m&2&&A.d(s)
s[l]=(n^k)>>>0}A.o0(s)
for(q=r.b,o=q.$flags|0,l=0;l<16;++l,++g){n=s[l]
o&2&&A.d(q)
if(!(g>=0&&g<q.length))return A.a(q,g)
q[g]=n}}},
$S:0}
A.hf.prototype={
L(){B.f.af(this.z,0,B.N)
this.a_()},
B(a,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b
t.L.a(a)
s=this.Q
r=this.z
q=r.length
if(0>=q)return A.a(r,0)
p=r[0]
if(1>=q)return A.a(r,1)
o=r[1]
if(2>=q)return A.a(r,2)
n=r[2]
if(3>=q)return A.a(r,3)
m=r[3]
if(4>=q)return A.a(r,4)
l=r[4]
for(q=a.length,k=s.$flags|0,j=a0,i=0;i<16;++i,j+=4){if(!(j>=0&&j<q))return A.a(a,j)
h=a[j]
g=j+1
if(!(g<q))return A.a(a,g)
g=a[g]
f=j+2
if(!(f<q))return A.a(a,f)
f=a[f]
e=j+3
if(!(e<q))return A.a(a,e)
e=a[e]
k&2&&A.d(s)
if(!(i<80))return A.a(s,i)
s[i]=((h&255)<<24|(g&255)<<16|(f&255)<<8|e&255)>>>0}for(i=16;i<80;++i){d=s[i-3]^s[i-8]^s[i-14]^s[i-16]
k&2&&A.d(s)
if(!(i<80))return A.a(s,i)
s[i]=(d<<1|d>>>31)>>>0}for(i=0;i<20;++i,l=m,m=n,n=c,o=p,p=b){c=(o<<30|o>>>2)>>>0
b=((p<<5|p>>>27)>>>0)+((o&n|~o&m)>>>0)+l+s[i]+1518500249>>>0}for(;i<40;++i,l=m,m=n,n=c,o=p,p=b){c=(o<<30|o>>>2)>>>0
b=((p<<5|p>>>27)>>>0)+((o^n^m)>>>0)+l+s[i]+1859775393>>>0}for(;i<60;++i,l=m,m=n,n=c,o=p,p=b){c=(o<<30|o>>>2)>>>0
b=((p<<5|p>>>27)>>>0)+((o&n|o&m|n&m)>>>0)+l+s[i]+2400959708>>>0}for(;i<80;++i,l=m,m=n,n=c,o=p,p=b){c=(o<<30|o>>>2)>>>0
b=((p<<5|p>>>27)>>>0)+((o^n^m)>>>0)+l+s[i]+3395469782>>>0}q=r[0]
r.$flags&2&&A.d(r)
r[0]=q+p
r[1]=r[1]+o
r[2]=r[2]+n
r[3]=r[3]+m
r[4]=r[4]+l},
G(a){return this.B(a,0)},
M(){var s,r,q,p,o,n=this,m=n.f,l=n.c,k=n.c=l+1
m.$flags&2&&A.d(m)
s=m.length
if(!(l>=0&&l<s))return A.a(m,l)
m[l]=128
if(k>56){for(l=k;l<64;++l,n.c=l){if(!(l<s))return A.a(m,l)
m[l]=0}n.G(m)
n.c=0
l=0}else l=k
for(;l<56;++l,n.c=l){if(!(l>=0&&l<s))return A.a(m,l)
m[l]=0}r=n.d<<3>>>0
l=B.a.v(r,56)
if(56>=s)return A.a(m,56)
m[56]=l
l=B.a.v(r,48)
if(57>=s)return A.a(m,57)
m[57]=l
l=B.a.v(r,40)
if(58>=s)return A.a(m,58)
m[58]=l
l=B.a.v(r,32)
if(59>=s)return A.a(m,59)
m[59]=l
if(60>=s)return A.a(m,60)
m[60]=r>>>24
if(61>=s)return A.a(m,61)
m[61]=r>>>16
if(62>=s)return A.a(m,62)
m[62]=r>>>8
if(63>=s)return A.a(m,63)
m[63]=r
n.G(m)
q=new Uint8Array(20)
for(m=n.z,l=m.length,p=0,o=0;p<20;++o,p+=4){if(!(o<l))return A.a(m,o)
k=m[o]
if(!(p<20))return A.a(q,p)
q[p]=k>>>24
k=p+1
s=m[o]
if(!(k<20))return A.a(q,k)
q[k]=s>>>16
s=p+2
k=m[o]
if(!(s<20))return A.a(q,s)
q[s]=k>>>8
k=p+3
s=m[o]
if(!(k<20))return A.a(q,k)
q[k]=s}return q}}
A.hg.prototype={}
A.hh.prototype={}
A.hk.prototype={}
A.hp.prototype={}
A.hq.prototype={}
A.hr.prototype={}
A.hi.prototype={
L(){B.f.af(this.Q,0,this.z)
this.a_()},
B(a,b){var s,r,q,p,o,n,m,l,k,j,i,h=t.L
h.a(a)
s=this.as
r=this.at
q=this.Q
B.f.af(r,8,q)
for(p=a.length,o=s.$flags|0,n=b,m=0;m<32;++m,n+=4){if(!(n>=0&&n<p))return A.a(a,n)
l=a[n]
k=n+1
if(!(k<p))return A.a(a,k)
k=a[k]
j=n+2
if(!(j<p))return A.a(a,j)
j=a[j]
i=n+3
if(!(i<p))return A.a(a,i)
i=a[i]
o&2&&A.d(s)
if(!(m<160))return A.a(s,m)
s[m]=((l&255)<<24|(k&255)<<16|(j&255)<<8|i&255)>>>0}for(m=32;m<160;m+=2){p=m-4
h.a(s)
h.a(r)
A.bO(19,s,p,r,0)
A.bO(61,s,p,r,2)
A.nY(6,s,p,r,4)
A.cx(r,2,r,4,r,6)
A.cx(r,0,r,6,r,24)
A.bN(r,24,s,m-14,r,26)
p=m-30
A.bO(1,s,p,r,0)
A.bO(8,s,p,r,2)
A.nY(7,s,p,r,4)
A.cx(r,2,r,4,r,6)
A.cx(r,0,r,6,r,24)
A.bN(r,24,s,m-32,r,28)
A.bN(r,26,r,28,s,m)}for(p=r.$flags|0,m=0;m<160;m+=2){h.a(r)
A.bO(14,r,16,r,0)
A.bO(18,r,16,r,2)
A.bO(41,r,16,r,4)
A.cx(r,2,r,4,r,6)
A.cx(r,0,r,6,r,24)
A.bN(r,22,r,24,r,26)
o=r[16]
l=r[18]
k=r[20]
p&2&&A.d(r)
r[28]=(o&(l^k)^k)>>>0
k=r[17]
l=r[19]
o=r[21]
r[29]=(k&(l^o)^o)>>>0
A.bN(r,26,r,28,r,30)
A.bN(B.cJ,m,s,m,r,32)
A.bN(r,30,r,32,r,24)
A.bO(28,r,8,r,0)
A.bO(34,r,8,r,2)
A.bO(39,r,8,r,4)
A.cx(r,2,r,4,r,6)
A.cx(r,0,r,6,r,28)
o=r[8]
l=r[10]
k=r[12]
r[30]=(o&(l|k)|l&k)>>>0
k=r[9]
l=r[11]
o=r[13]
r[31]=(k&(l|o)|l&o)>>>0
A.bN(r,28,r,30,r,26)
r[22]=r[20]
r[23]=r[21]
r[20]=r[18]
r[21]=r[19]
r[18]=r[16]
r[19]=r[17]
A.bN(r,14,r,24,r,16)
r[14]=r[12]
r[15]=r[13]
r[12]=r[10]
r[13]=r[11]
r[10]=r[8]
r[11]=r[9]
A.bN(r,24,r,26,r,8)}A.cw(q,0,r,8)
A.cw(q,2,r,10)
A.cw(q,4,r,12)
A.cw(q,6,r,14)
A.cw(q,8,r,16)
A.cw(q,10,r,18)
A.cw(q,12,r,20)
A.cw(q,14,r,22)},
G(a){return this.B(a,0)},
M(){var s,r,q,p,o,n,m=this,l=m.f,k=m.c,j=m.c=k+1
l.$flags&2&&A.d(l)
s=l.length
if(!(k>=0&&k<s))return A.a(l,k)
l[k]=128
if(j>112){for(k=j;k<128;++k,m.c=k){if(!(k<s))return A.a(l,k)
l[k]=0}m.G(l)
m.c=0
k=0}else k=j
for(;k<120;++k,m.c=k){if(!(k>=0&&k<s))return A.a(l,k)
l[k]=0}r=m.d<<3>>>0
k=B.a.v(r,56)
if(120>=s)return A.a(l,120)
l[120]=k
k=B.a.v(r,48)
if(121>=s)return A.a(l,121)
l[121]=k
k=B.a.v(r,40)
if(122>=s)return A.a(l,122)
l[122]=k
k=B.a.v(r,32)
if(123>=s)return A.a(l,123)
l[123]=k
if(124>=s)return A.a(l,124)
l[124]=r>>>24
if(125>=s)return A.a(l,125)
l[125]=r>>>16
if(126>=s)return A.a(l,126)
l[126]=r>>>8
if(127>=s)return A.a(l,127)
l[127]=r
m.G(l)
l=m.ax
q=new Uint8Array(l)
for(k=m.Q,j=k.length,p=0,o=0;p<l;++o,p+=4){if(!(o<j))return A.a(k,o)
s=k[o]
if(!(p<l))return A.a(q,p)
q[p]=s>>>24
s=p+1
n=k[o]
if(!(s<l))return A.a(q,s)
q[s]=n>>>16
n=p+2
s=k[o]
if(!(n<l))return A.a(q,n)
q[n]=s>>>8
s=p+3
n=k[o]
if(!(s<l))return A.a(q,s)
q[s]=n}return q}}
A.hj.prototype={
L(){B.f.af(this.Q,0,this.z)
this.a_()},
B(a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
t.L.a(a3)
for(s=this.as,r=a3.length,q=s.$flags|0,p=a4,o=0;o<16;++o,p+=4){if(!(p>=0&&p<r))return A.a(a3,p)
n=a3[p]
m=p+1
if(!(m<r))return A.a(a3,m)
m=a3[m]
l=p+2
if(!(l<r))return A.a(a3,l)
l=a3[l]
k=p+3
if(!(k<r))return A.a(a3,k)
k=a3[k]
q&2&&A.d(s)
s[o]=((n&255)<<24|(m&255)<<16|(l&255)<<8|k&255)>>>0}r=this.Q
q=r.length
if(0>=q)return A.a(r,0)
j=r[0]
if(1>=q)return A.a(r,1)
i=r[1]
if(2>=q)return A.a(r,2)
h=r[2]
if(3>=q)return A.a(r,3)
g=r[3]
if(4>=q)return A.a(r,4)
f=r[4]
if(5>=q)return A.a(r,5)
e=r[5]
if(6>=q)return A.a(r,6)
d=r[6]
if(7>=q)return A.a(r,7)
c=r[7]
for(q=s.$flags|0,o=16;o<64;++o){n=s[o-2]
m=n>>>0
l=s[o-7]
k=s[o-15]
b=k>>>0
a=s[o-16]
q&2&&A.d(s)
if(!(o<64))return A.a(s,o)
s[o]=(((m>>>17|n<<15)^(m>>>19|n<<13)^n>>>10)>>>0)+l+(((b>>>7|k<<25)^(b>>>18|k<<14)^k>>>3)>>>0)+a}for(o=0;o<64;++o,c=d,d=e,e=f,f=a1,g=h,h=i,i=j,j=a2){a0=c+(((f>>>6|f<<26)^(f>>>11|f<<21)^(f>>>25|f<<7))>>>0)+((f&e^~f&d)>>>0)+B.cI[o]+s[o]
a1=g+a0>>>0
a2=a0+((((j>>>2|j<<30)^(j>>>13|j<<19)^(j>>>22|j<<10))>>>0)+((j&i^j&h^i&h)>>>0))>>>0}s=r[0]
r.$flags&2&&A.d(r)
r[0]=s+j
r[1]=r[1]+i
r[2]=r[2]+h
r[3]=r[3]+g
r[4]=r[4]+f
r[5]=r[5]+e
r[6]=r[6]+d
r[7]=r[7]+c},
G(a){return this.B(a,0)},
M(){var s,r,q,p,o,n,m=this,l=m.f,k=m.c,j=m.c=k+1
l.$flags&2&&A.d(l)
s=l.length
if(!(k>=0&&k<s))return A.a(l,k)
l[k]=128
if(j>56){for(k=j;k<64;++k,m.c=k){if(!(k<s))return A.a(l,k)
l[k]=0}m.G(l)
m.c=0
k=0}else k=j
for(;k<56;++k,m.c=k){if(!(k>=0&&k<s))return A.a(l,k)
l[k]=0}r=m.d<<3>>>0
k=B.a.v(r,56)
if(56>=s)return A.a(l,56)
l[56]=k
k=B.a.v(r,48)
if(57>=s)return A.a(l,57)
l[57]=k
k=B.a.v(r,40)
if(58>=s)return A.a(l,58)
l[58]=k
k=B.a.v(r,32)
if(59>=s)return A.a(l,59)
l[59]=k
if(60>=s)return A.a(l,60)
l[60]=r>>>24
if(61>=s)return A.a(l,61)
l[61]=r>>>16
if(62>=s)return A.a(l,62)
l[62]=r>>>8
if(63>=s)return A.a(l,63)
l[63]=r
m.G(l)
l=m.at
q=new Uint8Array(l)
for(k=m.Q,j=k.length,p=0,o=0;p<l;++o,p+=4){if(!(o<j))return A.a(k,o)
s=k[o]
if(!(p<l))return A.a(q,p)
q[p]=s>>>24
s=p+1
n=k[o]
if(!(s<l))return A.a(q,s)
q[s]=n>>>16
n=p+2
s=k[o]
if(!(n<l))return A.a(q,n)
q[n]=s>>>8
s=p+3
n=k[o]
if(!(s<l))return A.a(q,s)
q[s]=n}return q},
gbq(){return this.at}}
A.hl.prototype={}
A.hm.prototype={}
A.hn.prototype={}
A.ho.prototype={}
A.e6.prototype={}
A.e7.prototype={}
A.hs.prototype={
L(){B.f.af(this.z,0,B.aq)
this.a_()},
N(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
n.d=n.d+(c-b)
for(s=n.f,r=s.$flags|0,q=n.e;b<c;++b,n.c=p+1){p=n.c
if(p===q){n.C()
p=n.c=0}if(!(b<a.length))return A.a(a,b)
o=a[b]
r&2&&A.d(s)
if(!(p>=0&&p<s.length))return A.a(s,p)
s[p]=o}if(n.c===q){n.G(s)
n.c=0}},
B(a5,a6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=2043430169
t.T.a(a5)
s=this.ga7()
r=this.z
q=r.length
if(0>=q)return A.a(r,0)
p=r[0]
if(1>=q)return A.a(r,1)
o=r[1]
if(2>=q)return A.a(r,2)
n=r[2]
if(3>=q)return A.a(r,3)
m=r[3]
if(4>=q)return A.a(r,4)
l=r[4]
if(5>=q)return A.a(r,5)
k=r[5]
if(6>=q)return A.a(r,6)
j=r[6]
if(7>=q)return A.a(r,7)
i=r[7]
for(q=s.length,h=s.$flags|0,g=0;g<16;++g){if(!(g<q))return A.a(s,g)
f=A.o_(s[g])
h&2&&A.d(s)
s[g]=f}for(g=16;g<68;++g){f=g-16
if(!(f<q))return A.a(s,f)
f=s[f]
e=g-9
if(!(e<q))return A.a(s,e)
e=s[e]
d=g-3
if(!(d<q))return A.a(s,d)
d=s[d]
c=f^e^(d<<15|d>>>17)
d=g-13
if(!(d<q))return A.a(s,d)
d=s[d]
e=g-6
if(!(e<q))return A.a(s,e)
e=s[e]
h&2&&A.d(s)
if(!(g<q))return A.a(s,g)
s[g]=(c^(c<<15|c>>>17)^(c<<23|c>>>9)^(d<<7|d>>>25)^e)>>>0}for(g=0;g<16;++g,i=j,j=a2,k=l,l=a3,m=n,n=a1,o=p,p=a){h=(p<<12|p>>>20)>>>0
c=h+l+((B.a.V(a4,g)|B.a.K(a4,32-g))>>>0)
b=(c<<7|c>>>0>>>25)>>>0
if(!(g<q))return A.a(s,g)
f=s[g]
e=g+4
if(!(e<q))return A.a(s,e)
a=((p^o^n)>>>0)+m+((b^h)>>>0)+((f^s[e])>>>0)>>>0
a0=((l^k^j)>>>0)+i+b+f>>>0
a1=(o<<9|o>>>23)>>>0
a2=(k<<19|k>>>13)>>>0
a3=(a0^(a0<<9|a0>>>23)^(a0<<17|a0>>>15))>>>0}for(g=16;g<64;++g,i=j,j=a2,k=l,l=a3,m=n,n=a1,o=p,p=a){h=(p<<12|p>>>20)>>>0
f=g&31
c=h+l+((2055708042<<f|B.a.K(2055708042,32-f))>>>0)
b=(c<<7|c>>>0>>>25)>>>0
if(!(g<q))return A.a(s,g)
f=s[g]
e=g+4
if(!(e<q))return A.a(s,e)
a=((p&o|o&n|n&p)>>>0)+m+((b^h)>>>0)+((f^s[e])>>>0)>>>0
a0=((l&k|j&~l)>>>0)+i+b+f>>>0
a1=(o<<9|o>>>23)>>>0
a2=(k<<19|k>>>13)>>>0
a3=(a0^(a0<<9|a0>>>23)^(a0<<17|a0>>>15))>>>0}q=r[0]
r.$flags&2&&A.d(r)
r[0]=(q^p)>>>0
r[1]=(r[1]^o)>>>0
r[2]=(r[2]^n)>>>0
r[3]=(r[3]^m)>>>0
r[4]=(r[4]^l)>>>0
r[5]=(r[5]^k)>>>0
r[6]=(r[6]^j)>>>0
r[7]=(r[7]^i)>>>0},
C(){return this.B(null,0)},
G(a){return this.B(a,0)},
M(){var s,r,q,p=this,o=p.f,n=p.c,m=p.c=n+1
o.$flags&2&&A.d(o)
s=o.length
if(!(n>=0&&n<s))return A.a(o,n)
o[n]=128
if(m>56){for(n=m;n<64;++n,p.c=n){if(!(n<s))return A.a(o,n)
o[n]=0}p.C()
p.c=0
n=0}else n=m
for(;n<56;++n,p.c=n){if(!(n>=0&&n<s))return A.a(o,n)
o[n]=0}o=p.gaI()
n=B.a.v(p.d<<3>>>0,32)
o.$flags&2&&A.d(o,11)
o.setUint32(56,n,!1)
o.setUint32(60,p.d<<3>>>0,!1)
p.C()
r=new Uint32Array(8)
for(o=p.z,n=o.length,q=0;q<8;++q){if(!(q<n))return A.a(o,q)
m=A.o_(o[q])
if(!(q<8))return A.a(r,q)
r[q]=m}return J.G(B.f.gk(r),0,null)},
gbq(){return 32}}
A.kD.prototype={
B(a,b){t.T.a(a)
throw A.e(A.bA(u.o))},
G(a){return this.B(a,0)},
M(){throw A.e(A.bA(u.o))}}
A.kE.prototype={
B(a,b){t.T.a(a)
throw A.e(A.bA("XXH3 is not supported in Node platform"))},
G(a){return this.B(a,0)},
M(){throw A.e(A.bA("XXH3 is not supported in Node platform"))}}
A.hL.prototype={
L(){var s=this,r=s.z
s.as=r+2654435761+2246822519
s.at=r+2246822519
s.ax=r
s.ay=r-2654435761
s.a_()},
N(a,b,c){var s,r,q,p,o,n=this
t.L.a(a)
n.d=n.d+(c-b)
for(s=n.f,r=s.$flags|0,q=n.e;b<c;++b,n.c=p+1){p=n.c
if(p===q){n.C()
p=n.c=0}if(!(b<a.length))return A.a(a,b)
o=a[b]
r&2&&A.d(s)
if(!(p>=0&&p<s.length))return A.a(s,p)
s[p]=o}if(n.c===q){n.C()
n.c=0}},
B(a,b){var s,r,q,p=this,o=2246822519,n=2654435761
t.T.a(a)
s=p.as
r=p.ga7()
q=r.length
if(0>=q)return A.a(r,0)
s+=A.aZ(r[0],o)
p.as=s
s=A.cB(s,13)
p.as=s
p.as=A.aZ(s,n)
s=p.at
if(1>=q)return A.a(r,1)
s+=A.aZ(r[1],o)
p.at=s
s=A.cB(s,13)
p.at=s
p.at=A.aZ(s,n)
s=p.ax
if(2>=q)return A.a(r,2)
s+=A.aZ(r[2],o)
p.ax=s
s=A.cB(s,13)
p.ax=s
p.ax=A.aZ(s,n)
s=p.ay
if(3>=q)return A.a(r,3)
r=s+A.aZ(r[3],o)
p.ay=r
r=A.cB(r,13)
p.ay=r
p.ay=A.aZ(r,n)},
C(){return this.B(null,0)},
G(a){return this.B(a,0)},
M(){var s,r,q,p,o=this,n=3266489917,m=o.d,l=m<16?o.z+374761393:A.cB(o.as,1)+A.cB(o.at,7)+A.cB(o.ax,12)+A.cB(o.ay,18)
l+=m>>>0
for(s=0,r=0;m=r+4,q=o.c,m<=q;++s,r=m){q=o.ga7()
if(!(s<q.length))return A.a(q,s)
l+=A.aZ(q[s],n)
l=A.aZ((l<<17|l>>>0>>>15)>>>0,668265263)}for(m=o.f,p=m.length;r<q;++r){if(!(r<p))return A.a(m,r)
l+=A.aZ(m[r],374761393)
l=A.aZ((l<<11|l>>>0>>>21)>>>0,2654435761)}l=l>>>0
l=A.aZ((l^l>>>15)>>>0,2246822519)
l=A.aZ((l^l>>>13)>>>0,n)
l=(l^l>>>16)>>>0
return new Uint8Array(A.U(A.k([l>>>24,l>>>16,l>>>8,l],t.t)))}}
A.hN.prototype={
B(a,b){t.T.a(a)
throw A.e(A.bA(u.m))},
G(a){return this.B(a,0)},
M(){throw A.e(A.bA(u.m))},
gbq(){return 8}}
A.c1.prototype={
E(){var s=this
return A.jX(s.d,s.c,s.a,s.b)}}
A.is.prototype={}
A.c2.prototype={
E(){var s=this,r=s.d,q=s.a,p=new Uint32Array(8)
p=new A.cm(q,p,r,64,new Uint8Array(64))
p.dD(r,s.c,q,s.b)
return p}}
A.it.prototype={}
A.F.prototype={}
A.l.prototype={
ga7(){var s,r=this,q=r.r
if(q===$){s=J.r(B.c.gk(r.f),0,null)
r.r!==$&&A.b8()
r.r=s
q=s}return q},
gaI(){var s,r=this,q=r.w
if(q===$){s=J.n8(B.c.gk(r.f))
r.w!==$&&A.b8()
r.w=s
q=s}return q},
L(){this.d=this.c=0
this.bA()},
N(a,b,c){var s,r,q,p,o,n,m=this
t.L.a(a)
s=m.c
if(s>0){r=m.f
q=r.$flags|0
p=m.e
o=b
for(;;){if(!(o<c&&s<p))break
if(!(o<a.length))return A.a(a,o)
n=a[o]
q&2&&A.d(r)
if(!(s<r.length))return A.a(r,s)
r[s]=n;++s
m.c=s;++o}m.d=m.d+(o-b)
if(s<p)return
m.G(r)
m.c=0}else o=b
for(s=m.e;r=c-o,r>=s;){m.d+=s
m.B(a,o)
o+=s}m.d+=r
for(s=m.f,r=s.$flags|0;o<c;m.c=q+1,++o){q=m.c
if(!(o>=0&&o<a.length))return A.a(a,o)
p=a[o]
r&2&&A.d(s)
if(!(q>=0&&q<s.length))return A.a(s,q)
s[q]=p}}}
A.w.prototype={
L(){this.a=!1},
l(a,b){var s
t.L.a(b)
if(this.a)throw A.e(A.p("The message-digest is already closed"))
s=b.length
this.N(b,0,s)},
a1(){var s,r=this
if(r.a){s=r.b
s===$&&A.a5()
return s}s=new A.bd(r.M())
r.b=s
r.a=!0
return s}}
A.D.prototype={
i(a){var s
t.L.a(a)
s=this.E()
s.l(0,a)
return s.a1()}}
A.bd.prototype={}
A.kb.prototype={
dk(a,b){var s,r,q,p=t.L
p.a(a)
p.a(b)
p=a.length
if(p!==this.gbn())return!1
s=this.i(b).a
for(r=s.length,q=0;q<r;++q){if(!(q<p))return A.a(a,q)
if(a[q]!==s[q])return!1}return!0}}
A.fY.prototype={}
A.bw.prototype={}
A.fX.prototype={}
A.kj.prototype={}
A.fm.prototype={
E(){var s=new A.fo(0,0,32773,new Uint16Array(256),0)
s.aU()
return s}}
A.fp.prototype={
E(){var s=4294967295,r=new A.fr(s,s,79764919,new Uint32Array(256),s)
r.aU()
return r}}
A.fs.prototype={
E(){var s=new A.fu(0,27,0,0,0,0,new Uint32Array(512),0,0)
s.aU()
return s}}
A.cE.prototype={
E(){var s=this.a,r=this.$ti,q=new A.bu(s.E(),r.h("bu<1>"))
q.co(s,this.b,r.c)
return q}}
A.cW.prototype={}
A.eM.prototype={}
A.dE.prototype={
aK(){var s,r,q,p,o,n=this.e.i(this.r).a,m=n.length
if(m===0)A.A(A.dF())
s=m-1
if(!(s>=0))return A.a(n,s)
r=n[s]&15
if(!(r<m))return A.a(n,r)
s=n[r]
q=r+1
if(!(q<m))return A.a(n,q)
q=n[q]
p=r+2
if(!(p<m))return A.a(n,p)
p=n[p]
o=r+3
if(!(o<m))return A.a(n,o)
return B.a.H((s&127)<<24|(q&255)<<16|(p&255)<<8|n[o]&255,this.d)}}
A.iC.prototype={
E(){var s=new Uint32Array(62)
return new A.fS(28,1,s,28,144,new Uint8Array(200))}}
A.iD.prototype={
E(){var s=new Uint32Array(62)
return new A.fT(32,1,s,32,136,new Uint8Array(200))}}
A.iE.prototype={
E(){var s=new Uint32Array(62)
return new A.fU(48,1,s,48,104,new Uint8Array(200))}}
A.iF.prototype={
E(){var s=new Uint32Array(62)
return new A.fV(64,1,s,64,72,new Uint8Array(200))}}
A.iH.prototype={
E(){var s=new Uint8Array(48),r=new Uint8Array(16)
return new A.fZ(s,r,16,new Uint8Array(16))}}
A.iI.prototype={
E(){return A.nN()}}
A.iJ.prototype={
E(){return A.nO()}}
A.bg.prototype={
E(){var s=$.at(),r=$.mc(),q=r.bu(128)
r=r.bu(130).aj(0,A.d9(5))
s=new A.cv(s,s,s,s,q,r,16,new Uint8Array(17))
s.cp(this.a)
return s}}
A.iN.prototype={}
A.kp.prototype={
bf(){return"RNG."+this.b},
am(a){switch(this.a){case 2:return A.ti(a)
case 3:return A.lB(A.nX(),a)
case 4:return A.lB(A.nN(),a)
case 5:return A.lB(A.o6(111),a)
case 6:return A.lB(A.nZ(),a)
case 1:return A.tE(a)
case 0:default:return A.ty()}}}
A.lL.prototype={
$0(){return this.a.U(4294967295)},
$S:2}
A.lM.prototype={
$0(){return this.a.U(4294967295)},
$S:2}
A.lG.prototype={
$0(){var s,r=this.a
if(r.a===r.b){r.a=0
this.b.C()}s=this.b.ga7()
r=r.a++
if(!(r<s.length))return A.a(s,r)
return s[r]},
$S:2}
A.lC.prototype={
$0(){var s,r,q=this.a
if(q.a===q.b){q.a=0
s=this.b
s.L()
s.l(0,q.c)
r=s.M()
q.c=r
q.d=J.r(B.c.gk(r),0,null)}s=q.d
q=q.a++
if(!(q<s.length))return A.a(s,q)
return s[q]},
$S:2}
A.be.prototype={
eN(a){var s,r,q,p,o,n,m=J.eU(a),l=m.gc6(a)
if(l<=0)return
s=m.bZ(a,0,null)
r=this.a
q=s.length
p=0
for(;;){if(!(l>0&&p<q&&(p&3)!==0))break
o=r.$0()
s.$flags&2&&A.d(s)
if(!(p<q))return A.a(s,p)
s[p]=o>>>11&255;++p;--l}if(l<=0)return
n=m.bY(a,0,null)
p=p>>>2
m=n.length
for(;;){if(!(l>=4&&p<m))break
o=r.$0()
n.$flags&2&&A.d(n)
if(!(p<m))return A.a(n,p)
n[p]=o;++p
l-=4}if(l<=0)return
p=p<<2>>>0
for(;;){if(!(l>0&&p<q))break
m=r.$0()
s.$flags&2&&A.d(s)
if(!(p<q))return A.a(s,p)
s[p]=m>>>11&255;++p;--l}},
ap(a){var s=new Uint8Array(a)
this.eN(B.c.gk(s))
return s},
eX(a,b,c,d,e,f,g,h){var s,r,q,p,o="abcdefghijklmnopqrstuvwxyz",n="ABCDEFGHIJKLMNOPQRSTUVWXYZ",m="0123456789",l=t.S,k=A.nM(l),j=A.nM(l)
if(d)k.S(0,new A.a6(o))
else j.S(0,new A.a6(o))
if(g)k.S(0,new A.a6(n))
else j.S(0,new A.a6(n))
if(e)k.S(0,new A.a6(m))
else j.S(0,new A.a6(m))
if(f)k.S(0,B.at)
else j.S(0,B.at)
if(k.a===0){s=J.nD(128,l)
for(r=0;r<128;++r)s[r]=r
k.S(0,s)}k.f_(j)
if(k.a===0)throw A.e(A.p("Empty whitelist"))
l=A.bv(k,k.$ti.c)
l.$flags=1
q=this.ap(a)
p=A.aj(q)
return A.z(new A.bK(q,p.h("f(u.E)").a(new A.k5(l)),p.h("bK<u.E,f>")),0,null)}}
A.k5.prototype={
$1(a){var s=this.a
return s[B.a.H(A.aI(a),s.length)]},
$S:11}
A.iO.prototype={
E(){var s=new Uint32Array(A.U(B.x))
return new A.h9(s,64,new Uint8Array(64))}}
A.iP.prototype={
E(){var s=new Uint32Array(A.U(B.N))
return new A.ha(s,64,new Uint8Array(64))}}
A.iQ.prototype={
E(){var s=new Uint32Array(A.U(B.az))
return new A.hb(s,64,new Uint8Array(64))}}
A.iR.prototype={
E(){var s=new Uint32Array(A.U(B.as))
return new A.hc(s,64,new Uint8Array(64))}}
A.iS.prototype={
E(){return A.nW()}}
A.iT.prototype={
E(){var s=A.k([3238371032,914150663,812702999,4144912697,4290775857,1750603025,1694076839,3204075428],t.t),r=new Uint32Array(64),q=new Uint32Array(A.U(s))
return new A.hg(s,q,r,28,64,new Uint8Array(64))}}
A.iU.prototype={
E(){return A.nX()}}
A.iV.prototype={
E(){var s=A.k([3418070365,3238371032,1654270250,914150663,2438529370,812702999,355462360,4144912697,1731405415,4290775857,2394180231,1750603025,3675008525,1694076839,1203062813,3204075428],t.t),r=new Uint32Array(34),q=new Uint32Array(160),p=new Uint32Array(A.U(s))
return new A.hk(s,p,q,r,48,128,new Uint8Array(128))}}
A.iW.prototype={
E(){var s=new Uint32Array(62)
return new A.hl(28,6,s,28,144,new Uint8Array(200))}}
A.iX.prototype={
E(){var s=new Uint32Array(62)
return new A.hm(32,6,s,32,136,new Uint8Array(200))}}
A.iY.prototype={
E(){var s=new Uint32Array(62)
return new A.hn(48,6,s,48,104,new Uint8Array(200))}}
A.iZ.prototype={
E(){var s=new Uint32Array(62)
return new A.ho(64,6,s,64,72,new Uint8Array(200))}}
A.j_.prototype={
E(){var s=A.k([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209],t.t),r=new Uint32Array(34),q=new Uint32Array(160),p=new Uint32Array(A.U(s))
return new A.hp(s,p,q,r,64,128,new Uint8Array(128))}}
A.j1.prototype={
E(){var s=A.k([573645204,4230739756,2673172387,3360449730,596883563,1867755857,2520282905,1497426621,2519219938,2827943907,3193839141,1401305490,721525244,746961066,246885852,2177182882],t.t),r=new Uint32Array(34),q=new Uint32Array(160),p=new Uint32Array(A.U(s))
return new A.hr(s,p,q,r,32,128,new Uint8Array(128))}}
A.j0.prototype={
E(){var s=A.k([2352822216,424955298,1944164710,2312950998,502970286,855612546,1738396948,1479516111,258812777,2077511080,2011393907,79989058,1067287976,1780299464,286451373,2446758561],t.t),r=new Uint32Array(34),q=new Uint32Array(160),p=new Uint32Array(A.U(s))
return new A.hq(s,p,q,r,28,128,new Uint8Array(128))}}
A.e5.prototype={
E(){var s=new Uint32Array(62)
return new A.e6(16,31,s,this.a,168,new Uint8Array(200))}}
A.cy.prototype={
E(){var s=new Uint32Array(62)
return new A.e7(32,31,s,this.a,136,new Uint8Array(200))}}
A.j2.prototype={
E(){return A.nZ()}}
A.kv.prototype={
dE(a,b,c,d,e,f,g){var s
g.a=null
s=this.at
s.seY(new A.ky(g))
s.seZ(new A.kz(g,this))},
aK(){var s,r,q,p=this,o=B.a.a0(Date.now()+p.Q,p.as)
for(s=p.r,r=s.$flags|0,q=7;q>=0;--q,o=o>>>8){r&2&&A.d(s)
s[q]=o&255}return p.dz()}}
A.ky.prototype={
$0(){var s=this.a.a
if(s!=null)s.aw()},
$S:1}
A.kz.prototype={
$0(){var s=this.b,r=s.as,q=this.a
q.a=A.qR(A.nB(r-B.a.H(Date.now()+s.Q,r),0),new A.kx(q,s))
q=s.at
q.l(0,A.n(q).c.a(s.aK()))},
$S:0}
A.kx.prototype={
$0(){var s,r=this.b
this.a.a=A.qS(r.z,new A.kw(r))
s=r.at
s.l(0,A.n(s).c.a(r.aK()))},
$S:0}
A.kw.prototype={
$1(a){var s,r
t.p.a(a)
s=this.a
r=s.at
r.l(0,A.n(r).c.a(s.aK()))},
$S:35}
A.hI.prototype={
E(){var s=A.qX(0)
return s}}
A.hJ.prototype={
E(){var s=A.qY(0)
return s}}
A.hK.prototype={
E(){var s=new A.hL(0,16,new Uint8Array(16))
s.L()
return s}}
A.hM.prototype={
E(){return A.o6(0)}}
A.lb.prototype={
gds(){var s=A.k([],t.s),r=t.a6.a(A.ai(v.G.bitanonHost).argv)
r=J.aM(t.B.b(r)?r:new A.bb(r,A.ah(r).h("bb<1,m>")))
while(r.q())s.push(r.gu())
return s},
gcl(){var s,r,q,p=null,o="Attempting to rewrap a JS function.",n=t.bL,m=new A.d8(p,p,p,p,n),l=A.ai(v.G.bitanonHost),k=new A.lc(m)
if(typeof k=="function")A.A(A.H(o,p))
s=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.rI,k)
r=$.n2()
s[r]=k
k=new A.ld(m)
if(typeof k=="function")A.A(A.H(o,p))
q=function(a,b){return function(){return a(b)}}(A.rH,k)
q[r]=k
l.stdin(s,q)
return new A.da(m,n.h("da<1>"))}}
A.lc.prototype={
$1(a){return this.a.l(0,t.b.a(a))},
$S:36}
A.ld.prototype={
$0(){this.a.eH()},
$S:1};(function aliases(){var s=J.c5.prototype
s.dB=s.p
s=A.u.prototype
s.cn=s.a8
s=A.h.prototype
s.dA=s.f4
s=A.b9.prototype
s.cm=s.dt
s=A.l.prototype
s.a_=s.L
s=A.w.prototype
s.bA=s.L
s=A.dE.prototype
s.dz=s.aK})();(function installTearOffs(){var s=hunkHelpers._static_2,r=hunkHelpers._static_1,q=hunkHelpers._static_0,p=hunkHelpers._instance_0u,o=hunkHelpers._instance_2u,n=hunkHelpers._instance_1u,m=hunkHelpers.installStaticTearOff
s(J,"t3","ql",37)
r(A,"th","tk",12)
r(A,"tI","r_",3)
r(A,"tJ","r0",3)
r(A,"tK","r1",3)
q(A,"oZ","tB",0)
s(A,"tL","tp",4)
q(A,"oY","to",0)
var l
p(l=A.bC.prototype,"gbN","aN",0)
p(l,"gbO","aO",0)
o(A.Y.prototype,"gdS","dT",4)
p(l=A.bU.prototype,"gbN","aN",0)
p(l,"gbO","aO",0)
p(l=A.cC.prototype,"gbN","aN",0)
p(l,"gbO","aO",0)
p(A.db.prototype,"gcT","ek",0)
n(l=A.ca.prototype,"gee","ef",15)
o(l,"gei","ej",4)
p(l,"geg","eh",0)
r(A,"tQ","rP",6)
m(A,"p0",2,null,["$6$aad$counter$mac$nonce","$2","$4$aad$nonce","$5$aad$mac$nonce"],["lP",function(a,b){var k=null
return A.lP(a,b,k,k,k,k)},function(a,b,c,d){return A.lP(a,b,c,null,null,d)},function(a,b,c,d,e){return A.lP(a,b,c,null,d,e)}],13,0)
m(A,"pe",2,null,["$6$aad$counter$mac$nonce","$2","$4$aad$nonce","$5$aad$mac$nonce"],["mb",function(a,b){var k=null
return A.mb(a,b,k,k,k,k)},function(a,b,c,d){return A.mb(a,b,c,null,null,d)},function(a,b,c,d,e){return A.mb(a,b,c,null,d,e)}],13,0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.y,null)
q(A.y,[A.mm,J.fI,A.e4,J.cj,A.kT,A.h,A.dv,A.V,A.u,A.c3,A.ks,A.bf,A.dS,A.cA,A.e8,A.dC,A.a1,A.bB,A.cJ,A.d1,A.dw,A.cF,A.c6,A.kA,A.ki,A.dD,A.ey,A.ad,A.kc,A.cs,A.dO,A.dN,A.cY,A.iK,A.eg,A.hv,A.j5,A.kU,A.j7,A.bh,A.iz,A.lp,A.eD,A.ie,A.eC,A.aE,A.cC,A.em,A.bW,A.Y,A.ig,A.d5,A.ez,A.ih,A.mC,A.c9,A.ix,A.bk,A.db,A.ca,A.kF,A.iG,A.cH,A.eJ,A.aU,A.I,A.lf,A.lu,A.lr,A.ab,A.bt,A.bG,A.kY,A.h6,A.e9,A.kZ,A.bH,A.fH,A.as,A.aG,A.j6,A.bQ,A.lj,A.l9,A.ag,A.o,A.aA,A.eK,A.lh,A.fF,A.kh,A.f2,A.b9,A.f1,A.a9,A.aN,A.js,A.jA,A.dK,A.ka,A.by,A.iL,A.X,A.k0,A.fz,A.cp,A.kX,A.kW,A.D,A.w,A.kb,A.jO,A.jN,A.jT,A.jU,A.k1,A.k2,A.k3,A.km,A.bw,A.fX,A.kj,A.be,A.lb])
q(J.fI,[J.fL,J.dH,J.dI,J.cZ,J.d_,J.cX,J.c4])
q(J.dI,[J.c5,J.K,A.cu,A.dV])
q(J.c5,[J.h7,J.cz,J.bI])
r(J.fK,A.e4)
r(J.k8,J.K)
q(J.cX,[J.dG,J.fM])
q(A.h,[A.c8,A.t,A.ct,A.ef,A.bP,A.ep,A.id,A.j4,A.de])
q(A.c8,[A.cn,A.eL])
r(A.eo,A.cn)
r(A.en,A.eL)
r(A.bb,A.en)
q(A.V,[A.dM,A.bS,A.fN,A.hD,A.he,A.iy,A.dJ,A.fe,A.b2,A.ee,A.ec,A.aH,A.fy])
r(A.d6,A.u)
r(A.a6,A.d6)
q(A.c3,[A.fw,A.fx,A.hx,A.lW,A.lY,A.kL,A.kK,A.lw,A.l7,A.kt,A.kJ,A.kI,A.ke,A.kR,A.lE,A.lQ,A.kn,A.lH,A.lI,A.m3,A.m8,A.m9,A.m6,A.k4,A.k5,A.kw,A.lc])
q(A.fw,[A.m1,A.kM,A.kN,A.lo,A.ln,A.l_,A.l3,A.l2,A.l1,A.l0,A.l6,A.l5,A.l4,A.ku,A.lm,A.ll,A.kS,A.li,A.kH,A.kG,A.lK,A.lt,A.ls,A.lD,A.lA,A.lz,A.lN,A.lJ,A.jV,A.kr,A.lL,A.lM,A.lG,A.lC,A.ky,A.kz,A.kx,A.ld])
q(A.t,[A.ar,A.dB,A.aW,A.dP,A.cr])
q(A.ar,[A.eb,A.bK,A.e3,A.iB])
r(A.dA,A.ct)
r(A.cV,A.bP)
r(A.dd,A.cJ)
r(A.B,A.dd)
r(A.df,A.d1)
r(A.ed,A.df)
r(A.dx,A.ed)
r(A.az,A.dw)
q(A.c6,[A.dy,A.ex])
r(A.dz,A.dy)
r(A.dZ,A.bS)
q(A.hx,[A.ht,A.cU])
q(A.ad,[A.bJ,A.iA])
q(A.fx,[A.k9,A.lX,A.lx,A.lO,A.l8,A.kd,A.kg,A.lg,A.kQ,A.m5,A.m4,A.m2,A.m7,A.ma])
q(A.dV,[A.dT,A.av])
q(A.av,[A.eq,A.es])
r(A.er,A.eq)
r(A.dU,A.er)
r(A.et,A.es)
r(A.aX,A.et)
q(A.dU,[A.h1,A.h2])
q(A.aX,[A.h3,A.h4,A.h5,A.dW,A.dX,A.dY,A.bL])
r(A.eE,A.iy)
r(A.bU,A.cC)
r(A.bC,A.bU)
r(A.eh,A.em)
r(A.d8,A.ez)
r(A.eB,A.d5)
r(A.da,A.eB)
r(A.bV,A.c9)
r(A.cG,A.ex)
q(A.aU,[A.fD,A.fO,A.fJ,A.e1])
r(A.fP,A.dJ)
q(A.I,[A.fR,A.fQ,A.hG,A.hF,A.fj,A.fB,A.fA,A.ew,A.ev])
r(A.le,A.lf)
r(A.hE,A.fD)
q(A.b2,[A.d4,A.fG])
r(A.cQ,A.f1)
r(A.cR,A.b9)
q(A.a9,[A.hP,A.hO,A.hS,A.hR,A.hU,A.hW,A.jz,A.jy,A.hZ,A.hY,A.i1,A.i0,A.i3,A.i6,A.i5,A.i9,A.i8,A.iw,A.j9])
r(A.jq,A.hP)
r(A.jp,A.hO)
r(A.ea,A.aN)
q(A.ea,[A.hQ,A.hT,A.hV,A.hX,A.jx,A.i_,A.i2,A.i4,A.i7,A.ia])
r(A.jo,A.hQ)
r(A.ju,A.hS)
r(A.jt,A.hR)
r(A.jr,A.hT)
r(A.f5,A.hU)
r(A.f4,A.hV)
r(A.jw,A.hW)
r(A.jv,A.hX)
r(A.jC,A.hZ)
r(A.jB,A.hY)
r(A.f6,A.i_)
r(A.jF,A.i1)
r(A.jE,A.i0)
r(A.jD,A.i2)
r(A.f7,A.i3)
r(A.jG,A.i4)
r(A.jJ,A.i6)
r(A.jI,A.i5)
r(A.jH,A.i7)
r(A.jM,A.i9)
r(A.jL,A.i8)
r(A.jK,A.ia)
r(A.co,A.iw)
r(A.d7,A.j9)
r(A.dR,A.ka)
q(A.by,[A.ja,A.iu,A.ib,A.iM])
q(A.cR,[A.iv,A.j8])
r(A.fv,A.iv)
r(A.hH,A.j8)
q(A.fj,[A.fl,A.fk])
q(A.fl,[A.aT,A.hB])
q(A.aT,[A.ei,A.ik,A.fa,A.im,A.ip,A.ek,A.dc])
q(A.fk,[A.aS,A.hA])
q(A.aS,[A.ii,A.ij,A.f9,A.il,A.io,A.ej,A.eu])
q(A.fJ,[A.dt,A.br,A.c_,A.d3,A.hz])
q(A.fa,[A.bs,A.c0])
q(A.f9,[A.bZ,A.cS])
q(A.D,[A.ic,A.F,A.fm,A.fp,A.fs,A.eM,A.iN])
q(A.w,[A.f8,A.l,A.fn,A.fq,A.ft,A.fY])
q(A.kb,[A.fb,A.fg,A.kl,A.kq])
q(A.kY,[A.ds,A.fd,A.cT,A.kp])
r(A.bd,A.k0)
q(A.bd,[A.fc,A.fh])
q(A.l,[A.ck,A.cm,A.dL,A.fZ,A.h_,A.h0,A.cv,A.h9,A.ha,A.hb,A.hc,A.hf,A.hj,A.hi,A.hs,A.kD,A.kE,A.hL,A.hN])
r(A.fo,A.fn)
r(A.fr,A.fq)
r(A.fu,A.ft)
r(A.bu,A.fY)
q(A.dL,[A.fS,A.fT,A.fU,A.fV,A.hl,A.hm,A.hn,A.ho,A.e6,A.e7])
q(A.hj,[A.hg,A.hh])
q(A.hi,[A.hk,A.hp,A.hq,A.hr])
q(A.F,[A.is,A.it,A.iC,A.iD,A.iE,A.iF,A.iH,A.iI,A.iJ,A.iO,A.iP,A.iQ,A.iR,A.iS,A.iT,A.iU,A.iV,A.iW,A.iX,A.iY,A.iZ,A.j_,A.j1,A.j0,A.e5,A.cy,A.j2,A.hI,A.hJ,A.hK,A.hM])
r(A.c1,A.is)
r(A.c2,A.it)
r(A.cE,A.eM)
r(A.cW,A.fX)
r(A.dE,A.kj)
r(A.bg,A.iN)
r(A.kv,A.dE)
s(A.d6,A.bB)
s(A.eL,A.u)
s(A.eq,A.u)
s(A.er,A.a1)
s(A.es,A.u)
s(A.et,A.a1)
s(A.d8,A.ih)
s(A.df,A.eJ)
s(A.hQ,A.X)
s(A.hO,A.X)
s(A.hP,A.X)
s(A.hT,A.X)
s(A.hR,A.X)
s(A.hS,A.X)
s(A.hV,A.X)
s(A.hU,A.X)
s(A.hX,A.X)
s(A.hW,A.X)
s(A.i_,A.X)
s(A.hY,A.X)
s(A.hZ,A.X)
s(A.i2,A.X)
s(A.i0,A.X)
s(A.i1,A.X)
s(A.i4,A.X)
s(A.i3,A.X)
s(A.i7,A.X)
s(A.i5,A.X)
s(A.i6,A.X)
s(A.ia,A.X)
s(A.i8,A.X)
s(A.i9,A.X)
s(A.iw,A.X)
s(A.j9,A.X)
s(A.iv,A.X)
s(A.j8,A.X)
s(A.is,A.bw)
s(A.it,A.bw)
s(A.eM,A.bw)
s(A.iN,A.bw)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{f:"int",E:"double",aR:"num",m:"String",ap:"bool",aG:"Null",q:"List",y:"Object",a7:"Map",af:"JSObject"},mangledNames:{},types:["~()","aG()","f()","~(~())","~(y,bi)","m()","@(@)","aG(@)","~(y?,y?)","@()","f(f,f)","f(f)","m(bx)","cQ(q<f>,q<f>{aad:q<f>?,counter:qv?,mac:q<f>?,nonce:q<f>?})","ap(o)","~(y?)","@(@,m)","~(@)","aG(@,bi)","a7<m,m?>()","~(f,@)","aG(~())","m(f)","ap(@)","aG(y,bi)","bc<~>()","ap(m)","~(a7<m,y?>)","f(f,m)","~(m,y?)","f(f,aA)","f(f,q<m>)","~(@,@)","~(q<f>)","m(as<m,m>)","~(hy)","~(bL)","f(@,@)","@(m)","m(m)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;algo,name":(a,b)=>c=>c instanceof A.B&&a.b(c.a)&&b.b(c.b)}}
A.rq(v.typeUniverse,JSON.parse('{"h7":"c5","cz":"c5","bI":"c5","um":"cu","K":{"q":["1"],"t":["1"],"af":[],"h":["1"],"au":["1"]},"fL":{"ap":[],"T":[]},"dH":{"T":[]},"dI":{"af":[]},"c5":{"af":[]},"fK":{"e4":[]},"k8":{"K":["1"],"q":["1"],"t":["1"],"af":[],"h":["1"],"au":["1"]},"cj":{"Z":["1"]},"cX":{"E":[],"aR":[],"ax":["aR"]},"dG":{"E":[],"f":[],"aR":[],"ax":["aR"],"T":[]},"fM":{"E":[],"aR":[],"ax":["aR"],"T":[]},"c4":{"m":[],"ax":["m"],"ko":[],"au":["@"],"T":[]},"c8":{"h":["2"]},"dv":{"Z":["2"]},"cn":{"c8":["1","2"],"h":["2"],"h.E":"2"},"eo":{"cn":["1","2"],"c8":["1","2"],"t":["2"],"h":["2"],"h.E":"2"},"en":{"u":["2"],"q":["2"],"c8":["1","2"],"t":["2"],"h":["2"]},"bb":{"en":["1","2"],"u":["2"],"q":["2"],"c8":["1","2"],"t":["2"],"h":["2"],"u.E":"2","h.E":"2"},"dM":{"V":[]},"a6":{"u":["f"],"bB":["f"],"q":["f"],"t":["f"],"h":["f"],"u.E":"f","bB.E":"f"},"t":{"h":["1"]},"ar":{"t":["1"],"h":["1"]},"eb":{"ar":["1"],"t":["1"],"h":["1"],"ar.E":"1","h.E":"1"},"bf":{"Z":["1"]},"ct":{"h":["2"],"h.E":"2"},"dA":{"ct":["1","2"],"t":["2"],"h":["2"],"h.E":"2"},"dS":{"Z":["2"]},"bK":{"ar":["2"],"t":["2"],"h":["2"],"ar.E":"2","h.E":"2"},"ef":{"h":["1"],"h.E":"1"},"cA":{"Z":["1"]},"bP":{"h":["1"],"h.E":"1"},"cV":{"bP":["1"],"t":["1"],"h":["1"],"h.E":"1"},"e8":{"Z":["1"]},"dB":{"t":["1"],"h":["1"],"h.E":"1"},"dC":{"Z":["1"]},"d6":{"u":["1"],"bB":["1"],"q":["1"],"t":["1"],"h":["1"]},"e3":{"ar":["1"],"t":["1"],"h":["1"],"ar.E":"1","h.E":"1"},"B":{"dd":[],"cJ":[]},"dx":{"ed":["1","2"],"df":["1","2"],"d1":["1","2"],"eJ":["1","2"],"a7":["1","2"]},"dw":{"a7":["1","2"]},"az":{"dw":["1","2"],"a7":["1","2"]},"ep":{"h":["1"],"h.E":"1"},"cF":{"Z":["1"]},"dy":{"c6":["1"],"t":["1"],"h":["1"]},"dz":{"dy":["1"],"c6":["1"],"t":["1"],"h":["1"]},"dZ":{"bS":[],"V":[]},"fN":{"V":[]},"hD":{"V":[]},"ey":{"bi":[]},"c3":{"cq":[]},"fw":{"cq":[]},"fx":{"cq":[]},"hx":{"cq":[]},"ht":{"cq":[]},"cU":{"cq":[]},"he":{"V":[]},"bJ":{"ad":["1","2"],"nJ":["1","2"],"a7":["1","2"],"ad.K":"1","ad.V":"2"},"aW":{"t":["1"],"h":["1"],"h.E":"1"},"cs":{"Z":["1"]},"dP":{"t":["1"],"h":["1"],"h.E":"1"},"dO":{"Z":["1"]},"cr":{"t":["as<1,2>"],"h":["as<1,2>"],"h.E":"as<1,2>"},"dN":{"Z":["as<1,2>"]},"dd":{"cJ":[]},"cY":{"qJ":[],"ko":[]},"iK":{"e2":[],"bx":[]},"id":{"h":["e2"],"h.E":"e2"},"eg":{"Z":["e2"]},"hv":{"bx":[]},"j4":{"h":["bx"],"h.E":"bx"},"j5":{"Z":["bx"]},"bL":{"aX":[],"hC":[],"u":["f"],"av":["f"],"q":["f"],"aV":["f"],"t":["f"],"af":[],"a4":[],"au":["f"],"h":["f"],"a1":["f"],"T":[],"u.E":"f","a1.E":"f"},"cu":{"af":[],"k_":[],"T":[]},"dV":{"af":[],"a4":[]},"j7":{"k_":[]},"dT":{"mg":[],"af":[],"a4":[],"T":[]},"av":{"aV":["1"],"af":[],"a4":[],"au":["1"]},"dU":{"u":["E"],"av":["E"],"q":["E"],"aV":["E"],"t":["E"],"af":[],"a4":[],"au":["E"],"h":["E"],"a1":["E"]},"aX":{"u":["f"],"av":["f"],"q":["f"],"aV":["f"],"t":["f"],"af":[],"a4":[],"au":["f"],"h":["f"],"a1":["f"]},"h1":{"u":["E"],"av":["E"],"q":["E"],"aV":["E"],"t":["E"],"af":[],"a4":[],"au":["E"],"h":["E"],"a1":["E"],"T":[],"u.E":"E","a1.E":"E"},"h2":{"u":["E"],"av":["E"],"q":["E"],"aV":["E"],"t":["E"],"af":[],"a4":[],"au":["E"],"h":["E"],"a1":["E"],"T":[],"u.E":"E","a1.E":"E"},"h3":{"aX":[],"mi":[],"u":["f"],"av":["f"],"q":["f"],"aV":["f"],"t":["f"],"af":[],"a4":[],"au":["f"],"h":["f"],"a1":["f"],"T":[],"u.E":"f","a1.E":"f"},"h4":{"aX":[],"mj":[],"u":["f"],"av":["f"],"q":["f"],"aV":["f"],"t":["f"],"af":[],"a4":[],"au":["f"],"h":["f"],"a1":["f"],"T":[],"u.E":"f","a1.E":"f"},"h5":{"aX":[],"u":["f"],"av":["f"],"q":["f"],"aV":["f"],"t":["f"],"af":[],"a4":[],"au":["f"],"h":["f"],"a1":["f"],"T":[],"u.E":"f","a1.E":"f"},"dW":{"aX":[],"mu":[],"u":["f"],"av":["f"],"q":["f"],"aV":["f"],"t":["f"],"af":[],"a4":[],"au":["f"],"h":["f"],"a1":["f"],"T":[],"u.E":"f","a1.E":"f"},"dX":{"aX":[],"kC":[],"u":["f"],"av":["f"],"q":["f"],"aV":["f"],"t":["f"],"af":[],"a4":[],"au":["f"],"h":["f"],"a1":["f"],"T":[],"u.E":"f","a1.E":"f"},"dY":{"aX":[],"u":["f"],"av":["f"],"q":["f"],"aV":["f"],"t":["f"],"af":[],"a4":[],"au":["f"],"h":["f"],"a1":["f"],"T":[],"u.E":"f","a1.E":"f"},"iy":{"V":[]},"eE":{"bS":[],"V":[]},"eD":{"hy":[]},"eC":{"Z":["1"]},"de":{"h":["1"],"h.E":"1"},"aE":{"V":[]},"bC":{"bU":["1"],"cC":["1"],"bz":["1"],"bj":["1"]},"em":{"hu":["1"],"j3":["1"],"bj":["1"]},"eh":{"em":["1"],"hu":["1"],"j3":["1"],"bj":["1"]},"Y":{"bc":["1"]},"ez":{"hu":["1"],"j3":["1"],"bj":["1"]},"d8":{"ih":["1"],"ez":["1"],"hu":["1"],"j3":["1"],"bj":["1"]},"da":{"eB":["1"],"d5":["1"]},"bU":{"cC":["1"],"bz":["1"],"bj":["1"]},"cC":{"bz":["1"],"bj":["1"]},"eB":{"d5":["1"]},"bV":{"c9":["1"]},"ix":{"c9":["@"]},"db":{"bz":["1"]},"cG":{"c6":["1"],"nL":["1"],"t":["1"],"h":["1"]},"cH":{"Z":["1"]},"u":{"q":["1"],"t":["1"],"h":["1"]},"ad":{"a7":["1","2"]},"d1":{"a7":["1","2"]},"ed":{"df":["1","2"],"d1":["1","2"],"eJ":["1","2"],"a7":["1","2"]},"c6":{"t":["1"],"h":["1"]},"ex":{"c6":["1"],"t":["1"],"h":["1"]},"iA":{"ad":["m","@"],"a7":["m","@"],"ad.K":"m","ad.V":"@"},"iB":{"ar":["m"],"t":["m"],"h":["m"],"ar.E":"m","h.E":"m"},"fD":{"aU":["m","q<f>"]},"dJ":{"V":[]},"fP":{"V":[]},"fO":{"aU":["y?","m"]},"fR":{"I":["y?","m"]},"fQ":{"I":["m","y?"]},"hE":{"aU":["m","q<f>"]},"hG":{"I":["m","q<f>"]},"hF":{"I":["q<f>","m"]},"jW":{"ax":["jW"]},"bt":{"ax":["bt"]},"E":{"aR":[],"ax":["aR"]},"bG":{"ax":["bG"]},"f":{"aR":[],"ax":["aR"]},"q":{"t":["1"],"h":["1"]},"aR":{"ax":["aR"]},"e2":{"bx":[]},"m":{"ax":["m"],"ko":[]},"ab":{"jW":[],"ax":["jW"]},"fe":{"V":[]},"bS":{"V":[]},"b2":{"V":[]},"d4":{"V":[]},"fG":{"V":[]},"ee":{"V":[]},"ec":{"V":[]},"aH":{"V":[]},"fy":{"V":[]},"h6":{"V":[]},"e9":{"V":[]},"fH":{"V":[]},"j6":{"bi":[]},"bQ":{"qO":[]},"cR":{"b9":["1","2"]},"jo":{"aN":["a9","a9"]},"jr":{"aN":["a9","a9"]},"f4":{"aN":["a9","a9"]},"jv":{"aN":["a9","a9"]},"jx":{"aN":["a9","a9"]},"f6":{"aN":["a9","a9"]},"jD":{"aN":["a9","a9"]},"jG":{"aN":["a9","a9"]},"jH":{"aN":["a9","a9"]},"jK":{"aN":["a9","a9"]},"iL":{"by":[]},"ja":{"by":[]},"iu":{"by":[]},"ib":{"by":[]},"iM":{"by":[]},"fv":{"cR":["co","bg"],"b9":["co","bg"],"b9.C":"co","b9.M":"bg"},"ea":{"aN":["1","2"]},"hH":{"cR":["d7","bg"],"b9":["d7","bg"],"b9.C":"d7","b9.M":"bg"},"ei":{"aT":[],"I":["h<f>","h<f>"]},"ii":{"aS":[],"I":["h<f>","h<f>"]},"dt":{"aU":["h<f>","h<f>"]},"ik":{"aT":[],"I":["h<f>","h<f>"]},"ij":{"aS":[],"I":["h<f>","h<f>"]},"bs":{"aT":[],"I":["h<f>","h<f>"]},"bZ":{"aS":[],"I":["h<f>","h<f>"]},"br":{"aU":["h<f>","h<f>"]},"im":{"aT":[],"I":["h<f>","h<f>"]},"il":{"aS":[],"I":["h<f>","h<f>"]},"c0":{"aT":[],"I":["h<f>","h<f>"]},"cS":{"aS":[],"I":["h<f>","h<f>"]},"c_":{"aU":["h<f>","h<f>"]},"ip":{"aT":[],"I":["h<f>","h<f>"]},"io":{"aS":[],"I":["h<f>","h<f>"]},"ek":{"aT":[],"I":["h<f>","h<f>"]},"ej":{"aS":[],"I":["h<f>","h<f>"]},"fB":{"I":["cp","m"]},"fA":{"I":["m","cp"]},"dc":{"aT":[],"I":["h<f>","h<f>"]},"eu":{"aS":[],"I":["h<f>","h<f>"]},"d3":{"aU":["h<f>","h<f>"]},"ew":{"I":["m","m"]},"ev":{"I":["m","m"]},"e1":{"aU":["m","m"]},"hB":{"I":["h<f>","h<f>"]},"hA":{"I":["h<f>","h<f>"]},"hz":{"aU":["h<f>","h<f>"]},"fa":{"aT":[],"I":["h<f>","h<f>"]},"f9":{"aS":[],"I":["h<f>","h<f>"]},"fl":{"I":["h<f>","h<f>"]},"fk":{"I":["h<f>","h<f>"]},"aT":{"I":["h<f>","h<f>"]},"aS":{"I":["h<f>","h<f>"]},"fJ":{"aU":["h<f>","h<f>"]},"fj":{"I":["h<f>","h<f>"]},"ic":{"D":["w"]},"f8":{"w":[]},"fc":{"bd":[]},"fh":{"bd":[]},"ck":{"l":[],"w":[]},"cm":{"l":[],"w":[]},"fn":{"w":[]},"fo":{"w":[]},"fq":{"w":[]},"fr":{"w":[]},"ft":{"w":[]},"fu":{"w":[]},"bu":{"w":[]},"fS":{"l":[],"w":[]},"fT":{"l":[],"w":[]},"fU":{"l":[],"w":[]},"fV":{"l":[],"w":[]},"dL":{"l":[],"w":[]},"fZ":{"l":[],"w":[]},"h_":{"l":[],"w":[]},"h0":{"l":[],"w":[]},"cv":{"l":[],"w":[]},"h9":{"l":[],"w":[]},"ha":{"l":[],"w":[]},"hb":{"l":[],"w":[]},"hc":{"l":[],"w":[]},"hf":{"l":[],"w":[]},"hg":{"l":[],"w":[]},"hh":{"l":[],"w":[]},"hk":{"l":[],"w":[]},"hp":{"l":[],"w":[]},"hq":{"l":[],"w":[]},"hr":{"l":[],"w":[]},"hi":{"l":[],"w":[]},"hj":{"l":[],"w":[]},"hl":{"l":[],"w":[]},"hm":{"l":[],"w":[]},"hn":{"l":[],"w":[]},"ho":{"l":[],"w":[]},"e6":{"l":[],"w":[]},"e7":{"l":[],"w":[]},"hs":{"l":[],"w":[]},"kD":{"l":[],"w":[]},"kE":{"l":[],"w":[]},"hL":{"l":[],"w":[]},"hN":{"l":[],"w":[]},"c1":{"F":["ck"],"bw":["ck"],"D":["ck"]},"c2":{"F":["cm"],"bw":["cm"],"D":["cm"]},"F":{"D":["1"]},"l":{"w":[]},"fY":{"w":[]},"fm":{"D":["w"]},"fp":{"D":["w"]},"fs":{"D":["w"]},"cE":{"bw":["bu<1>"],"D":["bu<1>"]},"cW":{"fX":["bu<1>"]},"iC":{"F":["l"],"D":["l"]},"iD":{"F":["l"],"D":["l"]},"iE":{"F":["l"],"D":["l"]},"iF":{"F":["l"],"D":["l"]},"iH":{"F":["l"],"D":["l"]},"iI":{"F":["l"],"D":["l"]},"iJ":{"F":["l"],"D":["l"]},"bg":{"bw":["cv"],"D":["cv"]},"iO":{"F":["l"],"D":["l"]},"iP":{"F":["l"],"D":["l"]},"iQ":{"F":["l"],"D":["l"]},"iR":{"F":["l"],"D":["l"]},"iS":{"F":["l"],"D":["l"]},"iT":{"F":["l"],"D":["l"]},"iU":{"F":["l"],"D":["l"]},"iV":{"F":["l"],"D":["l"]},"iW":{"F":["l"],"D":["l"]},"iX":{"F":["l"],"D":["l"]},"iY":{"F":["l"],"D":["l"]},"iZ":{"F":["l"],"D":["l"]},"j_":{"F":["l"],"D":["l"]},"j1":{"F":["l"],"D":["l"]},"j0":{"F":["l"],"D":["l"]},"e5":{"F":["l"],"D":["l"]},"cy":{"F":["l"],"D":["l"]},"j2":{"F":["l"],"D":["l"]},"hI":{"F":["l"],"D":["l"]},"hJ":{"F":["l"],"D":["l"]},"hK":{"F":["l"],"D":["l"]},"hM":{"F":["l"],"D":["l"]},"mg":{"a4":[]},"qh":{"q":["f"],"t":["f"],"a4":[],"h":["f"]},"hC":{"q":["f"],"t":["f"],"a4":[],"h":["f"]},"qW":{"q":["f"],"t":["f"],"a4":[],"h":["f"]},"mi":{"q":["f"],"t":["f"],"a4":[],"h":["f"]},"mu":{"q":["f"],"t":["f"],"a4":[],"h":["f"]},"mj":{"q":["f"],"t":["f"],"a4":[],"h":["f"]},"kC":{"q":["f"],"t":["f"],"a4":[],"h":["f"]},"qd":{"q":["E"],"t":["E"],"a4":[],"h":["E"]},"qe":{"q":["E"],"t":["E"],"a4":[],"h":["E"]}}'))
A.rp(v.typeUniverse,JSON.parse('{"d6":1,"eL":2,"av":1,"c9":1,"ex":1,"ea":2,"eM":1}'))
var u={c:"An AES key must be 16, 24 or 32 bytes (32, 48 or 64 hex digits). This one is ",b:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type",o:"XXH3-128 is not supported in Node platform",m:"XXHash64 is not supported in Node platform",g:"max must be in range 0 < max \u2264 2^32, was "}
var t=(function rtii(){var s=A.bn
return{h:s("@<~>"),n:s("aE"),e8:s("ax<@>"),J:s("az<m,y?>"),dy:s("bt"),fu:s("bG"),O:s("t<@>"),Q:s("V"),a:s("cq"),e:s("cW<F<l>>"),bM:s("h<E>"),hf:s("h<@>"),Y:s("h<f>"),bj:s("K<q<m>>"),q:s("K<q<f>>"),ez:s("K<a7<m,y>>"),w:s("K<a7<m,m>>"),x:s("K<a7<m,y?>>"),fy:s("K<a7<m,m?>>"),G:s("K<y>"),c:s("K<o>"),s:s("K<m>"),gN:s("K<hC>"),A:s("K<@>"),t:s("K<f>"),a6:s("K<y?>"),aP:s("au<@>"),u:s("dH"),m:s("af"),R:s("bI"),aU:s("aV<@>"),B:s("q<m>"),j:s("q<@>"),L:s("q<f>"),fK:s("as<m,m>"),a3:s("a7<m,ap>"),I:s("a7<@,@>"),f:s("a7<m,y?>"),eB:s("aX"),b:s("bL"),P:s("aG"),K:s("y"),E:s("o"),gT:s("uo"),bQ:s("+()"),U:s("e2"),bJ:s("e3<m>"),l:s("bi"),N:s("m"),gQ:s("m(bx)"),p:s("hy"),c3:s("aA"),dm:s("T"),eK:s("bS"),ak:s("a4"),bv:s("kC"),V:s("hC"),bI:s("cz"),at:s("eh<f>"),bL:s("d8<q<f>>"),W:s("ab"),k:s("Y<ap>"),_:s("Y<@>"),fJ:s("Y<f>"),D:s("Y<~>"),o:s("cE<F<l>>"),fv:s("eA<y?>"),dd:s("ca<q<f>>"),y:s("ap"),al:s("ap(y)"),i:s("E"),z:s("@"),fO:s("@()"),v:s("@(y)"),C:s("@(y,bi)"),S:s("f"),eH:s("bc<aG>?"),an:s("af?"),bk:s("q<m>?"),bE:s("q<@>?"),T:s("q<f>?"),fn:s("a7<m,y?>?"),X:s("y?"),dk:s("m?"),ey:s("m(bx)?"),ev:s("c9<@>?"),F:s("bW<@,@>?"),g:s("iG?"),fQ:s("ap?"),cD:s("E?"),h6:s("f?"),cg:s("aR?"),Z:s("~()?"),r:s("aR"),H:s("~"),M:s("~()"),d5:s("~(y)"),da:s("~(y,bi)"),cA:s("~(m,@)"),d:s("~(hy)"),as:s("~(f,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.c5=J.fI.prototype
B.d=J.K.prototype
B.a=J.dG.prototype
B.F=J.cX.prototype
B.e=J.c4.prototype
B.c6=J.bI.prototype
B.c7=J.dI.prototype
B.dM=A.dT.prototype
B.aG=A.dW.prototype
B.f=A.dX.prototype
B.c=A.bL.prototype
B.aO=J.h7.prototype
B.a1=J.cz.prototype
B.a2=new A.ds("argon2d",0,"argon2d")
B.R=new A.ds("argon2i",1,"argon2i")
B.S=new A.ds("argon2id",2,"argon2id")
B.a3=new A.fd(16,0,"v10")
B.a4=new A.fd(19,1,"v13")
B.L=s([48,49,50,51,52,53,54,55,56,57,65,66,67,68,69,70],t.t)
B.fy=new A.ei(B.L,4)
B.fx=new A.ii(4)
B.aS=new A.dt(B.fy)
B.cS=s([48,49,50,51,52,53,54,55,56,57,97,98,99,100,101,102],t.t)
B.h=new A.ei(B.cS,4)
B.aT=new A.dt(B.h)
B.dl=s([48,49,50,51,52,53,54,55,56,57,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86],t.t)
B.b2=new A.bs(B.dl,61,5)
B.dy=s([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,6,7,8,9,-1,-1,-1,-1,-1,-1,-1,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],t.t)
B.b_=new A.bZ(B.dy,61,5)
B.a5=new A.br(B.b2,B.b_)
B.aw=s([97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,50,51,52,53,54,55],t.t)
B.b0=new A.bs(B.aw,61,5)
B.ao=s([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,26,27,28,29,30,31,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],t.t)
B.a8=new A.bZ(B.ao,61,5)
B.aU=new A.br(B.b0,B.a8)
B.cq=s([121,98,110,100,114,102,103,56,101,106,107,109,99,112,113,120,111,116,49,117,119,105,115,122,97,51,52,53,104,55,54,57],t.t)
B.b6=new A.bs(B.cq,null,5)
B.dD=s([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,18,-1,25,26,27,30,29,7,31,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,24,1,12,3,8,5,6,28,21,9,10,-1,11,2,16,13,14,4,22,17,19,-1,20,15,0,23,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],t.t)
B.aZ=new A.bZ(B.dD,null,5)
B.a6=new A.br(B.b6,B.aZ)
B.ax=s([65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,50,51,52,53,54,55],t.t)
B.b1=new A.bs(B.ax,61,5)
B.aV=new A.br(B.b1,B.a8)
B.b3=new A.bs(B.aw,null,5)
B.a9=new A.bZ(B.ao,null,5)
B.aW=new A.br(B.b3,B.a9)
B.b4=new A.bs(B.ax,null,5)
B.aX=new A.br(B.b4,B.a9)
B.cn=s([48,49,50,51,52,53,54,55,56,57,65,66,67,68,69,70,71,72,74,75,77,78,80,81,82,83,84,86,87,88,89,90],t.t)
B.b5=new A.bs(B.cn,null,5)
B.cR=s([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,6,7,8,9,-1,-1,-1,-1,-1,-1,-1,10,11,12,13,14,15,16,17,1,18,19,1,20,21,0,22,23,24,25,26,-1,27,28,29,30,31,-1,-1,-1,-1,-1,-1,10,11,12,13,14,15,16,17,1,18,19,1,20,21,0,22,23,24,25,26,-1,27,28,29,30,31,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],t.t)
B.aY=new A.bZ(B.cR,null,5)
B.a7=new A.br(B.b5,B.aY)
B.aD=s([65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,48,49,50,51,52,53,54,55,56,57,43,47],t.t)
B.bd=new A.c0(B.aD,null,6)
B.av=s([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,62,-1,62,-1,63,52,53,54,55,56,57,58,59,60,61,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-1,-1,-1,-1,63,-1,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],t.t)
B.ab=new A.cS(B.av,null,6)
B.b7=new A.c_(B.bd,B.ab)
B.ar=s([65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,48,49,50,51,52,53,54,55,56,57,45,95],t.t)
B.be=new A.c0(B.ar,null,6)
B.b8=new A.c_(B.be,B.ab)
B.bg=new A.c0(B.ar,61,6)
B.aa=new A.cS(B.av,61,6)
B.b9=new A.c_(B.bg,B.aa)
B.dz=s([46,47,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,48,49,50,51,52,53,54,55,56,57],t.t)
B.bc=new A.c0(B.dz,null,6)
B.dn=s([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,54,55,56,57,58,59,60,61,62,63,-1,-1,-1,-1,-1,-1,-1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,-1,-1,-1,-1,-1,-1,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],t.t)
B.bb=new A.cS(B.dn,null,6)
B.D=new A.c_(B.bc,B.bb)
B.bf=new A.c0(B.aD,61,6)
B.ba=new A.c_(B.bf,B.aa)
B.bh=new A.cT("2a",0,"$2a")
B.bi=new A.cT("2x",2,"$2x")
B.bj=new A.cT("2y",3,"$2y")
B.ac=new A.cT("2b",1,"$2b")
B.bk=new A.c1(null,null,null,20)
B.bl=new A.c1(null,null,null,32)
B.bm=new A.c1(null,null,null,48)
B.bn=new A.c1(null,null,null,64)
B.bo=new A.c2(null,null,null,16)
B.bp=new A.c2(null,null,null,20)
B.bq=new A.c2(null,null,null,28)
B.br=new A.c2(null,null,null,32)
B.fS=new A.jU()
B.fT=new A.k1()
B.bs=new A.fm()
B.fU=new A.k2()
B.bt=new A.fp()
B.fV=new A.k3()
B.bu=new A.fs()
B.T=new A.fA()
B.ad=new A.fB()
B.bv=new A.dC(A.bn("dC<0&>"))
B.ae=new A.fH()
B.af=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.bw=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.bB=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.bx=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.bA=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.bz=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.by=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.ag=function(hooks) { return hooks; }

B.n=new A.fO()
B.bC=new A.h6()
B.W=new A.iU()
B.am=new A.cW(B.W,t.e)
B.U=new A.km()
B.o=new A.ks()
B.v=new A.hB()
B.ah=new A.hE()
B.ai=new A.hG()
B.bD=new A.hI()
B.bE=new A.hJ()
B.bF=new A.hK()
B.bG=new A.hM()
B.k=new A.kF()
B.bI=new A.ic()
B.aj=new A.ix()
B.bK=new A.iC()
B.bL=new A.iD()
B.bM=new A.iE()
B.bN=new A.iF()
B.bO=new A.iH()
B.bP=new A.iI()
B.bQ=new A.iJ()
B.V=new A.iM()
B.bS=new A.iO()
B.bT=new A.iP()
B.bU=new A.iQ()
B.bV=new A.iR()
B.ak=new A.iS()
B.bW=new A.iT()
B.bX=new A.iV()
B.bY=new A.iW()
B.X=new A.iX()
B.bZ=new A.iY()
B.E=new A.iZ()
B.al=new A.j_()
B.c_=new A.j0()
B.c0=new A.j1()
B.c1=new A.j2()
B.c2=new A.j6()
B.c4=new A.bG(0)
B.fW=new A.bG(3e7)
B.c8=new A.fQ(null)
B.c9=new A.fR(null)
B.p=s([1374988112,2118214995,437757123,975658646,1001089995,530400753,2902087851,1273168787,540080725,2910219766,2295101073,4110568485,1340463100,3307916247,641025152,3043140495,3736164937,632953703,1172967064,1576976609,3274667266,2169303058,2370213795,1809054150,59727847,361929877,3211623147,2505202138,3569255213,1484005843,1239443753,2395588676,1975683434,4102977912,2572697195,666464733,3202437046,4035489047,3374361702,2110667444,1675577880,3843699074,2538681184,1649639237,2976151520,3144396420,4269907996,4178062228,1883793496,2403728665,2497604743,1383856311,2876494627,1917518562,3810496343,1716890410,3001755655,800440835,2261089178,3543599269,807962610,599762354,33778362,3977675356,2328828971,2809771154,4077384432,1315562145,1708848333,101039829,3509871135,3299278474,875451293,2733856160,92987698,2767645557,193195065,1080094634,1584504582,3178106961,1042385657,2531067453,3711829422,1306967366,2438237621,1908694277,67556463,1615861247,429456164,3602770327,2302690252,1742315127,2968011453,126454664,3877198648,2043211483,2709260871,2084704233,4169408201,0,159417987,841739592,504459436,1817866830,4245618683,260388950,1034867998,908933415,168810852,1750902305,2606453969,607530554,202008497,2472011535,3035535058,463180190,2160117071,1641816226,1517767529,470948374,3801332234,3231722213,1008918595,303765277,235474187,4069246893,766945465,337553864,1475418501,2943682380,4003061179,2743034109,4144047775,1551037884,1147550661,1543208500,2336434550,3408119516,3069049960,3102011747,3610369226,1113818384,328671808,2227573024,2236228733,3535486456,2935566865,3341394285,496906059,3702665459,226906860,2009195472,733156972,2842737049,294930682,1206477858,2835123396,2700099354,1451044056,573804783,2269728455,3644379585,2362090238,2564033334,2801107407,2776292904,3669462566,1068351396,742039012,1350078989,1784663195,1417561698,4136440770,2430122216,775550814,2193862645,2673705150,1775276924,1876241833,3475313331,3366754619,270040487,3902563182,3678124923,3441850377,1851332852,3969562369,2203032232,3868552805,2868897406,566021896,4011190502,3135740889,1248802510,3936291284,699432150,832877231,708780849,3332740144,899835584,1951317047,4236429990,3767586992,866637845,4043610186,1106041591,2144161806,395441711,1984812685,1139781709,3433712980,3835036895,2664543715,1282050075,3240894392,1181045119,2640243204,25965917,4203181171,4211818798,3009879386,2463879762,3910161971,1842759443,2597806476,933301370,1509430414,3943906441,3467192302,3076639029,3776767469,2051518780,2631065433,1441952575,404016761,1942435775,1408749034,1610459739,3745345300,2017778566,3400528769,3110650942,941896748,3265478751,371049330,3168937228,675039627,4279080257,967311729,135050206,3635733660,1683407248,2076935265,3576870512,1215061108,3501741890],t.t)
B.i=s([82,9,106,213,48,54,165,56,191,64,163,158,129,243,215,251,124,227,57,130,155,47,255,135,52,142,67,68,196,222,233,203,84,123,148,50,166,194,35,61,238,76,149,11,66,250,195,78,8,46,161,102,40,217,36,178,118,91,162,73,109,139,209,37,114,248,246,100,134,104,152,22,212,164,92,204,93,101,182,146,108,112,72,80,253,237,185,218,94,21,70,87,167,141,157,132,144,216,171,0,140,188,211,10,247,228,88,5,184,179,69,6,208,44,30,143,202,63,15,2,193,175,189,3,1,19,138,107,58,145,17,65,79,103,220,234,151,242,207,206,240,180,230,115,150,172,116,34,231,173,53,133,226,249,55,232,28,117,223,110,71,241,26,113,29,41,197,137,111,183,98,14,170,24,190,27,252,86,62,75,198,210,121,32,154,219,192,254,120,205,90,244,31,221,168,51,136,7,199,49,177,18,16,89,39,128,236,95,96,81,127,169,25,181,74,13,45,229,122,159,147,201,156,239,160,224,59,77,174,42,245,176,200,235,187,60,131,83,153,97,23,43,4,126,186,119,214,38,225,105,20,99,85,33,12,125],t.t)
B.w=s([4104605777,1097159550,396673818,660510266,2875968315,2638606623,4200115116,3808662347,821712160,1986918061,3430322568,38544885,3856137295,718002117,893681702,1654886325,2975484382,3122358053,3926825029,4274053469,796197571,1290801793,1184342925,3556361835,2405426947,2459735317,1836772287,1381620373,3196267988,1948373848,3764988233,3385345166,3263785589,2390325492,1480485785,3111247143,3780097726,2293045232,548169417,3459953789,3746175075,439452389,1362321559,1400849762,1685577905,1806599355,2174754046,137073913,1214797936,1174215055,3731654548,2079897426,1943217067,1258480242,529487843,1437280870,3945269170,3049390895,3313212038,923313619,679998e3,3215307299,57326082,377642221,3474729866,2041877159,133361907,1776460110,3673476453,96392454,878845905,2801699524,777231668,4082475170,2330014213,4142626212,2213296395,1626319424,1906247262,1846563261,562755902,3708173718,1040559837,3871163981,1418573201,3294430577,114585348,1343618912,2566595609,3186202582,1078185097,3651041127,3896688048,2307622919,425408743,3371096953,2081048481,1108339068,2216610296,0,2156299017,736970802,292596766,1517440620,251657213,2235061775,2933202493,758720310,265905162,1554391400,1532285339,908999204,174567692,1474760595,4002861748,2610011675,3234156416,3693126241,2001430874,303699484,2478443234,2687165888,585122620,454499602,151849742,2345119218,3064510765,514443284,4044981591,1963412655,2581445614,2137062819,19308535,1928707164,1715193156,4219352155,1126790795,600235211,3992742070,3841024952,836553431,1669664834,2535604243,3323011204,1243905413,3141400786,4180808110,698445255,2653899549,2989552604,2253581325,3252932727,3004591147,1891211689,2487810577,3915653703,4237083816,4030667424,2100090966,865136418,1229899655,953270745,3399679628,3557504664,4118925222,2061379749,3079546586,2915017791,983426092,2022837584,1607244650,2118541908,2366882550,3635996816,972512814,3283088770,1568718495,3499326569,3576539503,621982671,2895723464,410887952,2623762152,1002142683,645401037,1494807662,2595684844,1335535747,2507040230,4293295786,3167684641,367585007,3885750714,1865862730,2668221674,2960971305,2763173681,1059270954,2777952454,2724642869,1320957812,2194319100,2429595872,2815956275,77089521,3973773121,3444575871,2448830231,1305906550,4021308739,2857194700,2516901860,3518358430,1787304780,740276417,1699839814,1592394909,2352307457,2272556026,188821243,1729977011,3687994002,274084841,3594982253,3613494426,2701949495,4162096729,322734571,2837966542,1640576439,484830689,1202797690,3537852828,4067639125,349075736,3342319475,4157467219,4255800159,1030690015,1155237496,2951971274,1757691577,607398968,2738905026,499347990,3794078908,1011452712,227885567,2818666809,213114376,3034881240,1455525988,3414450555,850817237,1817998408,3092726480],t.t)
B.an=s([16,24,32],t.t)
B.ci=s([32,48,64],t.t)
B.G=s([7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21],t.t)
B.co=s([1332899944,1700884034,1701343084,1684370003,1668446532,1869963892],t.t)
B.cP=s([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],t.t)
B.cs=s([14,10,4,8,9,15,13,6,1,12,0,2,11,7,5,3],t.t)
B.ct=s([11,8,12,0,5,2,15,13,10,14,3,6,7,1,9,4],t.t)
B.cG=s([7,9,3,1,13,12,11,14,2,6,5,10,4,0,15,8],t.t)
B.cr=s([9,0,5,7,2,4,10,15,14,1,11,12,6,8,3,13],t.t)
B.cE=s([2,12,6,10,0,11,8,3,4,13,7,5,15,14,1,9],t.t)
B.cK=s([12,5,1,15,14,13,4,10,0,7,6,3,9,2,8,11],t.t)
B.cv=s([13,11,7,14,12,1,3,9,5,0,15,4,8,6,2,10],t.t)
B.cD=s([6,15,14,9,11,3,0,8,12,2,13,7,1,4,10,5],t.t)
B.dt=s([10,2,8,4,7,6,1,5,15,11,9,14,3,12,13,0],t.t)
B.cp=s([B.cP,B.cs,B.ct,B.cG,B.cr,B.cE,B.cK,B.cv,B.cD,B.dt],t.q)
B.cu=s([49,50,51,52,53,54,55,56,57,65,66,67,68,69,70,71,72,74,75,76,77,78,80,81,82,83,84,85,86,87,88,89,90,97,98,99,100,101,102,103,104,105,106,107,109,110,111,112,113,114,115,116,117,118,119,120,121,122],t.t)
B.dc=s([],t.t)
B.cf=s([1],t.t)
B.ch=s([2,2],t.t)
B.cj=s([3,3,3],t.t)
B.cl=s([4,4,4,4],t.t)
B.cy=s([5,5,5,5,5],t.t)
B.dg=s([6,6,6,6,6,6],t.t)
B.cw=s([7,7,7,7,7,7,7],t.t)
B.d0=s([8,8,8,8,8,8,8,8],t.t)
B.cz=s([9,9,9,9,9,9,9,9,9],t.t)
B.cL=s([10,10,10,10,10,10,10,10,10,10],t.t)
B.cH=s([11,11,11,11,11,11,11,11,11,11,11],t.t)
B.dq=s([12,12,12,12,12,12,12,12,12,12,12,12],t.t)
B.dj=s([13,13,13,13,13,13,13,13,13,13,13,13,13],t.t)
B.dB=s([14,14,14,14,14,14,14,14,14,14,14,14,14,14],t.t)
B.cQ=s([15,15,15,15,15,15,15,15,15,15,15,15,15,15,15],t.t)
B.d9=s([16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16],t.t)
B.ap=s([B.dc,B.cf,B.ch,B.cj,B.cl,B.cy,B.dg,B.cw,B.d0,B.cz,B.cL,B.cH,B.dq,B.dj,B.dB,B.cQ,B.d9],t.q)
B.au=s([0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30],t.t)
B.aB=s([28,20,8,16,18,30,26,12,2,24,0,4,22,14,10,6],t.t)
B.cm=s([22,16,24,0,10,4,30,26,20,28,6,12,14,2,18,8],t.t)
B.d_=s([14,18,6,2,26,24,22,28,4,12,10,20,8,0,30,16],t.t)
B.cW=s([18,0,10,14,4,8,20,30,28,2,22,24,12,16,6,26],t.t)
B.cO=s([4,24,12,20,0,22,16,6,8,26,14,10,30,28,2,18],t.t)
B.cA=s([24,10,2,30,28,26,8,20,0,14,12,6,18,4,16,22],t.t)
B.dw=s([26,22,14,28,24,2,6,18,10,0,30,8,16,12,4,20],t.t)
B.cg=s([12,30,28,18,22,6,0,16,24,4,26,14,2,8,20,10],t.t)
B.dk=s([20,4,16,8,14,12,2,10,30,22,18,28,6,24,26,0],t.t)
B.cB=s([B.au,B.aB,B.cm,B.d_,B.cW,B.cO,B.cA,B.dw,B.cg,B.dk,B.au,B.aB],t.q)
B.cC=s([608135816,2242054355,320440878,57701188,2752067618,698298832,137296536,3964562569,1160258022,953160567,3193202383,887688300,3232508343,3380367581,1065670069,3041331479,2450970073,2306472731,3509652390,2564797868,805139163,3491422135,3101798381,1780907670,3128725573,4046225305,614570311,3012652279,134345442,2240740374,1667834072,1901547113,2757295779,4103290238,227898511,1921955416,1904987480,2182433518,2069144605,3260701109,2620446009,720527379,3318853667,677414384,3393288472,3101374703,2390351024,1614419982,1822297739,2954791486,3608508353,3174124327,2024746970,1432378464,3864339955,2857741204,1464375394,1676153920,1439316330,715854006,3033291828,289532110,2706671279,2087905683,3018724369,1668267050,732546397,1947742710,3462151702,2609353502,2950085171,1814351708,2050118529,680887927,999245976,1800124847,3300911131,1713906067,1641548236,4213287313,1216130144,1575780402,4018429277,3917837745,3693486850,3949271944,596196993,3549867205,258830323,2213823033,772490370,2760122372,1774776394,2652871518,566650946,4142492826,1728879713,2882767088,1783734482,3629395816,2517608232,2874225571,1861159788,326777828,3124490320,2130389656,2716951837,967770486,1724537150,2185432712,2364442137,1164943284,2105845187,998989502,3765401048,2244026483,1075463327,1455516326,1322494562,910128902,469688178,1117454909,936433444,3490320968,3675253459,1240580251,122909385,2157517691,634681816,4142456567,3825094682,3061402683,2540495037,79693498,3249098678,1084186820,1583128258,426386531,1761308591,1047286709,322548459,995290223,1845252383,2603652396,3431023940,2942221577,3202600964,3727903485,1712269319,422464435,3234572375,1170764815,3523960633,3117677531,1434042557,442511882,3600875718,1076654713,1738483198,4213154764,2393238008,3677496056,1014306527,4251020053,793779912,2902807211,842905082,4246964064,1395751752,1040244610,2656851899,3396308128,445077038,3742853595,3577915638,679411651,2892444358,2354009459,1767581616,3150600392,3791627101,3102740896,284835224,4246832056,1258075500,768725851,2589189241,3069724005,3532540348,1274779536,3789419226,2764799539,1660621633,3471099624,4011903706,913787905,3497959166,737222580,2514213453,2928710040,3937242737,1804850592,3499020752,2949064160,2386320175,2390070455,2415321851,4061277028,2290661394,2416832540,1336762016,1754252060,3520065937,3014181293,791618072,3188594551,3933548030,2332172193,3852520463,3043980520,413987798,3465142937,3030929376,4245938359,2093235073,3534596313,375366246,2157278981,2479649556,555357303,3870105701,2008414854,3344188149,4221384143,3956125452,2067696032,3594591187,2921233993,2428461,544322398,577241275,1471733935,610547355,4027169054,1432588573,1507829418,2025931657,3646575487,545086370,48609733,2200306550,1653985193,298326376,1316178497,3007786442,2064951626,458293330,2589141269,3591329599,3164325604,727753846,2179363840,146436021,1461446943,4069977195,705550613,3059967265,3887724982,4281599278,3313849956,1404054877,2845806497,146425753,1854211946,1266315497,3048417604,3681880366,3289982499,290971e4,1235738493,2632868024,2414719590,3970600049,1771706367,1449415276,3266420449,422970021,1963543593,2690192192,3826793022,1062508698,1531092325,1804592342,2583117782,2714934279,4024971509,1294809318,4028980673,1289560198,2221992742,1669523910,35572830,157838143,1052438473,1016535060,1802137761,1753167236,1386275462,3080475397,2857371447,1040679964,2145300060,2390574316,1461121720,2956646967,4031777805,4028374788,33600511,2920084762,1018524850,629373528,3691585981,3515945977,2091462646,2486323059,586499841,988145025,935516892,3367335476,2599673255,2839830854,265290510,3972581182,2759138881,3795373465,1005194799,847297441,406762289,1314163512,1332590856,1866599683,4127851711,750260880,613907577,1450815602,3165620655,3734664991,3650291728,3012275730,3704569646,1427272223,778793252,1343938022,2676280711,2052605720,1946737175,3164576444,3914038668,3967478842,3682934266,1661551462,3294938066,4011595847,840292616,3712170807,616741398,312560963,711312465,1351876610,322626781,1910503582,271666773,2175563734,1594956187,70604529,3617834859,1007753275,1495573769,4069517037,2549218298,2663038764,504708206,2263041392,3941167025,2249088522,1514023603,1998579484,1312622330,694541497,2582060303,2151582166,1382467621,776784248,2618340202,3323268794,2497899128,2784771155,503983604,4076293799,907881277,423175695,432175456,1378068232,4145222326,3954048622,3938656102,3820766613,2793130115,2977904593,26017576,3274890735,3194772133,1700274565,1756076034,4006520079,3677328699,720338349,1533947780,354530856,688349552,3973924725,1637815568,332179504,3949051286,53804574,2852348879,3044236432,1282449977,3583942155,3416972820,4006381244,1617046695,2628476075,3002303598,1686838959,431878346,2686675385,1700445008,1080580658,1009431731,832498133,3223435511,2605976345,2271191193,2516031870,1648197032,4164389018,2548247927,300782431,375919233,238389289,3353747414,2531188641,2019080857,1475708069,455242339,2609103871,448939670,3451063019,1395535956,2413381860,1841049896,1491858159,885456874,4264095073,4001119347,1565136089,3898914787,1108368660,540939232,1173283510,2745871338,3681308437,4207628240,3343053890,4016749493,1699691293,1103962373,3625875870,2256883143,3830138730,1031889488,3479347698,1535977030,4236805024,3251091107,2132092099,1774941330,1199868427,1452454533,157007616,2904115357,342012276,595725824,1480756522,206960106,497939518,591360097,863170706,2375253569,3596610801,1814182875,2094937945,3421402208,1082520231,3463918190,2785509508,435703966,3908032597,1641649973,2842273706,3305899714,1510255612,2148256476,2655287854,3276092548,4258621189,236887753,3681803219,274041037,1734335097,3815195456,3317970021,1899903192,1026095262,4050517792,356393447,2410691914,3873677099,3682840055,3913112168,2491498743,4132185628,2489919796,1091903735,1979897079,3170134830,3567386728,3557303409,857797738,1136121015,1342202287,507115054,2535736646,337727348,3213592640,1301675037,2528481711,1895095763,1721773893,3216771564,62756741,2142006736,835421444,2531993523,1442658625,3659876326,2882144922,676362277,1392781812,170690266,3921047035,1759253602,3611846912,1745797284,664899054,1329594018,3901205900,3045908486,2062866102,2865634940,3543621612,3464012697,1080764994,553557557,3656615353,3996768171,991055499,499776247,1265440854,648242737,3940784050,980351604,3713745714,1749149687,3396870395,4211799374,3640570775,1161844396,3125318951,1431517754,545492359,4268468663,3499529547,1437099964,2702547544,3433638243,2581715763,2787789398,1060185593,1593081372,2418618748,4260947970,69676912,2159744348,86519011,2512459080,3838209314,1220612927,3339683548,133810670,1090789135,1078426020,1569222167,845107691,3583754449,4072456591,1091646820,628848692,1613405280,3757631651,526609435,236106946,48312990,2942717905,3402727701,1797494240,859738849,992217954,4005476642,2243076622,3870952857,3732016268,765654824,3490871365,2511836413,1685915746,3888969200,1414112111,2273134842,3281911079,4080962846,172450625,2569994100,980381355,4109958455,2819808352,2716589560,2568741196,3681446669,3329971472,1835478071,660984891,3704678404,4045999559,3422617507,3040415634,1762651403,1719377915,3470491036,2693910283,3642056355,3138596744,1364962596,2073328063,1983633131,926494387,3423689081,2150032023,4096667949,1749200295,3328846651,309677260,2016342300,1779581495,3079819751,111262694,1274766160,443224088,298511866,1025883608,3806446537,1145181785,168956806,3641502830,3584813610,1689216846,3666258015,3200248200,1692713982,2646376535,4042768518,1618508792,1610833997,3523052358,4130873264,2001055236,3610705100,2202168115,4028541809,2961195399,1006657119,2006996926,3186142756,1430667929,3210227297,1314452623,4074634658,4101304120,2273951170,1399257539,3367210612,3027628629,1190975929,2062231137,2333990788,2221543033,2438960610,1181637006,548689776,2362791313,3372408396,3104550113,3145860560,296247880,1970579870,3078560182,3769228297,1714227617,3291629107,3898220290,166772364,1251581989,493813264,448347421,195405023,2709975567,677966185,3703036547,1463355134,2715995803,1338867538,1343315457,2802222074,2684532164,233230375,2599980071,2000651841,3277868038,1638401717,4028070440,3237316320,6314154,819756386,300326615,590932579,1405279636,3267499572,3150704214,2428286686,3959192993,3461946742,1862657033,1266418056,963775037,2089974820,2263052895,1917689273,448879540,3550394620,3981727096,150775221,3627908307,1303187396,508620638,2975983352,2726630617,1817252668,1876281319,1457606340,908771278,3720792119,3617206836,2455994898,1729034894,1080033504,976866871,3556439503,2881648439,1522871579,1555064734,1336096578,3548522304,2579274686,3574697629,3205460757,3593280638,3338716283,3079412587,564236357,2993598910,1781952180,1464380207,3163844217,3332601554,1699332808,1393555694,1183702653,3581086237,1288719814,691649499,2847557200,2895455976,3193889540,2717570544,1781354906,1676643554,2592534050,3230253752,1126444790,2770207658,2633158820,2210423226,2615765581,2414155088,3127139286,673620729,2805611233,1269405062,4015350505,3341807571,4149409754,1057255273,2012875353,2162469141,2276492801,2601117357,993977747,3918593370,2654263191,753973209,36408145,2530585658,25011837,3520020182,2088578344,530523599,2918365339,1524020338,1518925132,3760827505,3759777254,1202760957,3985898139,3906192525,674977740,4174734889,2031300136,2019492241,3983892565,4153806404,3822280332,352677332,2297720250,60907813,90501309,3286998549,1016092578,2535922412,2839152426,457141659,509813237,4120667899,652014361,1966332200,2975202805,55981186,2327461051,676427537,3255491064,2882294119,3433927263,1307055953,942726286,933058658,2468411793,3933900994,4215176142,1361170020,2001714738,2830558078,3274259782,1222529897,1679025792,2729314320,3714953764,1770335741,151462246,3013232138,1682292957,1483529935,471910574,1539241949,458788160,3436315007,1807016891,3718408830,978976581,1043663428,3165965781,1927990952,4200891579,2372276910,3208408903,3533431907,1412390302,2931980059,4132332400,1947078029,3881505623,4168226417,2941484381,1077988104,1320477388,886195818,18198404,3786409e3,2509781533,112762804,3463356488,1866414978,891333506,18488651,661792760,1628790961,3885187036,3141171499,876946877,2693282273,1372485963,791857591,2686433993,3759982718,3167212022,3472953795,2716379847,445679433,3561995674,3504004811,3574258232,54117162,3331405415,2381918588,3769707343,4154350007,1140177722,4074052095,668550556,3214352940,367459370,261225585,2610173221,4209349473,3468074219,3265815641,314222801,3066103646,3808782860,282218597,3406013506,3773591054,379116347,1285071038,846784868,2669647154,3771962079,3550491691,2305946142,453669953,1268987020,3317592352,3279303384,3744833421,2610507566,3859509063,266596637,3847019092,517658769,3462560207,3443424879,370717030,4247526661,2224018117,4143653529,4112773975,2788324899,2477274417,1456262402,2901442914,1517677493,1846949527,2295493580,3734397586,2176403920,1280348187,1908823572,3871786941,846861322,1172426758,3287448474,3383383037,1655181056,3139813346,901632758,1897031941,2986607138,3066810236,3447102507,1393639104,373351379,950779232,625454576,3124240540,4148612726,2007998917,544563296,2244738638,2330496472,2058025392,1291430526,424198748,50039436,29584100,3605783033,2429876329,2791104160,1057563949,3255363231,3075367218,3463963227,1469046755,985887462],t.t)
B.aq=s([1937774191,1226093241,388252375,3666478592,2842636476,372324522,3817729613,2969243214],t.t)
B.cF=s([49,50,51,52,53,54,55,56,57,97,98,99,100,101,102,103,104,105,106,107,109,110,111,112,113,114,115,116,117,118,119,120,121,122,65,66,67,68,69,70,71,72,74,75,76,77,78,80,81,82,83,84,85,86,87,88,89,90],t.t)
B.H=s([2781242211,2230877308,2582542199,2381740923,234877682,3184946027,2984144751,1418839493,1348481072,50462977,2848876391,2102799147,434634494,1656084439,3863849899,2599188086,1167051466,2636087938,1082771913,2281340285,368048890,3954334041,3381544775,201060592,3963727277,1739838676,4250903202,3930435503,3206782108,4149453988,2531553906,1536934080,3262494647,484572669,2923271059,1783375398,1517041206,1098792767,49674231,1334037708,1550332980,4098991525,886171109,150598129,2481090929,1940642008,1398944049,1059722517,201851908,1385547719,1699095331,1587397571,674240536,2704774806,252314885,3039795866,151914247,908333586,2602270848,1038082786,651029483,1766729511,3447698098,2682942837,454166793,2652734339,1951935532,775166490,758520603,3000790638,4004797018,4217086112,4137964114,1299594043,1639438038,3464344499,2068982057,1054729187,1901997871,2534638724,4121318227,1757008337,0,750906861,1614815264,535035132,3363418545,3988151131,3201591914,1183697867,3647454910,1265776953,3734260298,3566750796,3903871064,1250283471,1807470800,717615087,3847203498,384695291,3313910595,3617213773,1432761139,2484176261,3481945413,283769337,100925954,2180939647,4037038160,1148730428,3123027871,3813386408,4087501137,4267549603,3229630528,2315620239,2906624658,3156319645,1215313976,82966005,3747855548,3245848246,1974459098,1665278241,807407632,451280895,251524083,1841287890,1283575245,337120268,891687699,801369324,3787349855,2721421207,3431482436,959321879,1469301956,4065699751,2197585534,1199193405,2898814052,3887750493,724703513,2514908019,2696962144,2551808385,3516813135,2141445340,1715741218,2119445034,2872807568,2198571144,3398190662,700968686,3547052216,1009259540,2041044702,3803995742,487983883,1991105499,1004265696,1449407026,1316239930,504629770,3683797321,168560134,1816667172,3837287516,1570751170,1857934291,4014189740,2797888098,2822345105,2754712981,936633572,2347923833,852879335,1133234376,1500395319,3084545389,2348912013,1689376213,3533459022,3762923945,3034082412,4205598294,133428468,634383082,2949277029,2398386810,3913789102,403703816,3580869306,2297460856,1867130149,1918643758,607656988,4049053350,3346248884,1368901318,600565992,2090982877,2632479860,557719327,3717614411,3697393085,2249034635,2232388234,2430627952,1115438654,3295786421,2865522278,3633334344,84280067,33027830,303828494,2747425121,1600795957,4188952407,3496589753,2434238086,1486471617,658119965,3106381470,953803233,334231800,3005978776,857870609,3151128937,1890179545,2298973838,2805175444,3056442267,574365214,2450884487,550103529,1233637070,4289353045,2018519080,2057691103,2399374476,4166623649,2148108681,387583245,3664101311,836232934,3330556482,3100665960,3280093505,2955516313,2002398509,287182607,3413881008,4238890068,3597515707,975967766],t.t)
B.cI=s([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],t.t)
B.x=s([1732584193,4023233417,2562383102,271733878],t.t)
B.as=s([1732584193,4023233417,2562383102,271733878,3285377520,1985229328,4275878552,2309737967,19088743,1009589775],t.t)
B.I=s([97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,48,49,50,51,52,53,54,55,56,57],t.t)
B.cJ=s([1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591],t.t)
B.y=s([2807058932,1699970625,2764249623,1586903591,1808481195,1173430173,1487645946,59984867,4199882800,1844882806,1989249228,1277555970,3623636965,3419915562,1149249077,2744104290,1514790577,459744698,244860394,3235995134,1963115311,4027744588,2544078150,4190530515,1608975247,2627016082,2062270317,1507497298,2200818878,567498868,1764313568,3359936201,2305455554,2037970062,1047239e3,1910319033,1337376481,2904027272,2892417312,984907214,1243112415,830661914,861968209,2135253587,2011214180,2927934315,2686254721,731183368,1750626376,4246310725,1820824798,4172763771,3542330227,48394827,2404901663,2871682645,671593195,3254988725,2073724613,145085239,2280796200,2779915199,1790575107,2187128086,472615631,3029510009,4075877127,3802222185,4107101658,3201631749,1646252340,4270507174,1402811438,1436590835,3778151818,3950355702,3963161475,4020912224,2667994737,273792366,2331590177,104699613,95345982,3175501286,2377486676,1560637892,3564045318,369057872,4213447064,3919042237,1137477952,2658625497,1119727848,2340947849,1530455833,4007360968,172466556,266959938,516552836,0,2256734592,3980931627,1890328081,1917742170,4294704398,945164165,3575528878,958871085,3647212047,2787207260,1423022939,775562294,1739656202,3876557655,2530391278,2443058075,3310321856,547512796,1265195639,437656594,3121275539,719700128,3762502690,387781147,218828297,3350065803,2830708150,2848461854,428169201,122466165,3720081049,1627235199,648017665,4122762354,1002783846,2117360635,695634755,3336358691,4234721005,4049844452,3704280881,2232435299,574624663,287343814,612205898,1039717051,840019705,2708326185,793451934,821288114,1391201670,3822090177,376187827,3113855344,1224348052,1679968233,2361698556,1058709744,752375421,2431590963,1321699145,3519142200,2734591178,188127444,2177869557,3727205754,2384911031,3215212461,2648976442,2450346104,3432737375,1180849278,331544205,3102249176,4150144569,2952102595,2159976285,2474404304,766078933,313773861,2570832044,2108100632,1668212892,3145456443,2013908262,418672217,3070356634,2594734927,1852171925,3867060991,3473416636,3907448597,2614737639,919489135,164948639,2094410160,2997825956,590424639,2486224549,1723872674,3157750862,3399941250,3501252752,3625268135,2555048196,3673637356,1343127501,4130281361,3599595085,2957853679,1297403050,81781910,3051593425,2283490410,532201772,1367295589,3926170974,895287692,1953757831,1093597963,492483431,3528626907,1446242576,1192455638,1636604631,209336225,344873464,1015671571,669961897,3375740769,3857572124,2973530695,3747192018,1933530610,3464042516,935293895,3454686199,2858115069,1863638845,3683022916,4085369519,3292445032,875313188,1080017571,3279033885,621591778,1233856572,2504130317,24197544,3017672716,3835484340,3247465558,2220981195,3060847922,1551124588,1463996600],t.t)
B.cN=s([114,112,115,104,110,97,102,51,57,119,66,85,68,78,69,71,72,74,75,76,77,52,80,81,82,83,84,55,86,87,88,89,90,50,98,99,100,101,67,103,54,53,106,107,109,56,111,70,113,105,49,116,117,118,65,120,121,122],t.t)
B.t=s([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,6,7,8,9,-1,-1,-1,-1,-1,-1,-1,10,11,12,13,14,15,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,11,12,13,14,15,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],t.t)
B.at=s([33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,58,59,60,61,62,63,64,91,92,93,94,95,96,123,124,125,126],t.t)
B.q=s([48,49,50,51,52,53,54,55,56,57,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,32,36,37,42,43,45,46,47,58],t.t)
B.l=s([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,36,-1,-1,-1,37,38,-1,-1,-1,-1,39,40,-1,41,42,43,0,1,2,3,4,5,6,7,8,9,44,-1,-1,-1,-1,-1,-1,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,-1,-1,-1,-1],t.t)
B.cT=s([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,50,33,7,21,41,40,27,45,8,-1,-1,-1,-1,-1,-1,-1,54,10,38,12,14,47,15,16,-1,17,18,19,20,13,-1,22,23,24,25,26,11,28,29,30,31,32,-1,-1,-1,-1,-1,-1,5,34,35,36,37,6,39,3,49,42,43,-1,44,4,46,1,48,0,2,51,52,53,9,55,56,57,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],t.t)
B.J=s([41,46,67,201,162,216,124,1,61,54,84,161,236,240,6,19,98,167,5,243,192,199,115,140,152,147,43,217,188,76,130,202,30,155,87,60,253,212,224,22,103,66,111,24,138,23,229,18,190,78,196,214,218,158,222,73,160,251,245,142,187,47,238,122,169,104,121,145,21,178,7,63,148,194,16,137,11,34,95,33,128,127,93,154,90,144,50,39,53,62,204,231,191,247,151,3,255,25,48,179,72,165,181,209,215,94,146,42,172,86,170,198,79,184,56,210,150,164,125,182,118,252,107,226,156,116,4,241,69,157,112,89,100,113,135,32,134,91,207,101,230,45,168,2,27,96,37,173,174,176,185,246,28,70,97,105,52,64,126,15,85,71,163,35,221,81,175,58,195,92,249,206,186,197,234,38,44,83,13,110,133,40,132,9,211,223,205,244,65,129,77,82,106,220,55,200,108,193,171,250,36,225,123,8,12,189,177,74,120,136,149,139,227,99,232,109,233,203,213,254,59,0,29,57,242,239,183,14,102,88,208,228,166,119,114,248,235,117,75,10,49,68,80,180,143,237,31,26,219,153,141,51,159,17,131,20],t.t)
B.K=s([1671808611,2089089148,2006576759,2072901243,4061003762,1807603307,1873927791,3310653893,810573872,16974337,1739181671,729634347,4263110654,3613570519,2883997099,1989864566,3393556426,2191335298,3376449993,2106063485,4195741690,1508618841,1204391495,4027317232,2917941677,3563566036,2734514082,2951366063,2629772188,2767672228,1922491506,3227229120,3082974647,4246528509,2477669779,644500518,911895606,1061256767,4144166391,3427763148,878471220,2784252325,3845444069,4043897329,1905517169,3631459288,827548209,356461077,67897348,3344078279,593839651,3277757891,405286936,2527147926,84871685,2595565466,118033927,305538066,2157648768,3795705826,3945188843,661212711,2999812018,1973414517,152769033,2208177539,745822252,439235610,455947803,1857215598,1525593178,2700827552,1391895634,994932283,3596728278,3016654259,695947817,3812548067,795958831,2224493444,1408607827,3513301457,0,3979133421,543178784,4229948412,2982705585,1542305371,1790891114,3410398667,3201918910,961245753,1256100938,1289001036,1491644504,3477767631,3496721360,4012557807,2867154858,4212583931,1137018435,1305975373,861234739,2241073541,1171229253,4178635257,33948674,2139225727,1357946960,1011120188,2679776671,2833468328,1374921297,2751356323,1086357568,2408187279,2460827538,2646352285,944271416,4110742005,3168756668,3066132406,3665145818,560153121,271589392,4279952895,4077846003,3530407890,3444343245,202643468,322250259,3962553324,1608629855,2543990167,1154254916,389623319,3294073796,2817676711,2122513534,1028094525,1689045092,1575467613,422261273,1939203699,1621147744,2174228865,1339137615,3699352540,577127458,712922154,2427141008,2290289544,1187679302,3995715566,3100863416,339486740,3732514782,1591917662,186455563,3681988059,3762019296,844522546,978220090,169743370,1239126601,101321734,611076132,1558493276,3260915650,3547250131,2901361580,1655096418,2443721105,2510565781,3828863972,2039214713,3878868455,3359869896,928607799,1840765549,2374762893,3580146133,1322425422,2850048425,1823791212,1459268694,4094161908,3928346602,1706019429,2056189050,2934523822,135794696,3134549946,2022240376,628050469,779246638,472135708,2800834470,3032970164,3327236038,3894660072,3715932637,1956440180,522272287,1272813131,3185336765,2340818315,2323976074,1888542832,1044544574,3049550261,1722469478,1222152264,50660867,4127324150,236067854,1638122081,895445557,1475980887,3117443513,2257655686,3243809217,489110045,2662934430,3778599393,4162055160,2561878936,288563729,1773916777,3648039385,2391345038,2493985684,2612407707,505560094,2274497927,3911240169,3460925390,1442818645,678973480,3749357023,2358182796,2717407649,2306869641,219617805,3218761151,3862026214,1120306242,1756942440,1103331905,2578459033,762796589,252780047,2966125488,1425844308,3151392187,372911126],t.t)
B.cV=s([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,6,7,8,9,-1,-1,-1,-1,-1,-1,-1,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,-1,-1,-1,-1,-1,-1,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],t.t)
B.cZ=s([48,49,50,51,52,53,54,55,56,57,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122],t.t)
B.b=s([99,124,119,123,242,107,111,197,48,1,103,43,254,215,171,118,202,130,201,125,250,89,71,240,173,212,162,175,156,164,114,192,183,253,147,38,54,63,247,204,52,165,229,241,113,216,49,21,4,199,35,195,24,150,5,154,7,18,128,226,235,39,178,117,9,131,44,26,27,110,90,160,82,59,214,179,41,227,47,132,83,209,0,237,32,252,177,91,106,203,190,57,74,76,88,207,208,239,170,251,67,77,51,133,69,249,2,127,80,60,159,168,81,163,64,143,146,157,56,245,188,182,218,33,16,255,243,210,205,12,19,236,95,151,68,23,196,167,126,61,100,93,25,115,96,129,79,220,34,42,144,136,70,238,184,20,222,94,11,219,224,50,58,10,73,6,36,92,194,211,172,98,145,149,228,121,231,200,55,109,141,213,78,169,108,86,244,234,101,122,174,8,186,120,37,46,28,166,180,198,232,221,116,31,75,189,139,138,112,62,181,102,72,3,246,14,97,53,87,185,134,193,29,158,225,248,152,17,105,217,142,148,155,30,135,233,206,85,40,223,140,161,137,13,191,230,66,104,65,153,45,15,176,84,187,22],t.t)
B.u=s([3328402341,4168907908,4000806809,4135287693,4294111757,3597364157,3731845041,2445657428,1613770832,33620227,3462883241,1445669757,3892248089,3050821474,1303096294,3967186586,2412431941,528646813,2311702848,4202528135,4026202645,2992200171,2387036105,4226871307,1101901292,3017069671,1604494077,1169141738,597466303,1403299063,3832705686,2613100635,1974974402,3791519004,1033081774,1277568618,1815492186,2118074177,4126668546,2211236943,1748251740,1369810420,3521504564,4193382664,3799085459,2883115123,1647391059,706024767,134480908,2512897874,1176707941,2646852446,806885416,932615841,168101135,798661301,235341577,605164086,461406363,3756188221,3454790438,1311188841,2142417613,3933566367,302582043,495158174,1479289972,874125870,907746093,3698224818,3025820398,1537253627,2756858614,1983593293,3084310113,2108928974,1378429307,3722699582,1580150641,327451799,2790478837,3117535592,0,3253595436,1075847264,3825007647,2041688520,3059440621,3563743934,2378943302,1740553945,1916352843,2487896798,2555137236,2958579944,2244988746,3151024235,3320835882,1336584933,3992714006,2252555205,2588757463,1714631509,293963156,2319795663,3925473552,67240454,4269768577,2689618160,2017213508,631218106,1269344483,2723238387,1571005438,2151694528,93294474,1066570413,563977660,1882732616,4059428100,1673313503,2008463041,2950355573,1109467491,537923632,3858759450,4260623118,3218264685,2177748300,403442708,638784309,3287084079,3193921505,899127202,2286175436,773265209,2479146071,1437050866,4236148354,2050833735,3362022572,3126681063,840505643,3866325909,3227541664,427917720,2655997905,2749160575,1143087718,1412049534,999329963,193497219,2353415882,3354324521,1807268051,672404540,2816401017,3160301282,369822493,2916866934,3688947771,1681011286,1949973070,336202270,2454276571,201721354,1210328172,3093060836,2680341085,3184776046,1135389935,3294782118,965841320,831886756,3554993207,4068047243,3588745010,2345191491,1849112409,3664604599,26054028,2983581028,2622377682,1235855840,3630984372,2891339514,4092916743,3488279077,3395642799,4101667470,1202630377,268961816,1874508501,4034427016,1243948399,1546530418,941366308,1470539505,1941222599,2546386513,3421038627,2715671932,3899946140,1042226977,2521517021,1639824860,227249030,260737669,3765465232,2084453954,1907733956,3429263018,2420656344,100860677,4160157185,470683154,3261161891,1781871967,2924959737,1773779408,394692241,2579611992,974986535,664706745,3655459128,3958962195,731420851,571543859,3530123707,2849626480,126783113,865375399,765172662,1008606754,361203602,3387549984,2278477385,2857719295,1344809080,2782912378,59542671,1503764984,160008576,437062935,1707065306,3622233649,2218934982,3496503480,2185314755,697932208,1512910199,504303377,2075177163,2824099068,1841019862,739644986],t.t)
B.B=s([-1044,-758,-359,-1517,1493,1422,287,202,-171,622,1577,182,962,-1202,-1474,1468,573,-1325,264,383,-829,1458,-1602,-130,-681,1017,732,608,-1542,411,-205,-1571,1223,652,-552,1015,-1293,1491,-282,-1544,516,-8,-320,-666,-1618,-1162,126,1469,-853,-90,-271,830,107,-1421,-247,-951,-398,961,-1508,-725,448,-1065,677,-1275,-1103,430,555,843,-1251,871,1550,105,422,587,177,-235,-291,-460,1574,1653,-246,778,1159,-147,-777,1483,-602,1119,-1590,644,-872,349,418,329,-156,-75,817,1097,603,610,1322,-1285,-1465,384,-1215,-136,1218,-1335,-874,220,-1187,-1659,-1185,-1530,-1278,794,-1510,-854,-870,478,-108,-308,996,991,958,-1460,1522,1628],t.t)
B.d1=s([255,255,255,15,252,255,255,15,252,255,255,15,252,255,255,15],t.t)
B.e8=new A.o("input","string","The label or domain.",null,!0,null)
B.dd=s(["encode","decode"],t.s)
B.es=new A.o("direction","string","Encode or decode.",B.dd,!1,"encode")
B.e6=new A.o("domain","boolean","Treat the input as a domain: each non-ASCII label becomes xn--.",null,!1,!1)
B.d3=s([B.e8,B.es,B.e6],t.c)
B.d5=s([48,49,50,51,52,53,54,55,56,57,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122],t.t)
B.Y=s(["2025-11-25","2025-06-18","2025-03-26","2024-11-05"],t.s)
B.m=s(["text","hex","HEX","binary","octal","decimal","base64","base64-nopad","base64url","base64url-nopad","base32","base32-lower","base32-nopad","base32-hex","base32-crockford","base32-z","base36","base45","base58","base58-flickr","base58-ripple","base62","base85","z85","percent","percent-component","percent-form"],t.s)
B.df=s(["-h","--help","help"],t.s)
B.M=s([3614090360,3905402710,606105819,3250441966,4118548399,1200080426,2821735955,4249261313,1770035416,2336552879,4294925233,2304563134,1804603682,4254626195,2792965006,1236535329,4129170786,3225465664,643717713,3921069994,3593408605,38016083,3634488961,3889429448,568446438,3275163606,4107603335,1163531501,2850285829,4243563512,1735328473,2368359562,4294588738,2272392833,1839030562,4259657740,2763975236,1272893353,4139469664,3200236656,681279174,3936430074,3572445317,76029189,3654602809,3873151461,530742520,3299628645,4096336452,1126891415,2878612391,4237533241,1700485571,2399980690,4293915773,2240044497,1873313359,4264355552,2734768916,1309151649,4149444226,3174756917,718787259,3951481745],t.t)
B.di=s([4089235720,1779033703,2227873595,3144134277,4271175723,1013904242,1595750129,2773480762,2917565137,1359893119,725511199,2600822924,4215389547,528734635,327033209,1541459225],t.t)
B.az=s([1732584193,4023233417,2562383102,271733878,1985229328,4275878552,2309737967,19088743],t.t)
B.N=s([1732584193,4023233417,2562383102,271733878,3285377520],t.t)
B.dm=s([1,0,32898,0,32906,2147483648,2147516416,2147483648,32907,0,2147483649,0,2147516545,2147483648,32777,2147483648,138,0,136,0,2147516425,0,2147483658,0,2147516555,0,139,2147483648,32905,2147483648,32771,2147483648,32770,2147483648,128,2147483648,32778,0,2147483658,2147483648,2147516545,2147483648,32896,2147483648,2147483649,0,2147516424,2147483648],t.t)
B.dp=s([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,6,7,8,9,-1,-1,-1,-1,-1,-1,-1,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,-1,-1,-1,-1,-1,-1,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],t.t)
B.O=s([1667474886,2088535288,2004326894,2071694838,4075949567,1802223062,1869591006,3318043793,808472672,16843522,1734846926,724270422,4278065639,3621216949,2880169549,1987484396,3402253711,2189597983,3385409673,2105378810,4210693615,1499065266,1195886990,4042263547,2913856577,3570689971,2728590687,2947541573,2627518243,2762274643,1920112356,3233831835,3082273397,4261223649,2475929149,640051788,909531756,1061110142,4160160501,3435941763,875846760,2779116625,3857003729,4059105529,1903268834,3638064043,825316194,353713962,67374088,3351728789,589522246,3284360861,404236336,2526454071,84217610,2593830191,117901582,303183396,2155911963,3806477791,3958056653,656894286,2998062463,1970642922,151591698,2206440989,741110872,437923380,454765878,1852748508,1515908788,2694904667,1381168804,993742198,3604373943,3014905469,690584402,3823320797,791638366,2223281939,1398011302,3520161977,0,3991743681,538992704,4244381667,2981218425,1532751286,1785380564,3419096717,3200178535,960056178,1246420628,1280103576,1482221744,3486468741,3503319995,4025428677,2863326543,4227536621,1128514950,1296947098,859002214,2240123921,1162203018,4193849577,33687044,2139062782,1347481760,1010582648,2678045221,2829640523,1364325282,2745433693,1077985408,2408548869,2459086143,2644360225,943212656,4126475505,3166494563,3065430391,3671750063,555836226,269496352,4294908645,4092792573,3537006015,3452783745,202118168,320025894,3974901699,1600119230,2543297077,1145359496,387397934,3301201811,2812801621,2122220284,1027426170,1684319432,1566435258,421079858,1936954854,1616945344,2172753945,1330631070,3705438115,572679748,707427924,2425400123,2290647819,1179044492,4008585671,3099120491,336870440,3739122087,1583276732,185277718,3688593069,3772791771,842159716,976899700,168435220,1229577106,101059084,606366792,1549591736,3267517855,3553849021,2897014595,1650632388,2442242105,2509612081,3840161747,2038008818,3890688725,3368567691,926374254,1835907034,2374863873,3587531953,1313788572,2846482505,1819063512,1448540844,4109633523,3941213647,1701162954,2054852340,2930698567,134748176,3132806511,2021165296,623210314,774795868,471606328,2795958615,3031746419,3334885783,3907527627,3722280097,1953799400,522133822,1263263126,3183336545,2341176845,2324333839,1886425312,1044267644,3048588401,1718004428,1212733584,50529542,4143317495,235803164,1633788866,892690282,1465383342,3115962473,2256965911,3250673817,488449850,2661202215,3789633753,4177007595,2560144171,286339874,1768537042,3654906025,2391705863,2492770099,2610673197,505291324,2273808917,3924369609,3469625735,1431699370,673740880,3755965093,2358021891,2711746649,2307489801,218961690,3217021541,3873845719,1111672452,1751693520,1094828930,2576986153,757954394,252645662,2964376443,1414855848,3149649517,370555436],t.t)
B.ds=s([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,6,7,8,-1,-1,-1,-1,-1,-1,-1,34,35,36,37,38,39,40,41,-1,42,43,44,45,46,-1,47,48,49,50,51,52,53,54,55,56,57,-1,-1,-1,-1,-1,-1,9,10,11,12,13,14,15,16,17,18,19,-1,20,21,22,23,24,25,26,27,28,29,30,31,32,33,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],t.t)
B.z=s([1347548327,1400783205,3273267108,2520393566,3409685355,4045380933,2880240216,2471224067,1428173050,4138563181,2441661558,636813900,4233094615,3620022987,2149987652,2411029155,1239331162,1730525723,2554718734,3781033664,46346101,310463728,2743944855,3328955385,3875770207,2501218972,3955191162,3667219033,768917123,3545789473,692707433,1150208456,1786102409,2029293177,1805211710,3710368113,3065962831,401639597,1724457132,3028143674,409198410,2196052529,1620529459,1164071807,3769721975,2226875310,486441376,2499348523,1483753576,428819965,2274680428,3075636216,598438867,3799141122,1474502543,711349675,129166120,53458370,2592523643,2782082824,4063242375,2988687269,3120694122,1559041666,730517276,2460449204,4042459122,2706270690,3446004468,3573941694,533804130,2328143614,2637442643,2695033685,839224033,1973745387,957055980,2856345839,106852767,1371368976,4181598602,1033297158,2933734917,1179510461,3046200461,91341917,1862534868,4284502037,605657339,2547432937,3431546947,2003294622,3182487618,2282195339,954669403,3682191598,1201765386,3917234703,3388507166,0,2198438022,1211247597,2887651696,1315723890,4227665663,1443857720,507358933,657861945,1678381017,560487590,3516619604,975451694,2970356327,261314535,3535072918,2652609425,1333838021,2724322336,1767536459,370938394,182621114,3854606378,1128014560,487725847,185469197,2918353863,3106780840,3356761769,2237133081,1286567175,3152976349,4255350624,2683765030,3160175349,3309594171,878443390,1988838185,3704300486,1756818940,1673061617,3403100636,272786309,1075025698,545572369,2105887268,4174560061,296679730,1841768865,1260232239,4091327024,3960309330,3497509347,1814803222,2578018489,4195456072,575138148,3299409036,446754879,3629546796,4011996048,3347532110,3252238545,4270639778,915985419,3483825537,681933534,651868046,2755636671,3828103837,223377554,2607439820,1649704518,3270937875,3901806776,1580087799,4118987695,3198115200,2087309459,2842678573,3016697106,1003007129,2802849917,1860738147,2077965243,164439672,4100872472,32283319,2827177882,1709610350,2125135846,136428751,3874428392,3652904859,3460984630,3572145929,3593056380,2939266226,824852259,818324884,3224740454,930369212,2801566410,2967507152,355706840,1257309336,4148292826,243256656,790073846,2373340630,1296297904,1422699085,3756299780,3818836405,457992840,3099667487,2135319889,77422314,1560382517,1945798516,788204353,1521706781,1385356242,870912086,325965383,2358957921,2050466060,2388260884,2313884476,4006521127,901210569,3990953189,1014646705,1503449823,1062597235,2031621326,3212035895,3931371469,1533017514,350174575,2256028891,2177544179,1052338372,741876788,1606591296,1914052035,213705253,2334669897,1107234197,1899603969,3725069491,2631447780,2422494913,1635502980,1893020342,1950903388,1120974935],t.t)
B.du=s([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,6,7,8,-1,-1,-1,-1,-1,-1,-1,9,10,11,12,13,14,15,16,-1,17,18,19,20,21,-1,22,23,24,25,26,27,28,29,30,31,32,-1,-1,-1,-1,-1,-1,33,34,35,36,37,38,39,40,41,42,43,-1,44,45,46,47,48,49,50,51,52,53,54,55,56,57,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],t.t)
B.aA=s([0,2,4,5,7],t.t)
B.aC=s(["sha256"],t.s)
B.Z=s([3,7,11,19,3,7,11,19,3,7,11,19,3,7,11,19,3,5,9,13,3,5,9,13,3,5,9,13,3,5,9,13,3,9,11,15,3,9,11,15,3,9,11,15,3,9,11,15],t.t)
B.P=s([1,10,100,1000,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13,1e14,1e15],t.t)
B.dE=s([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,26,27,28,29,30,31,32,33,34,35,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],t.t)
B.cc=new A.dK(4,2,11)
B.dF=new A.dR(4,11,5,B.cc)
B.ca=new A.dK(2,3,10)
B.dG=new A.dR(2,10,4,B.ca)
B.cb=new A.dK(3,2,10)
B.dH=new A.dR(3,10,4,B.cb)
B.dN={"aes-gcm":0,"chacha20-poly1305":1,"xchacha20-poly1305":2}
B.aE=new A.az(B.dN,[12,12,24],A.bn("az<m,f>"))
B.dQ={algorithms:0}
B.dI=new A.az(B.dQ,[B.aC],t.J)
B.aH={}
B.aF=new A.az(B.aH,[],A.bn("az<m,m>"))
B.j=new A.az(B.aH,[],t.J)
B.dS={from:0,to:1}
B.dJ=new A.az(B.dS,["text","hex"],t.J)
B.dO={pkcs7:0,ansi:1,byte:2,zero:3,none:4}
B.bH=new A.ib()
B.bJ=new A.iu()
B.c3=new A.ja()
B.bR=new A.iL()
B.dK=new A.az(B.dO,[B.V,B.bH,B.bJ,B.c3,B.bR],A.bn("az<m,by>"))
B.dP={algorithm:0}
B.dL=new A.az(B.dP,["sha256"],t.J)
B.dV=new A.o("key","string","The secret key.",null,!0,null)
B.dW=new A.o("key","string","The key in hex: 16, 24 or 32 bytes (XTS: 32, 48 or 64).",null,!0,null)
B.d7=s(["argon2id","argon2i","argon2d"],t.s)
B.dX=new A.o("type","string","The Argon2 variant.",B.d7,!1,"argon2id")
B.e_=new A.o("p","integer","Parallelism.",null,!1,1)
B.e1=new A.o("memory","integer","Memory in KiB.",null,!1,19456)
B.de=s(["encrypt","decrypt"],t.s)
B.e2=new A.o("direction","string","Encrypt or decrypt.",B.de,!1,"encrypt")
B.e3=new A.o("input","string","The data to hash.",null,!0,null)
B.e4=new A.o("iterations","integer","Number of passes.",null,!1,2)
B.e5=new A.o("shakeBits","integer","Output length of SHAKE128 and SHAKE256 in bits (8 to 8192).",null,!1,null)
B.e7=new A.o("aad","string","Associated data, authenticated only.",null,!1,null)
B.cM=s(["ecb","cbc","ctr","cfb","cfb8","ofb","ccm","pcbc","ige","xts"],t.s)
B.e9=new A.o("mode","string","The block cipher mode.",B.cM,!1,"cbc")
B.d8=s(["blake2b","blake2s"],t.s)
B.ea=new A.o("variant","string","BLAKE2b or BLAKE2s.",B.d8,!1,"blake2b")
B.ec=new A.o("r","integer","Block size.",null,!1,8)
B.ed=new A.o("length","integer","Hash length in bytes.",null,!1,32)
B.dv=s(["pkcs7","ansi","byte","zero","none"],t.s)
B.ee=new A.o("padding","string","Padding for ECB, CBC, PCBC and IGE.",B.dv,!1,"pkcs7")
B.a_=new A.o("salt","string","The salt. Random 16 bytes when empty.",null,!1,null)
B.eg=new A.o("input","string","The data to convert.",null,!0,null)
B.ei=new A.o("iv","string","The IV, nonce (CCM) or tweak (XTS) in hex. Random when encrypting with none.",null,!1,null)
B.ek=new A.o("key","string","The secret key: 1 to 64 bytes for BLAKE2b, 1 to 32 for BLAKE2s.",null,!0,null)
B.A=new A.o("password","string","The password.",null,!0,null)
B.eo=new A.o("input","string","The data.",null,!0,null)
B.er=new A.o("iterations","integer","Number of iterations.",null,!1,6e5)
B.et=new A.o("nonce","string","The nonce in hex (12 bytes, 24 for XChaCha20). Random when empty. Never reuse a nonce with the same key.",null,!1,null)
B.aK=new A.o("message","string","The message to authenticate.",null,!0,null)
B.aL=new A.o("length","integer","Key length in bytes.",null,!1,32)
B.ev=new A.o("tagSize","integer","CCM tag size in bytes.",null,!1,16)
B.ew=new A.o("bits","integer","Output length in bits. Defaults to the largest (512 or 256).",null,!1,null)
B.ey=new A.o("from","string","How the input is written.",B.m,!1,"text")
B.eC=new A.o("parallelism","integer","Number of lanes.",null,!1,1)
B.eD=new A.o("key","string","The key in hex: 16, 24 or 32 bytes for AES-GCM, 32 otherwise.",null,!0,null)
B.eF=new A.o("to","string","The format to write.",B.m,!1,"hex")
B.cd=s(["aes-gcm","chacha20-poly1305","xchacha20-poly1305"],t.s)
B.aN=new A.o("algorithm","string","The cipher.",B.cd,!1,"aes-gcm")
B.eI=new A.o("plaintext","string","The data to encrypt.",null,!0,null)
B.eJ=new A.o("aad","string","Associated data (CCM only).",null,!1,null)
B.eM=new A.o("n","integer","CPU and memory cost, a power of two.",null,!1,16384)
B.ay=s([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,62,63,-1,52,53,54,55,56,57,58,59,60,61,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-1,-1,-1,-1,64,-1,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,-1,-1,-1,65,-1,-1,-1,-1,-1,-1],t.t)
B.fK=new A.dc(B.ay,!0,7)
B.fJ=new A.eu(!0,7)
B.eO=new A.d3(B.fK,B.fJ)
B.fL=new A.dc(B.ay,!1,7)
B.aR=new A.eu(!1,7)
B.eP=new A.d3(B.fL,B.aR)
B.dr=s([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,66,-1,-1,-1,-1,-1,67,68,69,70,-1,-1,62,63,-1,52,53,54,55,56,57,58,59,60,61,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-1,-1,-1,-1,64,-1,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,-1,-1,-1,65,-1,-1,-1,-1,-1,-1],t.t)
B.fM=new A.dc(B.dr,!1,7)
B.eQ=new A.d3(B.fM,B.aR)
B.fP=new A.ew(!1)
B.fN=new A.ev(!1)
B.aP=new A.e1(B.fP,B.fN)
B.fQ=new A.ew(!0)
B.fO=new A.ev(!0)
B.aQ=new A.e1(B.fQ,B.fO)
B.r=new A.kp(0,"secure")
B.dR={ecb:0,cbc:1,ctr:2,cfb8:3,cfb:4,ofb:5,ccm:6,pcbc:7,ige:8,xts:9}
B.eR=new A.dz(B.dR,10,A.bn("dz<m>"))
B.eS=new A.e5(32)
B.C=new A.cy(128)
B.Q=new A.cy(192)
B.eT=new A.cy(64)
B.eU=new A.ag("Pick at least one set of characters.")
B.eV=new A.ag("Pick ML-KEM-512, ML-KEM-768 or ML-KEM-1024.")
B.eW=new A.ag("Enter the nonce used to encrypt.")
B.eX=new A.ag("These bytes are not valid UTF-8 text. Pick hex or Base64 to see them.")
B.eY=new A.ag("The length must be a multiple of 8 bits.")
B.eZ=new A.ag("XTS needs at least 16 bytes of data.")
B.f_=new A.ag("The tag must be 16 bytes.")
B.f0=new A.ag("Arguments must be a JSON object.")
B.f1=new A.ag("Memory must be at least 8 KiB per lane.")
B.f2=new A.ag("The namespace must be dns, url, oid, x500 or a UUID.")
B.f3=new A.ag("N must be a power of two.")
B.f4=new A.ag("The CCM tag must be an even number of bytes, 4 to 16.")
B.f5=new A.ag("Enter a name to hash.")
B.f6=new A.ag("Unknown padding.")
B.f7=new A.ag("The SHAKE length must be a whole number of bytes (a multiple of 8 bits).")
B.a0=new A.ag("Authentication failed: the key, nonce, associated data, ciphertext or tag is wrong. Nothing was decrypted.")
B.f8=new A.ag("Enter the shared secret (Base32).")
B.da=s(["bytes","string"],t.s)
B.e0=new A.o("kind","string","Bytes or a string of characters.",B.da,!1,"bytes")
B.eK=new A.o("length","integer","Number of bytes or characters.",null,!1,32)
B.dU=new A.o("format","string","How random bytes are written.",B.m,!1,"hex")
B.eE=new A.o("lower","boolean","Strings: use a-z.",null,!1,!0)
B.eH=new A.o("upper","boolean","Strings: use A-Z.",null,!1,!0)
B.ex=new A.o("numeric","boolean","Strings: use 0-9.",null,!1,!0)
B.el=new A.o("symbols","boolean","Strings: use punctuation.",null,!1,!1)
B.cU=s([B.e0,B.eK,B.dU,B.eE,B.eH,B.ex,B.el],t.c)
B.f9=new A.aA("random","random","Random","Generate secure random bytes or strings","Generate secure random bytes or a random string.",B.cU,null,null,B.j,!1)
B.aI=new A.o("secret","string","The shared secret in Base32.",null,!0,null)
B.dx=s(["sha1","sha256","sha512"],t.s)
B.aJ=new A.o("algorithm","string","The hash function.",B.dx,!1,"sha1")
B.aM=new A.o("digits","integer","Code length, 6 to 8.",null,!1,6)
B.ej=new A.o("period","integer","Time step in seconds.",null,!1,30)
B.eu=new A.o("time","integer","Unix time in seconds to compute the code for. Defaults to now.",null,!1,null)
B.dC=s([B.aI,B.aJ,B.aM,B.ej,B.eu],t.c)
B.fa=new A.aA("totp","totp","TOTP","Time-based one-time password","Compute a time-based one-time password (RFC 6238) from a Base32 secret.",B.dC,null,null,B.j,!1)
B.ep=new A.o("level","integer","Security level: 512, 768 or 1024.",null,!1,768)
B.ck=s([B.ep],t.c)
B.fb=new A.aA("mlkem","mlkem","ML-KEM","Run an ML-KEM post-quantum key exchange","Run an ML-KEM (FIPS 203) key exchange: generate a key pair, encapsulate, decapsulate and compare the shared secrets.",B.ck,null,null,B.j,!1)
B.dZ=new A.o("encoded","string","The encoded hash, starting with $argon2.",null,!0,null)
B.cY=s([B.A,B.dZ],t.c)
B.fc=new A.aA("argon2-verify","argon2Verify","Argon2 verify","Check a password against an Argon2 hash","Check a password against an encoded Argon2 hash.",B.cY,"password",null,B.j,!0)
B.dT=new A.o("ciphertext","string","The ciphertext in hex.",null,!0,null)
B.eB=new A.o("tag","string","The 16-byte tag in hex.",null,!0,null)
B.en=new A.o("key","string","The key in hex.",null,!0,null)
B.em=new A.o("nonce","string","The nonce in hex.",null,!0,null)
B.dY=new A.o("aad","string","Associated data used to encrypt.",null,!1,null)
B.ez=new A.o("aadFormat","string","How the associated data is written.",B.m,!1,"text")
B.dA=s([B.dT,B.eB,B.en,B.em,B.aN,B.dY,B.ez],t.c)
B.fd=new A.aA("aead-decrypt","aeadDecrypt","Authenticated decryption","Decrypt and verify AES-GCM or (X)ChaCha20-Poly1305","Decrypt and verify AES-GCM, ChaCha20-Poly1305 or XChaCha20-Poly1305. Fails without output if anything was changed.",B.dA,"ciphertext",null,B.j,!0)
B.ef=new A.o("encoded","string","The bcrypt hash, starting with $2.",null,!0,null)
B.db=s([B.A,B.ef],t.c)
B.fe=new A.aA("bcrypt-verify","bcryptVerify","bcrypt verify","Check a password against a bcrypt hash","Check a password against a bcrypt hash.",B.db,"password",null,B.j,!0)
B.eN=new A.o("counter","integer","The first counter value.",null,!1,0)
B.eh=new A.o("count","integer","How many codes, 1 to 20.",null,!1,5)
B.cX=s([B.aI,B.eN,B.eh,B.aJ,B.aM],t.c)
B.ff=new A.aA("hotp","hotp","HOTP","Counter-based one-time passwords","Compute counter-based one-time passwords (RFC 4226) from a Base32 secret: the code at a counter and the next few.",B.cX,null,null,B.j,!0)
B.eL=new A.o("cost","integer","Cost factor, 4 to 16.",null,!1,10)
B.d4=s([B.A,B.eL],t.c)
B.fg=new A.aA("bcrypt-hash","bcryptHash","bcrypt hash","Hash a password with bcrypt","Hash a password with bcrypt and a random salt.",B.d4,"password",null,B.j,!1)
B.eq=new A.o("version","integer","UUID version.",null,!1,4)
B.eA=new A.o("count","integer","How many, 1 to 100.",null,!1,1)
B.eb=new A.o("namespace","string","Versions 3 and 5: dns, url, oid, x500 or a UUID.",null,!1,"dns")
B.eG=new A.o("name","string","Versions 3 and 5: the name to hash.",null,!1,null)
B.d2=s([B.eq,B.eA,B.eb,B.eG],t.c)
B.fh=new A.aA("uuid","uuid","UUID","Generate UUIDs, versions 1 to 7","Generate UUIDs (RFC 9562), versions 1, 3, 4, 5, 6 and 7.",B.d2,null,null,B.j,!1)
B.fi=A.bp("k_")
B.fj=A.bp("mg")
B.fk=A.bp("qd")
B.fl=A.bp("qe")
B.fm=A.bp("mi")
B.fn=A.bp("mj")
B.fo=A.bp("qh")
B.fp=A.bp("y")
B.fq=A.bp("mu")
B.fr=A.bp("kC")
B.fs=A.bp("qW")
B.ft=A.bp("hC")
B.fv=new A.hA(!1)
B.fu=new A.hz(B.fv)
B.fw=new A.hF(!1)
B.fz=new A.ij(2)
B.fA=new A.ik(2)
B.fB=new A.il(7)
B.fC=new A.im(7)
B.cx=s([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,68,-1,84,83,82,72,-1,75,76,70,65,-1,63,62,69,0,1,2,3,4,5,6,7,8,9,64,-1,73,66,74,71,81,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,77,-1,78,67,-1,-1,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,79,-1,80,-1,-1,-1,-1,-1,-1,-1],t.t)
B.fD=new A.ej(B.cx,!1,!0,7)
B.d6=s([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],t.t)
B.fE=new A.ej(B.d6,!0,!1,7)
B.dh=s([33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117],t.t)
B.fF=new A.ek(B.dh,!0,!1,7)
B.ce=s([48,49,50,51,52,53,54,55,56,57,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,46,45,58,43,61,94,33,47,42,63,38,60,62,40,41,91,93,123,125,64,37,36,35],t.t)
B.fG=new A.ek(B.ce,!1,!0,7)
B.fH=new A.io(3)
B.fI=new A.ip(3)
B.fR=new A.eK("Too many arguments. Quote text that has spaces.")})();(function staticFields(){$.la=null
$.b0=A.k([],t.G)
$.nR=null
$.nw=null
$.nv=null
$.p5=null
$.oX=null
$.p9=null
$.lS=null
$.lZ=null
$.mX=null
$.lk=A.k([],A.bn("K<q<y>?>"))
$.di=null
$.eQ=null
$.eR=null
$.mN=!1
$.J=B.k
$.o8=null
$.o9=null
$.oa=null
$.ob=null
$.mv=A.kV("_lastQuoRemDigits")
$.mw=A.kV("_lastQuoRemUsed")
$.el=A.kV("_lastRemUsed")
$.mx=A.kV("_lastRem_nsh")})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"uj","pf",()=>A.lU("_$dart_dartClosure"))
s($,"ui","n2",()=>A.lU("_$dart_dartClosure_dartJSInterop"))
s($,"uH","pt",()=>A.mq(0))
s($,"uP","py",()=>B.k.bj(B.k,A.bn("bc<~>()").a(new A.m1()),A.bn("bc<~>")))
s($,"uM","px",()=>A.k([new J.fK()],A.bn("K<e4>")))
s($,"uq","ph",()=>A.bT(A.kB({
toString:function(){return"$receiver$"}})))
s($,"ur","pi",()=>A.bT(A.kB({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"us","pj",()=>A.bT(A.kB(null)))
s($,"ut","pk",()=>A.bT(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"uw","pn",()=>A.bT(A.kB(void 0)))
s($,"ux","po",()=>A.bT(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"uv","pm",()=>A.bT(A.o3(null)))
s($,"uu","pl",()=>A.bT(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"uz","pq",()=>A.bT(A.o3(void 0)))
s($,"uy","pp",()=>A.bT(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"uA","n3",()=>A.qZ())
s($,"ul","eZ",()=>$.py())
s($,"uk","pg",()=>{var r=new A.Y(B.k,t.k)
r.ex(!1)
return r})
s($,"uK","pw",()=>A.mq(4096))
s($,"uI","pu",()=>new A.lt().$0())
s($,"uJ","pv",()=>new A.ls().$0())
s($,"uG","at",()=>A.iq(0))
s($,"uE","aL",()=>A.iq(1))
s($,"uF","mc",()=>A.iq(2))
s($,"uD","n4",()=>$.aL().ar(0))
s($,"uB","pr",()=>A.iq(1e4))
s($,"uC","ps",()=>A.mq(8))
s($,"uL","f_",()=>A.p7(B.fp))
s($,"un","ci",()=>{var r=new A.l9(new DataView(new ArrayBuffer(A.rJ(8))))
r.dF()
return r})
s($,"uO","dp",()=>A.C(["sha256",new A.B(B.W,"SHA-256"),"sha512",new A.B(B.al,"SHA-512"),"sha384",new A.B(B.bX,"SHA-384"),"sha224",new A.B(B.bW,"SHA-224"),"sha512-256",new A.B(B.c0,"SHA-512/256"),"sha512-224",new A.B(B.c_,"SHA-512/224"),"sha3-256",new A.B(B.X,"SHA3-256"),"sha3-512",new A.B(B.E,"SHA3-512"),"sha3-384",new A.B(B.bZ,"SHA3-384"),"sha3-224",new A.B(B.bY,"SHA3-224"),"shake128",new A.B(B.eS,"SHAKE128 (256 bits)"),"shake256",new A.B(B.eT,"SHAKE256 (512 bits)"),"keccak256",new A.B(B.bL,"Keccak-256"),"keccak512",new A.B(B.bN,"Keccak-512"),"keccak384",new A.B(B.bM,"Keccak-384"),"keccak224",new A.B(B.bK,"Keccak-224"),"blake2b512",new A.B(B.bn,"BLAKE2b-512"),"blake2b384",new A.B(B.bm,"BLAKE2b-384"),"blake2b256",new A.B(B.bl,"BLAKE2b-256"),"blake2b160",new A.B(B.bk,"BLAKE2b-160"),"blake2s256",new A.B(B.br,"BLAKE2s-256"),"blake2s224",new A.B(B.bq,"BLAKE2s-224"),"blake2s160",new A.B(B.bp,"BLAKE2s-160"),"blake2s128",new A.B(B.bo,"BLAKE2s-128"),"ripemd160",new A.B(B.bT,"RIPEMD-160"),"ripemd128",new A.B(B.bS,"RIPEMD-128"),"ripemd256",new A.B(B.bU,"RIPEMD-256"),"ripemd320",new A.B(B.bV,"RIPEMD-320"),"sm3",new A.B(B.c1,"SM3"),"sha1",new A.B(B.ak,"SHA-1"),"md5",new A.B(B.bQ,"MD5"),"md4",new A.B(B.bP,"MD4"),"md2",new A.B(B.bO,"MD2"),"crc16",new A.B(B.bs,"CRC-16"),"crc32",new A.B(B.bt,"CRC-32"),"crc64",new A.B(B.bu,"CRC-64"),"adler32",new A.B(B.bI,"Adler-32"),"xxh32",new A.B(B.bF,"XXH32"),"xxh64",new A.B(B.bG,"XXH64"),"xxh3",new A.B(B.bE,"XXH3-64"),"xxh128",new A.B(B.bD,"XXH3-128")],t.N,A.bn("+algo,name(D<w>,m)")))
s($,"uQ","jj",()=>{var r="input",q="inputFormat",p="the input",o=null,n="outputFormat",m="string",l="How the result is written.",k="hex",j="messageFormat",i="the message",h="keyFormat",g="algorithm",f="The hash function.",e="punycode",d="password",c="saltFormat",b="the salt",a="scrypt",a0="plaintextFormat",a1="aadFormat",a2="the associated data",a3=t.c
return A.k([A.bR(r,q,B.dI,"Compute message digests and checksums: SHA-2, SHA-3, SHAKE, Keccak, BLAKE2, RIPEMD, SM3, SHA-1, MD5, MD4, MD2, CRC, Adler-32 and xxHash.",!0,"hash","hash",A.k([B.e3,A.bm(q,p),A.d2("algorithms","array","Algorithms to run.",$.dp().gai().bw(0),B.aC),A.d2(n,m,l,B.m,k),B.e5],a3),"Hash data with SHA-2, SHA-3, BLAKE2, MD5, CRC and more","Hash"),A.bR("message",j,B.dL,"Compute an HMAC (RFC 2104) with a cryptographic hash.",!0,"hmac","hmac",A.k([B.aK,A.bm(j,i),B.dV,A.bm(h,"the key"),A.d2(g,m,f,A.oP(),"sha256"),A.d2(n,m,l,B.m,k)],a3),"HMAC with any cryptographic hash","HMAC"),A.bR("message",j,B.j,"Compute a keyed BLAKE2b or BLAKE2s MAC (RFC 7693).",!0,"blake2-mac","blake2mac",A.k([B.aK,A.bm(j,i),B.ek,A.bm(h,"the key"),B.ea,B.ew,A.d2(n,m,l,B.m,k)],a3),"Keyed BLAKE2b or BLAKE2s MAC","Keyed BLAKE2"),A.bR(r,"from",B.dJ,"Convert data between text, hex, binary, octal, decimal bytes, Base32, Base36, Base45, Base58, Base62, Base64, Base85, Z85 and percent (URL) encoding.",!0,"convert","convert",A.k([B.eg,B.ey,B.eF],a3),"Convert between text, hex, Base64, Base58 and other formats","Convert"),A.bR(r,o,B.j,"Encode or decode Punycode (RFC 3492), for one label or a whole internationalized domain name.",!0,e,e,B.d3,"Encode or decode Punycode and internationalized domains","Punycode"),A.bR(d,o,B.j,"Hash a password with Argon2 (RFC 9106) and return the encoded hash string.",!1,"argon2-hash","argon2Hash",A.k([B.A,B.dX,B.e1,B.e4,B.eC,B.ed,B.a_,A.bm(c,b)],a3),"Hash a password with Argon2","Argon2 hash"),B.fc,B.fg,B.fe,A.bR(d,o,B.j,"Derive a key from a password with scrypt (RFC 7914).",!1,a,a,A.k([B.A,B.a_,A.bm(c,b),B.eM,B.ec,B.e_,B.aL],a3),"Derive a key with scrypt",a),A.bR(d,o,B.j,"Derive a key from a password with PBKDF2-HMAC (RFC 8018).",!1,"pbkdf2","pbkdf2",A.k([B.A,B.a_,A.bm(c,b),A.d2(g,m,f,A.oP(),"sha256"),B.er,B.aL],a3),"Derive a key with PBKDF2","PBKDF2"),A.bR("plaintext",a0,B.j,"Encrypt with AES-GCM, ChaCha20-Poly1305 or XChaCha20-Poly1305. Returns hex ciphertext, tag and nonce.",!1,"aead-encrypt","aeadEncrypt",A.k([B.eI,A.bm(a0,"the plaintext"),B.eD,B.aN,B.et,B.e7,A.bm(a1,a2)],a3),"Encrypt with AES-GCM or (X)ChaCha20-Poly1305","Authenticated encryption"),B.fd,A.bR(r,q,B.j,"Encrypt or decrypt with AES in ECB, CBC, CTR, CFB, CFB8, OFB, CCM, PCBC, IGE or XTS mode. For AES-GCM use aead-encrypt.",!1,"aes","aes",A.k([B.eo,A.bm(q,p),B.dW,B.e9,B.e2,B.ei,B.ee,B.eJ,A.bm(a1,a2),B.ev,A.d2(n,m,l,B.m,k)],a3),"Encrypt or decrypt with AES in ten classic modes","AES"),B.fb,B.f9,B.fh,B.fa,B.ff],A.bn("K<aA>"))})})();(function nativeSupport(){!function(){var s=function(a){var m={}
m[a]=1
return Object.keys(hunkHelpers.convertToFastObject(m))[0]}
v.getIsolateTag=function(a){return s("___dart_"+a+v.isolateTag)}
var r="___dart_isolate_tags_"
var q=Object[r]||(Object[r]=Object.create(null))
var p="_ZxYxX"
for(var o=0;;o++){var n=s(p+"_"+o+"_")
if(!(n in q)){q[n]=1
v.isolateTag=n
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.cu,SharedArrayBuffer:A.cu,ArrayBufferView:A.dV,DataView:A.dT,Float32Array:A.h1,Float64Array:A.h2,Int16Array:A.h3,Int32Array:A.h4,Int8Array:A.h5,Uint16Array:A.dW,Uint32Array:A.dX,Uint8ClampedArray:A.dY,CanvasPixelArray:A.dY,Uint8Array:A.bL})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.av.$nativeSuperclassTag="ArrayBufferView"
A.eq.$nativeSuperclassTag="ArrayBufferView"
A.er.$nativeSuperclassTag="ArrayBufferView"
A.dU.$nativeSuperclassTag="ArrayBufferView"
A.es.$nativeSuperclassTag="ArrayBufferView"
A.et.$nativeSuperclassTag="ArrayBufferView"
A.aX.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$1$1=function(a){return this(a)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.m_
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()