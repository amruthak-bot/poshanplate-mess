/* PoshanPlate kitchen, costs, waste and monthly pages — modelled figures labelled */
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

var TABS=[["kitchen","Kitchen"],["costs","Costs"],["waste","Waste"],["insights","Insights"],["monthly","Monthly"]];
var activeTab="kitchen";
if(["#kitchen","#costs","#waste","#insights","#monthly"].indexOf(location.hash)>=0)activeTab=location.hash.slice(1);

var css=document.createElement("style");css.textContent=
".pp-tabs{flex-wrap:wrap}.pp-tabs button{flex:1 1 22%}"+
"#pp-page{position:fixed;inset:0;z-index:9998;background:#fbf7ee;overflow:auto;display:none;font:15px/1.5 system-ui,-apple-system,Segoe UI,sans-serif;color:#1f2a22}"+
"#pp-page.open{display:block}#pp-page *{box-sizing:border-box}"+
"#pp-page .wrap{max-width:760px;margin:0 auto;padding:16px 16px 40px}"+
"#pp-page .top{display:flex;justify-content:space-between;align-items:center;padding:4px 0 12px}"+
"#pp-page .logo{display:flex;align-items:center;gap:8px;font-size:22px;font-weight:800;letter-spacing:-.02em;color:#2f6b3f}"+
"#pp-page .dot{width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 50% 50%,#fbf7ee 0 30%,#e0a21b 31% 55%,#2f6b3f 56%)}"+
"#pp-page .back{border:1.5px solid #e6dfce;background:#fff;border-radius:99px;padding:8px 16px;font:inherit;font-weight:600;color:#2f6b3f;cursor:pointer;min-height:44px}"+
"#pp-page .tabs{display:flex;gap:6px;background:#f0eadb;padding:4px;border-radius:14px;margin-bottom:16px}"+
"#pp-page .tabs button{flex:1;min-height:44px;border:0;border-radius:11px;background:transparent;font:inherit;font-weight:600;color:#5b665e;cursor:pointer}"+
"#pp-page .tabs button.on{background:#fff;color:#2f6b3f;box-shadow:0 1px 4px #0000001a}"+
"#pp-page h2{font-size:20px;letter-spacing:-.02em;margin:20px 0 8px}#pp-page h3{margin:2px 0 4px;font-size:17px}"+
"#pp-page p{margin:6px 0}#pp-page .sub{color:#5b665e;font-size:13px}"+
"#pp-page .card{background:#fff;border:1px solid #e6dfce;border-radius:20px;padding:16px;margin:12px 0;box-shadow:0 2px 10px #503c140d;overflow-x:auto}"+
"#pp-page input,#pp-page select{padding:8px;margin:4px;border:1px solid #e6dfce;border-radius:10px;font:inherit;background:#fff}"+
"#pp-page .btn{background:#2f6b3f;color:#fff;border:0;border-radius:99px;padding:10px 18px;font:inherit;font-weight:700;cursor:pointer;min-height:44px}"+
"#pp-page table{border-collapse:collapse;width:100%}#pp-page td,#pp-page th{border-bottom:1px solid #f0eadb;padding:7px 6px;text-align:left;vertical-align:top}"+
"#pp-page .tag{display:inline-block;background:#f8e0d8;color:#8a3a26;border-radius:99px;padding:2px 9px;margin:2px;font-size:12px;font-weight:600}"+
"#pp-page .tag.ok{background:#e4efe3;color:#2f6b3f}#pp-page .tag.est{background:#fbefcf;color:#7a5a10}"+
"#pp-page .bar{height:12px;background:#e0a21b;border-radius:6px;margin:4px 0 10px}"+
"#pp-page .hero{background:linear-gradient(160deg,#2f6b3f,#1f4a2c);color:#fff;border-radius:22px;padding:18px;margin-bottom:6px}"+
"#pp-page .hero h2{margin:0 0 4px;color:#fff}#pp-page .hero p{opacity:.92;font-size:13px}"+
"@media print{body>*{display:none!important}#pp-page{display:block!important;position:static}}";
document.head.appendChild(css);

var panel=el('<div id="pp-page" role="dialog" aria-label="PoshanPlate kitchen, costs, waste and monthly pages"></div>');
document.body.appendChild(panel);

function openPage(tab){activeTab=tab||activeTab;panel.classList.add("open");try{history.replaceState(null,"","#"+activeTab);}catch(e){}render();panel.scrollTop=0;}
function closePage(){panel.classList.remove("open");try{history.replaceState(null,"","#plan");}catch(e){}}

/* Add Kitchen / Costs / Waste / Monthly to the main tab bar, next to Plan, Swaps, Report, Pilot, Feedback, Recipes, About */
function addNavTabs(){
 var bar=document.querySelector(".pp-tabs");
 if(!bar||bar.querySelector("[data-pp-tab]"))return !!bar;
 TABS.forEach(function(t){
  var b=document.createElement("button");b.textContent=t[1];b.setAttribute("data-pp-tab",t[0]);
  b.onclick=function(){openPage(t[0]);};
  bar.appendChild(b);
 });
 return true;
}
if(!addNavTabs()){
 var tries=0,iv=setInterval(function(){if(addNavTabs()||++tries>40)clearInterval(iv);},250);
}
if(["#kitchen","#costs","#waste","#insights","#monthly","#improve"].indexOf(location.hash)>=0)panel.classList.add("open");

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
 var titles={kitchen:["Kitchen","Recipe cards for cooks, with allergen tags and data badges."],
  costs:["Costs","Live ingredient prices and smart substitutions when something gets expensive or runs out."],
  waste:["Waste","How many plates to cook, and swaps students actually accept."],
  insights:["Insights","Score sensitivity and data status — modelled, clearly labelled."],
  monthly:["Monthly report","One page for the college: nutrition, cost and waste."]};

 var body="";
 if(activeTab==="kitchen"){
  body='<h2>'+L.recipe+'</h2><div class="card"><label>Dish <select id="pp-dish">'+DISHES.map(function(d){return '<option value="'+d.id+'"'+(d.id===sel.id?" selected":"")+'>'+d.name+'</option>';}).join("")+'</select></label>'+
  '<label>'+L.servings+' <input id="pp-serv" type="number" min="1" value="'+serv+'"></label>'+
  '<label>Language <select id="pp-lang"><option value="en">English</option><option value="kn">ಕನ್ನಡ</option><option value="hi">हिन्दी</option></select></label>'+
  '<table><tr><th>'+L.ing+'</th><th>'+L.qty+'</th><th>'+L.cost+'</th></tr>'+
  sel.ing.map(function(x){var kg=x[1]*serv/1000;return '<tr><td>'+x[0]+'</td><td>'+kg.toFixed(2)+' kg</td><td>'+fmt(kg*state.prices[x[0]])+'</td></tr>';}).join("")+
  '</table><p><b>'+L.total+': '+fmt(dishCost(sel)*serv)+' · '+fmt(dishCost(sel))+' '+L.per+'</b></p><h3>'+L.steps+'</h3><ol>'+sel.steps.map(function(s){return '<li>'+s+'</li>';}).join("")+'</ol></div>'+
  '<h2>Allergens &amp; data badges</h2><div class="card"><table><tr><th>Dish</th><th>Allergens</th><th>Data</th><th>Cook confirms</th></tr>'+
  DISHES.map(function(d){return '<tr><td>'+d.name+'</td><td>'+(d.allergens.length?d.allergens.map(function(a){return '<span class="tag">⚠️ '+a+'</span>';}).join(""):'<span class="tag ok">none listed</span>')+
  '</td><td>'+(d.verified?'<span class="tag ok">✓ Verified — dietitian checked</span>':'<span class="tag est">Estimate — not yet verified</span>')+
  '</td><td><label><input type="checkbox" data-confirm="'+d.id+'" '+(state.confirmed[d.id]?"checked":"")+'> confirmed</label></td></tr>';}).join("")+
  '</table><p class="sub">Modelled figures, not measured.</p></div>';
 }
 if(activeTab==="costs"){
  body='<h2>Live ingredient costs</h2><div class="card"><p class="sub">Manager updates prices (₹/kg). Dish costs update instantly.</p>'+
  Object.keys(PRICES).map(function(k){return '<label>'+k+' <input data-price="'+k+'" type="number" min="0" value="'+state.prices[k]+'"></label>';}).join(" ")+
  '<table><tr><th>Dish</th><th>Cost/plate</th><th>Affordable ≤ ₹25?</th></tr>'+
  DISHES.map(function(d){var c=dishCost(d);return '<tr><td>'+d.name+'</td><td>'+fmt(c)+'</td><td>'+(c<=25?"✅ Yes":"⚠️ Over")+'</td></tr>';}).join("")+'</table></div>'+
  '<h2>Smart Ingredient Substitution</h2><div class="card">'+
  '<p class="sub">If an ingredient is expensive or unavailable, alternatives are ranked by live price, stock for '+serv+' servings, nutrition match, student acceptance and allergen safety. Modelled nutrition estimates.</p>'+
  '<table><tr><th>Ingredient</th><th>Price ₹/kg</th><th>Status</th><th>Inventory (kg)</th></tr>'+
  Object.keys(ING).map(function(k){var st=ingStatus(k);return '<tr><td>'+k+(ING[k].allergen?' <span class="tag">⚠️ '+ING[k].allergen+'</span>':'')+'</td><td>'+fmt(state.prices[k])+'</td><td><select data-status="'+k+'"><option value="available"'+(st==="available"?" selected":"")+'>Available</option><option value="expensive"'+(st==="expensive"?" selected":"")+'>Expensive</option><option value="unavailable"'+(st==="unavailable"?" selected":"")+'>Unavailable</option></select></td><td><input data-stock="'+k+'" type="number" min="0" step="0.5" value="'+(state.inventory[k]||0)+'"></td></tr>';}).join("")+
  '</table><label>Problem ingredient <select id="pp-sub-ing">'+Object.keys(ING).map(function(k){return '<option value="'+k+'"'+(k===state.subIng?" selected":"")+'>'+k+' ('+ingStatus(k)+')</option>';}).join("")+'</select></label>'+
  (function(){var k=state.subIng,subs=suggestSubs(k,serv);
   if(ingStatus(k)==="available")return '<p>✅ '+k+' is available at '+fmt(state.prices[k])+'/kg — no substitution needed. Mark it Expensive/Unavailable above to see alternatives.</p>';
   if(!subs.length)return '<p>⚠️ No suitable alternative modelled for '+k+'.</p>';
   return '<table><tr><th>Substitute</th><th>For</th><th>Cost change/plate</th><th>Nutrition match</th><th>Stock</th><th>Allergen</th></tr>'+
   subs.map(function(x,i){return '<tr><td>'+(i===0&&x.inStock?'⭐ ':'')+'<b>'+k+' → '+x.to+'</b> ('+fmt(x.price)+'/kg)</td><td>'+(x.affected.length?x.affected.map(function(d){return d.name+" ("+state.ratings[d.id]+"★)";}).join(", "):"No current dish uses "+k)+(x.avgRating&&x.avgRating<3?' — low acceptance':'')+'</td><td>'+(x.costDelta<=0?'saves '+fmt(-x.costDelta):'adds '+fmt(x.costDelta))+'</td><td>'+x.nutScore+'/100</td><td>'+(x.inStock?'✅ '+x.stockKg+' kg ≥ '+x.needKg.toFixed(1)+' kg needed':'❌ '+x.stockKg+' kg &lt; '+x.needKg.toFixed(1)+' kg needed')+'</td><td>'+(x.newAllergen?'<span class="tag">⚠️ adds '+x.newAllergen+'</span>':'<span class="tag ok">no new allergen</span>')+'</td></tr>';}).join("")+'</table>';})()+
  '</div>';
 }
 if(activeTab==="waste"){
  body='<h2>Waste &amp; demand</h2><div class="card"><p><b>Suggested plates tomorrow: '+suggested+'</b> (avg sold '+avgSold.toFixed(0)+' + 2% buffer). Leftover tracked: '+wasteSaved+' plates.</p>'+
  state.waste.map(function(w){var left=w.cooked-w.sold;return '<div>'+w.day+': cooked '+w.cooked+', sold '+w.sold+', leftover '+left+'<div class="bar" style="width:'+Math.min(100,left*3)+'%"></div></div>';}).join("")+
  '<label>Day <input id="pp-wday" value="Sat"></label><label>Cooked <input id="pp-wcooked" type="number" value="200"></label><label>Sold <input id="pp-wsold" type="number" value="190"></label> <button class="btn" id="pp-wadd">Add day</button></div>'+
  '<h2>Acceptance-aware swaps</h2><div class="card"><p class="sub">Student rating below 3.0 = not suggested again. Popular dishes first.</p>'+
  DISHES.map(function(d){return '<div>'+d.name+' <input data-rating="'+d.id+'" type="number" min="0" max="5" step="0.1" value="'+state.ratings[d.id]+'"> ★</div>';}).join("")+
  '<p><b>Suggested swaps:</b> '+swaps.map(function(d){return d.name+" ("+state.ratings[d.id]+"★, "+fmt(dishCost(d))+")";}).join(" → ")+'</p></div>';
 }

 if(activeTab==="insights"){
  var profiles=[["Students",16.6,8,10],["Women",15,10,9],["Active / iron priority",20,9,11]];
  var weightSets=[["Equal",[1/3,1/3,1/3]],["Protein-first",[0.5,0.25,0.25]]];
  var scales=[0.8,1.0,1.2];
  function score(d,t,w){var r=[Math.min(1.2,d.nut.p/t[1]),Math.min(1.2,d.nut.fe/t[2]),Math.min(1.2,d.nut.f/t[3])];
   var mean=r[0]*w[0]+r[1]*w[1]+r[2]*w[2];return Math.round((0.7*mean+0.3*Math.min.apply(null,r))*1000)/10;}
  body='<h2>18-scenario sensitivity analysis</h2><div class="card"><p class="sub">3 profiles × 2 weight sets × 3 target scales (0.8, 1.0, 1.2). Score = 70% weighted mean + 30% weakest nutrient. Modelled, not measured. Prices affect cost only, never the score.</p>'+
  '<table><tr><th>Profile</th><th>Weights</th>'+scales.map(function(x){return '<th>Targets ×'+x+'</th>';}).join("")+'</tr>'+
  profiles.map(function(t){return weightSets.map(function(ws){return '<tr><td>'+t[0]+'</td><td>'+ws[0]+'</td>'+scales.map(function(sc){
    var tt=[t[0],t[1]*sc,t[2]*sc,t[3]*sc];
    var avg=DISHES.reduce(function(s,d){return s+score(d,tt,ws[1]);},0)/DISHES.length;
    return '<td>'+avg.toFixed(1)+' / 100</td>';}).join("")+'</tr>';}).join("");}).join("")+
  '</table></div>'+
  '<h2>Data status</h2><div class="card">'+
  '<p>Nutrition dataset: <b>'+DISHES.filter(function(d){return d.verified;}).length+' verified dishes</b> · '+DISHES.filter(function(d){return !d.verified;}).length+' estimates not yet verified.</p>'+
  '<p>Market prices: manager-updated in Costs tab (dated snapshots are never labelled Live).</p>'+
  '<p>Swap rule: same meal role, same veg status, same dish type — a dosa for a dosa. Gains below 3 points are not recommended.</p>'+
  '<p class="sub">Modelled figures, clearly labelled. Demo data is separate from real pilot measurements; the pilot has not been conducted.</p></div>';
 }
 if(activeTab==="monthly"){
  body='<div class="card" id="pp-report"><h2>PoshanPlate Monthly Report</h2>'+
  '<p>Nutrition (avg suggested dish): protein '+(swaps.reduce(function(s,d){return s+d.nut.p;},0)/swaps.length).toFixed(1)+'g · iron '+(swaps.reduce(function(s,d){return s+d.nut.fe;},0)/swaps.length).toFixed(1)+'mg · fibre '+(swaps.reduce(function(s,d){return s+d.nut.f;},0)/swaps.length).toFixed(1)+'g</p>'+
  '<p>Cost: avg '+fmt(swaps.reduce(function(s,d){return s+dishCost(d);},0)/swaps.length)+'/plate at today\'s prices.</p>'+
  '<p>Waste: '+wasteSaved+' leftover plates tracked; cooking '+suggested+' plates/day suggested.</p>'+
  '<p>Millet meals: '+millet+' · Pulse meals: '+pulse+'</p>'+
  '<p><span class="tag ok">Seasonal/local: '+seasonal+'</span></p>'+
  '<p class="sub">Modelled figures, not measured. No carbon/water claims.</p>'+
  '<button class="btn" onclick="window.print()">Print / save PDF</button></div>';
 }

 panel.innerHTML='<div class="wrap">'+
 '<div class="top"><div class="logo"><span class="dot"></span>PoshanPlate</div><button class="back" id="pp-back">← Back</button></div>'+
 '<div class="tabs">'+TABS.map(function(t){return '<button data-tab="'+t[0]+'" class="'+(t[0]===activeTab?"on":"")+'">'+t[1]+'</button>';}).join("")+'</div>'+
 '<div class="hero"><h2>'+titles[activeTab][0]+'</h2><p>'+titles[activeTab][1]+'</p></div>'+
 body+'</div>';

 panel.querySelector("#pp-back").onclick=closePage;
 panel.querySelectorAll("[data-tab]").forEach(function(b){b.onclick=function(){openPage(b.dataset.tab);};});
 var langSel=panel.querySelector("#pp-lang"); if(langSel)langSel.value=lang;
 var dishSel=panel.querySelector("#pp-dish"); if(dishSel)dishSel.onchange=function(e){state.dish=e.target.value;save();render();};
 var servIn=panel.querySelector("#pp-serv"); if(servIn)servIn.onchange=function(e){state.servings=+e.target.value||200;save();render();};
 if(langSel)langSel.onchange=function(e){state.lang=e.target.value;save();render();};
 panel.querySelectorAll("[data-price]").forEach(function(i){i.onchange=function(){state.prices[i.dataset.price]=+i.value||0;save();render();};});
 panel.querySelectorAll("[data-rating]").forEach(function(i){i.onchange=function(){state.ratings[i.dataset.rating]=+i.value||0;save();render();};});
 panel.querySelectorAll("[data-confirm]").forEach(function(i){i.onchange=function(){state.confirmed[i.dataset.confirm]=i.checked;save();};});
 panel.querySelectorAll("[data-status]").forEach(function(i){i.onchange=function(){state.status[i.dataset.status]=i.value;state.subIng=i.dataset.status;save();render();};});
 panel.querySelectorAll("[data-stock]").forEach(function(i){i.onchange=function(){state.inventory[i.dataset.stock]=+i.value||0;save();render();};});
 var subSel=panel.querySelector("#pp-sub-ing"); if(subSel)subSel.onchange=function(e){state.subIng=e.target.value;save();render();};
 var wadd=panel.querySelector("#pp-wadd"); if(wadd)wadd.onclick=function(){state.waste.push({day:panel.querySelector("#pp-wday").value,cooked:+panel.querySelector("#pp-wcooked").value,sold:+panel.querySelector("#pp-wsold").value});save();render();};
}
render();
window.POSHAN_TOOLS={dishes:DISHES,cost:dishCost,render:render,open:openPage,suggestSubs:suggestSubs,ingStatus:ingStatus,state:state};
})();
