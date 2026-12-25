const categories = {
 GPU:"Graphics cards", CPU:"Processors", RAM:"Memory", Motherboard:"Motherboards",
 SSD:"SSD storage", PSU:"Power supplies", Cooling:"Cooling"
};
const icons = {GPU:"▰",CPU:"◈",RAM:"▥",Motherboard:"▦",SSD:"▧",PSU:"ϟ",Cooling:"❄"};
let activeCategory = "GPU";
let selected = [null,null,null];
const $ = s => document.querySelector(s);
const hardware = window.HARDWARE;

const CZK_PER_EUR = 24.493; // ECB reference rate, 24 Dec 2026
function money(value){return value == null ? "—" : (Number(value)/CZK_PER_EUR).toLocaleString("en-IE",{style:"currency",currency:"EUR",maximumFractionDigits:2});}
function moneyRange(value){
 if(!value) return "—";
 const nums=[...String(value).matchAll(/[\d,]+/g)].map(m=>Number(m[0].replace(/,/g,"")));
 return nums.length ? nums.map(n=>money(n)).join(" – ") : value;
}
function currentItems(){return hardware.filter(x=>x.type===activeCategory);}
function renderLibrary(){
 const query=$("#searchInput").value.toLowerCase();
 let items=currentItems().filter(x=>(x.name+" "+x.maker).toLowerCase().includes(query));
 const sort=$("#sortSelect").value;
 items.sort((a,b)=>sort==="price"?(a.price||0)-(b.price||0):sort==="performance"?(b.performance||0)-(a.performance||0):a.name.localeCompare(b.name));
 $("#libraryTitle").textContent=categories[activeCategory];
 $("#resultCount").textContent=items.length+" components";
 $("#hardwareGrid").innerHTML=items.length?items.map(item=>`
  <article class="hardware-card">
   <div class="card-head"><span class="type-tag">${item.type}</span><span class="card-symbol">${icons[item.type]||"◇"}</span></div>
   <h3>${item.name}</h3><div class="maker">${item.maker}</div>
   <div class="card-specs"><div><b>${item.performance ?? "—"}</b>Relative score*</div><div><b>${item.vram||item.cores||item.capacity||item.wattage||item.coolingType||"—"}</b>${item.type==="GPU"?"VRAM":item.type==="CPU"?"Cores / threads":item.type==="RAM"||item.type==="SSD"?"Capacity":item.type==="PSU"?"Rated power":"Type"}</div></div>
   <div class="card-bottom"><span class="price">${money(item.price)}<small>${item.priceSamples ? `${item.priceSamples} completed sale${item.priceSamples===1?"":"s"}` : "No verified sale data"}</small></span><button class="add-btn" data-add="${item.id}" ${selected.some(x=>x&&x.id===item.id)?"disabled":""}>${selected.some(x=>x&&x.id===item.id)?"Added":"＋ Compare"}</button></div>
  </article>`).join(""):`<div class="empty-state">No components found. Try another search.</div>`;
 document.querySelectorAll("[data-add]").forEach(btn=>btn.addEventListener("click",()=>addItem(btn.dataset.add)));
}
function addItem(id){
 const item=hardware.find(x=>x.id===id);
 const slot=selected.findIndex(x=>x===null);
 if(slot<0){alert("All comparison slots are full. Remove a component first.");return;}
 const comparisonType=selected.find(x=>x!==null)?.type;
 if(comparisonType && comparisonType!==item.type){
  alert("You can only compare components from the same category. Clear the current selection to compare a different category.");
  return;
 }
 selected[slot]=item;renderAll();
}
function removeItem(index){selected[index]=null;renderAll();}
function renderSlots(){
 $("#selectorGrid").innerHTML=selected.map((item,i)=>item?`
 <div class="selector-card"><button class="remove-slot" data-remove="${i}" aria-label="Remove">×</button><div class="selected-card"><div class="product-icon">${icons[item.type]}</div><div><strong>${item.name}</strong><small>${item.maker} · ${item.type}</small></div></div></div>`:
 `<div class="selector-card empty" data-empty="${i}"><div class="plus">+</div><strong>Add a component</strong><small>Select from the library below</small></div>`).join("");
 document.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>removeItem(Number(b.dataset.remove))));
 document.querySelectorAll("[data-empty]").forEach(b=>b.addEventListener("click",()=>$("#catalog").scrollIntoView({behavior:"smooth"})));
}
function specs(item){
 const base={
  Manufacturer:item.maker,
  "Release year":item.release,
  "Used sale price":money(item.price),
  "Sale samples":item.priceSamples??"—",
  "Observed sale range":moneyRange(item.priceRange),
  "Price date":item.priceDate??"—",
  "Price source":item.priceSource??"—",
  "Relative performance score*":item.performance,
  "Official specification source":item.specSource??"—"
 };
 if(item.type==="GPU")return {...base,
  Architecture:item.architecture,VRAM:item.vram,"Memory type":item.vram?.split(" ").slice(1).join(" "),
  "Memory bus":item.memoryBus,"Memory speed":item.memorySpeed,"Memory bandwidth":item.memoryBandwidth,
  "GPU base clock":item.baseClock,"Game clock":item.gameClock,"Boost clock":item.boostClock,
  "CUDA cores":item.cudaCores,"Stream processors":item.streamProcessors,"Compute units":item.computeUnits,
  "Infinity Cache":item.infinityCache,"Board power":item.tdp,"PCIe interface":item.pcie,
  "Illustrative FPS (1080p)":item.fps?.[1080],"Illustrative FPS (1440p)":item.fps?.[1440],"Illustrative FPS (4K)":item.fps?.[2160]
 };
 if(item.type==="CPU")return {...base,
  Architecture:item.architecture,"Cores / threads":item.cores,Socket:item.socket,
  "Base clock":item.baseClock,"Boost clock":item.boostClock,
  "L1 cache":item.l1Cache,"L2 cache":item.l2Cache,"L3 cache":item.l3Cache,
  "Memory support":item.memorySupport,"Max temperature":item.maxTemp,
  "Processor base power":item.tdp,"Maximum turbo power":item.maxTurboPower
 };
 if(item.type==="RAM")return {...base,
  Capacity:item.capacity,Generation:item.typeName,
  "Transfer rate":item.speed, "CAS latency":item.latency,
  "Voltage":item.voltage,"Bandwidth":item.bandwidth,"Profile":item.profile,
  "Memory channels":item.channels
 };
 if(item.type==="Motherboard")return {...base,
  Chipset:item.chipset,Socket:item.socket,Memory:item.memory,FormFactor:item.form,
  "Memory slots":item.memorySlots,"Maximum memory":item.maxMemory,
  "Memory overclock support":item.memoryOC,"PCIe slots":item.pcieSlots,
  "PCIe interface":item.pcie,"M.2 slots":item.m2Slots,"SATA ports":item.sataPorts,
  "Networking":item.networking,"Wi-Fi":item.wifi
 };
 if(item.type==="SSD")return {...base,
  Capacity:item.capacity,Interface:item.interface,
  "Sequential read":item.read,"Sequential write":item.write,
  "Random read IOPS":item.randomRead,"Random write IOPS":item.randomWrite,
  "Endurance (TBW)":item.tbw,"NAND type":item.nand,"DRAM cache":item.dram,
  Warranty:item.warranty
 };
 if(item.type==="PSU")return {...base,
  "Rated power":item.wattage,Efficiency:item.efficiency,
  Modularity:item.modular,"ATX standard":item.atx,
  "12V-2x6 / 12VHPWR":item.gpuConnector,"Fan size":item.fan,
  "Protection features":item.protections
 };
 return {...base,
  Type:item.coolingType,"Heatsink / radiator dimensions":item.height||item.radiator,
  Compatibility:item.socket,"Heat pipes":item.heatPipes,
  "Fan speed":item.fanSpeed,"Noise level":item.noise,
  "Airflow":item.airflow,"Pump speed":item.pumpSpeed
 };
}
function renderComparison(){
 const items=selected.filter(Boolean), section=$("#comparisonSection");
 if(items.length<2){section.hidden=true;return;}
 section.hidden=false;
 const all=items.map(specs), keys=[...new Set(all.flatMap(Object.keys))];
 $("#comparisonTable").innerHTML=`<thead><tr><th>Specification</th>${items.map(x=>`<th>${x.name}</th>`).join("")}</tr></thead><tbody>${keys.map(key=>{
  const vals=all.map(x=>x[key]??"—");
  const numeric=vals.map(v=>typeof v==="number"?v:null);
  const max=Math.max(...numeric.filter(v=>v!==null));
  return `<tr><td>${key}</td>${vals.map((v,i)=>`<td class="${numeric[i]!==null&&numeric[i]===max&&numeric.filter(x=>x!==null).length>1?"best":""}">${key==="Official specification source"&&v!=="—"?`<a href="${v}" target="_blank" rel="noopener noreferrer">Manufacturer page ↗</a>`:v}</td>`).join("")}</tr>`;
 }).join("")}</tbody>`;
}
function renderAll(){renderSlots();renderLibrary();renderComparison();}
document.querySelectorAll("[data-category]").forEach(btn=>btn.addEventListener("click",()=>{
 activeCategory=btn.dataset.category;
 document.querySelectorAll("[data-category]").forEach(x=>x.classList.toggle("active",x===btn));
 $("#searchInput").value="";renderLibrary();$("#catalog").scrollIntoView({behavior:"smooth"});
}));
$("#searchInput").addEventListener("input",renderLibrary);
$("#sortSelect").addEventListener("change",renderLibrary);
$("#clearBtn").addEventListener("click",()=>{selected=[null,null,null];renderAll();});
renderAll();
