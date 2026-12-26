/* Icons and lesson diagrams for the FREC prep course. FIG keys are "moduleId:sectionIndex". */

var ICON={
shield:'<path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
clipboard:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM9 11h6M9 15h4"/>',
drop:'<path d="M12 3c3 4.5 6 8 6 11a6 6 0 0 1-12 0c0-3 3-6.5 6-11z"/>',
wind:'<path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h8"/>',
cylinder:'<rect x="8" y="7" width="8" height="14" rx="3"/><path d="M10 7V3h4v4M8 11h8"/>',
heartPulse:'<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/><path d="M6.5 12h3l1.5-3 2 5 1.2-2h3.3"/>',
lungs:'<path d="M12 4v7M12 11l-2 2M12 11l2 2"/><path d="M9 8c-3 0-5 4.5-5 8.5 0 1.7 1 2.5 2.5 2.5C8.6 19 10 18 10 16V9a1 1 0 0 0-1-1zM15 8c3 0 5 4.5 5 8.5 0 1.7-1 2.5-2.5 2.5-2.1 0-3.5-1-3.5-3V9a1 1 0 0 1 1-1z"/>',
heart:'<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
thermo:'<path d="M10 4a2 2 0 0 1 4 0v10a4 4 0 1 1-4 0z"/><path d="M12 9v7"/>',
flame:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 0 2 1 3 2 3 0-3-1-5.5.5-8z"/>',
bone:'<path d="M7.5 4.5a2.5 2.5 0 0 0-3 3 2.5 2.5 0 0 0 2.5 3.5l6 6a2.5 2.5 0 0 0 3.5 2.5 2.5 2.5 0 0 0 3-3 2.5 2.5 0 0 0-2.5-3.5l-6-6A2.5 2.5 0 0 0 7.5 4.5z"/>',
body:'<circle cx="12" cy="4.5" r="2"/><path d="M12 7v7M7 10h10M12 14l-3.5 6M12 14l3.5 6"/>',
wave:'<path d="M2 12h4l2-5 3 10 3-12 2 7h6"/>',
bolt:'<path d="M13 2L5 13h6l-1 9 8-11h-6z"/>',
steth:'<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M10 13v3a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="12" r="2"/>',
pill:'<path d="M10.5 3.5a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7-7z"/><path d="M7 7l7 7"/>',
baby:'<circle cx="12" cy="8" r="4"/><path d="M5 21c1-4 4-6 7-6s6 2 7 6"/><path d="M10.5 8h.01M13.5 8h.01"/>',
brain:'<path d="M9.5 4A2.5 2.5 0 0 0 7 6.5 3 3 0 0 0 4.5 11a3 3 0 0 0 1.5 5 3 3 0 0 0 6 1.5V5.5A2 2 0 0 0 9.5 4zM14.5 4A2.5 2.5 0 0 1 17 6.5a3 3 0 0 1 2.5 4.5 3 3 0 0 1-1.5 5 3 3 0 0 1-6 1.5"/>',
alert:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
hand:'<path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11M11 10.5V4a1.5 1.5 0 0 1 3 0v6.5M14 10.5V6a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-.5A6 6 0 0 1 5.3 17l-2-3.6a1.5 1.5 0 0 1 2.6-1.5L8 14"/>',
play:'<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/>',
check:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 9l2 2 4-4M8 16h8"/>',
cards:'<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v12"/>',
hash:'<path d="M5 9h14M5 15h14M10 4L8 20M16 4l-2 16"/>',
book:'<path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
award:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7"/>',
home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
back:'<path d="M15 5l-7 7 7 7"/>',
next:'<path d="M9 5l7 7-7 7"/>',
person:'<circle cx="12" cy="5" r="3"/><path d="M6 21v-5a6 6 0 0 1 12 0v5"/>'
};
function ico(n,c){return `<svg viewBox="0 0 24 24" class="ico ${c||""}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[n]||ICON.clipboard}</svg>`}

var MICON={role:"shield",scene:"clipboard",bleed:"drop",air:"wind",oxy:"cylinder",bls:"heartPulse",resp:"lungs",med1:"heart",med2:"thermo",burn:"flame",trauma:"bone",ap:"body",
f4role:"shield",f4assess:"steth",f4ecg:"wave",f4ils:"bolt",f4airway:"wind",f4resp:"lungs",f4cardio:"heart",f4medical:"pill",f4trauma:"bone",f4special:"baby",f4mental:"brain",f4major:"alert",
f5intro:"cap",f5history:"chat",f5exam:"steth",f5pharm:"pill"};

var FIG=(function(){
const flow=(s,h)=>`<div class="flow${h?" h":""}">${s.map(x=>`<div class="fs ${x[2]||""}"><b>${x[0]}</b>${x[1]?`<span>${x[1]}</span>`:""}</div>`).join(`<i class="fa" aria-hidden="true">${h?"→":"↓"}</i>`)}</div>`;
const stats=s=>`<div class="fstats">${s.map(x=>`<div class="${x[2]||""}"><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div>`;
const tiles=s=>`<div class="ftiles n${s.length}">${s.map(x=>`<div class="${x[2]||""}"><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div>`;
const cols=s=>`<div class="fcols">${s.map(x=>`<div class="${x[2]||""}"><b>${x[0]}</b><ul>${x[1].map(y=>`<li>${y}</li>`).join("")}</ul></div>`).join("")}</div>`;
const tree=r=>`<div class="tree">${r.map(x=>`<div class="tq"><span>${x[0]}</span><em class="${x[2]||""}">${x[1]}</em></div>`).join('<i class="fa" aria-hidden="true">No ↓</i>')}</div>`;
const scale=(lo,hi,seg,ticks)=>{const p=v=>((v-lo)/(hi-lo)*100).toFixed(2);return `<div class="scale"><div class="bar">${seg.map(s=>`<i class="${s[2]}" style="left:${p(s[0])}%;width:${(p(s[1])-p(s[0])).toFixed(2)}%"></i>`).join("")}</div><div class="ticks">${ticks.map(t=>`<span style="left:${p(t)}%">${t}</span>`).join("")}</div><ul class="legend">${seg.filter(s=>s[3]).map(s=>`<li><i class="${s[2]}"></i>${s[3]}</li>`).join("")}</ul></div>`};
const svgw=(vb,inner,label)=>`<svg viewBox="${vb}" class="fsvg" role="img" aria-label="${label}">${inner}</svg>`;

const skin=svgw("0 0 360 180",`
<rect x="0" y="34" width="360" height="18" fill="#f2c9a5"/><rect x="0" y="52" width="360" height="50" fill="#f4aaa2"/><rect x="0" y="102" width="360" height="42" fill="#f6dc8a"/><rect x="0" y="144" width="360" height="36" fill="#d9645a"/>
<g font-size="12" fill="#1a1a1a" font-weight="700"><text x="8" y="47">Epidermis</text><text x="8" y="80">Dermis: nerves, vessels, glands</text><text x="8" y="127">Subcutaneous fat</text><text x="8" y="166" fill="#fff">Muscle</text></g>
<g stroke="#0b2a20" stroke-width="3" fill="#0b2a20"><line x1="215" y1="22" x2="215" y2="44"/><path d="M209 42l6 8 6-8z"/><line x1="275" y1="22" x2="275" y2="92"/><path d="M269 90l6 8 6-8z"/><line x1="335" y1="22" x2="335" y2="134"/><path d="M329 132l6 8 6-8z"/></g>
<g font-size="11" font-weight="700" fill="currentColor" text-anchor="middle"><text x="215" y="15">Superficial</text><text x="275" y="15">Partial</text><text x="335" y="15">Full</text></g>`,"Skin layers and burn depths");

const nines=svgw("0 0 220 270",`
<g fill="#cfe9dd" stroke="#0b5c44" stroke-width="2"><circle cx="110" cy="30" r="22"/><rect x="78" y="58" width="64" height="94" rx="8"/><rect x="44" y="60" width="28" height="90" rx="10"/><rect x="148" y="60" width="28" height="90" rx="10"/><rect x="80" y="158" width="28" height="104" rx="10"/><rect x="112" y="158" width="28" height="104" rx="10"/></g>
<g font-weight="800" fill="#0b2a20" text-anchor="middle"><text x="110" y="35" font-size="13">9%</text><text x="110" y="100" font-size="13">18% front</text><text x="110" y="118" font-size="13">18% back</text><text x="58" y="110" font-size="12">9%</text><text x="162" y="110" font-size="12">9%</text><text x="94" y="214" font-size="12">18%</text><text x="126" y="214" font-size="12">18%</text><text x="110" y="168" font-size="10">1%</text></g>`,"Rule of nines for adult burns");

const pqrst=svgw("0 0 240 125",`<rect width="240" height="125" fill="url(#ecgGrid)" rx="6"/>
<path d="M0 80H40Q50 66 60 80H72L76 87L82 20L88 97L93 80H110Q125 58 140 80H240" fill="none" stroke="#1b1b1b" stroke-width="2.2" stroke-linejoin="round"/>
<g font-size="13" font-weight="800" fill="#0b5c44" text-anchor="middle"><text x="50" y="60">P</text><text x="72" y="98">Q</text><text x="82" y="14">R</text><text x="92" y="111">S</text><text x="125" y="52">T</text></g>
<g stroke="#d42a1f" stroke-width="1.6"><path d="M40 104V110H76V104"/><path d="M76 114V120H93V114"/></g>
<g font-size="10" font-weight="700" fill="#d42a1f"><text x="44" y="102">PR</text><text x="96" y="122">QRS</text></g>`,"Labelled ECG complex");

const pat=svgw("0 0 300 200",`<path d="M150 34L44 172H256Z" fill="#cfe9dd" stroke="#0b5c44" stroke-width="3"/>
<g font-weight="800" font-size="14" fill="currentColor" text-anchor="middle"><text x="150" y="22">Appearance</text><text x="58" y="194">Work of breathing</text><text x="244" y="194">Circulation to skin</text></g>
<text x="150" y="132" font-size="12" font-weight="700" fill="#0b2a20" text-anchor="middle">From the doorway</text>`,"Paediatric Assessment Triangle");

const ppl=n=>Array.from({length:n},()=>`<svg viewBox="0 0 24 24" class="pp" aria-hidden="true" fill="currentColor"><circle cx="12" cy="6" r="4"/><path d="M4 22v-4a8 8 0 0 1 16 0v4z"/></svg>`).join("");
const step123=`<div class="ftiles n3"><div class="g"><b>${ppl(1)}</b><span>1 casualty: approach normally</span></div><div class="y"><b>${ppl(2)}</b><span>2 casualties: approach with caution</span></div><div class="r"><b>${ppl(3)}</b><span>3 or more: don't approach. Isolate, withdraw, call for help</span></div></div>`;

const als=`<div class="als">${flow([["Unresponsive, not breathing normally"],["Call for help, CPR 30:2","Attach the defibrillator"],["Assess the rhythm"]])}${cols([["Shockable: VF or pulseless VT",["1 shock","Straight back to CPR for 2 minutes","After the 3rd shock: adrenaline 1 mg and amiodarone 300 mg","Adrenaline every 3–5 minutes"],"r"],["Non-shockable: PEA or asystole",["CPR for 2 minutes","Adrenaline 1 mg as soon as possible","Then every 3–5 minutes"],"k"]])}</div>`;

const calc=`<div class="calc"><p class="eq">Volume = <span>dose wanted</span> ÷ <span>stock strength</span> × <span>stock volume</span></p><p>Need 300 mg; stock is 150 mg in 3 ml: 300 ÷ 150 × 3 = <b>6 ml</b></p></div>`;

const ecgCta=`<a class="cta" href="#ecg">${ico("wave")}<span><b>Practise with the rhythm trainer</b>New strips every time, 14 rhythms</span></a>`;

return {
"role:1":flow([["Understand","the information"],["Retain","it long enough"],["Weigh up","the options"],["Communicate","a decision"]],1)+`<p class="cap">Fail any one: no capacity for that decision</p>`,
"role:2":tiles([["A","Age","g"],["T","Time of incident","g"],["M","Mechanism","y"],["I","Injuries","y"],["S","Signs","r"],["T","Treatment","r"]]),
"scene:1":tree([["Walking?","Yes: P3","g"],["Catastrophic bleeding?","Yes: treat it, then P1","r"],["Talking?","Yes: penetrating injury front or back? P1 if so, otherwise P2","y"],["Breathing once the airway is open?","Yes: recovery position, P1","r"],["Not breathing","CPR only if resources allow","k"]]),
"scene:2":`<div class="ftiles n6 abc2"><div class="r"><b>&lt;C&gt;</b><span>Catastrophic bleeding</span></div><div><b>A</b><span>Airway</span></div><div><b>B</b><span>Breathing</span></div><div><b>C</b><span>Circulation</span></div><div><b>D</b><span>Disability</span></div><div><b>E</b><span>Exposure</span></div></div>`,
"scene:3":stats([["12–20","adult breaths a minute"],["60–100","adult heart rate"],["94–98%","SpO2"],["Under 2 s","capillary refill"]]),
"bleed:1":stats([["5–7 cm","tourniquet above the wound","r"],["Not over","a joint"],["Write","the time on"],["Never","loosen it","r"]]),
"bleed:3":flow([["Anxious","","y"],["Heart rate rises","","y"],["Pale, cool, clammy","","y"],["Refill over 2 s","","o"],["Fast breathing","","o"],["Confused","","o"],["BP falls","late sign","r"],["Unresponsive","","r"]],1),
"air:1":tiles([["Snoring","tongue or soft tissue blocking","y"],["Gurgling","fluid: suction","y"],["Stridor","upper airway narrowing","r"],["Wheeze","lower airways narrowed","g"]]),
"air:4":flow([["Encourage coughing","while they can cough and speak","g"],["Up to 5 back blows","","y"],["Up to 5 abdominal thrusts","infants: up to 5 chest thrusts","y"],["Repeat the cycle","",""],["Unresponsive?","999 and start CPR","r"]]),
"oxy:0":scale(80,100,[[80,88,"r","Below 88%: too low"],[88,92,"y","88–92%: patients at risk of CO2 retention"],[94,98,"g","94–98%: most acutely ill patients"]],[80,88,92,94,98,100]),
"oxy:1":stats([["2–6","L/min nasal cannulae"],["5–10","L/min simple mask"],["15","L/min non-rebreather","r"],["24 / 28%","Venturi for CO2 retainers"]]),
"oxy:2":stats([["460 L","CD cylinder"],["340 L","D cylinder"],["≈30 min","full CD at 15 L/min"],["White","shoulder: medical oxygen"]]),
"bls:0":flow([["Danger","is it safe?"],["Response","shake and shout"],["Call 999 on speaker","new in 2025: before checking breathing","r"],["Airway and breathing","up to 10 seconds"],["CPR 30:2","","y"],["AED","as soon as it arrives","g"]]),
"bls:1":stats([["5–6 cm","depth","r"],["100–120","a minute","y"],["30:2","compressions to breaths"],["2 min","then swap compressor"]]),
"bls:3":stats([["5","rescue breaths first","y"],["15:2","compressions to breaths"],["⅓","of chest depth, max 6 cm"],["2 thumbs","infant technique (2025)","g"]]),
"resp:1":cols([["Moderate",["Talks in sentences","Symptoms increasing","Peak flow 50–75%"],"y"],["Acute severe",["Can't finish a sentence","RR 25+ or HR 110+","Peak flow 33–50%"],"o"],["Life-threatening",["Silent chest, blue lips","SpO2 under 92%","Exhausted or confused","Peak flow under 33%"],"r"]]),
"med1:1":`<div class="ftiles n4 abc2"><div class="r"><b>F</b><span>Face drooping</span></div><div><b>A</b><span>Arm weakness</span></div><div><b>S</b><span>Speech problems</span></div><div class="g"><b>T</b><span>Time to call 999</span></div></div>`,
"med1:2":stats([["RR 25+","breathing rate","r"],["HR 131+","heart rate","r"],["SBP 90 or less","systolic BP","r"],["New confusion","or responds only to voice or pain","r"]])+`<p class="cap">Any one of these is a red flag (each scores 3 on NEWS2)</p>`,
"med2:0":scale(0,20,[[0,4,"r","Below 4.0 mmol/L: hypo, treat now"],[4,7,"g","4–7: normal range"],[7,20,"y","Higher: raised; very high and unwell, think DKA or HHS"]],[0,4,7,11,15,20]),
"med2:2":flow([["Recognise","sudden airway, breathing or circulation problems","r"],["999","say anaphylaxis"],["Adrenaline auto-injector","outer thigh, note the time","y"],["Lie down","sit up with legs out if breathing is hard"],["Not better after 5 min?","second dose, other thigh","r"]]),
"burn:0":skin,
"burn:1":flow([["Cool","20 min cool running water","g"],["Call","999 or hospital if it meets the criteria","y"],["Cover","cling film in strips, never wrapped","g"]],1),
"ap:0":flow([["Body","","b"],["Vena cavae","","b"],["Right atrium","","b"],["Right ventricle","","b"],["Pulmonary artery","deoxygenated","b"],["Lungs","gas exchange","k"],["Pulmonary veins","oxygenated","r"],["Left atrium","","r"],["Left ventricle","thickest wall","r"],["Aorta","","r"],["Body","","r"]],1),
"ap:2":stats([["21%","oxygen in air"],["16%","oxygen in breathed-out air"],["≈500 ml","one normal breath"],["CO2","drives the urge to breathe"]]),
"f4role:3":flow([["Description"],["Feelings"],["Evaluation"],["Analysis"],["Conclusion"],["Action plan","","g"]],1)+`<p class="cap">Gibbs' reflective cycle</p>`,
"f4assess:1":stats([["80%","of arm circumference covered by the cuff"],["2 mmHg/s","deflation speed"],["1st sound","systolic","r"],["Silence","diastolic","g"]]),
"f4assess:2":cols([["Eyes: 4",["4 spontaneous","3 to voice","2 to pressure","1 none"],"g"],["Verbal: 5",["5 orientated","4 confused","3 words","2 sounds","1 none"],"y"],["Motor: 6",["6 obeys","5 localises","4 withdraws","3 abnormal flexion","2 extension","1 none"],"r"]]),
"f4assess:4":scale(0,10,[[0,5,"g","0–4: low"],[5,7,"y","5–6, or any single 3: urgent response"],[7,10,"r","7 or more: emergency response"]],[0,5,7,10]),
"f4ecg:0":flow([["SA node","the pacemaker","r"],["Atria","P wave"],["AV node","short pause: PR interval","y"],["Bundle of His",""],["Bundle branches",""],["Purkinje fibres","QRS complex","g"]])+pqrst,
"f4ecg:1":stats([["0.04 s","small square"],["0.2 s","large square"],["5 large","= 1 second"],["300 ÷ n","rate (regular rhythm)","g"]]),
"f4ecg:3":ecgCta,
"f4ils:0":als,
"f4ils:1":cols([["4 Hs",["Hypoxia","Hypovolaemia","Hypo- or hyperkalaemia, metabolic","Hypothermia or hyperthermia"],"g"],["4 Ts",["Thrombosis, coronary or pulmonary","Tension pneumothorax","Tamponade","Toxins"],"r"]]),
"f4airway:0":flow([["Position"],["Suction"],["OPA or NPA"],["BVM","","y"],["SGA (i-gel)","","o"],["Tube","clinicians","r"]],1),
"f4airway:1":stats([["Size 3","30–60 kg"],["Size 4","50–90 kg","g"],["Size 5","90 kg and over"]]),
"f4airway:3":stats([["50:50","nitrous oxide : oxygen"],["≈2 min","to take effect"],["Self only","never held on for them","r"],["Blue","body, blue and white shoulder"]]),
"f4medical:2":`<div class="quad"><div><b>Right upper</b><span>Liver, gallbladder</span></div><div><b>Left upper</b><span>Spleen, stomach</span></div><div><b>Right lower</b><span>Appendix</span></div><div><b>Left lower</b><span>Bowel</span></div></div><p class="cap">The patient's right is on your left as you face them</p>`,
"f4trauma:4":nines,
"f4special:0":pat,
"f4special:2":flow([["1st stage","contractions; cervix opens to 10 cm"],["2nd stage","full dilation to birth","y"],["3rd stage","birth to placenta","g"]],1),
"f4special:3":flow([["Dry, warm, stimulate","start the clock"],["Assess","tone, breathing, heart rate"],["5 inflation breaths","2–3 s each, in air for a term baby","y"],["Chest rising?","if not: position, jaw thrust, two-person"],["Ventilate","about 30 a minute","g"],["HR under 60 after 30 s?","compressions 3:1","r"]]),
"f4major:0":tiles([["Co-locate","",""],["Communicate","",""],["Coordinate","",""],["Jointly understand risk","","y"],["Shared situational awareness","","g"]]),
"f4major:2":step123,
"f5history:0":flow([["PC"],["HPC","SOCRATES"],["PMH"],["DH","and allergies"],["FH"],["SH","and ICE","y"],["Systems review","","g"]],1),
"f5exam:0":flow([["Inspect"],["Palpate"],["Percuss"],["Auscultate","","g"]],1)+`<p class="cap">Compare left with right throughout</p>`,
"f5exam:1":tiles([["Resonant","normal lung","g"],["Dull","fluid or consolidation","y"],["Hyper-resonant","air: pneumothorax","r"]]),
"f5pharm:0":flow([["Absorption"],["Distribution"],["Metabolism","mainly liver","y"],["Excretion","mainly kidneys","g"]],1),
"f5pharm:3":calc
};
})();
