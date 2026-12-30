/* PoshanPlate Round 3 improvements — original module, modelled figures labelled */
(function(){
"use strict";
var DISHES=[
{id:"ragi-idli",name:"Ragi idli + sambar",type:"millet",rating:4.6,verified:true,allergens:[],nut:{p:9,fe:3.1,f:5},ing:[["ragi",45],["rice",30],["dal",25],["veg",40]],steps:["Soak and grind batter, ferment overnight.","Steam idlis 10-12 min.","Cook dal + vegetables, temper, serve hot."]},
{id:"lemon-rice",name:"Lemon rice + groundnut",type:"pulse",rating:4.2,verified:true,allergens:["peanuts"],nut:{p:7,fe:2.0,f:3},ing:[["rice",80],["peanut",15],["veg",30]],steps:["Cook rice, cool slightly.","Temper mustard, curry leaves, groundnut.","Mix lemon juice and salt, toss gently."]},
{id:"egg-dosa",name:"Egg dosa + chutney",type:"protein",rating:4.8,verified:false,allergens:["egg"],nut:{p:11,fe:2.4,f:2},ing:[["rice",60],["dal",20],["egg",50],["veg",20]],steps:["Spread batter thin on hot tawa.","Crack egg, spread, cook till set.","Serve with chutney."]},
{id:"masoor-khichdi",name:"Masoor dal khichdi",type:"pulse",rating:3.4,verified:true,allergens:[],nut:{p:10,fe:3.8,f:6},ing:[["rice",70],["dal",40],["veg",50]],steps:["Wash rice and dal.","Pressure cook with vegetables and spices.","Rest 5 min, fluff and serve."]},
{id:"jowar-roti",name:"Jowar roti + dal palya",type:"millet",rating:2.6,verified:false,allergens:[],nut:{p:9,fe:3.4,f:7},ing:[["ragi",60],["dal",35],["veg",60]],steps:["Knead jowar flour with hot water.","Roll and roast rotis.","Cook dal palya, serve together."]},
{id:"curd-rice",name:"Curd rice",type:"dairy",rating:4.4,verified:true,allergens:["milk"],nut:{p:6,fe:1.2,f:2},ing:[["rice",80],["milk",60],["veg",20]],steps:["Cook rice soft, cool.","Mix curd and salt.","Temper and garnish."]},
{id:"rava-idli",name:"Rava idli + chutney",type:"wheat",rating:3.9,verified:false,allergens:["gluten","milk"],nut:{p:7,fe:1.8,f:3},ing:[["rice",50],["milk",40],["veg",30]],steps:["Roast rava, mix curd batter.","Rest 10 min, add eno.","Steam 10 min."]},
{id:"bajra-khichdi",name:"Bajra khichdi + dal",type:"millet",rating:4.1,verified:false,allergens:[],nut:{p:10,fe:4.0,f:8},ing:[["ragi",65],["dal",35],["veg",50]],steps:["Soak bajra 4 hours.","Pressure cook with dal and vegetables.","Temper with ghee and cumin."]}];
var PRICES={ragi:60,rice:55,dal:140,veg:40,peanut:120,egg:160,milk:60,jowar:55,bajra:50,chana:90,soy:110,seasonalveg:35}; // Rs per kg, editable
/* Smart substitution metadata: nutrition per 100g, modelled estimates */
var ING={ragi:{cat:"grain",p:7.3,fe:3.9,f:3.6,allergen:null},rice:{cat:"grain",p:6.8,fe:0.8,f:0.4,allergen:null},jowar:{cat:"grain",p:11,fe:4.1,f:6.7,allergen:null},bajra:{cat:"grain",p:11.6,fe:8,f:8.5,allergen:null},dal:{cat:"pulse",p:24,fe:7.5,f:11,allergen:null},chana:{cat:"pulse",p:19,fe:4.3,f:12,allergen:null},soy:{cat:"protein",p:43,fe:10.4,f:9,allergen:"soy"},veg:{cat:"veg",p:2,fe:1,f:3,allergen:null},seasonalveg:{cat:"veg",p:2.2,fe:1.2,f:3.4,allergen:null},peanut:{cat:"protein",p:26,fe:4.6,f:8.5,allergen:"peanuts"},egg:{cat:"protein",p:13,fe:1.8,f:0,allergen:"egg"},milk:{cat:"dairy",p:3.2,fe:0.1,f:0,allergen:"milk"}};
var SUBS={ragi:["jowar","bajra","rice"],rice:["ragi","jowar","bajra"],dal:["chana","soy"],veg:["seasonalveg"],peanut:["chana","soy"],egg:["soy","chana","dal"],milk:["soy"],jowar:["ragi","bajra"],bajra:["ragi","jowar"],chana:["dal","soy"],soy:["dal","chana"],seasonalveg:["veg"]};
var LANG={en:{recipe:"Recipe card for cooks",servings:"Servings",ing:"Ingredient",qty:"Quantity",cost:"Cost",steps:"Steps",total:"Total cost",per:"per plate"},
kn:{recipe:"ಅಡುಗೆಯವರಿಗೆ ಪಾಕವಿಧಾನ ಕಾರ್ಡ್",servings:"ಸೇವನೆಗಳು",ing:"ಪದಾರ್ಥ",qty:"ಪ್ರಮಾಣ",cost:"ವೆಚ್ಚ",steps:"ಹಂತಗಳು",total:"ಒಟ್ಟು ವೆಚ್ಚ",per:"ಪ್ರತಿ ತಟ್ಟೆ"},
hi:{recipe:"रसोइयों के लिए रेसिपी कार्ड",servings:"सर्विंग्स",ing:"सामग्री",qty:"मात्रा",cost:"लागत",steps:"चरण",total:"कुल लागत",per:"प्रति प्लेट"}};
var state=JSON.parse(localStorage.getItem("pp-r3")||"{}");
state.prices=Object.assign({},PRICES,state.prices||{});
state.ratings=state.ratings||{}; DISHES.forEach(function(d){if(state.ratings[d.id]==null)state.ratings[d.id]=d.rating;});
state.waste=state.waste||[{day:"Mon",cooked:220,sold:198},{day:"Tue",cooked:220,sold:205},{day:"Wed",cooked:210,sold:201},{day:"Thu",cooked:210,sold:188},{day:"Fri",cooked:200,sold:192}];
state.confirmed=state.confirmed||{};
state.status=state.status||{}; state.inventory=Object.assign({ragi:20,rice:50,dal:15,veg:30,peanut:5,egg:10,milk:20,jowar:15,bajra:15,chana:15,soy:10,seasonalveg:30},state.inventory||{});
state.subIng=state.subIng||"dal";
function save(){localStorage.setItem("pp-r3",JSON.stringify(state));}
function dishCost(d){return d.ing.reduce(function(s,x){return s+x[1]/1000*(state.prices[x[0]]||0);},0);}
function fmt(n){return "₹"+n.toFixed(2);}
function ingStatus(k){if(state.status[k])return state.status[k];return state.prices[k]>PRICES[k]*1.5?"expensive":"available";}
function suggestSubs(k,serv){
 serv=serv||state.servings||200; var base=ING[k]; if(!base)return[];
 return (SUBS[k]||[]).map(function(c){
  var a=ING[c], needKg=null, affected=DISHES.filter(function(d){return d.ing.some(function(x){return x[0]===k;});});
  var grams=affected.length?Math.max.apply(null,affected.map(function(d){return d.ing.find(function(x){return x[0]===k;})[1];})):50;
  needKg=grams*serv/1000;
  var nutScore=100-Math.min(60,Math.abs(a.p-base.p)*2+Math.abs(a.fe-base.fe)*3+Math.abs(a.f-base.f)*2);
  var costDelta=(state.prices[c]-state.prices[k])*grams/1000; // per plate, worst affected dish
  var newAllergen=a.allergen&&a.allergen!==base.allergen?a.allergen:null;
  var inStock=(state.inventory[c]||0)>=needKg && ingStatus(c)!=="unavailable";
  var avgRating=affected.length?affected.reduce(function(s,d){return s+state.ratings[d.id];},0)/affected.length:0;
  var score=nutScore+(costDelta<0?Math.min(25,-costDelta*5):-Math.min(25,costDelta*5))+(inStock?15:-70)-(newAllergen?35:0)+(avgRating>=3?5:-15);
  return {from:k,to:c,grams:grams,needKg:needKg,stockKg:state.inventory[c]||0,inStock:inStock,costDelta:costDelta,nutScore:Math.round(nutScore),newAllergen:newAllergen,affected:affected,avgRating:avgRating,score:Math.round(score),price:state.prices[c]};
 }).sort(function(a,b){return b.score-a.score;});
}
function el(html){var d=document.createElement("div");d.innerHTML=html;return d.firstElementChild;}

var css=document.createElement("style");css.textContent=
"#pp-r3-btn{position:fixed;right:16px;bottom:16px;z-index:9999;background:#b91c4d;color:#fff;border:0;border-radius:999px;padding:12px 18px;font-weight:700;box-shadow:0 4px 18px rgba(0,0,0,.3);cursor:pointer}"+
"#pp-r3{position:fixed;inset:0;z-index:9998;background:#fff8f0;overflow:auto;padding:20px;font-family:system-ui,sans-serif;color:#222;display:none}"+
"#pp-r3.open{display:block}#pp-r3 h2{margin:18px 0 8px}#pp-r3 .card{background:#fff;border:1px solid #ead9c2;border-radius:14px;padding:14px;margin:10px 0}"+
"#pp-r3 input,#pp-r3 select{padding:6px;margin:4px;border:1px solid #ccc;border-radius:8px}#pp-r3 table{border-collapse:collapse;width:100%}#pp-r3 td,#pp-r3 th{border-bottom:1px solid #eee;padding:6px;text-align:left}"+
".pp-tag{display:inline-block;background:#ffe4e6;border-radius:999px;padding:2px 9px;margin:2px;font-size:12px}.pp-ok{background:#dcfce7}.pp-est{background:#fef9c3}"+
"#pp-r3 .bar{height:14px;background:#f59e0b;border-radius:6px}.pp-close{float:right;font-size:20px;background:none;border:0;cursor:pointer}"+
"@media print{body>*{display:none}#pp-r3{display:block;position:static}}";
document.head.appendChild(css);

var btn=el('<button id="pp-r3-btn">★ Round 3 Improvements</button>');
var panel=el('<div id="pp-r3" role="dialog" aria-label="PoshanPlate Round 3 improvements"></div>');
document.body.appendChild(btn);document.body.appendChild(panel);
btn.onclick=function(){panel.classList.add("open");render();};
if(location.hash==="#improve"){panel.classList.add("open");}

function render(){
 var lang=state.lang||"en",L=LANG[lang],serv=state.servings||200;
 var sel=DISHES.find(function(d){return d.id===state.dish;})||DISHES[0];
 var millet=DISHES.filter(function(d){return d.type==="millet";}).length;
 var pulse=DISHES.filter(function(d){return d.type==="pulse";}).length;
 var avgSold=state.waste.reduce(function(s,w){return s+w.sold;},0)/state.waste.length;
 var wasteSaved=state.waste.reduce(function(s,w){return s+Math.max(0,w.cooked-w.sold);},0);
 var suggested=Math.round(avgSold*1.02);
 var swaps=DISHES.filter(function(d){return state.ratings[d.id]>=3;}).sort(function(a,b){return state.ratings[b.id]-state.ratings[a.id];});
 var month=new Date().getMonth();
 var seasonal=month>=11||month<=1?"Winter local: ragi, bajra, methi, carrot, amla":month<=5?"Summer local: jowar, cucumber, raw mango, buttermilk":"Monsoon local: millets, drumstick leaves, corn, pulses";
 panel.innerHTML=
 '<button class="pp-close" id="pp-close">✕</button><h1>PoshanPlate — Round 3 Improvements</h1><p>Modelled figures, not measured. No carbon/water claims.</p>'+
 '<p><span class="pp-tag pp-ok">Seasonal/local: '+seasonal+'</span> <span class="pp-tag">Millet meals in menu: '+millet+'</span> <span class="pp-tag">Pulse meals: '+pulse+'</span></p>'+

 // 1 Recipe cards
 '<h2>1. '+L.recipe+'</h2><div class="card"><label>Dish <select id="pp-dish">'+DISHES.map(function(d){return '<option value="'+d.id+'"'+(d.id===sel.id?" selected":"")+'>'+d.name+'</option>';}).join("")+'</select></label>'+
 '<label>'+L.servings+' <input id="pp-serv" type="number" min="1" value="'+serv+'"></label>'+
 '<label>Language <select id="pp-lang"><option value="en">English</option><option value="kn">ಕನ್ನಡ</option><option value="hi">हिन्दी</option></select></label>'+
 '<table><tr><th>'+L.ing+'</th><th>'+L.qty+'</th><th>'+L.cost+'</th></tr>'+
 sel.ing.map(function(x){var kg=x[1]*serv/1000;return '<tr><td>'+x[0]+'</td><td>'+kg.toFixed(2)+' kg</td><td>'+fmt(kg*state.prices[x[0]])+'</td></tr>';}).join("")+
 '</table><p><b>'+L.total+': '+fmt(dishCost(sel)*serv)+' · '+fmt(dishCost(sel))+' '+L.per+'</b></p><h3>'+L.steps+'</h3><ol>'+sel.steps.map(function(s){return '<li>'+s+'</li>';}).join("")+'</ol></div>'+

 // 2 Live costs
 '<h2>2. Live ingredient costs (manager updates prices ₹/kg)</h2><div class="card">'+
 Object.keys(PRICES).map(function(k){return '<label>'+k+' <input data-price="'+k+'" type="number" min="0" value="'+state.prices[k]+'"></label>';}).join(" ")+
 '<table><tr><th>Dish</th><th>Cost/plate</th><th>Affordable ≤ ₹25?</th></tr>'+
 DISHES.map(function(d){var c=dishCost(d);return '<tr><td>'+d.name+'</td><td>'+fmt(c)+'</td><td>'+(c<=25?"✅ Yes":"⚠️ Over")+'</td></tr>';}).join("")+'</table></div>'+

 // 3 Waste
 '<h2>3. Waste &amp; demand tracker</h2><div class="card"><p><b>Suggested plates tomorrow: '+suggested+'</b> (avg sold '+avgSold.toFixed(0)+' + 2% buffer). Leftover tracked: '+wasteSaved+' plates.</p>'+
 state.waste.map(function(w){var left=w.cooked-w.sold;return '<div>'+w.day+': cooked '+w.cooked+', sold '+w.sold+', leftover '+left+' <div class="bar" style="width:'+Math.min(100,left*3)+'%"></div></div>';}).join("")+
 '<label>Day <input id="pp-wday" value="Sat"></label><label>Cooked <input id="pp-wcooked" type="number" value="200"></label><label>Sold <input id="pp-wsold" type="number" value="190"></label><button id="pp-wadd">Add day</button></div>'+

 // 4 Acceptance swaps
 '<h2>4. Acceptance-aware swaps</h2><div class="card"><p>Student rating below 3.0 = not suggested again. Popular dishes first.</p>'+
 DISHES.map(function(d){return '<div>'+d.name+' <input data-rating="'+d.id+'" type="number" min="0" max="5" step="0.1" value="'+state.ratings[d.id]+'"> ★</div>';}).join("")+
 '<p><b>Suggested swaps:</b> '+swaps.map(function(d){return d.name+" ("+state.ratings[d.id]+"★, "+fmt(dishCost(d))+")";}).join(" → ")+'</p></div>'+

 // 5 Monthly report
 '<h2>5. One-page monthly report</h2><div class="card" id="pp-report"><h3>PoshanPlate Monthly Report</h3>'+
 '<p>Nutrition (avg suggested dish): protein '+(swaps.reduce(function(s,d){return s+d.nut.p;},0)/swaps.length).toFixed(1)+'g · iron '+(swaps.reduce(function(s,d){return s+d.nut.fe;},0)/swaps.length).toFixed(1)+'mg · fibre '+(swaps.reduce(function(s,d){return s+d.nut.f;},0)/swaps.length).toFixed(1)+'g</p>'+
 '<p>Cost: avg '+fmt(swaps.reduce(function(s,d){return s+dishCost(d);},0)/swaps.length)+'/plate at today\'s prices.</p>'+
 '<p>Waste: '+wasteSaved+' leftover plates tracked; cooking '+suggested+' plates/day suggested vs 220 earlier.</p>'+
 '<p>Millet meals: '+millet+' · Pulse meals: '+pulse+' · '+seasonal+'</p>'+
 '<button onclick="window.print()">Print / save PDF</button></div>'+

 // 6+7 Allergen + verified
 '<h2>6. Allergen tags &amp; 7. Verified data badge</h2><div class="card"><table><tr><th>Dish</th><th>Allergens</th><th>Data</th><th>Cook confirms</th></tr>'+
 DISHES.map(function(d){return '<tr><td>'+d.name+'</td><td>'+(d.allergens.length?d.allergens.map(function(a){return '<span class="pp-tag">⚠️ '+a+'</span>';}).join(""):'<span class="pp-tag pp-ok">none listed</span>')+
 '</td><td>'+(d.verified?'<span class="pp-tag pp-ok">✓ Verified — dietitian checked</span>':'<span class="pp-tag pp-est">Estimate — not yet verified</span>')+
 '</td><td><label><input type="checkbox" data-confirm="'+d.id+'" '+(state.confirmed[d.id]?"checked":"")+'> confirmed</label></td></tr>';}).join("")+
 '</table></div>'+

 // 8 Smart Ingredient Substitution Engine
 '<h2>8. Smart Ingredient Substitution Engine</h2><div class="card">'+
 '<p>If an ingredient is expensive or unavailable, alternatives are ranked by live price, stock for '+serv+' servings, nutrition match, student acceptance of affected dishes, and allergen safety. Modelled nutrition estimates.</p>'+
 '<table><tr><th>Ingredient</th><th>Price ₹/kg</th><th>Status</th><th>Inventory (kg)</th></tr>'+
 Object.keys(ING).map(function(k){var st=ingStatus(k);return '<tr><td>'+k+(ING[k].allergen?' <span class="pp-tag">⚠️ '+ING[k].allergen+'</span>':'')+'</td><td>'+fmt(state.prices[k])+'</td><td><select data-status="'+k+'"><option value="available"'+(st==="available"?" selected":"")+'>Available</option><option value="expensive"'+(st==="expensive"?" selected":"")+'>Expensive</option><option value="unavailable"'+(st==="unavailable"?" selected":"")+'>Unavailable</option></select></td><td><input data-stock="'+k+'" type="number" min="0" step="0.5" value="'+(state.inventory[k]||0)+'"></td></tr>';}).join("")+
 '</table><label>Problem ingredient <select id="pp-sub-ing">'+Object.keys(ING).map(function(k){return '<option value="'+k+'"'+(k===state.subIng?" selected":"")+'>'+k+' ('+ingStatus(k)+')</option>';}).join("")+'</select></label>'+
 (function(){var k=state.subIng,subs=suggestSubs(k,serv);
   if(ingStatus(k)==="available")return '<p>✅ '+k+' is available at '+fmt(state.prices[k])+'/kg — no substitution needed. Mark it Expensive/Unavailable or raise its price in section 2 to see alternatives.</p>';
   if(!subs.length)return '<p>⚠️ No suitable alternative modelled for '+k+'.</p>';
   return '<table><tr><th>Substitute</th><th>Why</th><th>Cost change/plate</th><th>Nutrition match</th><th>Stock</th><th>Allergen</th></tr>'+
   subs.map(function(x,i){return '<tr><td>'+(i===0&&x.inStock?'⭐ ':'')+'<b>'+k+' → '+x.to+'</b> ('+fmt(x.price)+'/kg)</td><td>'+(x.affected.length?'For: '+x.affected.map(function(d){return d.name+" ("+state.ratings[d.id]+"★)";}).join(", "):"No current dish uses "+k)+(x.avgRating&&x.avgRating<3?' — low acceptance, consider menu change':'')+'</td><td>'+(x.costDelta<=0?'saves '+fmt(-x.costDelta):'adds '+fmt(x.costDelta))+'</td><td>'+x.nutScore+'/100</td><td>'+(x.inStock?'✅ '+x.stockKg+' kg ≥ '+x.needKg.toFixed(1)+' kg needed':'❌ '+x.stockKg+' kg &lt; '+x.needKg.toFixed(1)+' kg needed')+'</td><td>'+(x.newAllergen?'<span class="pp-tag">⚠️ adds '+x.newAllergen+'</span>':'<span class="pp-tag pp-ok">no new allergen</span>')+'</td></tr>';}).join("")+'</table>';})()+
 '</div>';
 panel.querySelector("#pp-lang").value=lang;
 panel.querySelector("#pp-close").onclick=function(){panel.classList.remove("open");};
 panel.querySelector("#pp-dish").onchange=function(e){state.dish=e.target.value;save();render();};
 panel.querySelector("#pp-serv").onchange=function(e){state.servings=+e.target.value||200;save();render();};
 panel.querySelector("#pp-lang").onchange=function(e){state.lang=e.target.value;save();render();};
 panel.querySelectorAll("[data-price]").forEach(function(i){i.onchange=function(){state.prices[i.dataset.price]=+i.value||0;save();render();};});
 panel.querySelectorAll("[data-rating]").forEach(function(i){i.onchange=function(){state.ratings[i.dataset.rating]=+i.value||0;save();render();};});
 panel.querySelectorAll("[data-confirm]").forEach(function(i){i.onchange=function(){state.confirmed[i.dataset.confirm]=i.checked;save();};});
 panel.querySelectorAll("[data-status]").forEach(function(i){i.onchange=function(){state.status[i.dataset.status]=i.value;state.subIng=i.dataset.status;save();render();};});
 panel.querySelectorAll("[data-stock]").forEach(function(i){i.onchange=function(){state.inventory[i.dataset.stock]=+i.value||0;save();render();};});
 var subSel=panel.querySelector("#pp-sub-ing"); if(subSel)subSel.onchange=function(e){state.subIng=e.target.value;save();render();};
 panel.querySelector("#pp-wadd").onclick=function(){state.waste.push({day:panel.querySelector("#pp-wday").value,cooked:+panel.querySelector("#pp-wcooked").value,sold:+panel.querySelector("#pp-wsold").value});save();render();};
}
render();
window.POSHAN_R3={dishes:DISHES,cost:dishCost,render:render,suggestSubs:suggestSubs,ingStatus:ingStatus,state:state};
})();
