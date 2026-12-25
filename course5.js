/* FREC 5 (FREUC 5) prep course: started. Overview, first modules and a roadmap. Registered in bank5.js. */

var META={
title:"FREC 5 prep course",short:"FREC 5",key:"frec5prep",preview:true,
sub:"A head start on the Level 5 Diploma in First Response Emergency and Urgent Care: what it involves, how to prepare, and the first clinical modules on history taking, examination and medicines.",
startH:"Start here: from FREC 4 to FREC 5",
startLead:"FREC 5 (Qualsafe calls it FREUC 5) is a diploma, not a short course: classroom study, academic work and hundreds of hours of supervised clinical placement. It moves you from following protocols to making clinical decisions, including whether a patient needs hospital at all.",
cols:["Topic","FREC 4 gave you","FREC 5 adds"],
planH:"Long-range plan",
planLead:"FREC 5 needs FREC 4 first, plus experience and practical arrangements that take months. Use these phases to get ready.",
modLead:"This course is being built in stages. These first modules cover skills that underpin the whole diploma; the roadmap below shows what's coming next.",
road:["Communication, equality and diversity","Medicolegal and ethics","Conflict resolution","Respiratory pathophysiology","Cardiovascular pathophysiology and 12-lead ECG interpretation","Nervous system pathophysiology","Endocrine system","Poisons and sepsis","Thermal injuries","Musculoskeletal system and trauma management","Assisting with paramedic skills","Major incident medical management","Reproductive system and obstetrics","Older patients","End of life care","Mental health assessment","Paediatric BLS, ILS and assessment","Urgent care: minor illness and injury"],
assess:[
["2023 relaunch","Qualsafe relaunched FREUC 5 in 2023 with new content, a new assessment strategy and updated placement options. One provider lists 7 OSCEs and 1 skills test, plus a learner workbook, 2 invigilated exams, a professional practice portfolio, an academic portfolio and a Practice Assessment Document (PAD)."],
["Earlier structure","Before the relaunch, providers described about a week of online pre-course work, 15 classroom days (at least 104 hours), around 50 hours of self-directed study and 750 hours of clinical placement, with at least half on a 999 emergency ambulance."],
["Entry","Aged 18+ with FREC 4 (or a recognised equivalent). Providers also recommend Level 3 literacy and numeracy and competence in patient handling."],
["Placements","Arranged with an NHS ambulance service or a regulated independent ambulance provider. 999 placement hours have needed an emergency driving qualification. Competencies are signed off by registered clinicians or qualified technicians."],
["OSCEs","Objective structured clinical examinations: timed stations where you assess or treat a simulated patient while an examiner marks you against a checklist. Practise out loud and to time."],
["Check","Requirements vary by provider and have changed. Get the current specification and placement rules from your chosen centre before you commit."]
],
src:[
["Hart Emergency Medical Services, FREUC 5 overview (2023 relaunch, assessments)","https://hartems.squarespace.com/qa-frec5"],
["First Line Response, FREUC 5 structure, syllabus and entry requirements","https://firstlineresponse.co.uk/?p=3686"],
["Qualsafe prehospital care prospectus 2024","https://cdn.asp.events/CLIENT_Nineteen_F7A1E73F_5056_B725_6BE81DEAAC036B43/sites/ESS-2022/media/libraries/exhibitor-brochures/107155-Prehospital-Care-Prospectus-2024-FINAL.pdf"],
["MHRA, Yellow Card scheme","https://yellowcard.mhra.gov.uk/"]
]};

var BR=[
["Decisions","Follow protocols and escalate","Clinical reasoning: differential diagnosis and whether to convey, refer or discharge with safety netting"],
["History","Structured history","Deeper history with ICE, red flags and systems review"],
["Examination","Observations","Systematic respiratory, cardiovascular, abdominal and neurological examination"],
["Heart","Rhythm recognition","12-lead ECG interpretation"],
["Medicines","Employer policy, Schedule 19","Pharmacology, medicines law and drug calculations"],
["Care settings","Emergency care","Emergency and urgent care, including minor illness and injury"],
["Evidence","CPD log","Academic portfolio, reflective practice and using research"],
["Practice","Classroom scenarios","Hundreds of hours of supervised placement, documented in a PAD"]
];

var P=[
["Phase 1","Pass FREC 3 and FREC 4. Keep your CPD log going: the habit and the evidence carry forward."],
["Phase 2","Get real patient contact: event medical work, volunteering (such as St John Ambulance), workplace responder roles. Note every case you learn from in your reflection log."],
["Phase 3","Driving: a full car licence, then the C1 category (most front-line ambulances weigh over 3.5 tonnes), then an emergency response driving qualification if you want 999 placement hours."],
["Phase 4","Choose a provider and confirm their current FREUC 5 specification, costs, placement partners and timescales."],
["Phase 5","Work through these modules: history taking, examination and medicines. Practise examinations on friends and family."],
["Phase 6","Build academic skills: reading research, Harvard referencing and reflective writing (Gibbs or Driscoll). Start a small academic portfolio now."]
];

var N=[
["ICE","Ideas, Concerns, Expectations: the patient's own view"],
["S1 · S2","'Lub' (mitral and tricuspid close) · 'dub' (aortic and pulmonary close)"],
["MRC power 0–5","0 none, 1 flicker, 2 gravity eliminated, 3 against gravity, 4 some resistance, 5 normal"],
["Inspect, palpate, percuss, auscultate","Order of examination"],
["1 g = 1000 mg","1 mg = 1000 micrograms"],
["1% = 10 mg/ml","Percentage strength: grams per 100 ml"],
["1:1000 = 1 mg/ml","1:10,000 = 0.1 mg/ml"],
["Dose ÷ strength × volume","Volume to draw up"],
["Resonant · dull · hyper-resonant","Normal lung · fluid or consolidation · air (pneumothorax)"],
["9 regions, 4 quadrants","Abdominal map"]
];

var M=[
{id:"f5intro",t:"What FREC 5 involves and how to prepare",min:30,
efaw:"FREC 4 made you a capable crew member. FREC 5 asks you to think like a clinician: gather evidence, weigh possibilities, make and justify decisions, and learn from practice.",
s:[
["The qualification",[
"The Qualsafe Level 5 Diploma in First Response Emergency and Urgent Care (RQF), often called FREUC 5 or FREC 5, is for people providing emergency and urgent care alongside registered healthcare professionals.",
"It's the top of the FREC pathway and is used for advanced roles with independent ambulance services, events, industry and specialist settings. It isn't paramedic registration, which needs an approved degree and HCPC registration.",
"The syllabus covers communication and ethics, anatomy and pathophysiology of each body system, patient assessment, ECGs, pharmacology, trauma, major incidents, obstetrics, older people, end of life, mental health, paediatrics and urgent care."]],
["How it's structured and assessed",[
"Blended learning: online study before and during the course, an intensive classroom phase with simulation, then supervised clinical placements.",
"Older versions described 15 classroom days and 750 placement hours, at least half on a 999 emergency ambulance. The 2023 relaunch updated the content, assessments and placement options, so check the current numbers.",
"Assessments reported for the relaunched version include OSCEs, a skills test, a workbook, invigilated exams, professional and academic portfolios and a Practice Assessment Document signed off on placement."]],
["Practical requirements",[
"FREC 4 is the entry requirement. Providers also look for good literacy and numeracy and patient-handling competence.",
"Placements are arranged with an NHS ambulance service or a regulated independent ambulance provider, usually before the classroom phase ends. 999 placement hours have required an emergency driving qualification.",
"Driving route in the UK: full car licence, then C1 (vehicles 3.5–7.5 tonnes), then an emergency response ambulance driving course.",
"Sign-off is by registered or qualified clinicians, so build good relationships with mentors early."]],
["Academic skills you'll need",[
"Reflective writing: use Gibbs' cycle or Driscoll's What? So what? Now what? Be honest about what went wrong and what you'll change.",
"Using evidence: national guidelines (RCUK, NICE, JRCALC, BTS) and research papers. Ask: who wrote it, how big was the study, does it apply to my patients?",
"Referencing: most centres use Harvard style (author, year, title, publisher or journal). Keep references as you read; it saves hours later.",
"Plagiarism is copying others' work or ideas without credit; your portfolio must be your own work."]]
],
w:"FREC 5 isn't paramedic registration. Requirements changed in 2023, so get the current specification before you commit money or time."},

{id:"f5history",t:"Clinical reasoning and history taking",min:45,
efaw:"FREC 4 gave you a structured history. FREC 5 adds using it to reason: forming differential diagnoses, spotting red flags and deciding where the patient should go.",
s:[
["A complete history",[
"Presenting complaint, then the history of it: SOCRATES or OPQRST for pain, plus onset, duration, progression, what's been tried.",
"ICE: the patient's Ideas (what they think is wrong), Concerns (what worries them) and Expectations (what they hope will happen). It builds trust and shapes safe decisions.",
"Past medical and surgical history; drug history including over-the-counter, herbal and recreational drugs; allergies and what the reaction was.",
"Family history (heart disease, sudden death, clotting disorders, cancers) and social history (living situation, support, mobility, work, smoking, alcohol, driving).",
"Systems review: cardiovascular, respiratory, gastrointestinal, genitourinary, neurological, musculoskeletal, skin and mental health."]],
["Clinical reasoning",[
"Pattern recognition is fast and comes with experience, but it can mislead. Analytical (hypothesis-testing) reasoning is slower: list possibilities, then look for findings that support or rule out each.",
"Think worst first: rule out the conditions that could kill or disable before settling on the benign explanation (for example, chest pain: heart attack, aortic dissection, pulmonary embolism, tension pneumothorax).",
"Watch for bias: anchoring (sticking with your first idea), premature closure (stopping too soon), confirmation bias (only noticing evidence that fits) and labelling (the 'frequent caller' or 'just drunk').",
"Red flags are findings that point to serious disease and change your plan, such as chest pain with sweating, headache with fever and stiff neck, back pain with leg weakness or loss of bladder control."]],
["Decisions and safety netting",[
"Outcomes include conveying to an emergency department or specialist unit, referral to an alternative pathway (urgent care, GP, pharmacy, falls team, mental health team), or treating and discharging at home.",
"If you leave someone at home, safety netting is essential: explain what to expect, the specific warning signs, and exactly when and how to get help again. Check they understand and can act on it.",
"Document your reasoning: what you considered, what you found, what you decided and why, capacity, and the advice given.",
"If unsure, ask: use clinical advice lines and senior clinicians. Seeking advice is good practice, not weakness."]]
],
w:"Think worst first, and beware anchoring on the first idea. A discharge without clear safety netting isn't a safe decision."},

{id:"f5exam",t:"Clinical examination",min:55,
efaw:"FREC 4 gave you observations and focused checks. FREC 5 adds systematic examination of the main body systems, which is what OSCE stations test.",
s:[
["General approach",[
"Introduce yourself, explain, get consent, offer a chaperone for intimate examinations, wash your hands, expose appropriately while protecting dignity.",
"Start from the end of the bed: does the patient look well or unwell? Position, colour, breathing, distress, equipment around them.",
"Work in a fixed order: inspect, palpate, percuss, auscultate. Compare left with right. Explain findings as you go in OSCEs."]],
["Respiratory",[
"Inspect: rate, pattern, effort, chest shape and scars, symmetry of movement, cyanosis, finger clubbing, inhalers or oxygen nearby.",
"Palpate: trachea position, chest expansion (hands on the lower ribs; thumbs should move apart equally).",
"Percuss: resonant is normal; dull suggests fluid or consolidation; hyper-resonant suggests air (pneumothorax).",
"Auscultate front and back, top to bottom, side to side: vesicular sounds are normal; bronchial breathing suggests consolidation; wheeze means narrowed airways; crackles suggest fluid or infection; reduced or absent sounds suggest effusion, collapse or pneumothorax."]],
["Cardiovascular",[
"Hands: temperature, capillary refill, clubbing, tar staining. Pulse: rate, rhythm and character; compare radial pulses.",
"Blood pressure; neck veins (a raised jugular venous pressure suggests right heart failure or fluid overload).",
"Heart sounds: S1 ('lub') is the mitral and tricuspid valves closing; S2 ('dub') is the aortic and pulmonary valves closing. Extra sounds or murmurs need documenting.",
"Ankles and lower back for swelling (oedema); peripheral pulses in the legs."]],
["Abdominal",[
"Map it: four quadrants or nine regions. Inspect for distension, scars, bruising (bruising round the navel or in the flanks can mean internal bleeding).",
"Palpate lightly then deeply, starting away from the pain and watching their face. Note tenderness, guarding (tensing) and rebound tenderness (pain when you let go), which suggest peritonitis.",
"Percuss for dullness (fluid, masses) and listen for bowel sounds (absent or high-pitched tinkling can mean obstruction).",
"Feel for a pulsatile, expansile mass in older patients (aneurysm). In young men with lower abdominal or groin pain, consider testicular torsion: a time-critical emergency."]],
["Neurological",[
"Level of consciousness (GCS), pupils, speech and FAST.",
"Limbs: tone, power (MRC scale: 0 none, 1 flicker, 2 movement with gravity eliminated, 3 against gravity, 4 against some resistance, 5 normal), sensation, coordination (finger–nose, heel–shin) and gait if safe.",
"Simple cranial nerve checks: facial symmetry, eye movements, visual fields, tongue in the midline.",
"Meningism: neck stiffness and dislike of light with fever. Back pain with leg weakness, numbness in the saddle area or bladder problems suggests spinal cord compression (cauda equina): an emergency."]]
],
w:"Always compare left with right, and start palpating away from the pain. Saddle numbness or new bladder problems with back pain is an emergency."},

{id:"f5pharm",t:"Pharmacology and medicines management",min:50,
efaw:"FREC 4 gave you medicine checks and the law on emergency medicines. FREC 5 adds how drugs work, how the body handles them, the legal framework in more detail and accurate calculations.",
s:[
["How the body handles drugs",[
"Pharmacokinetics is what the body does to a drug: Absorption, Distribution, Metabolism (mainly in the liver) and Excretion (mainly by the kidneys). ADME.",
"Route affects speed: intravenous and intraosseous act fastest; then inhaled, intramuscular, sublingual and buccal; oral is slower and is partly broken down by the liver first (first-pass effect).",
"Half-life is the time for the blood level to fall by half. It explains why some drugs need repeat doses (and why naloxone can wear off before an opioid does).",
"Older people and those with kidney or liver problems may clear drugs slowly, so normal doses can build up."]],
["How drugs act",[
"Pharmacodynamics is what the drug does to the body, usually by acting on receptors.",
"Agonists activate receptors: salbutamol stimulates beta-2 receptors to relax airway muscle; adrenaline stimulates alpha and beta receptors (tightening blood vessels, strengthening the heartbeat, opening airways).",
"Antagonists block receptors: naloxone blocks opioid receptors, reversing opioid effects.",
"Therapeutic index: the gap between an effective dose and a harmful one. Narrow-index drugs need extra care.",
"Side effects are expected unwanted effects; adverse reactions are harmful; allergy is an immune reaction; interactions happen when one drug changes another's effect."]],
["Law and governance",[
"Human Medicines Regulations 2012: how medicines are classified (prescription-only, pharmacy, general sale) and the exemptions that let certain professionals or anyone in an emergency (Schedule 19) supply or give them.",
"Misuse of Drugs Regulations 2001: controlled drugs are placed in schedules with rules on storage, records and destruction (for example morphine is Schedule 2).",
"Patient Group Directions are for named registered professionals; Patient Specific Directions are written instructions for an individual patient.",
"Your organisation's medicines policy sets what you can give. Report suspected adverse reactions through the MHRA Yellow Card scheme."]],
["Drug calculations",[
"Units: 1 g = 1000 mg; 1 mg = 1000 micrograms. Write 'micrograms' in full to avoid errors.",
"Volume to draw up = dose required ÷ stock strength × stock volume. For example, 300 mg needed from 150 mg in 3 ml: 300 ÷ 150 × 3 = 6 ml.",
"Percentage strength is grams per 100 ml: 1% = 1 g in 100 ml = 10 mg/ml; 10% glucose = 100 mg/ml.",
"Ratio strength: 1:1000 means 1 g in 1000 ml = 1 mg/ml; 1:10,000 = 0.1 mg/ml.",
"Weight-based doses: dose (mg/kg) × weight (kg). Always estimate first, then calculate, then check with a colleague."]]
],
w:"Always estimate before you calculate, and write 'micrograms' in full. 1:1000 adrenaline is ten times stronger than 1:10,000."}
];

var SK=[
{id:"k5-history",t:"Full history with ICE",st:["Introduce yourself, confirm identity, consent.","Presenting complaint and history (SOCRATES).","Ideas, concerns and expectations.","Past medical, drug history and allergies (what reaction?).","Family and social history.","Systems review.","Summarise, check accuracy and explain the plan."],a:"A complete, logical history and genuine attention to the patient's view."},
{id:"k5-resp",t:"Respiratory examination",st:["Introduce, consent, expose the chest with dignity.","End of bed: breathing pattern, effort, colour, equipment.","Hands: clubbing, cyanosis, pulse rate.","Trachea and chest expansion.","Percuss front and back, comparing sides.","Auscultate front and back, comparing sides.","Summarise findings and next steps."],a:"Systematic order, side-to-side comparison and correct interpretation."},
{id:"k5-cardio",t:"Cardiovascular examination",st:["Introduce, consent, position at 45°.","Hands: temperature, capillary refill, clubbing.","Radial pulse rate, rhythm, character; BP.","Neck veins (JVP).","Listen at the four valve areas; time S1 with the pulse.","Check ankles and lower back for oedema; peripheral pulses.","Summarise findings."],a:"Recognising normal heart sounds and signs of heart failure."},
{id:"k5-abdo",t:"Abdominal examination",st:["Introduce, consent, lie flat with one pillow, expose with dignity.","Inspect for distension, scars, bruising.","Ask where it hurts; start palpating away from that area.","Light then deep palpation of all regions, watching their face.","Check for guarding, rebound and a pulsatile mass.","Percuss; listen for bowel sounds.","Summarise; consider hernias and testes as indicated."],a:"Gentle technique, watching the patient, and spotting peritonitis or aneurysm."},
{id:"k5-neuro",t:"Neurological limb examination",st:["GCS, pupils, speech.","Inspect for wasting or abnormal movements.","Tone in arms and legs.","Power using the MRC scale, comparing sides.","Sensation (light touch) in each limb.","Coordination: finger–nose, heel–shin.","Gait if safe; summarise."],a:"Comparing sides and correct MRC scoring."},
{id:"k5-calc",t:"Drug calculation check",st:["Read the order: drug, dose, route, patient weight if needed.","Read the stock: strength and volume.","Estimate the answer roughly.","Calculate: dose ÷ strength × volume.","Compare with your estimate.","Second person checks independently.","Document."],a:"Estimating first, accurate arithmetic and an independent check."}
];

var SC=[
{id:"s5-uti",t:"Stay at home or go to hospital?",set:"A 78-year-old woman has had burning when passing urine for 2 days. She's alert, eating and drinking, and lives with her husband. Observations: RR 16, SpO2 97%, pulse 84, BP 138/80, temperature 37.8 °C, NEWS2 1.",ans:["Full history with ICE: she wants to stay home and worries about hospital.","Screen for sepsis: no red flags; NEWS2 low; no new confusion.","Consider differentials: urine infection likely; ask about back pain, vomiting, blood in urine (kidney infection), catheter, diabetes.","Option: referral to GP or urgent care pathway for same-day review, rather than conveying, if local pathways and your scope allow.","Safety netting: if she becomes confused, shivery, breathless, vomits or stops passing urine, call 999. Confirm her husband understands.","Document reasoning, observations, capacity, advice and referral."],k:"A safe decision to leave someone at home rests on red-flag screening, a clear referral and specific safety netting."},
{id:"s5-breath",t:"Breathless smoker",set:"A 66-year-old man with COPD is more breathless than usual over 3 days, with green sputum. RR 26, SpO2 87% on air, pulse 108, temperature 38.2 °C.",ans:["ABCDE; sit him up; oxygen by Venturi mask aiming for 88–92% (check for an oxygen alert card).","Examine: reduced expansion on the right, dull to percussion at the right base, crackles and bronchial breathing there.","Findings suggest a right lower lobe pneumonia on top of COPD.","NEWS2 is high (RR 3, SpO2 3 on scale 1, temperature 1, pulse 1): urgent response; sepsis screen positive for red flags.","Convey; pre-alert. Document examination findings clearly."],k:"Examination findings (dull percussion, bronchial breathing, crackles) turn 'breathless' into a working diagnosis."},
{id:"s5-calc",t:"Calculation under pressure",set:"A clinician asks you to draw up 500 micrograms of adrenaline from a 1:1000 ampoule for an IM injection in anaphylaxis, and to check the dose with them.",ans:["Convert: 500 micrograms = 0.5 mg.","1:1000 = 1 mg/ml.","Volume = 0.5 mg ÷ 1 mg × 1 ml = 0.5 ml.","Estimate check: half of a 1 mg ampoule, so half a millilitre.","Independent check with the clinician; confirm route (IM, outer thigh) and the patient.","Document dose, time and site."],k:"Convert units first and confirm the strength. Mixing up 1:1000 and 1:10,000 gives a tenfold error."}
];

var G=[
["ADME","Absorption, distribution, metabolism, excretion"],
["Agonist / antagonist","A drug that activates / blocks a receptor"],
["Auscultation","Listening with a stethoscope"],
["Bronchial breathing","Harsh breath sounds over consolidated lung"],
["Cauda equina syndrome","Compression of spinal nerves causing saddle numbness and bladder problems"],
["Consolidation","Lung tissue filled with fluid or pus, as in pneumonia"],
["Differential diagnosis","The list of possible causes being considered"],
["First-pass effect","Breakdown of an oral drug by the liver before it reaches the circulation"],
["FREUC 5","Qualsafe's name for the Level 5 Diploma in First Response Emergency and Urgent Care"],
["Guarding","Tensing of abdominal muscles over a painful area"],
["Half-life","Time for a drug's blood level to fall by half"],
["HCPC","Health and Care Professions Council, which registers paramedics"],
["ICE","Ideas, concerns and expectations"],
["JVP","Jugular venous pressure, seen in the neck veins"],
["MRC scale","0–5 scale for muscle power"],
["OSCE","Objective structured clinical examination"],
["PAD","Practice Assessment Document, signed off on placement"],
["Percussion","Tapping the body to judge what lies beneath (air, fluid, solid)"],
["Pharmacodynamics","What a drug does to the body"],
["Pharmacokinetics","What the body does to a drug"],
["PSD","Patient Specific Direction"],
["Rebound tenderness","Pain when pressure is released, suggesting peritonitis"],
["Safety netting","Clear advice on what to watch for and when to seek help"],
["Therapeutic index","Gap between effective and harmful doses"],
["Yellow Card","MHRA scheme for reporting suspected side effects"]
];
