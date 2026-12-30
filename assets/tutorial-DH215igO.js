import{E as d,C as l,a as E,b as u,d as p,e as m,f as S,v as n,g as h,i as T,I as N,P as L,h as R}from"./theme-DXvsdOKO.js";/* empty css              */const c=[{id:1,expectedCode:/NUMBER\s+DC\s+INTEGER\s*\(\s*42\s*\)/i,expectedValues:[{labelName:"NUMBER",value:42}],solution:"NUMBER DC INTEGER(42)",successMessage:"Perfect! You've declared a variable with the DC instruction."},{id:2,expectedCode:[/VALUE\s+DC\s+INTEGER\s*\(\s*100\s*\)/i,/L\s+1\s*,\s*VALUE/i,/RESULT\s+DS\s+INTEGER/i,/ST\s+1\s*,\s*RESULT/i],expectedValues:[{labelName:"RESULT",value:100},{labelName:"VALUE",value:100}],solution:`VALUE DC INTEGER(100)
RESULT DS INTEGER

L 1, VALUE
ST 1, RESULT`,successMessage:"Excellent! You've mastered loading and storing data."},{id:3,expectedCode:[/DC\s+INTEGER\s*\(\s*10\s*\)/i,/DC\s+INTEGER\s*\(\s*5\s*\)/i,/DC\s+INTEGER\s*\(\s*3\s*\)/i,/A\s+\d+\s*,/i,/M\s+\d+\s*,/i],expectedValues:[{labelName:"RESULT",value:45}],solution:`NUM1 DC INTEGER(10)
NUM2 DC INTEGER(5)
NUM3 DC INTEGER(3)
RESULT DS INTEGER

L 1, NUM1
A 1, NUM2
M 1, NUM3
ST 1, RESULT`,successMessage:"Great! You calculated (10 + 5) * 3 = 45 successfully."},{id:4,expectedCode:[/\w+\s*/i,/C\s+\d+\s*,/i,/J[ZN]\s+\w+/i,/J\s+\w+/i],expectedValues:[{labelName:"RESULT",value:5}],solution:`COUNTER DC INTEGER(1)
LIMIT DC INTEGER(5)
ONE DC INTEGER(1)
RESULT DS INTEGER

L 1, COUNTER

LOOP A 1, ONE
C 1, LIMIT
JZ END
J LOOP

END ST 1, RESULT`,successMessage:"Fantastic! You've created a loop that counts from 1 to 5."},{id:5,expectedCode:[/\w+\s*/i,/(M|MR)\s+\d+\s*,/i,/(S|SR)\s+\d+\s*,/i,/(JZ|JN)\s+\w+/i],expectedValues:[{labelName:"FACTORIAL",value:24}],solution:`N DC INTEGER(4)
ONE DC INTEGER(1)
RESULT DC INTEGER(1)
FACTORIAL DS INTEGER

L 1, RESULT
L 2, N

LOOP MR 1, 2
S 2, ONE
C 2, ONE
JN END
J LOOP

END ST 1, FACTORIAL`,successMessage:"🎉 Amazing! You've successfully calculated 4! = 24. You're now ready for advanced pseudo assembly programming!"}],i="vimMode",C=d.theme({"&":{fontSize:"14px",minHeight:"120px"},".cm-editor":{border:"1px solid #2E2E2E"}},{dark:!0});class I{currentStep=1;editors={};vimCompartments={};totalSteps=6;constructor(){this.initializeEditors(),this.setupEventListeners()}initializeEditors(){const a=localStorage.getItem(i)==="true";for(let s=1;s<=this.totalSteps;s++){const e=document.getElementById(`tutorial-editor-${s}`);if(e){const t=new l;this.vimCompartments[s]=t;const r=E.create({doc:"",extensions:[t.of(a?n:[]),u.of([...h,T]),p,m,S,C]});this.editors[s]=new d({state:r,parent:e})}}}setupEventListeners(){document.querySelectorAll(".prev-step").forEach(e=>{e.addEventListener("click",()=>this.previousStep())}),document.querySelectorAll(".next-step").forEach(e=>{e.addEventListener("click",()=>this.nextStep())}),document.querySelectorAll(".load-example").forEach(e=>{e.addEventListener("click",t=>{const r=parseInt(t.target.dataset.step||"1");this.loadExample(r)})}),document.querySelectorAll(".check-answer").forEach(e=>{e.addEventListener("click",t=>{const r=parseInt(t.target.dataset.step||"1");this.checkAnswer(r)})});const a=document.querySelectorAll(".vim-toggle"),s=localStorage.getItem(i)==="true";a.forEach(e=>{e.checked=s,e.addEventListener("change",()=>{const t=e.checked;localStorage.setItem(i,String(t)),a.forEach(r=>r.checked=t),Object.entries(this.vimCompartments).forEach(([r,o])=>{this.editors[Number(r)]?.dispatch({effects:o.reconfigure(t?n:[])})})})})}showStep(a){for(let e=1;e<=this.totalSteps;e++){const t=document.getElementById(`step-${e}`);t&&(t.style.display="none")}const s=document.getElementById(`step-${a}`);s&&(s.style.display="block"),this.currentStep=a}nextStep(){this.currentStep<this.totalSteps&&this.showStep(this.currentStep+1)}previousStep(){this.currentStep>1&&this.showStep(this.currentStep-1)}loadExample(a){const s=c[a-1];if(s&&this.editors[a]){const e=this.editors[a];e.dispatch({changes:{from:0,to:e.state.doc.length,insert:s.solution}})}}checkAnswer(a){const s=c[a-1],e=this.editors[a],t=document.getElementById(`feedback-${a}`);if(!s||!e||!t)return;const r=e.state.doc.toString();try{const o=new N(r);o.interpret(),this.validateCode(o,r,s)?t.innerHTML=`<span class="text-green-400">✓ ${s.successMessage}</span>`:t.innerHTML=`<span class="text-yellow-400">! Code runs but doesn't match the expected solution pattern. Try again!</span>`}catch(o){o instanceof L||o instanceof R?t.innerHTML=`<span class="text-red-400">✗ Error: ${o.message}</span>`:t.innerHTML='<span class="text-red-400">✗ Unexpected error occurred</span>'}}validateCode(a,s,e){let t=!0;const r=e.expectedCode;return Array.isArray(r)?t&&=r.every(o=>o.test(s)):t&&=r.test(s),t=t&&e.expectedValues.every(o=>{try{return a.getValueByLabel(o.labelName)===o.value}catch{return!1}}),t}}document.addEventListener("DOMContentLoaded",()=>{new I});
