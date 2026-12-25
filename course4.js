/* FREC 4 prep course: lesson content. Registered with the app in bank4.js. */

var META={
title:"FREC 4 prep course",short:"FREC 4",key:"frec4prep",ecg:true,
sub:"Builds from FREC 3 to FREC 4 standard: advanced assessment and observations, ECG recognition with a rhythm trainer, immediate life support, childbirth, mental health, trauma equipment and major incidents.",
startH:"Start here: from FREC 3 to FREC 4",
startLead:"FREC 4 is the step from first responder to the level of an emergency care assistant on an ambulance. You'll take a fuller history, measure and interpret more observations, read heart rhythms, support resuscitation as part of a team and assist clinicians.",
cols:["Topic","FREC 3 gave you","FREC 4 adds"],
planH:"Eight-week study plan",
planLead:"Start once FREC 3 feels solid. Log your study hours in the CPD log as you go: they can count towards the 118 hours some centres ask for.",
modLead:"FREC 4 is taught in three components: patient assessment and management, emergency trauma care, and focused emergency and urgent care. These modules cover all three.",
assess:[
["Practical assessments","Immediate life support (adult), assessment and treatment of trauma, physiological observations, assisting with clinical interventions, and immobilisation and extrication equipment (centres group these into practical assessments and skills tests)."],
["Workbooks","Three learner workbooks, one per component, done in your own time."],
["Invigilated exams","An ECG recognition exam (reported as 15 minutes with a 50% pass mark) and an applied anatomy and physiology exam (reported as 45 minutes, where every question must be answered correctly). Check the exact rules with your centre."],
["Entry","Aged 18+, a valid FREC 3, and at some centres a CPD profile showing 118 hours of study or contextualised practice. Use the CPD log in this app."],
["Length","About five classroom days plus self-study: around 180 hours total qualification time, with at least 39 guided learning hours. You have up to 12 months to finish."],
["Tip","FREC 4 assessors expect you to work as part of a crew: brief, delegate, communicate, and hand over with ATMIST or SBAR. Say your observations out loud and say what they mean."]
],
src:[
["Resuscitation Council UK, Adult advanced life support guidelines 2025","https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-advanced-life-support-guidelines"],
["Resuscitation Council UK, Adult ALS algorithm 2025","https://www.resus.org.uk/sites/default/files/2025-10/Adult%20ALS%20algorithm%202025.pdf"],
["Resuscitation Council UK, Newborn life support 2025","https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/newborn-resuscitation-and-support-transition-infants-birth"],
["Resuscitation Council UK, Paediatric basic life support 2025","https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines"],
["British Thoracic Society, Emergency oxygen in prehospital settings","https://brit-thoracic.org.uk/document-library/guidelines/emergency-oxygen/web-appendix-5-summary-for-ambulance-and-prehospital-settings"],
["UK Sepsis Trust, Prehospital sepsis screening tool","https://sepsistrust.org/wp-content/uploads/2024/08/PH-16-2025-AMBU-16-001.pdf"],
["Faculty of Pre-Hospital Care, Crush injury consensus 2025","https://fphc.rcsed.ac.uk/the-faculty/about-us/news/2025/december/new-consensus-statement-on-the-pre-hospital-management-of-suspected-crush-injury"],
["NR Medical Training, FREC 4 course outline and assessments","https://nrmedical.squarespace.com/pre-hospital-training/first-response-emergency-care-frec-4-course"],
["Enhanced Care Services, FREC 4 entry and CPD profile requirements","https://cademy.io/embed/enhanced-care-services-ltd/qualsafe-frec-4"]
]};

var BR=[
["Role","First responder","Responder working alongside ambulance clinicians; the usual qualification for emergency care assistant roles"],
["History","SAMPLE","Full structured history: presenting complaint, history, past medical, drugs, family, social, systems review"],
["Observations","RR, pulse, SpO2, CRT, ACVPU","Blood pressure (manual and automated), full GCS, temperature, blood glucose, peak flow, NEWS2 scoring"],
["Heart","Pulse rate and rhythm","3- and 12-lead ECG placement and rhythm recognition (invigilated exam)"],
["Resuscitation","BLS and AED","Immediate life support as part of a team: rhythms, reversible causes, assisting with airway and drugs"],
["Airway","OPA, suction, BVM","Assisting with supraglottic airways and advanced airway management; capnography awareness"],
["Medical gases","Oxygen","Oxygen plus Entonox (and oxygen-driven nebulisers where in scope)"],
["Trauma","Tourniquets, MILS, splints","Scoop, vacuum mattress, extrication device, traction splint; burns by rule of nines"],
["Special groups","Child BLS","Childbirth and newborn life support, paediatric assessment, frailty and falls, mental health crisis, end of life"],
["Incidents","METHANE, Ten Second Triage","JESIP, command structures, CBRN: STEP 1-2-3 Plus and Remove, Remove, Remove"],
["Assisting","None","Preparing equipment for cannulation, infusions, airway and drug checks for clinicians"],
["Theory","MCQs and A&P","Workbooks, ECG recognition exam and an applied anatomy and physiology exam"]
];

var P=[
["Week 1","Bridge table, module 1 (role and governance) and module 2 (assessment). Practise taking a manual blood pressure on someone every day this week."],
["Week 2","Module 3 (ECG). Learn the conduction system and the five-step method, then do the rhythm trainer daily until you score 90%."],
["Week 3","Modules 4 (ILS) and 5 (airway and gases). Draw the ALS algorithm from memory; learn the 4 Hs and 4 Ts."],
["Week 4","Modules 6 (respiratory) and 7 (cardiac and circulation). Scenario drills on asthma, chest pain and the fast heart rate."],
["Week 5","Module 8 (medical, abdominal and poisoning). Learn the abdominal quadrants and the red flags for each."],
["Week 6","Module 9 (trauma and equipment). Skills lab: scoop, vacuum mattress, traction splint, extrication device."],
["Week 7","Modules 10 (children, older people, childbirth), 11 (mental health, end of life) and 12 (major incidents and assisting)."],
["Week 8","Full mocks, rhythm trainer every day, anatomy and physiology flashcards (the A&P exam needs every answer right)."]
];

var N=[
["0.04 s · 0.2 s","ECG small square · large square at 25 mm/s"],
["300 ÷ large squares","Heart rate from a regular ECG (or QRS in 6 s × 10)"],
["PR 0.12–0.20 s","3–5 small squares"],
["QRS under 0.12 s","Narrow complex: under 3 small squares"],
["Ride Your Green Bike","3-lead: red right arm, yellow left arm, green left leg (black right leg)"],
["V1, V2: 4th intercostal space","Either side of the sternum; V4 5th space mid-clavicular"],
["After 3 shocks","Adrenaline (then every 3–5 min) and amiodarone in VF/pVT"],
["Straight away","Adrenaline in PEA/asystole, then every 3–5 min"],
["4 Hs and 4 Ts","Reversible causes of cardiac arrest"],
["E4 V5 M6","GCS maximum 15; 8 or less means the airway is at risk"],
["NEWS2 5+ (or any 3)","Urgent clinical response; 7+ emergency response"],
["50% N2O / 50% O2","Entonox"],
["5 inflation breaths, 2–3 s each","Newborn not breathing (term: in air)"],
["HR under 60 after 30 s","Newborn: start compressions 3:1"],
["At least 60 s","Delayed cord clamping in a well baby"],
["1 and 5 minutes","APGAR scoring after birth"],
["Over 500 ml","Postpartum haemorrhage"],
["Adult: 9s","Rule of nines: head 9, each arm 9, front 18, back 18, each leg 18, perineum 1"],
["3 / 4 / 5","i-gel adult sizes: 30–60 kg / 50–90 kg / 90+ kg"],
["1 · 2 · 3+","CBRN STEP 1-2-3: approach normally · with caution · don't approach"]
];

var M=[
{id:"f4role",t:"Role, law and clinical governance",min:40,
efaw:"FREC 3 gave you consent, capacity, records and handover. FREC 4 adds working within a clinical governance system, medicines law, reflective practice and the responsibilities of a crew member.",
s:[
["Your role at FREC 4",[
"FREC 4 is widely used for emergency care assistant (ECA) and event or industrial medic roles, working with or under the direction of registered clinicians such as paramedics. Many ECA jobs also need an emergency driving qualification.",
"Scope of practice is set by your qualification and your employer's clinical governance: their protocols, skill sign-off and supervision. Two FREC 4 holders at different organisations may be allowed different skills.",
"Accountability: you're answerable for what you do and don't do. If you can't do something safely, say so and escalate.",
"Working as a crew: brief each other, share the plan out loud, use closed-loop communication ('Can you get the scoop? … Getting the scoop.'), and challenge unsafe practice respectfully."]],
["Law you need to know",[
"Consent and capacity build on FREC 3. In Northern Ireland the Mental Capacity Act (NI) 2016 is being brought in in stages; in England and Wales it's the Mental Capacity Act 2005. Best-interests decisions must be the least restrictive option and documented.",
"Mental health law: the Mental Health (Northern Ireland) Order 1986 and the Mental Health Act 1983 (England and Wales) give police and clinicians specific powers, such as removing someone to a place of safety. You don't use these powers, but you need to know they exist.",
"Medicines law: the Human Medicines Regulations 2012 control who can supply and give medicines. Schedule 19 lets anyone give certain medicines by injection to save a life, including adrenaline 1:1000 and naloxone.",
"Patient Group Directions (PGDs) let named registered professionals give set medicines to groups of patients. FREC holders can't work under PGDs, so any medicine you give depends on your employer's medicines policy and the law. Check yours.",
"Data protection: patient records fall under UK GDPR and the Data Protection Act 2018. Store and share only what's needed."]],
["Clinical governance and safety",[
"Clinical governance is how an organisation keeps care safe and improving: protocols, audit, training, incident reporting, complaints and learning.",
"Report incidents and near misses through your organisation's system. The aim is learning, not blame. Duty of candour: be open with patients when something has gone wrong.",
"Safeguarding: as FREC 3, plus awareness of modern slavery, county lines exploitation, female genital mutilation (FGM), and domestic abuse. Refer through your organisation's procedure; call police in an emergency.",
"Raising concerns (whistleblowing): you're protected when raising genuine concerns about patient safety in good faith."]],
["Records, handover and reflection",[
"Your patient report form or electronic record is a legal document: times, observations and their trends, what you did, the effect, and who you handed over to. Record refusals and capacity decisions in detail.",
"Handover: ATMIST for trauma, SBAR for medical cases. Lead with the life threats and what you need.",
"Reflective practice is the core of CPD. Gibbs' cycle: description, feelings, evaluation, analysis, conclusion, action plan. A shorter version: What? So what? Now what?",
"Look after yourself: critical incidents can affect anyone. Use debriefs and support schemes such as TRiM, and talk to someone you trust."]]
],
w:"FREC holders can't work under PGDs. Know what medicines your employer actually lets you give, and on what legal basis."},

{id:"f4assess",t:"Advanced assessment and observations",min:55,
efaw:"FREC 3 gave you <C>ABCDE, SAMPLE and basic observations. FREC 4 adds a full structured history, blood pressure, full GCS, temperature, blood glucose, peak flow and NEWS2 scoring.",
s:[
["Structured history",[
"Presenting complaint (PC), in their words.",
"History of presenting complaint (HPC). For pain use SOCRATES: Site, Onset, Character, Radiation, Associated symptoms, Time course, Exacerbating and relieving factors, Severity.",
"Past medical history (PMH), drug history (DH) including allergies and recent changes, family history (FH), social history (SH: lives alone? carers? smoking, alcohol, drugs, work).",
"Systems review: quick questions about each body system to catch what they didn't mention.",
"Open questions first, then closed. Use medication lists, care plans and family to fill gaps."]],
["Blood pressure",[
"Cuff size matters: the bladder should cover about 80% of the arm's circumference. Too small reads falsely high, too big falsely low.",
"Patient seated or lying, arm supported at heart level, no tight sleeves, not talking.",
"Manual method: find the radial pulse, inflate until it disappears and go 20–30 mmHg higher, place the stethoscope over the brachial artery, deflate at about 2 mmHg per second. Systolic is the first tapping sound (Korotkoff phase 1); diastolic is when the sounds disappear (phase 5).",
"Automated machines are quick but less reliable with irregular rhythms, shivering, movement and very low pressures. If a reading doesn't fit the patient, check it manually.",
"Interpreting: about 100–140 systolic is typical in a healthy adult; under 90 systolic is hypotension (a NEWS2 3 and a sepsis red flag); in trauma, falling BP is a late sign of shock."]],
["Glasgow Coma Scale",[
"Eyes (E): 4 open spontaneously, 3 to voice, 2 to pressure, 1 none.",
"Verbal (V): 5 orientated, 4 confused, 3 words, 2 sounds, 1 none.",
"Motor (M): 6 obeys commands, 5 localises to pressure, 4 normal flexion (withdraws), 3 abnormal flexion, 2 extension, 1 none.",
"Total 3–15. Record each part (for example E3 V4 M6 = 13), not just the total. A drop of 2 or more points, or of 1 in motor, is significant.",
"Use a central stimulus such as trapezius squeeze or supraorbital pressure for localising, and a peripheral one (nail bed) for eye opening if needed. 8 or less: the airway is at risk."]],
["Temperature, glucose and peak flow",[
"Tympanic temperature: pull the ear up and back in adults (straight back in young children), seal the probe, read. Below 35 °C is hypothermia; 38 °C or above is a fever.",
"Blood glucose: clean the finger with water (sugar on the skin gives false highs), use the side of the fingertip, discard the first drop if your device or local policy says so. Normal is about 4–7 mmol/L.",
"Peak expiratory flow: standing or sitting up, deep breath, seal lips, blow as hard and fast as possible. Best of three. Compare with their best or predicted value: 33–50% means acute severe asthma; under 33% is life-threatening."]],
["NEWS2 and escalation",[
"NEWS2 scores respiratory rate, SpO2 (scale 1, or scale 2 for confirmed CO2 retainers), oxygen use, systolic BP, pulse, consciousness (new confusion counts as 3) and temperature. Each scores 0–3.",
"Total 0–4: low. A single 3 or a total of 5–6: urgent clinical response. 7 or more: emergency response.",
"Respiratory rate scores 3 at 8 or less or 25 or more. Pulse scores 3 at 40 or less or 131 or more. Systolic scores 3 at 90 or less or 220 or more.",
"Repeat observations, and record trends. The score supports your judgement; it doesn't replace it."]]
],
w:"Record GCS as E, V and M, not just a total. A blood pressure that doesn't fit the patient should be rechecked manually."},

{id:"f4ecg",t:"ECG monitoring and rhythm recognition",min:60,
efaw:"FREC 3 gave you a pulse rate and rhythm. FREC 4 adds placing 3- and 12-lead ECGs and recognising the key rhythms, which is tested in an invigilated exam. Use the rhythm trainer below this module list.",
s:[
["The heart's electrical system",[
"Each beat starts in the sinoatrial (SA) node in the right atrium, spreads across the atria, pauses at the atrioventricular (AV) node, then travels down the bundle of His, the left and right bundle branches and the Purkinje fibres into the ventricles.",
"P wave: atrial depolarisation. PR interval: from the start of P to the start of QRS (time through the AV node). QRS complex: ventricular depolarisation. T wave: ventricular repolarisation.",
"Atrial repolarisation happens during the QRS, so you don't see it."]],
["Reading the paper",[
"Standard speed is 25 mm per second. One small square is 0.04 s; one large square (5 small) is 0.2 s; five large squares are 1 second.",
"Rate (regular rhythm): 300 ÷ number of large squares between two R waves. For example, 4 large squares = 75 per minute.",
"Rate (irregular rhythm): count the QRS complexes on a 6-second strip and multiply by 10.",
"Normal PR interval 0.12–0.20 s (3–5 small squares). Normal QRS under 0.12 s (under 3 small squares): narrow."]],
["The five-step method",[
"1. Is there any electrical activity? (And is the patient alive? Always check the patient, not just the monitor.)",
"2. What's the rate? Under 60 is bradycardia; over 100 is tachycardia.",
"3. Is the rhythm regular or irregular? Use the R–R intervals.",
"4. Is there a P wave before every QRS, and a QRS after every P? Is the PR interval normal and constant?",
"5. Is the QRS narrow or broad? Narrow usually means the beat started above the ventricles; broad means it started in the ventricles or conduction is abnormal."]],
["The rhythms you must know",[
"Sinus rhythm: regular, 60–100, a P before every QRS, normal PR and QRS. Sinus bradycardia: the same but under 60. Sinus tachycardia: the same but over 100.",
"Atrial fibrillation (AF): irregularly irregular, no clear P waves (a wavy or flat baseline), usually narrow QRS.",
"Atrial flutter: sawtooth flutter waves, often at about 300 a minute, with a regular QRS at a ratio such as 2:1 (150) or 4:1 (75).",
"Supraventricular tachycardia (SVT): regular, narrow, fast (often 150–250), P waves hidden.",
"Ventricular tachycardia (VT): regular, broad, fast complexes with no P waves. The patient may have a pulse or be in cardiac arrest (pulseless VT is shockable).",
"Ventricular fibrillation (VF): chaotic, irregular waves with no recognisable complexes. Cardiac arrest; shockable.",
"Asystole: a near-flat line. Check leads, gain and connection. Not shockable.",
"Pulseless electrical activity (PEA): an organised rhythm on the monitor but no pulse. You can only diagnose it by checking the patient. Not shockable."]],
["Heart blocks and extra beats",[
"First-degree block: PR interval longer than 0.20 s but constant, every P followed by a QRS.",
"Second-degree Mobitz I (Wenckebach): the PR gets longer with each beat until a P wave has no QRS, then the cycle repeats.",
"Second-degree Mobitz II: the PR stays constant, but some P waves suddenly have no QRS. Can progress to complete block.",
"Third-degree (complete) block: P waves and QRS complexes march independently with no relationship; the ventricular rate is slow (often 30–40) and the QRS may be broad.",
"Ventricular ectopics: early, broad beats with no P wave, usually followed by a pause. Common, but frequent ectopics in a chest pain patient matter."]],
["Placing the leads",[
"3-lead monitoring (UK colours): red on the right shoulder, yellow on the left shoulder, green on the lower left chest or abdomen. 'Ride Your Green Bike' (red, yellow, green, clockwise from the right shoulder). A 4th black lead goes lower right.",
"12-lead chest leads: V1 4th intercostal space at the right sternal edge; V2 4th space at the left sternal edge; V4 5th space in the mid-clavicular line; V3 halfway between V2 and V4; V5 anterior axillary line level with V4; V6 mid-axillary line level with V4. Limb leads on the limbs (or shoulders and hips).",
"Find the angle of Louis (the ridge near the top of the sternum): the 2nd rib is next to it, so count down to the 4th space.",
"Interference: shivering, movement, poor skin contact, loose cables. Dry, clean or shave the skin. ST elevation in a group of related leads in a chest pain patient suggests a heart attack (STEMI): the ECG goes with the patient to the right hospital."]]
],
w:"Treat the patient, not the monitor: a flat line with a talking patient is a loose lead, and an organised rhythm without a pulse is PEA."},

{id:"f4ils",t:"Immediate life support (adult)",min:50,
efaw:"FREC 3 gave you BLS and an AED. FREC 4 adds the advanced life support algorithm, shockable and non-shockable rhythms, reversible causes, team roles and post-resuscitation care. RCUK says there are no major ALS changes in 2025.",
s:[
["The algorithm",[
"Unresponsive and not breathing normally: call for help, start CPR 30:2, attach the defibrillator or monitor and minimise pauses.",
"Assess the rhythm. Shockable: VF or pulseless VT. Non-shockable: PEA or asystole.",
"Shockable: shock, then immediately resume CPR for 2 minutes without checking for a pulse. Reassess. Adrenaline and amiodarone are given after the 3rd shock, then adrenaline every 3–5 minutes.",
"Non-shockable: resume CPR for 2 minutes, give adrenaline as soon as possible, then every 3–5 minutes.",
"Throughout: high-quality compressions, oxygen and ventilation, IV or IO access (by clinicians), waveform capnography, and look for reversible causes.",
"Adult doses used by clinicians: adrenaline 1 mg IV or IO; amiodarone 300 mg after the 3rd shock (a further 150 mg after the 5th). You may be asked to prepare or check them."]],
["Reversible causes: 4 Hs and 4 Ts",[
"Hypoxia: ensure good ventilation with oxygen.",
"Hypovolaemia: control bleeding; fluids or blood by clinicians.",
"Hypo- or hyperkalaemia and other metabolic causes (including hypoglycaemia).",
"Hypothermia or hyperthermia.",
"Thrombosis: coronary (heart attack) or pulmonary (clot in the lungs).",
"Tension pneumothorax.",
"Tamponade (cardiac).",
"Toxins: overdoses and poisons."]],
["Teamwork and airway during CPR",[
"A team leader coordinates, others take compressions, airway, defibrillator, access and documentation. Swap compressors every 2 minutes, at the rhythm check.",
"Airway: start with basic manoeuvres and a bag-valve-mask with an OPA or NPA, two-person if possible. Effective oxygenation and ventilation get more emphasis in the 2025 guidelines.",
"Once a supraglottic airway (such as an i-gel) or tube is in, compressions can usually continue without pauses, with about 10 breaths a minute, unless there's a big leak.",
"Waveform capnography helps confirm tube position, check CPR quality and spot return of circulation (a sudden rise in end-tidal CO2).",
"Safe shocking: oxygen away from the chest, everyone clear, say it out loud before shocking. Correct pad position matters: the 2025 guidelines note pads are often placed badly."]],
["After return of circulation",[
"ABCDE assessment. Aim for SpO2 94–98% and normal ventilation (avoid over-ventilating).",
"12-lead ECG as soon as possible: a STEMI may need direct transfer for treatment of the blocked artery.",
"Treat low blood pressure, check glucose, keep them at a normal temperature, and watch for re-arrest.",
"Support relatives: offering them the option to be present during resuscitation, with support, is encouraged in the 2025 guidance."]],
["Special circumstances",[
"Traumatic cardiac arrest: treat the reversible causes first and fast: control catastrophic bleeding, open the airway and oxygenate, and clinicians deal with tension pneumothorax and tamponade. Compressions have less priority than fixing these.",
"Pregnancy: manual uterine displacement to the left from about 20 weeks. Clinicians may consider a resuscitative caesarean section in hospital settings.",
"Hypothermia: keep going; shocks and drugs may be limited until the patient is warmer.",
"Anaphylaxis and drowning: as earlier modules, with early adrenaline and early ventilation respectively.",
"Stopping resuscitation is a clinical decision based on the patient's wishes, no reversible cause and prolonged unsuccessful efforts. Verifying death follows your organisation's policy for appropriately trained clinicians."]]
],
w:"Shockable rhythm: adrenaline and amiodarone after the 3rd shock. Non-shockable: adrenaline straight away. Don't pause to feel for a pulse after a shock."},

{id:"f4airway",t:"Airway, breathing and medical gases",min:40,
efaw:"FREC 3 gave you suction, OPA and BVM. FREC 4 adds nasopharyngeal airways, supraglottic airways, assisting with intubation, capnography awareness, Entonox and nebulisers.",
s:[
["Airway escalation",[
"Step up only as needed: positioning and manoeuvres → suction → OPA or NPA → bag-valve-mask → supraglottic airway (SGA) → tracheal tube (by appropriately trained clinicians).",
"Each step is reassessed: look, listen, feel; chest rise; SpO2; and capnography if used.",
"NPA: useful with a clenched jaw or intact gag reflex. Lubricate, right nostril, bevel to the septum, straight back along the floor of the nose. Caution with suspected base-of-skull fracture."]],
["Supraglottic airways",[
"An i-gel sits over the larynx. It's quick to insert and lets ventilation and continuous compressions go on during CPR. Only for deeply unresponsive patients without a gag reflex.",
"Adult sizes by weight: size 3 for 30–60 kg, size 4 for 50–90 kg, size 5 for 90 kg and over.",
"Insertion: lubricate the back, hold by the bite block, head in sniffing position if no spinal concern, glide along the hard palate until you feel definite resistance, then secure it.",
"Confirm: chest rising both sides, no big leak, improving SpO2 and a capnography trace if available. If in doubt, take it out and go back to BVM.",
"Whether you insert or assist depends on your centre and employer. Assisting means preparing the kit, checking sizes, lubricating, passing equipment and securing."]],
["Capnography basics",[
"Measures carbon dioxide in exhaled breath (end-tidal CO2, ETCO2), normally about 4.5–6.0 kPa.",
"A waveform confirms a tube is in the airway (no trace means assume it's in the oesophagus). During CPR, a sudden sustained rise can signal return of circulation.",
"Low values can mean poor CPR, hyperventilation or low blood flow; high values can mean hypoventilation or CO2 retention."]],
["Entonox",[
"A 50:50 mix of nitrous oxide and oxygen, self-administered through a mouthpiece or mask for short-term pain relief (such as fractures, dislocations, labour). Takes effect in a couple of minutes and wears off quickly.",
"Cylinders: blue body with a blue and white shoulder. Store above about 10 °C; if it's been cold, invert the cylinder several times before use so the gases mix.",
"Don't use with: suspected pneumothorax or chest injury with breathing difficulty, diving-related illness (decompression sickness), bowel obstruction, head injury with reduced consciousness, intoxication, or recent eye surgery with gas in the eye.",
"Patients must hold it themselves: if they get drowsy, they drop it and stop breathing it. Never hold it on for them."]],
["Nebulisers and oxygen review",[
"Nebulisers turn liquid medicine (such as salbutamol) into a mist. Oxygen-driven nebulisers usually need 6–8 L/min.",
"In patients at risk of CO2 retention (such as COPD), use air to drive the nebuliser if possible, or limit oxygen-driven nebulisation to about 6 minutes, and give oxygen separately to their target.",
"Whether you set one up or give the drug depends on your employer's medicines policy.",
"Oxygen targets stay the same: 94–98% for most; 88–92% for those at risk of hypercapnia."]]
],
w:"Entonox is never held on the patient's face for them. Nebulise COPD patients with air, or limit oxygen-driven nebulisers to about 6 minutes."},

{id:"f4resp",t:"Respiratory emergencies",min:40,
efaw:"FREC 3 covered asthma, COPD and other causes of breathlessness. FREC 4 goes deeper: lung sounds, pneumonia, clots, collapsed lungs, children's breathing problems and when to escalate.",
s:[
["Assessment",[
"Look: rate, depth, effort, accessory muscles, position, colour, ability to speak. Feel: chest expansion both sides, tracheal position (a late, unreliable sign in tension pneumothorax).",
"Listen: wheeze (narrowed small airways, asthma or COPD), crackles (fluid or infection, such as pulmonary oedema or pneumonia), stridor (upper airway), reduced or absent sounds on one side (pneumothorax, collapse, effusion).",
"Measure: SpO2, peak flow in asthma, temperature, ETCO2 if available."]],
["Asthma and COPD",[
"Asthma severity grading as FREC 3: acute severe (RR 25+, HR 110+, can't finish sentences, peak flow 33–50%) and life-threatening (silent chest, SpO2 under 92%, exhaustion, confusion, peak flow under 33%).",
"Treatment: sit up, oxygen to 94–98%, help with their own reliever; nebulised salbutamol by those authorised. Life-threatening asthma is time-critical: pre-alert.",
"COPD exacerbation: more breathless, more sputum, often with infection. Target 88–92% unless their alert card says otherwise; drowsiness suggests rising CO2."]],
["Pneumonia, clots and collapsed lungs",[
"Pneumonia: fever, cough with sputum, sharp chest pain on breathing, fast breathing, crackles. Can cause sepsis: screen with NEWS2 and the sepsis tool.",
"Pulmonary embolism: sudden breathlessness, pleuritic chest pain, fast heart rate, low SpO2, sometimes collapse or coughing blood. Ask about recent surgery, immobility, long travel, pregnancy, cancer, a swollen calf.",
"Spontaneous pneumothorax: sudden one-sided pain and breathlessness. Tension pneumothorax: worsening breathlessness, falling SpO2, rising heart rate, falling BP, distended neck veins. It's time-critical: the crew or a clinician must decompress it."]],
["Children's breathing problems",[
"Croup (about 6 months to 3 years): barking cough, hoarse voice, stridor, often at night after a cold. Keep the child calm on a parent's lap; don't examine the throat. Stridor at rest or exhaustion is serious.",
"Bronchiolitis (under 1 year, especially under 6 months): runny nose, cough, fast breathing, recession, poor feeding, pauses in breathing in young babies.",
"Asthma in children: the same severity principles with age-specific ranges. A quiet, tired child is in danger.",
"Epiglottitis is rare now but life-threatening: drooling, unable to swallow, sitting forward, looks toxic. Don't lie them down or look in the mouth; get urgent help."]]
],
w:"Absent breath sounds on one side with worsening breathlessness and shock is a tension pneumothorax until proven otherwise: pre-alert and get clinical help."},

{id:"f4cardio",t:"Cardiac, circulatory and sepsis emergencies",min:45,
efaw:"FREC 3 covered heart attack, stroke and sepsis recognition. FREC 4 adds ECG-guided care, heart failure, abnormal heart rates with adverse features, aortic aneurysm and the sepsis pathway.",
s:[
["Acute coronary syndromes",[
"Includes unstable angina, NSTEMI and STEMI. A 12-lead ECG as soon as possible is key: ST elevation in related leads usually means a STEMI and a direct transfer for treatment to open the artery.",
"Care: rest, oxygen only if SpO2 is under 94%, aspirin 300 mg chewed and GTN if your policy allows, pain relief by clinicians, continuous monitoring with the defibrillator ready.",
"Atypical presentations: breathlessness, nausea, indigestion-like pain, collapse, especially in women, older people and diabetics."]],
["Heart failure and abnormal heart rates",[
"Acute left ventricular failure: severe breathlessness, worse lying flat, crackles, frothy (sometimes pink) sputum, sweating. Sit them upright with legs down, oxygen to target, urgent help.",
"Bradycardia or tachycardia with adverse features: shock (low BP, pale, sweaty, cold, confused), syncope, myocardial ischaemia (chest pain, ECG changes) or heart failure. These patients need urgent clinical treatment.",
"Record a rhythm strip and 12-lead ECG if possible, and keep the defibrillator pads ready."]],
["Aortic aneurysm and other vascular emergencies",[
"Ruptured abdominal aortic aneurysm (AAA): sudden severe abdominal or back pain (often 'tearing'), collapse, shock; usually men over 65, smokers. Time-critical: minimal handling, pre-alert. Don't raise the BP more than clinicians advise.",
"Aortic dissection: sudden tearing chest pain going through to the back, sometimes with different BPs in each arm.",
"Deep vein thrombosis: swollen, painful, warm calf. Can lead to pulmonary embolism."]],
["Stroke pathway",[
"FAST, plus other sudden signs: loss of vision, loss of balance or coordination, confusion, severe headache.",
"Time of onset or last known well decides treatment (clot-busting or clot-removing): record it exactly.",
"Check glucose, record GCS, keep nothing by mouth, oxygen only if below target, pre-alert to a stroke unit as per local pathway."]],
["Sepsis pathway",[
"Screen anyone who looks unwell or has abnormal observations and might have an infection.",
"Red flags (UK Sepsis Trust prehospital tool, NEWS2-based): any single NEWS2 parameter scoring 3, a NEWS2 total of 7 or more, mottled or ashen skin, non-blanching rash, cyanosis, looking extremely unwell or deteriorating, or risk of neutropenia (chemotherapy, immunosuppression).",
"Prehospital care: oxygen to keep SpO2 over 94% (88% in CO2 retainers), clinicians may give fluids, pre-alert as red flag sepsis, and recalculate NEWS2 regularly.",
"Hospital follows the Sepsis Six; your early recognition and pre-alert start the clock."]]
],
w:"The 12-lead ECG is the key test in chest pain: get it early, and let the right hospital see it."},

{id:"f4medical",t:"Medical emergencies: endocrine, neurological, abdominal and poisoning",min:50,
efaw:"FREC 3 covered hypos, seizures, meningitis and basic poisoning. FREC 4 adds high-glucose emergencies, adrenal crisis, headache red flags, abdominal pain and overdoses.",
s:[
["Endocrine",[
"Hypoglycaemia (below 4.0 mmol/L): oral glucose if they can swallow; glucagon by injection or IV glucose by those authorised if they can't.",
"Diabetic ketoacidosis (DKA): mainly type 1. High glucose, ketones, vomiting, abdominal pain, deep sighing breathing (Kussmaul), pear-drop breath, dehydration.",
"Hyperosmolar hyperglycaemic state (HHS): mainly older type 2 diabetics, very high glucose over days, severe dehydration and confusion. Both need hospital.",
"Adrenal crisis: people with adrenal insufficiency (for example Addison's disease or long-term steroids) can collapse with vomiting, low BP and shock when ill. Look for a steroid emergency card. They need hydrocortisone urgently: help with their own emergency injection if your policy allows, and pre-alert."]],
["Neurological",[
"Seizures and status epilepticus as FREC 3. Buccal midazolam only as prescribed and if trained.",
"Headache red flags: sudden 'worst ever' thunderclap headache (possible subarachnoid haemorrhage), headache with fever and stiff neck (meningitis), with new neurological signs, after head injury, or in pregnancy (pre-eclampsia).",
"Reduced consciousness: think AEIOU-TIPS: Alcohol, Epilepsy, Insulin (glucose), Overdose, Uraemia, Trauma, Infection, Psychiatric, Stroke. Check glucose every time.",
"Syncope: brief collapse with full recovery; warning signs of a cardiac cause include exertion, chest pain, palpitations, no warning, family history of sudden death."]],
["Abdominal emergencies",[
"Assess with SOCRATES, and examine by region: right upper quadrant (liver, gallbladder), left upper (spleen, stomach), right lower (appendix), left lower (bowel), centre (aorta, small bowel, pancreas).",
"Appendicitis: pain that starts around the navel and moves to the right lower quadrant, fever, nausea, pain on walking or coughing.",
"Bowel obstruction: colicky pain, swollen abdomen, vomiting, no bowel movements or wind.",
"GI bleeding: vomiting fresh blood or 'coffee grounds' (haematemesis), black tarry stools (melaena). Watch for shock.",
"Gallstones and pancreatitis: severe upper abdominal pain, sometimes going to the back, with vomiting. Renal colic: severe loin-to-groin pain, restless.",
"In any woman of childbearing age with abdominal pain and shock, think ruptured ectopic pregnancy. In any older patient with abdominal or back pain and collapse, think aneurysm."]],
["Poisoning and overdose",[
"Find out what, how much, when, by what route, and whether alcohol or other drugs were involved. Bring packaging. The National Poisons Information Service (TOXBASE) guides clinicians.",
"Paracetamol overdose may cause no symptoms for the first day, yet liver damage is developing: every suspected overdose needs hospital, even if they look well.",
"Opioids: pinpoint pupils, slow or absent breathing, reduced consciousness. Ventilate with a BVM; naloxone (Schedule 19) if trained.",
"Stimulants (cocaine, amphetamines): agitation, high temperature, fast heart rate, chest pain. Risk of heart attack, stroke and seizures.",
"Alcohol: hypoglycaemia, aspiration, hypothermia and hidden head injury. Alcohol withdrawal can cause seizures."]]
],
w:"A woman of childbearing age with abdominal pain and shock has a ruptured ectopic until proven otherwise. A paracetamol overdose can look completely well at first."},

{id:"f4trauma",t:"Trauma, immobilisation and extrication",min:55,
efaw:"FREC 3 gave you bleeding control, MILS, helmet removal and basic splinting. FREC 4 adds the equipment: scoop, vacuum mattress, extrication device and traction splint, plus head, chest and burns assessment in more depth.",
s:[
["Mechanism and approach",[
"Kinematics: the energy involved predicts injuries. A dashboard can break knees, femurs and hips; a steering wheel can injure the chest; ejection and rollover mean high energy.",
"<C>ABCDE with spinal care. Expose fully, but protect from cold: hypothermia, acidosis and clotting problems form the 'lethal triad' in trauma.",
"Time-critical patients need minimal on-scene time: fix the life threats, package and go, and pre-alert to a major trauma centre or local trauma unit."]],
["Head and spine",[
"Head injury: record full GCS and pupils every few minutes. Rising pressure in the skull shows as falling GCS, a dilating pupil on one side, and late Cushing's triad (high BP, slow pulse, irregular breathing).",
"Spinal care: minimal handling. Self-extrication is often best for a conscious, cooperative patient who can move. Otherwise use a scoop stretcher onto a vacuum mattress, keeping the head, neck and body aligned.",
"Long boards are for extrication only, not for carrying or transport. Collars are used selectively, per protocol.",
"Extrication device (such as a KED): a vest-like splint for a seated patient. A common order is middle, bottom, legs, head ('My Baby Looks Hot'), with the top chest strap fastened last, just before moving, so it doesn't restrict breathing for long."]],
["Chest, abdomen and pelvis",[
"Chest: tension pneumothorax (worsening breathlessness, falling SpO2 and BP), massive haemothorax (shock with reduced breath sounds), flail segment, open wounds (vented chest seal). All are time-critical.",
"Abdomen: bruising, distension, guarding and shock suggest internal bleeding. Don't palpate repeatedly.",
"Pelvis: binder at the greater trochanters before moving the patient if a pelvic fracture is suspected. Never spring the pelvis.",
"Major haemorrhage: clinicians may give tranexamic acid and aim for a palpable radial pulse rather than a normal BP (permissive approach), except in head injury."]],
["Limb splints",[
"Traction splint (such as a Kendrick or Sager): for a suspected isolated mid-shaft femur fracture. It reduces pain, bleeding and muscle spasm.",
"Don't use a traction splint with a suspected pelvic or hip fracture, a knee injury, or a lower leg or ankle injury on the same side. Check CMS before and after.",
"Vacuum splints mould to the limb in the position found. Box splints and padding for other lower limb injuries; slings and padding for the upper limb.",
"Open fractures: control bleeding, photograph if policy allows, cover with a sterile dressing."]],
["Burns in more depth",[
"Rule of nines (adults): head and neck 9%, each arm 9%, front of trunk 18%, back of trunk 18%, each leg 18%, perineum 1%. Children have bigger heads and smaller legs, so use a Lund and Browder chart or the palm method.",
"Don't count simple redness. Cool for 20 minutes, cover with cling film in strips, and keep the patient warm.",
"Airway burns, circumferential burns, electrical and chemical burns and large burns need specialist care. Clinicians use burn size to calculate fluids."]],
["Crush and entrapment",[
"UK guidance (Faculty of Pre-Hospital Care, 2025): early, safe release of the compressing force, standard trauma care and timely transfer; less emphasis than before on aggressive fluids or drug treatments before release.",
"Note the time the crush started and when it was released; tell the receiving team.",
"Work with fire and rescue on safety, access and extrication plans."]]
],
w:"Traction splints are only for isolated mid-shaft femur fractures: not with pelvic, hip, knee or same-side lower leg injuries. Long boards are for extrication only."},

{id:"f4special",t:"Children, older people, pregnancy and childbirth",min:55,
efaw:"FREC 3 gave you child and infant BLS and choking. FREC 4 adds assessing sick children, frailty and falls in older people, normal childbirth, newborn life support and the obstetric emergencies to recognise.",
s:[
["Sick children",[
"Paediatric Assessment Triangle, from the doorway: Appearance (tone, interaction, consolability, look, speech or cry), Work of breathing (noises, recession, position), Circulation to the skin (pallor, mottling, cyanosis).",
"Normal ranges change with age; children compensate well, then crash. Bradycardia in a sick child is a pre-arrest sign.",
"Fever: look for red flags such as non-blanching rash, reduced responsiveness, breathing difficulty, signs of dehydration, and any fever in a baby under 3 months. Listen to parents: their concern is a red flag.",
"Safeguarding: injuries in non-mobile babies, explanations that change or don't fit, and delays in seeking help."]],
["Older people",[
"Frailty: reduced reserve, so small illnesses cause big problems (falls, confusion, immobility).",
"Falls: find out why they fell (faint, stroke, infection, medicines, trip) and how long they were down. A long lie risks muscle breakdown (rhabdomyolysis), hypothermia, pressure damage and dehydration.",
"Delirium is sudden confusion that fluctuates, often caused by infection, dehydration, medicines or constipation; it's an emergency. Dementia is gradual and long-term. A patient can have both.",
"Polypharmacy and blood thinners: ask about anticoagulants after any head injury. Atypical presentations are common: a heart attack or sepsis may show only as confusion or a fall."]],
["Normal childbirth",[
"Stages of labour: 1st, regular contractions and the cervix opening to 10 cm; 2nd, full dilation to birth of the baby; 3rd, birth to delivery of the placenta.",
"Signs birth is near: urge to push, contractions every 2–3 minutes, the head visible at the vulva. Call for midwife or ambulance support and prepare warm towels and a clean area.",
"Support the head as it delivers; don't pull. Check for the cord around the neck (loosen it over the head if it's loose). The shoulders and body usually follow with the next contraction.",
"Dry the baby, remove wet towels, skin-to-skin on mum, cover with a dry towel and hat. Note the time of birth.",
"Delay cord clamping for at least 60 seconds in a well baby. Let the placenta deliver naturally; don't pull on the cord. Keep it for the midwife to check."]],
["Newborn life support (RCUK 2025)",[
"Most babies need only drying, warmth and gentle stimulation. Assess breathing and heart rate (and tone).",
"If breathing is inadequate: open the airway (neutral position) and give 5 inflation breaths, each 2–3 seconds, in air for a term baby. Look for chest rise.",
"Once the chest moves, give ventilation breaths at about 30 a minute. If the chest isn't moving, check head position, jaw thrust, mask seal and consider two-person technique before repeating inflation breaths.",
"If the heart rate is still under 60 after 30 seconds of good ventilation, start chest compressions at 3 compressions to 1 breath (15 cycles in 30 seconds), then reassess.",
"APGAR at 1 and 5 minutes: Appearance (colour), Pulse, Grimace (reflex), Activity (tone), Respiration, each scored 0–2."]],
["Obstetric emergencies to recognise",[
"Postpartum haemorrhage (more than 500 ml): rub up the fundus (uterine massage), skin-to-skin and breastfeeding help the womb contract; pre-alert. Clinicians give drugs.",
"Cord prolapse: cord visible at the vulva before the baby. Don't handle the cord; knee-chest or exaggerated left lateral position (hips raised), 999 for urgent transfer.",
"Shoulder dystocia: the head is born but the body doesn't follow, often with the 'turtle sign'. Call for help; McRoberts position (legs back towards the chest) and pressure above the pubic bone, as directed.",
"Breech: hands off the baby until the body is born; support but don't pull.",
"Pre-eclampsia and eclampsia: headache, visual disturbance, swelling, upper abdominal pain, then seizures. Left lateral position and urgent transfer.",
"Bleeding in pregnancy: placental abruption (painful bleeding, hard tender womb, shock) and placenta praevia (painless bleeding). After 20 weeks, tilt or position mum to the left to avoid compressing major vessels."]]
],
w:"Never pull on the baby or the cord. Newborn compressions start only after 30 seconds of effective ventilation with a heart rate still under 60, at 3:1."},

{id:"f4mental",t:"Mental health, end of life and difficult conversations",min:40,
efaw:"FREC 3 gave you capacity and safeguarding. FREC 4 adds assessing people in mental health crisis, de-escalation, acute behavioural disturbance, and caring for dying patients and their families.",
s:[
["Mental health crisis",[
"Approach with time, space and calm. Introduce yourself, use their name, sit at their level if safe, and listen more than you speak. Keep an exit route for yourself.",
"Assess: what's happened, how they feel, risk to themselves and others, physical causes (hypoglycaemia, head injury, hypoxia, intoxication, infection), and capacity for decisions.",
"If you're worried someone may be suicidal, ask directly: asking doesn't put the idea in their head. Take all disclosures seriously and get them appropriate support.",
"Treat any physical injury first and without judgement. Involve mental health crisis teams or pathways according to local arrangements.",
"Common presentations: anxiety and panic, depression, psychosis (hallucinations, unusual beliefs), mania, and drug- or alcohol-related crises."]],
["De-escalation and acute behavioural disturbance",[
"De-escalation: calm voice, open posture, simple choices, acknowledge feelings, avoid arguing, reduce stimulation and audience. Withdraw and call police if there's immediate danger.",
"Acute behavioural disturbance (ABD): extreme agitation, aggression, confusion, high temperature, sweating, unusual strength, insensitivity to pain, often with stimulants or mental illness. It's a medical emergency with a risk of sudden death.",
"Avoid prone restraint and pressure on the chest or neck. Monitor breathing and consciousness closely; get urgent clinical help."]],
["Legal frameworks",[
"Capacity decides whether someone can refuse care; mental health law (Mental Health (NI) Order 1986, Mental Health Act 1983 in England and Wales) allows assessment and treatment of mental disorder in specific circumstances.",
"Police have powers to remove a person who appears mentally disordered from a public place to a place of safety; local arrangements decide where that is (often an emergency department or health-based place of safety).",
"Document your assessment of capacity, risk and the reasons for your decisions."]],
["End of life care",[
"Many people approaching death have plans: a ReSPECT form, DNACPR decision, advance decision to refuse treatment, or an anticipatory care plan with 'just in case' medicines at home.",
"Recognise dying: increasing sleepiness, reduced intake, changes in breathing (including noisy 'death rattle'), cool mottled skin. Comfort, dignity and the patient's wishes come first.",
"Involve the palliative care team, GP or out-of-hours service per local pathway. Not every death needs transfer to hospital.",
"Verifying death is done by appropriately trained clinicians following your organisation's policy."]],
["Difficult conversations and self-care",[
"Breaking bad news: prepare, find a private space, check what they know, warn ('I'm afraid I have bad news'), say it clearly ('has died', not 'passed on'), pause, and answer questions honestly.",
"Support the bereaved: practical next steps, someone to stay with them, sources of support.",
"Look after yourself and colleagues: debrief after difficult jobs, notice changes in each other, and use support schemes. Asking for help is a professional strength."]]
],
w:"Acute behavioural disturbance is a medical emergency: avoid prone restraint and keep monitoring. If you're worried about suicide, ask directly."},

{id:"f4major",t:"Major incidents, CBRN and assisting clinicians",min:45,
efaw:"FREC 3 gave you METHANE and Ten Second Triage. FREC 4 adds how emergency services work together (JESIP), command structures, CBRN incidents and assisting clinicians with interventions.",
s:[
["JESIP and command",[
"JESIP's five principles for joint working: co-locate, communicate, coordinate, jointly understand risk, shared situational awareness.",
"M/ETHANE is the common report: Major incident declared or standby, Exact location, Type of incident, Hazards, Access, Number and severity of casualties, Emergency services present and required.",
"The Joint Decision Model: gather information and intelligence, assess threat and risk, consider powers and procedures, identify options, take action and review, with the shared aim of saving life and reducing harm at the centre.",
"Command levels: strategic (gold), tactical (silver), operational (bronze). Know who you report to on scene."]],
["Triage and the casualty clearing station",[
"Primary triage at the scene: Ten Second Triage (walking P3; catastrophic bleeding treated then P1; talking with penetrating injury P1, without P2; not talking but breathing P1).",
"Secondary triage (triage sort) happens at the casualty clearing station, using observations, and is repeated as patients change.",
"Life-saving interventions only during triage; full treatment comes later. Label and record every casualty."]],
["CBRN and hazardous materials",[
"STEP 1-2-3 Plus: one casualty collapsed for no obvious reason, approach normally; two casualties, approach with caution; three or more, don't approach. Plus: isolate, get yourself away, call for specialist help and warn others.",
"Initial Operational Response, Remove, Remove, Remove: remove yourself and casualties from the area, remove outer clothing (removes most contamination), and remove the substance from skin by dry decontamination (blot and rub with absorbent material). Use wet decontamination with lots of water for caustic substances.",
"Approach upwind and uphill. Don't become a casualty."]],
["Assisting with clinical interventions",[
"Aseptic non-touch technique (ANTT): clean hands, clean field, never touch key parts (needle, line connections, inside of packaging).",
"Cannulation and infusions: gather the cannula, tourniquet, wipe, dressing and flush; check the fluid bag (right fluid, in date, clear, no leaks), spike it and prime the giving set so no air remains in the line.",
"Intraosseous access, supraglottic airways and intubation: lay out kit, check equipment (suction on, bag and mask ready, sizes), pass items and secure.",
"Medicine checks with a clinician: right patient, right medicine, right dose, right route, right time, plus expiry date, allergies and clear documentation.",
"Sharps: dispose of them yourself immediately after use; never re-sheath."]]
],
w:"Three or more casualties collapsed for no obvious reason: don't approach (STEP 1-2-3). Remove, Remove, Remove starts decontamination before specialists arrive."}
];

var SK=[
{id:"k4-history",t:"Structured history",st:["Introduce yourself and get consent.","Presenting complaint in their words.","History of presenting complaint; SOCRATES for pain.","Past medical history, drug history and allergies.","Family and social history: lives alone, carers, alcohol, smoking.","Systems review: quick questions on each body system.","Summarise back to the patient and check you've got it right."],a:"A logical order, open then closed questions, and nothing important missed."},
{id:"k4-bp",t:"Manual blood pressure",st:["Explain, choose the right cuff size, bare the upper arm.","Arm supported at heart level; patient relaxed and not talking.","Find the radial pulse; inflate until it disappears, then 20–30 mmHg more.","Stethoscope over the brachial artery.","Deflate about 2 mmHg per second.","Systolic at the first tapping sound; diastolic when the sounds disappear.","Record with the time and arm used."],a:"Correct cuff size, correct technique and an accurate reading."},
{id:"k4-gcs",t:"Full GCS",st:["Speak: do they open their eyes spontaneously or to voice?","Ask orientation questions: name, place, date.","Ask them to obey a command (squeeze and release my fingers, or stick out your tongue).","If needed, apply a central stimulus (trapezius squeeze) and watch the motor response.","Score E, V and M separately and total.","Check pupils; repeat and compare."],a:"Correct scoring of each component and documenting E, V, M."},
{id:"k4-glucose",t:"Blood glucose test",st:["Explain, clean hands and gloves on.","Clean the finger with water and dry it.","Prepare the meter and strip.","Prick the side of the fingertip.","Apply the blood to the strip.","Apply pressure; dispose of the lancet in the sharps bin.","Record the reading and time; act on it."],a:"Clean technique, sharps safety and acting on the result."},
{id:"k4-3lead",t:"3-lead ECG monitoring",st:["Explain; expose the chest maintaining dignity.","Prepare the skin: dry, clean, shave if needed.","Red electrode below the right clavicle, yellow below the left clavicle, green lower left chest or abdomen.","Connect leads, turn on, select lead II.","Check the trace is clear and the rate matches the pulse.","Interpret with the five-step method and record a strip."],a:"Correct placement, a clean trace and a structured interpretation."},
{id:"k4-12lead",t:"12-lead ECG",st:["Explain and position the patient lying back, relaxed.","Limb electrodes on wrists and ankles (or shoulders and hips).","Find the angle of Louis and count to the 4th intercostal space.","V1 right sternal edge 4th space; V2 left sternal edge 4th space.","V4 5th space mid-clavicular; V3 between V2 and V4.","V5 anterior axillary and V6 mid-axillary, level with V4.","Ask them to stay still; record, check quality, label with name and time."],a:"Accurate chest lead placement and a clean, labelled recording."},
{id:"k4-ils",t:"ILS team role",st:["Confirm cardiac arrest; call for help; start CPR 30:2.","Attach pads with minimal interruption.","Pause for rhythm check (under 5 seconds).","Shockable: charge, all clear, oxygen away, shock, resume CPR immediately.","Non-shockable: resume CPR; adrenaline straight away (clinician).","Swap compressors every 2 minutes; think 4 Hs and 4 Ts.","Signs of life: ABCDE, SpO2 94–98%, 12-lead ECG."],a:"Minimal pauses, safe shocks, correct drug timing and teamwork."},
{id:"k4-igel",t:"Supraglottic airway (i-gel)",st:["Confirm deep unresponsiveness with no gag reflex.","Choose size by weight: 3 (30–60 kg), 4 (50–90 kg), 5 (90+ kg).","Lubricate the back and sides.","Hold by the bite block; open the mouth.","Glide along the hard palate until definite resistance.","Ventilate; check chest rise, leak, SpO2 and capnography.","Secure it; reassess after every move."],a:"Correct sizing, smooth insertion and confirming placement (or assisting safely if not in your scope)."},
{id:"k4-entonox",t:"Entonox",st:["Check indications and contraindications (no pneumothorax, diving illness, bowel obstruction, reduced consciousness).","Check the cylinder: in date, contents, warm enough; invert if it's been cold.","Fit a new mouthpiece or mask and filter.","Explain: hold it yourself, seal your lips, breathe slowly and deeply.","Effect in about 2 minutes; monitor and reassess pain score.","Stop if they become drowsy; record time and effect."],a:"Safety checks, self-administration and reassessment."},
{id:"k4-neb",t:"Setting up a nebuliser",st:["Check the medicine and your authority to give it (or the clinician's).","Add the medicine to the chamber.","Attach mask and connect to oxygen at 6–8 L/min (or an air compressor for COPD).","Sit the patient upright; mask on.","Monitor SpO2, pulse and effect.","COPD: limit oxygen-driven nebulisation to about 6 minutes, then oxygen to target."],a:"Correct flow, the right driving gas and monitoring."},
{id:"k4-scoop",t:"Scoop stretcher onto vacuum mattress",st:["MILS maintained by the person at the head, who leads.","Adjust scoop length beside the patient.","Separate the halves; insert each side with a minimal log tilt (10–15°).","Join head end first, then foot end; check nothing is trapped.","Lift onto the vacuum mattress; remove the scoop.","Mould the mattress, remove air until rigid, secure straps; head blocks or support."],a:"Minimal movement, clear commands and a secure, aligned patient."},
{id:"k4-ked",t:"Extrication device (KED)",st:["MILS from behind or the side.","Slide the device behind the patient, centred, wings under the armpits.","Fasten chest straps: middle, then bottom; top strap last before moving.","Fasten leg straps.","Pad behind the head and secure the head straps.","Rotate and lift onto a long board or scoop as a team.","Reassess CMS and breathing after securing."],a:"Correct strap order, spinal alignment and breathing not restricted."},
{id:"k4-traction",t:"Traction splint",st:["Confirm an isolated mid-shaft femur fracture; exclude pelvis, hip, knee, and same-side lower leg injuries.","Check CMS.","Manual traction by a helper.","Position the splint, ankle hitch on, apply traction to the device's guidance.","Secure the thigh and leg straps.","Recheck CMS and pain; record time."],a:"Correct indication and contraindications, safe traction and CMS checks."},
{id:"k4-birth",t:"Assisting a normal birth",st:["Call for help; clean, warm area; towels ready; gloves.","Support mum's position of choice; encourage her.","As the head delivers, support it gently; don't pull.","Check for the cord around the neck; loosen if loose.","Support the body as it's born; note the time.","Dry the baby, skin-to-skin, cover and keep warm.","Delay cord clamping at least 60 s; assess baby; APGAR at 1 and 5 minutes."],a:"Calm support, no traction, warmth and newborn assessment."},
{id:"k4-nls",t:"Newborn life support",st:["Start the clock; dry, stimulate, keep warm.","Assess tone, breathing and heart rate.","Not breathing adequately: neutral head position, 5 inflation breaths (2–3 s each, air).","Look for chest rise; if none, check position, jaw thrust, mask seal, two-person.","Chest moving: ventilation breaths at about 30 a minute.","Heart rate under 60 after 30 s of good ventilation: compressions 3:1.","Reassess heart rate and chest rise every 30 s."],a:"Warmth, effective inflation breaths and correct compression timing."},
{id:"k4-cannula",t:"Preparing for cannulation and an infusion",st:["Clean hands; gather equipment on a clean surface.","Check the fluid: right type, in date, clear, no leaks.","Open the giving set, close the roller clamp, spike the bag.","Squeeze the chamber half full; open the clamp and prime the line with no air.","Prepare cannula, tourniquet, skin wipe, dressing and flush.","Hand over items without touching key parts (ANTT).","Dispose of sharps immediately; label and record."],a:"ANTT, a correctly primed line and sharps safety."}
];

var SC=[
{id:"s4-chest",t:"Chest pain with ST elevation",set:"A 62-year-old man has had crushing central chest pain for 40 minutes. He's grey and sweaty. SpO2 96% on air, pulse 88 regular, BP 132/84.",ans:["Sit him comfortably; 999 or clinical support; defibrillator pads close.","Aspirin 300 mg chewed if no allergy and your policy allows; oxygen not needed at 96%.","12-lead ECG straight away: ST elevation in leads II, III and aVF suggests an inferior STEMI.","Tell the crew or clinician immediately: STEMI pathway, likely direct transfer for treatment of the blocked artery.","Continuous monitoring: watch for arrhythmias and be ready for cardiac arrest.","SBAR handover with onset time, ECG time and treatments."],k:"The 12-lead ECG drives where the patient goes. Get it early."},
{id:"s4-vf",t:"Cardiac arrest in the street",set:"You arrive with a paramedic to a 55-year-old man in cardiac arrest. A bystander is doing CPR; an AED has given one shock. The paramedic attaches the manual defibrillator.",ans:["Take over compressions with minimal pause; swap every 2 minutes.","Rhythm check shows VF: shockable. Charge, oxygen away, all clear, shock, resume CPR immediately.","Airway: BVM with an OPA, two-person; prepare an i-gel (size 4 for a 50–90 kg adult) for the paramedic.","After the 3rd shock: the paramedic gives adrenaline 1 mg and amiodarone 300 mg (IV or IO); you prepare and check.","Think 4 Hs and 4 Ts. Watch capnography for a sudden rise.","ROSC: ABCDE, SpO2 94–98%, 12-lead ECG, avoid over-ventilation."],k:"In VF, adrenaline and amiodarone come after the 3rd shock. Don't pause after a shock to feel for a pulse."},
{id:"s4-dka",t:"Vomiting young woman",set:"A 19-year-old with type 1 diabetes has been vomiting for a day, has abdominal pain and is breathing deeply. Glucose reads 'HI'. She's drowsy but responds to voice.",ans:["ABCDE: RR 28 deep and sighing, SpO2 98%, pulse 124, BP 98/60, GCS 13 (E3 V4 M6), temperature 37.4 °C.","Likely DKA: high glucose, vomiting, abdominal pain, Kussmaul breathing, dehydration.","NEWS2: RR 3, pulse 2, BP 2, consciousness 3 = urgent emergency response.","Nothing by mouth; recovery position if GCS falls; monitor every 5 minutes.","Pre-alert; clinicians may give fluids. Hand over glucose readings and timeline."],k:"Deep sighing breathing with high glucose and vomiting means DKA: it's a hospital emergency."},
{id:"s4-birth",t:"Birth before the midwife arrives",set:"A woman in her 39th week, on her second pregnancy, says she needs to push. You can see the baby's head at each contraction.",ans:["Call for midwife or ambulance support; prepare warm towels and a clean area; gloves on.","Let her choose a comfortable position; encourage calm, controlled breathing.","Support the head as it's born; don't pull. Check for cord around the neck.","Baby born: note the time, dry, skin-to-skin, cover.","Baby isn't breathing after drying: open airway, 5 inflation breaths of 2–3 s each, look for chest rise, then ventilation breaths.","Delay cord clamping at least 60 s if the baby is well. Watch mum for bleeding: rub the fundus if heavy. APGAR at 1 and 5 minutes."],k:"Warmth and effective inflation breaths save newborns. Never pull on the baby or the cord."},
{id:"s4-rtc",t:"Car crash, driver trapped",set:"A car has hit a tree at speed. The driver is conscious, complaining of neck pain and pain in his right thigh, which looks shortened and rotated. Fire and rescue are on scene.",ans:["Scene safety with fire and rescue; MILS from inside the car or from behind.","<C>ABCDE: no catastrophic bleeding; airway clear; RR 24, SpO2 95%; pulse 110, BP 118/72; GCS 15.","Likely femur fracture: assess pelvis and knee before considering a traction splint.","Extrication plan with fire: device (KED) or roof removal and a straight-line extrication onto a scoop or board.","Once out: scoop onto a vacuum mattress; traction splint if it's an isolated mid-shaft femur fracture; pain relief per scope (Entonox).","Pre-alert to the trauma centre; ATMIST handover."],k:"A femur fracture can hide a lot of blood. Check the pelvis and same-side joints before a traction splint."},
{id:"s4-faller",t:"Older woman found on the floor",set:"An 84-year-old woman was found on her bedroom floor this morning. She thinks she fell last night. She's cold and a little confused, and takes apixaban.",ans:["ABCDE: RR 20, SpO2 94%, pulse 98 irregular, BP 108/64, GCS 14 (confused), temperature 35.2 °C, glucose 5.6.","Long lie risks: hypothermia, rhabdomyolysis, pressure damage, dehydration.","Why did she fall? Ask about dizziness, palpitations, chest pain; check for stroke signs and infection.","On an anticoagulant with possible head injury and new confusion: she needs hospital assessment.","Warm her gradually, check for injuries before moving, record an ECG (pulse irregular, possible AF).","SBAR handover including medicines and the long lie."],k:"With a fall, always ask why they fell and how long they were down. Anticoagulants plus head injury means hospital."},
{id:"s4-abd",t:"Collapse with abdominal pain",set:"A 72-year-old man collapsed at home with sudden severe back and abdominal pain. He's pale and clammy. BP 84/50, pulse 120.",ans:["Recognise shock with sudden abdominal or back pain in an older man: possible ruptured aortic aneurysm.","Time-critical: minimal handling, lie him flat, keep warm, oxygen to target.","Don't delay on scene: pre-alert to a vascular-capable hospital per local pathway.","Clinicians may give small fluid volumes aiming for a palpable radial pulse rather than a normal BP.","Monitor every few minutes; prepare for deterioration."],k:"Older man, sudden abdominal or back pain, and shock: think ruptured aneurysm and move fast."},
{id:"s4-mh",t:"Distressed man on a bridge path",set:"Police have asked for help with a man in his 30s sitting on a riverside path. He's tearful, has been drinking and has cuts on his forearm.",ans:["Safety: police present, approach calmly, keep a safe distance from the water's edge for both of you.","Introduce yourself, ask his name, sit at his level, listen.","Ask directly and kindly whether he's thinking of ending his life; take what he says seriously.","Assess the cuts and treat them without judgement; check for other injuries, intoxication and capacity.","Involve the mental health crisis pathway with police per local arrangements.","Document his words, your assessment of risk and capacity, and the plan."],k:"Asking directly about suicide doesn't increase risk. Treat physical injuries without judgement."}
];

var G=[
["ABD","Acute behavioural disturbance: extreme agitation with physical danger; a medical emergency"],
["ALS / ILS","Advanced / immediate life support"],
["Amiodarone","Antiarrhythmic drug given by clinicians in shockable cardiac arrest after the 3rd shock"],
["ANTT","Aseptic non-touch technique"],
["APGAR","Newborn score: Appearance, Pulse, Grimace, Activity, Respiration"],
["Asystole","Absence of electrical activity in the heart: a flat line"],
["Atrial fibrillation","Irregularly irregular rhythm with no organised atrial activity"],
["AV node","Atrioventricular node: delays the impulse between atria and ventricles"],
["Bundle of His","Conducting fibres carrying the impulse from the AV node to the ventricles"],
["Capnography","Measuring and displaying exhaled carbon dioxide"],
["CBRN","Chemical, biological, radiological and nuclear incidents"],
["Cushing's triad","High BP, slow pulse and irregular breathing from raised pressure in the skull"],
["Delirium","Sudden, fluctuating confusion with a physical cause"],
["DH / PMH / SH / FH","Drug, past medical, social and family history"],
["Ectopic beat","An early beat starting outside the normal pacemaker"],
["Ectopic pregnancy","Pregnancy outside the womb, usually in a fallopian tube"],
["Entonox","50:50 nitrous oxide and oxygen for pain relief"],
["ETCO2","End-tidal carbon dioxide"],
["Fundus","Top of the womb; rubbing it helps it contract after birth"],
["HHS","Hyperosmolar hyperglycaemic state: very high glucose with dehydration"],
["i-gel","A supraglottic airway device"],
["JESIP","Joint Emergency Services Interoperability Principles"],
["KED","Kendrick extrication device for seated patients"],
["Korotkoff sounds","Sounds heard through the stethoscope when measuring BP"],
["Kussmaul breathing","Deep, sighing breaths, as in DKA"],
["Lethal triad","Hypothermia, acidosis and clotting problems in trauma"],
["Melaena","Black, tarry stools from upper GI bleeding"],
["Mobitz","Types of second-degree heart block (I: Wenckebach; II)"],
["NSTEMI / STEMI","Heart attack without / with ST elevation on the ECG"],
["PEA","Pulseless electrical activity: organised rhythm, no pulse"],
["Placenta praevia","Placenta lying low over the cervix; painless bleeding"],
["Placental abruption","Placenta separating early; painful bleeding"],
["PGD","Patient Group Direction: lets named registered professionals give set medicines"],
["Pre-eclampsia","Pregnancy condition with high BP; can lead to seizures (eclampsia)"],
["PR interval","Start of P wave to start of QRS: 0.12–0.20 s normally"],
["Purkinje fibres","Fibres spreading the impulse through the ventricles"],
["QRS complex","Ventricular depolarisation on the ECG"],
["Rhabdomyolysis","Muscle breakdown, for example after a long lie or crush"],
["SA node","Sinoatrial node: the heart's natural pacemaker"],
["Schedule 19","Part of the Human Medicines Regulations 2012 allowing anyone to give some medicines to save life"],
["SGA","Supraglottic airway"],
["Shoulder dystocia","Baby's shoulders stuck after the head is born"],
["SOCRATES","Pain history: Site, Onset, Character, Radiation, Associations, Time, Exacerbating, Severity"],
["SVT","Supraventricular tachycardia: fast, regular, narrow rhythm"],
["Tamponade","Fluid around the heart preventing it from filling"],
["Tension pneumothorax","Trapped air building pressure in the chest and stopping blood returning to the heart"],
["Traction splint","Splint for mid-shaft femur fractures that applies steady pull"],
["TXA","Tranexamic acid: drug clinicians give to reduce bleeding"],
["VF / VT","Ventricular fibrillation / ventricular tachycardia"]
];
