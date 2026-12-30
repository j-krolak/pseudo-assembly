import{k as Ue,S as He,H as We,t as X,s as Ze,V as Ke,E as v,D as q,R as Ve,W as Ye,F as Re,c as Se,I as P,a as $e,C as Y,b as ze,d as je,e as Xe,f as qe,v as Le,g as Qe,i as et,h as te,P as ne}from"./theme-DXvsdOKO.js";/* empty css              */const F=[{name:"sum vector",code:`# sum all elements of VECTOR
VECTOR DC 20*INTEGER(2)
VECTOR_LEN DC INTEGER(20)

ONE DC INTEGER(1)
ZERO DC INTEGER(0)
WORD_SIZE DC INTEGER(4)

SUM DC INTEGER(0)

# R0=ptr, R1=index, R2=sum
LA 0, VECTOR
SR 1, 1
SR 2, 2

START A 2, 0(0)
A 0, WORD_SIZE
A 1, ONE
C 1, VECTOR_LEN
JZ END
J START

END ST 2,SUM
    `},{name:"gcd",code:`# gcd(A, B) via subtraction
# RES holds the result
A DC INTEGER(7)
B DC INTEGER(3)
RES DS INTEGER

L 0, A
L 1, B

START CR 0, 1
JZ END
JN LESS

SR 0, 1
J START

LESS SR 1, 0
J START

END ST 0, RES
`},{name:"palindrom",code:`# is PA a palindrome? RES=1 if so
ONE DC INTEGER(1)
FOUR DC INTEGER(4)

N DC INTEGER(3)

PA DC INTEGER(3)
DC INTEGER(4)
DC INTEGER(3)

RES DC INTEGER(1)

# R1=left ptr, R3=right ptr
LA 1, PA
L 3, N
S 3, ONE
M 3, FOUR
AR 3, 1

START CR 3, 1
JN END
JZ END

L 4, 0(1)
L 5, 0(3)
A 1, FOUR
S 3, FOUR
CR 4, 5
JZ START

SR 8,8
ST 8, RES

END SR 1,1
    `},{name:"bubble sort",code:`# bubble sort P (N elements) ascending
JEDEN DC INTEGER(1)
CZTERY DC INTEGER(4)

N DC INTEGER(3)

P DC INTEGER(12)
DC INTEGER(-4)
DC INTEGER(8)

# R7=P ptr, R1=inner idx, R2=pass limit
LA 7, P

L 1, JEDEN
L 2, N

START LR 3, 1
S 3, JEDEN
M 3, CZTERY
AR 3, 7

LR 4, 3
A 4,  CZTERY
L 5, 0(3)

L 6, 0(4)
CR 5, 6
JN KROK
ST 6, 0(3)
ST 5, 0(4)

KROK A 1, JEDEN
CR 1, 2
JN START
S 2, JEDEN
L 1, JEDEN
C 2, JEDEN
JP START 
    `},{name:"merge sort join",code:`# merge sorted arrays A, B into C
M DC INTEGER(2)
A DC INTEGER(1)
DC INTEGER(2)

N DC INTEGER(2)
B DC INTEGER(1)
DC INTEGER(2)

C DS 4*INTEGER
JEDEN DC INTEGER(1)

L 1, JEDEN
LR 2, 1

# R3=C ptr, R4=A ptr, R5=B ptr
LA 3, C
LA 4, A
LA 5, B
LR 8, 1
AR 8, 8
AR 8, 8

WARUNEK C 1, M
JP UZUPELNIJ_B 
C 2, N
JP UZUPELNIJ_A
L 6, 0(4)
L 7, 0(5)

CR 6, 7
JP WPP
ST 6, 0(3)
A 1, JEDEN
AR 4, 8
AR 3, 8
J WARUNEK

WPP ST 7, 0(3)
A 2, JEDEN
AR 5, 8
AR 3, 8


J WARUNEK

UZUPELNIJ_B C 2, N
JP KONIEC
L 7, 0(5)
ST 7, 0(3)
AR 3, 8
AR 5, 8
A 2, JEDEN
J UZUPELNIJ_B

UZUPELNIJ_A  C 1, M
JP KONIEC
L 6, 0(4)
ST 6, 0(3)
AR 4, 8
AR 3, 8
A 1, JEDEN
J UZUPELNIJ_A


KONIEC SR 1, 1

  `},{name:"fibonacci",code:`# first N fibonacci numbers, into FIB
N DC INTEGER(10)
FOUR DC INTEGER(4)
ONE DC INTEGER(1)

FIB DS 10*INTEGER

# R7=ptr, R1=prev, R2=curr, R3=count
LA 7, FIB
SR 1, 1
L 2, ONE
ST 1, 0(7)
A 7, FOUR
ST 2, 0(7)
A 7, FOUR
L 3, ONE
A 3, ONE

START C 3, N
JZ END
LR 4, 1
AR 4, 2
ST 4, 0(7)
A 7, FOUR
LR 1, 2
LR 2, 4
A 3, ONE
J START

END SR 0, 0
`},{name:"find max",code:`# max element of ARR, into MAX
ARR DC INTEGER(3)
DC INTEGER(7)
DC INTEGER(2)
DC INTEGER(9)
DC INTEGER(4)

N DC INTEGER(5)
FOUR DC INTEGER(4)
ONE DC INTEGER(1)

MAX DS INTEGER

# R7=ptr, R1=count, R2=current max
LA 7, ARR
L 2, 0(7)
L 1, ONE

START C 1, N
JZ END
A 7, FOUR
L 3, 0(7)
CR 3, 2
JN SKIP
LR 2, 3

SKIP A 1, ONE
J START

END ST 2, MAX
`},{name:"is prime",code:`# is NUM prime? RES=1 if so, else 0
NUM DC INTEGER(29)
ONE DC INTEGER(1)
TWO DC INTEGER(2)

RES DC INTEGER(0)

# R0=zero, R1=divisor, R2=NUM, R3/R4=scratch
SR 0, 0
L 2, NUM
L 1, TWO

START CR 1, 2
JZ ISPRIME

LR 3, 2
DR 3, 1
MR 3, 1
LR 4, 2
SR 4, 3
CR 4, 0
JZ NOTPRIME

A 1, ONE
J START

ISPRIME L 4, ONE
ST 4, RES
J END

NOTPRIME ST 0, RES

END SR 0, 0
`},{name:"digit sum",code:`# sum of decimal digits of NUM, into SUM
NUM DC INTEGER(4938)
TEN DC INTEGER(10)

SUM DC INTEGER(0)

# R0=zero, R1=num, R2=sum, R3=quotient, R4/R5=scratch
SR 0, 0
SR 2, 2
L 1, NUM

START CR 1, 0
JZ END

LR 3, 1
D 3, TEN
LR 4, 3
M 4, TEN
LR 5, 1
SR 5, 4
AR 2, 5
LR 1, 3

J START

END ST 2, SUM
`},{name:"matrix transpose",code:`# transpose MAT (ROWS x COLS) into MAT_T
MAT DC INTEGER(1)
DC INTEGER(2)
DC INTEGER(3)
DC INTEGER(4)
DC INTEGER(5)
DC INTEGER(6)

MAT_T DS 6*INTEGER

ROWS DC INTEGER(2)
COLS DC INTEGER(3)
FOUR DC INTEGER(4)
ONE DC INTEGER(1)

# R6=&MAT, R7=&MAT_T, R1=row, R2=col
LA 6, MAT
LA 7, MAT_T
SR 1, 1

ROW SR 2, 2

COL C 2, COLS
JZ ENDCOL

# src addr = MAT + (row*COLS + col)*4
LR 3, 1
M 3, COLS
AR 3, 2
M 3, FOUR
LR 8, 6
AR 8, 3
L 5, 0(8)

# dst addr = MAT_T + (col*ROWS + row)*4
LR 4, 2
M 4, ROWS
AR 4, 1
M 4, FOUR
LR 9, 7
AR 9, 4
ST 5, 0(9)

A 2, ONE
J COL

ENDCOL A 1, ONE
C 1, ROWS
JZ END
J ROW

END SR 0, 0
`},{name:"copy-and-modify self-mod (non-strict-safe)",code:`# copy ORIGA/ORIGB's bytes, patch the copy
# (AR -> SR), run it. Originals stay untouched
ONE DC INTEGER(1)
FIVE DC INTEGER(5)
PATCH DC INTEGER(33554432)
BASELINE DS INTEGER
MODIFIED DS INTEGER
COPY DS INTEGER

# re-entry: r9=0 first time, r9=1 after copy
START SR 8, 8
CR 9, 8
JZ FIRSTTIME
J FINALIZE

FIRSTTIME L 1, FIVE
L 2, ONE
J ORIGA

# save baseline, then build the patched COPY
BACK1 LR 6, 1
LA 3, ORIGA
L 4, 0(3)
ST 4, COPY
L 5, COPY
A 5, PATCH
ST 5, COPY

L 1, FIVE
LR 9, 2
J COPY

# copy ran - report both results
FINALIZE LR 7, 1
ST 6, BASELINE
ST 7, MODIFIED
J DONE

ORIGA AR 1, 2
ORIGB SR 1, 2
J BACK1

DONE SR 0, 0
`}],oe=e=>{e.classList.remove("open"),e.querySelector(".dropdown-toggle")?.setAttribute("aria-expanded","false")},ie=e=>{document.querySelectorAll(".dropdown.open").forEach(t=>{t!==e&&oe(t)})},$=(e,t,a,o,n)=>{const s=document.createElement("div");s.className="dropdown-sizer",s.setAttribute("aria-hidden","true");const i=(m,T)=>{const l=document.createElement("div");l.className="dropdown-sizer-row";const u=document.createElement("span");if(u.textContent=m,l.appendChild(u),T){const h=document.createElement("span");h.textContent="×",l.appendChild(h)}s.appendChild(l)},c=document.createElement("button");c.type="button",c.className="dropdown-toggle",c.setAttribute("aria-haspopup","listbox"),c.setAttribute("aria-expanded","false");const E=document.createElement("div");E.className="dropdown-menu",E.setAttribute("role","listbox");let r=a;const d=m=>{c.textContent=m,c.title=m},N=t.map(m=>{const T=!!(m.deletable&&n?.onDelete);i(m.label,T);const l=document.createElement("div");l.className="dropdown-item",l.setAttribute("role","option"),l.title=m.label;const u=document.createElement("span");if(u.className="dropdown-item-label",u.textContent=m.label,l.appendChild(u),l.addEventListener("click",()=>{r=m.value,d(m.label),I(),oe(e),o(r)}),T){const h=document.createElement("span");h.className="dropdown-item-delete",h.textContent="×",h.title=`delete "${m.label}"`,h.addEventListener("click",M=>{M.stopPropagation(),n.onDelete(m.value)}),l.appendChild(h)}return{value:m.value,element:l}});let p=null;if(n?.addItem){i(n.addItem.label,!1);const m=document.createElement("div");m.className="dropdown-item dropdown-item-add",m.title=n.addItem.label;const T=document.createElement("span");T.className="dropdown-item-label",T.textContent=n.addItem.label,m.appendChild(T),m.addEventListener("click",l=>{l.stopPropagation(),oe(e),n.addItem.onClick()}),p=m}const I=()=>{E.replaceChildren(...N.filter(m=>m.value!==r).map(m=>m.element),...p?[p]:[])};d(t.find(m=>m.value===r)?.label??r),c.addEventListener("click",m=>{m.stopPropagation();const T=!e.classList.contains("open");ie(e),e.classList.toggle("open",T),c.setAttribute("aria-expanded",String(T))}),e.classList.remove("open"),e.replaceChildren(s,c,E),I()};document.addEventListener("click",()=>{ie()});document.addEventListener("keydown",e=>{e.key==="Escape"&&ie()});const se=new Set(Ue);function de(e){const t=e.match(/^\s*/)?.[0].length??0,a=e.slice(t);if(a.startsWith("#")||a.length===0)return null;const o=a.match(/^[^\s,]+/);if(!o)return null;const n=o[0],s=a.slice(n.length).match(/^[ \t]+([^\s,]+)/)?.[1],i=(!se.has(n)||s!==void 0&&se.has(s))&&a[n.length]!==","&&!/^-?\d+$/.test(n);return{leading:t,word:n,looksLikeLabel:i}}const tt=He.define({startState(){return{wordIndex:0,instructionWordIndex:null}},token(e,t){if(e.sol()){t.wordIndex=0;const a=de(e.string);t.instructionWordIndex=a===null?null:a.looksLikeLabel?1:0}if(e.eatSpace())return null;if(e.match("#"))return e.skipToEnd(),"comment";if(e.match(/^-?\d+/))return"number";if(e.match(","))return"punctuation";if(e.match("*"))return"operator";if(e.match(/^[()]/))return"bracket";if(e.match(/^[A-Za-z_][A-Za-z0-9_]*/)){const a=e.current(),o=t.wordIndex;return t.wordIndex+=1,a==="INTEGER"?"typeName":o===t.instructionWordIndex&&se.has(a)?"keyword":"labelName"}return e.next(),null}}),nt=We.define([{tag:X.keyword,color:"#44aa00ff",fontWeight:"bold"},{tag:X.typeName,color:"#00d8ff"},{tag:X.comment,color:"#666"}]),ot=Ze(nt);class ge extends Ye{width;constructor(t){super(),this.width=t}eq(t){return t.width===this.width}toDOM(){const t=document.createElement("span");return t.style.display="inline-block",t.style.width=`${this.width}ch`,t.style.borderRight="1px solid #2E2E2E",t}get estimatedHeight(){return-1}}function pe(e){const t=e.state.doc,a=new Ve,o=[];let n=0;for(let s=1;s<=t.lines;s++){const i=t.line(s),c=i.text,E=de(c);if(E===null){if(c.trimStart().startsWith("#"))continue;const p=c.match(/^\s*/)?.[0].length??0;o.push({hasLabel:!1,gapFrom:i.from,gapTo:i.from+p});continue}const{leading:r,word:d,looksLikeLabel:N}=E;if(!N)o.push({hasLabel:!1,gapFrom:i.from,gapTo:i.from+r});else{const p=i.from+r+d.length,I=c.slice(r+d.length).match(/^[ \t]*/)?.[0].length??0;n=Math.max(n,d.length),o.push({hasLabel:!0,gapFrom:p,gapTo:p+I,labelLen:d.length})}}if(n===0)return q.none;for(const s of o){const i=s.hasLabel?n-s.labelLen+1:n+1;i!==0&&(s.gapFrom===s.gapTo?a.add(s.gapFrom,s.gapFrom,q.widget({widget:new ge(i),side:1})):a.add(s.gapFrom,s.gapTo,q.replace({widget:new ge(i)})))}return a.finish()}const st=Ke.fromClass(class{decorations;constructor(e){this.decorations=pe(e)}update(e){e.docChanged&&(this.decorations=pe(e.view))}},{decorations:e=>e.decorations}),at=v.inputHandler.of((e,t,a,o)=>{if(t!==a||!o||/\s/.test(o))return!1;const n=e.state.doc.lineAt(t),s=de(n.text);return!s||s.looksLikeLabel||n.from+s.leading!==t?!1:(e.dispatch({changes:{from:t,to:a,insert:o+" "},selection:{anchor:t+o.length},userEvent:"input.type"}),!0)}),rt=[st,at],lt="panelCollapsed:",ct=(e,t)=>{const a=document.getElementById(e),o=[],n=()=>{if(!a)return;const s=o.some(i=>!i.classList.contains("hidden"));a.classList.toggle("hidden",!s)};for(const{panelId:s,hideButtonId:i,showButtonId:c}of t){const E=document.getElementById(s),r=document.getElementById(i),d=document.getElementById(c);if(!E||!r||!d)continue;o.push(d);const N=lt+s,p=I=>{E.classList.toggle("hidden",I),d.classList.toggle("hidden",!I),localStorage.setItem(N,String(I)),n()};p(localStorage.getItem(N)==="true"),r.addEventListener("click",()=>p(!0)),d.addEventListener("click",()=>p(!1))}n()},be="customFiles",he="currentFile",U={kind:"example",index:0},H=e=>e.kind==="example"?`example:${e.index}`:`custom:${e.name}`,Q=e=>{if(e.startsWith("example:")){const t=Number(e.slice(8));return Number.isInteger(t)?{kind:"example",index:t}:null}return e.startsWith("custom:")?{kind:"custom",name:e.slice(7)}:null},it=()=>{try{return JSON.parse(localStorage.getItem(be)??"{}")}catch{return{}}},ee=e=>{localStorage.setItem(be,JSON.stringify(e))},dt=({dropdownEl:e,getCode:t,setCode:a})=>{const o=it();let n=(()=>{const E=localStorage.getItem(he),r=E?Q(E):null;return!r||r.kind==="custom"&&!(r.name in o)||r.kind==="example"&&!F[r.index]?U:r})();const s=E=>{n=E,localStorage.setItem(he,H(E))},i=E=>{n.kind==="custom"&&(o[n.name]=E,ee(o))},c=()=>{if(!e)return;const E=[...F.map(({name:r},d)=>({value:H({kind:"example",index:d}),label:r})),...Object.keys(o).sort().map(r=>({value:H({kind:"custom",name:r}),label:r,deletable:!0}))];$(e,E,H(n),r=>{const d=Q(r);if(!d)return;const N=d.kind==="example"?F[d.index]?.code:o[d.name];N!==void 0&&(s(d),a(N))},{onDelete:r=>{const d=Q(r);!d||d.kind!=="custom"||confirm(`delete "${d.name}"?`)&&(delete o[d.name],ee(o),n.kind==="custom"&&n.name===d.name&&(s(U),a(F[0].code)),c())},addItem:{label:"+ add file",onClick:()=>{const r=prompt("file name:")?.trim();if(r){if(r in o){alert(`a file named "${r}" already exists.`);return}o[r]=t(),ee(o),s({kind:"custom",name:r}),c()}}}})};return c(),{saveCurrentCode:i}},mt=(e,t,a)=>{const o=document.createElement("div");o.className="register flex justify-between gap-4";const n=document.createElement("div");n.innerHTML='<span class="register-name">PC</span>';const s=a==="hex"?8:32,i=t?(a==="hex"?"0x":"0b")+e.toString(a==="hex"?16:2).padStart(s,"0"):(a==="hex"?"0x":"0b")+"~".repeat(s),c=document.createElement("div");return c.textContent=i,o.append(n,c),[o]},Et=e=>{const t=e>>Re.ZF&1,a=e>>Re.SF&1,o=document.createElement("div");o.className="register flex justify-between gap-4";const n=document.createElement("div");n.innerHTML='<span class="register-name">EFLAGS</span>';const s=document.createElement("div");return s.innerHTML=`<span class="register-name">ZF</span> ${t}  <span class="register-name">SF</span> ${a}`,o.append(n,s),[o]},ut=(e,t)=>{const a=[];return e.registers.forEach((o,n)=>{const s=document.createElement("div"),i=document.createElement("div");s.className="register";const c="R"+n.toString();i.innerHTML=`<span class="register-name">${c}</span>`+(n<10?"&nbsp;":"");const E=t==="hex"?"0x"+(o>>>0).toString(16).padStart(8,"0"):"0b"+(o>>>0).toString(2).padStart(32,"0"),r=t==="hex"?" 0x":" 0b",d=t==="hex"?11:35;i.innerHTML+=e.isRegisterInitialized[n]?" "+E+" "+o.toString():r.padEnd(d,"~"),s.appendChild(i),a.push(s)}),a},Rt=(e,t,a)=>{e?.replaceChildren(...mt(t.currentMemoryAddress,t.hasStarted,a),...Et(t.eflags),...ut(t,a))},Ne=(e,t,a,o)=>{const n=document.createElement("div");n.className="byte-record",o&&n.appendChild(document.createElement("div"));const s=document.createElement("div");s.className=`memory-section-label ${a}`,s.textContent=t,n.appendChild(s);for(let i=0;i<4;i+=1)n.appendChild(document.createElement("div"));n.appendChild(document.createElement("div")),e.push(n)},gt=(e,t,a)=>{if(!e)return;const{format:o,view:n,executingLineByLine:s,selectedByteRange:i}=a,c=t.bytes,E=[],r=o==="hex"?2:8,d=n!=="raw",N=n==="sections-labels";e.style.gridTemplateColumns=(N?"12ch ":"")+`7ch repeat(4, ${r}ch) auto`;const p=c.findIndex(l=>l.type!=="DATA"&&l.type!=="DATA_HIDDEN"),I=d&&c.length>0&&p!==0,m=d&&p!==-1;if(c.length>0){const l=document.createElement("div");if(l.className="byte-record",N){const S=document.createElement("div");S.className="memory-header-cell",l.appendChild(S)}const u=document.createElement("div");u.className="memory-header-cell",u.textContent="address",l.appendChild(u);for(let S=0;S<4;S+=1){const f=document.createElement("div");f.className="memory-header-cell",l.appendChild(f)}const h=document.createElement("div");h.className="memory-header-cell",h.textContent="value",l.appendChild(h),E.push(l);const M=document.createElement("div");M.className="memory-header-rule",E.push(M)}I&&Ne(E,".data","section-data",N);const T=l=>t.labels.find(u=>u.address>=l&&u.address<l+4)?.label??"";for(let l=0;l<c.length;l+=4){m&&l===p&&Ne(E,".text","section-text",N);const u=document.createElement("div");if(u.className="byte-record",N){const f=document.createElement("div");f.className="memory-label",f.textContent=T(l),u.appendChild(f)}const h=document.createElement("div");h.className="memory-address",h.textContent=`0x${l.toString(16).padStart(4,"0")}:`,u.appendChild(h);for(let f=l;f<l+4;f+=1){const C=document.createElement("div");if(f>=c.length){C.innerHTML="&nbsp;".repeat(r),u.appendChild(C);continue}const L=[];s&&f>=t.currentMemoryAddress&&f<t.currentMemoryAddress+t.statements[t.currentLine].byteSize&&t.statements[t.currentLine].byteSize>0&&L.push("current-memory"),i&&f>=i.from&&f<i.to&&L.push("selected-memory");const z=c[f],j=o==="hex"?z.val.toString(16).padStart(2,"0"):z.val.toString(2).padStart(8,"0");switch(z.type){case"DATA":L.push("byte-data"),C.textContent=j;break;case"INSTRUCTION_OPCODE":L.push("byte-instruction-opcode"),C.textContent=j;break;case"INSTRUCTION_OPERAND":L.push("byte-instruction-operand"),C.textContent=j;break;case"INSTRUCTION_UNUSED":L.push("byte-instruction-unused"),C.textContent="x".repeat(r);break;case"DATA_HIDDEN":L.push("byte-data-hidden"),C.textContent="~".repeat(r);break;case"UNKNOWN":L.push("byte-unknown"),C.textContent="x".repeat(r);break}C.className=L.join(" "),u.appendChild(C)}const M=c[l].type==="DATA"?t.bytesToNumber([c[l],c[l+1],c[l+2],c[l+3]]):"",S=document.createElement("div");S.textContent=M.toString(),S.className="rep-data",u.appendChild(S),E.push(u)}e.replaceChildren(...E)},me="code",Ae="vimMode",ye="syntaxHighlight",De="labelAlign",xe="memoryView",ve="strictMode",O=document.getElementById("run-btn"),x=document.getElementById("next-btn"),B=document.getElementById("stop-btn"),A=document.getElementById("play-btn"),pt=document.getElementById("registers"),ht=document.getElementById("memory"),Nt=document.getElementById("code"),G=document.getElementById("errors"),ft=document.getElementById("examples-select"),fe=document.getElementById("registers-format"),Te=document.getElementById("memory-format"),Ie=document.getElementById("memory-view"),Tt=document.getElementById("vim-mode-toggle"),It=document.getElementById("syntax-highlight-toggle"),Ct=document.getElementById("label-align-toggle"),W=document.getElementById("strict-mode-toggle");let ae="bin",re="bin";const St=["raw","sections","sections-labels"],Ce=localStorage.getItem(xe);let Z=St.includes(Ce)?Ce:"sections-labels",w=!1,k=!1,le=null,D=null,b=localStorage.getItem(ve)!=="false";W&&(W.checked=b,W.addEventListener("change",()=>{b=W.checked,localStorage.setItem(ve,String(b)),b||alert("Non-strict mode is for advanced users - just for fun, to explore more complex/unsafe memory tricks. It does not hold on exams.")}));const Ee=new Y,Oe=new Y,we=new Y,Me=new Y,Ge=localStorage.getItem(Ae)==="true",ke=localStorage.getItem(ye)!=="false",Be=localStorage.getItem(De)!=="false",Fe=[tt,ot],Je=[rt],K=Se("rgba(37, 99, 235, 0.35)"),_=Se("rgba(170, 34, 34, 0.35)"),ce=(e,t)=>{t.line!==void 0&&_.highlight(e,t.line)},Pe=e=>{x.innerHTML=`${e} <span class="text-gray-500 group-hover:text-black">f10</span>`},V=e=>{O&&(O.innerHTML=`${e} <span class="text-gray-500 group-hover:text-black">f5</span>`,O.title=`${e} (F5)`)},Lt=v.scrollMargins.of(()=>{const e=document.getElementById("editor-toolbar"),t=document.getElementById("editor-bottom-bar");return{top:e?.getBoundingClientRect().height,bottom:t?.getBoundingClientRect().height}});let _e=null;const bt=v.updateListener.of(e=>{if(e.docChanged){const t=e.state.doc.toString();localStorage.setItem(me,t),_e?.saveCurrentCode(t)}}),At=v.updateListener.of(e=>{if(!e.docChanged&&!e.selectionSet)return;if(e.docChanged&&!w){try{const o=new P(e.state.doc.toString(),b);o.preprocess(),g=o}catch{}k&&(k=!1,V("run"))}const{from:t,to:a}=e.state.selection.main;if(t===a)le=null;else{const o=e.state.doc.lineAt(t).number-1,n=e.state.doc.lineAt(a).number-1;le={from:g.getLineAddress(o),to:g.getLineAddress(n+1)}}y()}),yt=localStorage.getItem(me)||F[0].code,Dt=$e.create({doc:yt,extensions:[Oe.of(Ge?Le:[]),we.of(ke?Fe:[]),Me.of(Be?Je:[]),ze.of([...Qe,et]),je,Ee.of([v.editable.of(!w)]),Xe,K.field,_.field,qe,bt,At,Lt]}),R=new v({state:Dt,parent:Nt}),xt=e=>{localStorage.setItem(me,e),R.dispatch({changes:{from:0,to:R.state.doc.length,insert:e}})},ue=(e,t,a,o,n)=>{e&&(e.checked=a,e.addEventListener("change",()=>{const s=e.checked;localStorage.setItem(t,String(s)),R.dispatch({effects:o.reconfigure(s?n:[])})}))};ue(Tt,Ae,Ge,Oe,Le);ue(It,ye,ke,we,Fe);ue(Ct,De,Be,Me,Je);ct("panel-sidebar",[{panelId:"registers-panel",hideButtonId:"registers-collapse-btn",showButtonId:"show-registers-btn"},{panelId:"code-editor",hideButtonId:"code-collapse-btn",showButtonId:"show-code-btn"},{panelId:"memory-panel",hideButtonId:"memory-collapse-btn",showButtonId:"show-memory-btn"}]);let g=new P(R.state.doc.toString(),b);try{g.preprocess()}catch{}const y=()=>{Rt(pt,g,ae),gt(ht,g,{format:re,view:Z,executingLineByLine:w,selectedByteRange:le})},vt=()=>{D!==null&&(clearInterval(D),D=null),A&&(A.textContent="play"),B?.classList.remove("hidden"),x.classList.remove("hidden")},Ot=()=>{A&&(A.textContent="stop"),B?.classList.add("hidden"),x.classList.add("hidden"),D=setInterval(()=>x.click(),500)};A?.addEventListener("click",()=>{D!==null?vt():Ot()});const J=()=>{g.currentLine=0,w=!1,R.dispatch({effects:Ee.reconfigure([v.editable.of(!0)])}),K.clear(R),Pe("run line by line"),x.classList.remove("hidden"),B?.classList.add("hidden"),O?.classList.remove("hidden"),A?.classList.add("hidden"),D!==null&&(clearInterval(D),D=null),A&&(A.textContent="play"),k=!1,V("run")};x?.addEventListener("click",()=>{if(G.textContent="",_.clear(R),!w){try{const e=R.state.doc.toString();g=new P(e,b),g.preprocess(),K.highlight(R,g.currentLine+1),w=!0,R.dispatch({effects:Ee.reconfigure([v.editable.of(!1)])}),Pe("next line"),B?.classList.remove("hidden"),O?.classList.add("hidden"),A?.classList.remove("hidden"),y()}catch(e){e instanceof te||e instanceof ne?(G.textContent=e.message,ce(R,e)):console.error(e),J()}return}try{g.interpretNextLine(),K.highlight(R,g.currentLine+1),y()}catch(e){e instanceof te||e instanceof ne?(G.textContent=e.message,ce(R,e)):console.error(e),J()}g.isAtEnd()&&J()});O?.addEventListener("click",()=>{if(w){x.click();return}G.textContent="",_.clear(R);const e=R.state.doc.toString();if(k){k=!1,V("run"),g=new P(e,b);try{g.preprocess()}catch{}y();return}J(),g=new P(e,b);try{g.interpret(),k=!0,V("reset"),y()}catch(t){t instanceof te||t instanceof ne?(G.textContent=t.message,ce(R,t)):console.error(t)}});B?.addEventListener("click",()=>{G.textContent="",_.clear(R),J()});window.addEventListener("keydown",e=>{e.key==="F5"&&e.shiftKey?(e.preventDefault(),B?.click()):e.key==="F5"?(e.preventDefault(),O?.click()):e.key==="F10"&&(e.preventDefault(),x?.click())});fe&&$(fe,[{value:"bin",label:"binary"},{value:"hex",label:"hex"}],ae,e=>{ae=e,y()});Te&&$(Te,[{value:"bin",label:"binary"},{value:"hex",label:"hex"}],re,e=>{re=e,y()});Ie&&$(Ie,[{value:"raw",label:"raw"},{value:"sections",label:"sections"},{value:"sections-labels",label:"sections + labels"}],Z,e=>{Z=e,localStorage.setItem(xe,Z),y()});_e=dt({dropdownEl:ft,getCode:()=>R.state.doc.toString(),setCode:xt});y();
