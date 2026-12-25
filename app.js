const $=id=>document.getElementById(id);
const messages=$("messages"); let history=[]; let memories=JSON.parse(localStorage.getItem("uriel_memories")||"[]");
function toast(s){const t=$("toast");t.textContent=s;t.style.display="block";setTimeout(()=>t.style.display="none",2500)}
function addMessage(role,text,extra=""){const d=document.createElement("div");d.className="msg "+role+" "+extra;d.textContent=text;messages.appendChild(d);messages.scrollTop=messages.scrollHeight;return d}
async function send(text){text=(text||"").trim();if(!text)return; $("prompt").value="";$("prompt").focus();addMessage("user",text);history.push({role:"user",content:text});const wait=addMessage("assistant","Uriel is thinking…");
$("send").disabled=true;
try{const res=await fetch("/.netlify/functions/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:history.slice(-12)})});const data=await res.json();if(!res.ok)throw new Error(data.error||"The AI service returned an error.");const answer=data.reply||"I couldn't produce a response.";wait.textContent=answer;history.push({role:"assistant",content:answer});if($("voiceOn").checked&&"speechSynthesis"in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(answer);const chosen=$("voiceChoice").value;if(chosen){const v=speechSynthesis.getVoices().find(x=>x.name===chosen);if(v)u.voice=v;}speechSynthesis.speak(u);}}
catch(e){wait.classList.add("error");wait.textContent="I couldn't connect to my AI brain. "+e.message+" Check that the latest Netlify deploy includes the function and that OPENAI_API_KEY is set.";}
finally{$("send").disabled=false;}}
$("send").onclick=()=>send($("prompt").value);$("prompt").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send($("prompt").value)}});
document.querySelectorAll("[data-prompt]").forEach(b=>b.onclick=()=>send(b.dataset.prompt));
$("newChat").onclick=()=>{history=[];messages.innerHTML="";toast("New conversation started.")};
document.querySelectorAll(".nav").forEach(b=>b.onclick=()=>showView(b.dataset.view));
function showView(v){["assistant","memory","settings"].forEach(x=>$(x+"View").classList.toggle("hidden",x!==v));document.querySelectorAll(".nav").forEach(b=>b.classList.toggle("active",b.dataset.view===v));$("topTitle").textContent=v[0].toUpperCase()+v.slice(1);if(v==="memory")renderMemory();}
$("menu").onclick=()=>toast("Use the navigation menu on a wider screen.");
function renderMemory(){$("memoryList").innerHTML="";memories.forEach((m,i)=>{const d=document.createElement("div");d.className="memory-item";d.textContent=m+" ";const b=document.createElement("button");b.textContent="Delete";b.onclick=()=>{memories.splice(i,1);saveMemories();renderMemory()};d.appendChild(b);$("memoryList").appendChild(d)})}
function saveMemories(){localStorage.setItem("uriel_memories",JSON.stringify(memories))}
$("saveMemory").onclick=()=>{const v=$("memoryInput").value.trim();if(v){memories.push(v);saveMemories();$("memoryInput").value="";renderMemory();toast("Saved on this device.")}};
$("assistantName").onchange=()=>{const v=$("assistantName").value.trim()||"Uriel";document.title=v+" — Personal AI";toast("Assistant name updated.")};
function loadVoices(){if(!("speechSynthesis"in window))return;const sel=$("voiceChoice");const current=sel.value;sel.innerHTML='<option value="">Device default</option>';speechSynthesis.getVoices().forEach(v=>{const o=document.createElement("option");o.value=v.name;o.textContent=v.name+" ("+v.lang+")";sel.appendChild(o)});sel.value=current;}
if("speechSynthesis"in window){loadVoices();speechSynthesis.onvoiceschanged=loadVoices;}
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));