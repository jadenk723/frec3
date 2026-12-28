/* FREC 3 prep course: lesson content. Registered with the app in bank3.js. */

var META={
title:"FREC 3 prep course",short:"FREC 3",key:"frec3prep",
sub:"A full course that builds from Emergency First Aid at Work to FREC 3 standard: twelve modules, a skills lab, scenario drills and over 600 practice questions, updated to the Resuscitation Council UK 2025 guidelines.",
startH:"Start here: from EFAW to FREC 3",
startLead:"FREC 3 assumes you can already do the basics. What changes is that you become a responder who assesses, monitors and treats to a professional standard. This is what's new for you.",
cols:["Topic","EFAW gave you","FREC 3 adds"],
planH:"Ten-week study plan",
planLead:"About three to four hours a week. Tick each week off as you go; your progress is saved on this device.",
modLead:"Same order as the FREC 3 course. Each module takes about 35 to 55 minutes to read properly. Open one, read it, tick it off, then quiz yourself on just that topic.",
assess:[
["Theory","Three multiple-choice papers and one invigilated exam (anatomy and physiology), done during the course."],
["Practicals","Six practical assessments and skills tests: BLS and AED; airway and ventilation management; assessing and treating illness (asthma, anaphylaxis); assessing and treating trauma (head, spinal and limb injuries, manual in-line stabilisation, helmet removal)."],
["Length","The standard course usually runs over about five days; shorter fast-track versions exist for people with a similar qualification. Formats vary between centres, so check yours."],
["Bonus","FREC 3 also exempts you from needing a separate First Aid at Work qualification."],
["Approach","In practicals, talk through <C>ABCDE out loud, fix each problem before moving on, reassess after every intervention and finish with a clear ATMIST or SBAR handover."],
["Assessors","They look for safety (scene, PPE), a systematic approach, correct technique, communication with the patient and a clear handover. Calm and methodical beats fast and messy."]
],
src:[
["Resuscitation Council UK, Adult basic life support guidelines 2025","https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-basic-life-support-guidelines"],
["Resuscitation Council UK, Paediatric basic life support guidelines 2025","https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/paediatric-basic-life-support-guidelines"],
["Resuscitation Council UK, First aid guidelines 2025","https://www.resus.org.uk/node/36662"],
["British Thoracic Society, Emergency oxygen in prehospital settings","https://brit-thoracic.org.uk/document-library/guidelines/emergency-oxygen/web-appendix-5-summary-for-ambulance-and-prehospital-settings"],
["NHS England, Ten Second Triage tool","https://www.england.nhs.uk/long-read/ten-second-triage-tool/"],
["NHS, Burns and scalds","https://www.nhs.uk/conditions/burns-and-scalds/"],
["NHS, Asthma attack","https://www.nhs.uk/conditions/asthma/asthma-attack"],
["Asthma + Lung UK, Asthma attacks","https://asthmaandlung.org.uk/conditions/asthma/asthma-attacks"],
["UK Sepsis Trust, Prehospital sepsis screening tool","https://sepsistrust.org/wp-content/uploads/2024/08/PH-16-2025-AMBU-16-001.pdf"],
["Faculty of Pre-Hospital Care, Crush injury consensus 2025","https://fphc.rcsed.ac.uk/the-faculty/about-us/news/2025/december/new-consensus-statement-on-the-pre-hospital-management-of-suspected-crush-injury"],
["BOC, Oxygen cylinder guide","https://www.boconline.co.uk/en/images/BOC-Oxygen-Cylinders-Equiment-Guide_tcm410-682242.pdf"],
["ProTrainings, FREC 3 course and assessment outline","https://www.protrainings.uk/courses/first-responder-fros/first-response-emergency-care"]
]};


var BR=[
["Mindset","First aider: keep them alive until help comes","First responder: assess systematically, treat within scope, monitor, hand over"],
["Assessment","DR ABC","Dynamic risk assessment, triage, <C>ABCDE primary survey, secondary survey"],
["Observations","Is the person breathing?","Respiratory rate, pulse, SpO2, capillary refill, pupils, ACVPU, temperature, trends"],
["Airway","Head tilt–chin lift, recovery position","Jaw thrust, suction, oropharyngeal (and often nasopharyngeal) airways"],
["Breathing","Rescue breaths","Bag-valve-mask ventilation and emergency oxygen to target saturations"],
["Bleeding","Direct pressure and dressings","Tourniquets, wound packing, haemostatic gauze, pelvic binder"],
["Resuscitation","Adult CPR and AED","Adult, child and infant BLS, the 2025 changes, post-arrest care"],
["Medical","Heart attack, stroke, asthma, seizures","Sepsis, meningococcal disease, diabetes numbers, anaphylaxis, heat and cold"],
["Trauma","Fractures, head injury","Manual in-line stabilisation, helmet removal, splinting, chest injuries"],
["Professional","Record what you did","Consent, capacity, safeguarding, infection control, ATMIST and SBAR handover"],
["Theory","Short quiz","Three multiple-choice papers plus an invigilated anatomy and physiology exam"]
];

var P=[
["Week 1","Read the EFAW-to-FREC 3 bridge, then modules 1 and 2. Learn <C>ABCDE, ACVPU and SAMPLE until you can say them without thinking."],
["Week 2","Module 12 (anatomy and physiology) and module 4 (airway). Draw the heart's blood flow and the airway from memory."],
["Week 3","Modules 5 (oxygen) and 6 (BLS). Practise the adult, child and infant BLS sequences out loud. Quiz both modules."],
["Week 4","Module 3 (bleeding and shock). Skills lab: tourniquet, packing and pelvic binder steps. Learn the signs of shock in order."],
["Week 5","Modules 7 (breathing) and 8 (heart, stroke, sepsis). Scenario drills on asthma, chest pain and sepsis."],
["Week 6","Module 9 (diabetes, seizures, anaphylaxis, environment). Scenario drills on hypo and anaphylaxis."],
["Week 7","Modules 10 (burns, poisoning, minor injuries) and 11 (trauma). Skills lab: MILS, helmet removal, splinting."],
["Week 8","Full mock 1. Re-read every module scoring under 80%. Go through the glossary and flashcards daily."],
["Week 9","All scenario drills, talking through each one out loud as if an assessor is watching. Full mock 2."],
["Week 10","Numbers sheet every day, a Quick 10 every day and full mocks 3 and 4. Aim for 85% or more before the course."]
];

var N=[
["5–6 cm · 100–120/min · 30:2","Adult CPR depth, rate and ratio"],
["5 breaths, then 15:2","Child and infant CPR, trained responder"],
["⅓ of chest depth, max 6 cm","Child and infant compression depth"],
["Up to 10 seconds","Checking breathing and signs of life"],
["Under 25 kg (about 8 years)","AED paediatric mode"],
["94–98% (88–92%)","SpO2 target (if at risk of CO2 retention)"],
["15 L/min","Non-rebreather mask, reservoir filled first"],
["2–6 L/min · 5–10 L/min","Nasal cannulae · simple face mask"],
["About 10 a minute","BVM breaths for a patient with a pulse"],
["CD 460 L · D 340 L","Oxygen cylinder contents. Minutes = litres ÷ flow"],
["5–7 cm above, not over a joint","Tourniquet position"],
["At least 3 minutes","Firm pressure after packing a wound"],
["20 minutes, within 3 hours","Cooling a burn"],
["Palm with fingers ≈ 1%","Burn size estimate"],
["Below 4.0 mmol/L","Hypo: give 15–20 g glucose, recheck at 15 min"],
["1 puff every 30–60 s, up to 10","Blue reliever in an asthma attack"],
["5 minutes","Repeat adrenaline if no better; 999 for a seizure this long"],
["Below 39 °C","Keep cooling heat stroke until core temperature reaches this"],
["RR 12–20 · HR 60–100","Normal adult resting rates"],
["Under 2 seconds","Normal capillary refill"],
["RR 25+ · HR over 130","Sepsis red flags (also systolic BP 90 or less, new confusion)"],
["GCS 8 or less","Airway at risk"]
];

var M=[
{id:"role",t:"Role, consent and records",min:35,
efaw:"EFAW covered the first aider's role, PPE and calling for help. FREC 3 holds you to professional standards: consent, capacity, records and handover are all assessed.",
s:[
["Your role and scope",[
"A first responder makes the scene safe, assesses the patient systematically, gives life-saving care within scope, calls for help early, keeps monitoring and hands over clearly.",
"Scope of practice is what you're trained, competent and authorised to do by your organisation. Working outside it can harm the patient and you. If in doubt, don't, and get clinical advice.",
"Duty of care: once you start helping, or once your role requires you to respond, you must act with reasonable skill and not abandon the patient. Hand over only to someone equally or more qualified.",
"Professional standards: be honest, respectful and non-judgemental. Protect dignity (cover the patient, explain what you're doing). Keep your training current. Never work when impaired by alcohol, drugs or fatigue.",
"Look after yourself. Incidents can be distressing; debriefs and talking to someone afterwards are normal and encouraged."]],
["Consent and capacity",[
"Consent can be implied (they roll up a sleeve), verbal or written. It must be informed, voluntary and given by someone with capacity. Ask before you touch.",
"Adults are presumed to have capacity unless shown otherwise. Capacity is about one decision at one time.",
"Test: is there something affecting their mind or brain (head injury, low oxygen, low blood sugar, intoxication, dementia)? If so, can they understand, retain and weigh up the information, then communicate a decision? Failing any one means they lack capacity for that decision.",
"The law: Mental Capacity Act (Northern Ireland) 2016; Mental Capacity Act 2005 in England and Wales; Adults with Incapacity (Scotland) Act 2000. In an emergency, treat a patient who lacks capacity in their best interests, in the least restrictive way.",
"Children: under-16s can consent if they're Gillick competent (mature enough to understand). Otherwise someone with parental responsibility consents. Never delay life-saving care to find a parent.",
"A capable adult can refuse, even unwisely. Explain the risks in plain words, try to persuade, involve family if they agree, get clinical advice, give safety-net advice (call 999 if worse) and document it all, ideally with a witness.",
"DNACPR and ReSPECT forms record a person's wishes about CPR and treatment. Check the form belongs to this patient and follow your organisation's policy."]],
["Records and handover",[
"Patient report form: details, times, history, findings, observations (each with a time), treatment and its effect, and who you handed over to. If it isn't written down, it didn't happen.",
"Write clearly in black ink: facts, not opinions, and no unexplained abbreviations. Correct errors with a single line, initialled, dated and timed. Never use correction fluid or tear out pages.",
"Confidentiality: share information only with those who need it for the patient's care, or where the law or safeguarding requires it. Never on social media or in public.",
"ATMIST for trauma: Age, Time of incident, Mechanism, Injuries (top to toe), Signs (observations and their trend), Treatment given.",
"SBAR for medical cases: Situation (what's happening now), Background (history, medication), Assessment (findings, observations), Recommendation or request (what you need).",
"A good handover waits until the receiving clinician is ready, takes under a minute, then answers their questions and passes on the written record."]],
["Infection control, safeguarding and moving patients",[
"Standard precautions for every patient: hand hygiene, gloves for any contact with body fluids, and apron, mask and eye protection where splashes are likely. Put on apron, mask, eye protection, then gloves. Take off gloves first (most contaminated), then apron, eye protection and mask, then clean your hands.",
"Sharps: never re-sheath needles; use a sharps bin. After a needlestick or splash: encourage bleeding (don't suck it), wash with soap and running water, report it straight away and follow your organisation's procedure.",
"Safeguarding: you must act if you suspect a child or adult at risk is being abused or neglected. Warning signs include injuries that don't fit the story, delays in getting help, fearful or withdrawn behaviour and poor living conditions. Immediate danger: call 999 police. Otherwise report to your organisation's safeguarding lead and record what you saw and heard, in their words. Don't investigate yourself.",
"Moving and handling: assess with TILE (Task, Individual, Load, Environment). Don't lift if you don't have to. Use equipment and enough people, keep the load close, bend your knees, and have one person give clear commands."]]
],
w:"Relatives can't consent for an adult. Being drunk or having a diagnosis doesn't automatically mean someone lacks capacity, and a capable adult's refusal must be respected."},

{id:"scene",t:"Scene and patient assessment",min:50,
efaw:"EFAW taught DR ABC and calling 999. FREC 3 turns that into a full system: dynamic risk assessment, triage, the <C>ABCDE primary survey, observations and a secondary survey.",
s:[
["Arriving safely",[
"Dynamic risk assessment on approach and throughout: traffic, fire, electricity, gas or chemicals, violence, sharps, water, weather. If it's unsafe, stay back and call the right service.",
"PPE before you touch anyone: gloves, hi-vis near traffic, eye protection where fluids may splash.",
"SAFE approach: Shout for help, Assess the scene, Free from danger, Evaluate the casualty.",
"Mechanism of injury predicts hidden injury. Falls from height, high-speed collisions, rollovers, ejection, pedestrians struck and explosions suggest serious injury even if the patient looks well.",
"First impression in seconds: well, unwell or critically ill? Talking? Any catastrophic bleeding? How many casualties?"]],
["Triage and major incidents",[
"METHANE report: Major incident declared, Exact location, Type of incident, Hazards, Access, Number of casualties, Emergency services present and needed.",
"Ten Second Triage: Walking = P3. Severe bleeding = pressure, tourniquet or packing, then P1. Talking = check front and back for penetrating injury: yes P1, no P2. Not talking = open the airway; breathing, so recovery position and P1; not breathing, so CPR only if resources allow.",
"During triage, do only life-saving actions (bleeding control, airway positioning) and move on. Re-triage whenever anything changes."]],
["The primary survey: <C>ABCDE",[
"<C> Catastrophic bleeding: look and sweep for massive external bleeding and control it now.",
"A Airway: talking means the airway is open for now. Look, listen and feel; note any noises; open with manoeuvres; suction; adjuncts. Consider spinal injury: manual in-line stabilisation.",
"B Breathing: rate, depth, effort, both sides moving equally, noises (wheeze, stridor), colour, SpO2. Expose the chest if needed. Oxygen to target; ventilate with a bag-valve-mask if breathing is inadequate.",
"C Circulation: pulse rate and strength (radial in adults, brachial in infants), skin colour, temperature and sweatiness, capillary refill, other bleeding. Treat shock.",
"D Disability: ACVPU, pupils equal and reacting to light, blood glucose if trained, limb movement and feeling.",
"E Exposure and environment: look for hidden injuries, rashes and medical alert jewellery, then cover up and keep them warm. Every patient on the ground loses heat.",
"Fix as you find: treat an A problem before moving to B. Reassess from the top after every intervention and whenever the patient changes."]],
["Observations: how to take them and what's normal",[
"Respiratory rate: count for 30 seconds and double it (a full minute if irregular), ideally without them knowing. Adult normal 12–20.",
"Pulse: radial (wrist) in a conscious adult, carotid (neck) in an unresponsive adult, brachial (inside of upper arm) in infants. Note rate, rhythm (regular or not) and strength. Adult normal 60–100.",
"SpO2: on a warm finger, wait for a steady trace. Normal 94–98% (88–92% for some COPD patients).",
"Capillary refill: press on the sternum or a fingertip for 5 seconds, release and count. Under 2 seconds is normal.",
"Pupils: PEARL, Pupils Equal And Reacting to Light. Unequal or fixed pupils after a head injury are serious.",
"Temperature: about 36–37.5 °C is normal, over 38 °C is a fever, below 35 °C is hypothermia. Blood glucose 4–7 mmol/L.",
"Children (APLS, approximate): under 1 year RR 30–40, HR 110–160; 1–2 years RR 25–35, HR 100–150; 2–5 years RR 25–30, HR 95–140; 5–12 years RR 20–25, HR 80–120; over 12 as adults.",
"NEWS2 scores respiratory rate, SpO2, oxygen use, blood pressure, pulse, consciousness and temperature. One observation scoring 3 (for example RR 25 or more, SpO2 91% or less, HR 131 or more, new confusion) or a total of 5 or more needs urgent review; 7 or more is an emergency.",
"GCS (Glasgow Coma Scale): Eyes 1–4, Verbal 1–5, Motor 1–6, total 3–15. You'll mostly use ACVPU at FREC 3, but know that GCS 8 or less means the airway is at risk."]],
["Secondary survey and history",[
"Head to toe: head, face, neck, chest, abdomen, pelvis (don't spring it), limbs, back if safe. Look and feel for pain, tenderness, swelling, deformity and wounds.",
"History: SAMPLE (Signs and symptoms, Allergies, Medications, Past history, Last oral intake, Events). Pain: OPQRST (Onset, Provokes, Quality, Radiates, Severity 0–10, Time). Open questions first, then closed ones to clarify. Bystanders and medicine boxes help.",
"Repeat observations every 5 minutes if unstable, about every 15 if stable, and record each set with the time. Trends tell the story: a rising heart rate or falling responsiveness means deterioration."]]
],
w:"<C> means catastrophic external bleeding only: a minor bleed waits until C. Triage is done on what you see in seconds, not on full observations."},

{id:"bleed",t:"Catastrophic bleeding and shock",min:40,
efaw:"EFAW taught direct pressure, dressings and treating shock. FREC 3 adds tourniquets, wound packing, haemostatic gauze, pelvic binders and spotting shock early from observations.",
s:[
["Recognising catastrophic bleeding",[
"Spurting or pulsing blood, blood pooling on the ground, soaked clothing, large or deep wounds, amputations.",
"Bulky clothing hides blood: sweep under the patient and inside coats with a gloved hand.",
"Someone can bleed to death in minutes, which is why <C> comes before the airway."]],
["Control: pressure, packing, tourniquets",[
"Direct pressure: expose the wound, press hard with a dressing or gloved hand and hold it for at least 3 minutes without peeking. Add more dressings on top rather than removing soaked ones.",
"Tourniquet for limb bleeding that pressure won't stop, or when you can't keep pressure on (several casualties, unsafe scene). RCUK 2025: 5–7 cm above the wound, not over a joint. Tighten until the bleeding stops.",
"Write the time it went on (on the tourniquet tag or the patient's forehead) and tell the crew. Never loosen it. It will hurt; that's expected and isn't a reason to loosen it.",
"Still bleeding? Tighten further, then put a second tourniquet above the first.",
"Junctional areas (neck, armpit, groin) can't take a tourniquet. Pack the wound: push gauze into the deepest part with your fingers, keep feeding it in until the cavity is full, then press hard for at least 3 minutes. Haemostatic gauze helps clotting but still needs packing and pressure.",
"Neck wounds: firm pressure, but never so much that you block the airway; don't wrap anything round the neck."]],
["Pelvis, abdomen and hidden bleeding",[
"Bleeding into the chest, abdomen, pelvis and around a broken femur can't be seen. Suspect it from mechanism, pain, bruising and signs of shock: these patients need rapid transport.",
"Suspected pelvic fracture (high-energy mechanism, pain in the pelvis, hips, groin or lower back, signs of shock): apply a pelvic binder at the level of the greater trochanters, not the iliac crests. Never spring the pelvis to test it and keep movement to a minimum.",
"Abdominal wound with organs showing: don't push them back. Cover with a moist clean dressing or cling film and keep the patient warm."]],
["Shock",[
"Shock means not enough blood flow to the tissues. Types: hypovolaemic (blood or fluid loss), cardiogenic (the heart fails as a pump), distributive (anaphylaxis, sepsis, spinal injury), obstructive (for example a tension pneumothorax or a clot in the lungs).",
"Signs in roughly the order they appear: anxiety, rising heart rate, pale cool clammy skin, capillary refill over 2 seconds, fast shallow breathing, thirst, confusion or drowsiness, then falling blood pressure (late), weak or absent radial pulse, unresponsiveness.",
"Children and fit young adults compensate for a long time, then deteriorate suddenly. Pregnant women can lose a lot of blood before signs show.",
"Treatment: control bleeding, lie them flat, keep them warm (insulate from the ground), oxygen to target, reassure, nothing by mouth, monitor every 5 minutes and get them to hospital fast."]],
["Other wounds",[
"Embedded object: leave it in; it may be plugging the wound. Pad around it and press around it, not on it.",
"Amputated part: wrap it in clean plastic, put it in a bag, and put that bag on ice. Never let the part touch ice directly. Send it with the patient.",
"Crush injury: UK guidance (Faculty of Pre-Hospital Care, 2025) prioritises early, safe release of the crushing force, standard trauma care and fast transfer. Tell the crew it was a crush injury and roughly how long it lasted."]]
],
w:"Tourniquets go on early in catastrophic limb bleeding: they aren't a last resort, and you never loosen one to check."},

{id:"air",t:"Airway management",min:50,
efaw:"EFAW taught head tilt–chin lift, the recovery position and choking. FREC 3 adds airway assessment, jaw thrust, suction, airway adjuncts and the anatomy behind them.",
s:[
["Anatomy you need",[
"Upper airway: nose, mouth, pharynx (throat) and larynx (voice box). Lower airway: trachea, bronchi, bronchioles and alveoli.",
"The epiglottis covers the larynx when you swallow. The larynx holds the vocal cords. The trachea is kept open by C-shaped rings of cartilage.",
"The right main bronchus is wider and more vertical than the left, so inhaled objects usually go right.",
"In an unresponsive patient, the tongue and soft tissues fall back and block the throat. That's the most common cause of airway obstruction.",
"Infants: large back of the head (which bends the neck forward), large tongue, floppy epiglottis and a narrow airway that a little swelling can block. Young babies breathe mostly through the nose."]],
["Assessing the airway",[
"Look, listen and feel: chest and abdomen movement, breath sounds, air on your cheek.",
"Noises: snoring = partial blockage by tongue or soft tissue. Gurgling = fluid (suction, recovery position). Stridor, high-pitched on breathing in = upper airway narrowing. Wheeze = narrowed lower airways. Effort but no air moving = complete obstruction.",
"Other signs: see-saw movement of chest and abdomen, use of neck muscles, cyanosis (late).",
"A talking patient has an open airway for now. Burns, anaphylaxis and trauma can change that fast, so keep checking.",
"Expect trouble with beards, no teeth, facial injury, obesity, neck injury, swelling and vomit."]],
["Opening and clearing",[
"Head tilt–chin lift: one hand on the forehead, fingertips under the bony part of the chin. Lift the chin; don't press on the soft tissue underneath.",
"Jaw thrust: kneel at the head, fingers behind the angles of the jaw, push the jaw forward, thumbs on the cheekbones. Use it if you suspect spinal injury. If it doesn't open the airway, use head tilt: the airway always wins.",
"Suction: check it works first. Rigid (Yankauer) tip under direct vision only, never further than you can see. Suction as you withdraw, keep each attempt short (about 10 seconds; less in children), and re-oxygenate between attempts.",
"Vomit: roll into the recovery position (keeping the spine aligned if injury is possible), suction, wipe.",
"Recovery position: for an unresponsive patient who is breathing normally. Near arm out at right angles, far hand against near cheek, far knee bent, roll towards you, tilt the head back and adjust the top leg. Check breathing continuously."]],
["Airway adjuncts",[
"Oropharyngeal airway (OPA): only for deeply unresponsive patients with no gag reflex. Size it from the centre of the front teeth to the angle of the jaw.",
"Adults: insert upside down (curve facing the roof of the mouth) until the tip reaches the soft palate, then rotate 180° and slide it home so the flange sits at the lips. Children: insert the right way up over the tongue, using a tongue depressor.",
"Gagging, coughing or spitting it out means remove it. Re-check the airway after insertion: you should hear and see better breathing.",
"Nasopharyngeal airway (NPA), if your centre teaches it: useful when the jaw is clenched or there's a gag reflex. Common adult sizes are 6 mm for women and 7 mm for men. Lubricate it, insert into the right nostril with the bevel towards the septum, and pass it straight back along the floor of the nose (not upwards) with a gentle twist. Take care with suspected base-of-skull fracture.",
"Neither adjunct stops vomit getting into the lungs. Keep watching and keep suction ready."]],
["Choking",[
"Signs: sudden onset, often while eating; clutching the throat; can't speak, breathe or cough.",
"Mild obstruction (can cough and speak): encourage coughing and stay with them.",
"Severe obstruction, adults and children over 1 (RCUK 2025): up to 5 back blows, then up to 5 abdominal thrusts, and repeat.",
"Infants: up to 5 back blows (face down along your forearm, head lower than chest), then up to 5 chest thrusts using two-thumb encircling, sharper than CPR. Never abdominal thrusts.",
"If they become unresponsive: call 999 and start CPR (infants and children start with 5 rescue breaths). No blind finger sweeps; remove an object only if you can see it.",
"Anyone given abdominal thrusts must be checked by a clinician afterwards, because of the risk of internal injury."]]
],
w:"Choking is fives: back blows then abdominal thrusts, repeated. Infants get chest thrusts instead. An OPA is never used in a patient who gags."},

{id:"oxy",t:"Oxygen and pulse oximetry",min:40,
efaw:"EFAW doesn't cover oxygen. At FREC 3, oxygen is your main drug: when to give it, how much, which device, how to set up the cylinder and how to read a pulse oximeter.",
s:[
["When and how much",[
"Oxygen treats low blood oxygen (hypoxaemia), not breathlessness on its own. It's prescribed to a target saturation, not a fixed dose (BTS guideline).",
"Target 94–98% for most acutely ill patients.",
"Target 88–92% for those at risk of hypercapnic respiratory failure: COPD, severe obesity, chest wall deformities, neuromuscular disease, cystic fibrosis. Too much oxygen can make them retain more CO2 and become drowsy.",
"Critically ill (cardiac arrest, major trauma, shock, anaphylaxis, sepsis, seizures, carbon monoxide poisoning): start with a non-rebreather mask at 15 L/min, then adjust once you have a reliable reading.",
"Never withhold oxygen from a critically ill or very hypoxic patient while you work out whether they have COPD: start it, then titrate to target.",
"Not needed if SpO2 is within target, for example in a heart attack or stroke patient reading 96% on air."]],
["Delivery devices",[
"Nasal cannulae: 2–6 L/min. Comfortable; for mild hypoxaemia.",
"Simple face mask: 5–10 L/min. Below 5 L/min the patient can rebreathe their own CO2.",
"Non-rebreather (reservoir) mask: 15 L/min, the highest concentration. Fill the reservoir bag before putting it on; it should not collapse fully when they breathe in.",
"Venturi masks (24% or 28%): fixed, controlled concentrations for patients at risk of retaining CO2.",
"Bag-valve-mask with reservoir at 15 L/min: for patients who aren't breathing or aren't breathing enough."]],
["Cylinder set-up and safety",[
"Check: right gas (medical oxygen, white shoulder), expiry date, cylinder intact, enough contents on the gauge.",
"Integral-valve cylinders (like the CD) open with a handwheel, then select the flow; older ones need a regulator fitted. Open the valve slowly, check for leaks, set the flow, attach the tubing and check gas is flowing before it goes on the patient.",
"Duration: minutes = litres in the cylinder ÷ flow rate. BOC's CD holds about 460 litres and the D about 340 litres, so a full CD at 15 L/min lasts about 30 minutes.",
"Safety: no oil or grease (including hand cream) on fittings, no smoking or naked flames, keep away from heat, secure cylinders so they can't fall, and ventilate enclosed spaces. Remove oxygen before an AED shocks if it's free-flowing near the chest."]],
["Pulse oximetry",[
"A probe on a finger or earlobe shines red and infrared light through the tissue to estimate the percentage of haemoglobin carrying oxygen (SpO2) and shows the pulse rate.",
"Inaccurate with cold or poorly perfused fingers, shock, movement or shivering, nail varnish or false nails, and bright light. It may over-read on darker skin, so look at the whole patient.",
"Carbon monoxide poisoning gives a falsely normal reading because the probe can't tell carbon monoxide from oxygen on haemoglobin.",
"It says nothing about how well they're breathing out CO2: a drowsy COPD patient can read 95% and still be in trouble.",
"Treat the patient, not the number: a blue, gasping patient needs help whatever the reading."]],
["Ventilating with a bag-valve-mask",[
"Use it when breathing is absent or inadequate (too slow, too shallow, or unresponsive with a dropping SpO2).",
"Two-person technique gives the best seal: one person holds the mask with both hands in a C–E grip and opens the airway; the other squeezes the bag.",
"Patient with a pulse: about 10 breaths a minute (one every 6 seconds), each over 1 second, just enough to see the chest rise. In cardiac arrest: 30:2.",
"Signs it's working: chest rising and falling, SpO2 improving, colour improving.",
"Too big or too fast inflates the stomach, which causes vomiting and makes ventilation harder."]]
],
w:"100% isn't the goal: a stable patient on 99% with 15 L/min needs the oxygen turned down. Carbon monoxide fools the oximeter."},

{id:"bls",t:"Basic life support and AED",min:55,
efaw:"EFAW taught adult CPR and the AED. FREC 3 adds child and infant BLS, the 2025 changes, bag-valve-mask ventilation during CPR, teamwork and post-arrest care.",
s:[
["Adult BLS sequence (RCUK 2025)",[
"Danger: check it's safe.",
"Response: shout and gently shake the shoulders.",
"No response: call 999 straight away (new in 2025: you don't need to confirm abnormal breathing first). Put the phone on speaker. Send someone for an AED.",
"Airway and breathing: open the airway and check breathing for up to 10 seconds. Slow, laboured, gasping or panting breathing means cardiac arrest. Athletes can look as if they're just panting, and a brief seizure-like episode can happen at the start.",
"Start CPR: 30 compressions to 2 breaths. Attach the AED as soon as it arrives and follow its prompts.",
"If you're unsure, start CPR. The risk of harming someone who isn't in arrest is low."]],
["High-quality CPR",[
"Heel of one hand on the lower half of the breastbone (centre of the chest), other hand on top, fingers interlocked, arms straight, shoulders over your hands.",
"5–6 cm deep, 100–120 a minute, full recoil after each compression, minimal pauses. Don't lean on the chest between compressions.",
"Swap compressors every 2 minutes (at the AED's analysis) because quality drops with fatigue. Swap in under 5 seconds.",
"Breaths: each over about 1 second, just enough to make the chest rise. With a bag-valve-mask and two rescuers, keep to 30:2. Pocket masks work too.",
"Compressions should stop only for breaths, rhythm analysis and shocks. Count out loud so the team stays in time.",
"Soft mattress: don't drag them to the floor; push deeper instead."]],
["AED",[
"Switch on and follow the voice prompts. Bare, dry chest. One pad below the right collarbone, the other on the left side below the armpit (as the pictures show).",
"Remove medicine patches; don't place a pad directly over an implanted pacemaker or defibrillator. Shave a very hairy chest if a razor is in the kit. Remove a bra only if it gets in the way of the pads.",
"Keep everyone clear during analysis and when the shock is given. Restart compressions straight after a shock, or straight away if no shock is advised.",
"Leave the pads on and the AED switched on until a clinician takes over, even if the patient recovers."]],
["Children and infants",[
"An infant is under 1 year; a child is 1 year to puberty (RCUK defines children as 1–12 and adolescents as 13–18).",
"Paediatric arrests are usually caused by lack of oxygen, so breaths matter more than in adults.",
"Sequence for responders trained in paediatric BLS: check response (talking and touch, no painful stimuli), open the airway (infants neutral, children more tilt), look for breathing and signs of life for up to 10 seconds, give 5 rescue breaths, then 15 compressions to 2 breaths.",
"Depth at least one-third of the chest's depth, never more than 6 cm. Rate 100–120.",
"Infants: two-thumb encircling technique (new in 2025). Children: one or two hands on the lower half of the breastbone.",
"Breaths: infants mouth over mouth and nose; children mouth to mouth with the nose pinched. Each breath about 1 second, just enough for visible chest rise.",
"If you're alone with a child: call 999 on speaker first, give 5 breaths and start CPR. If you aren't trained in paediatric BLS, 30:2 is acceptable.",
"AED: paediatric mode for under 25 kg (about 8 years). Infants and small children: front-and-back pads (centre of the chest and between the shoulder blades). No paediatric setting? Use the adult one."]],
["Special situations",[
"Drowning: start with 5 rescue breaths, then 30:2.",
"Pregnancy (about 20 weeks or more): push the uterus to the patient's left by hand during CPR to take its weight off the major blood vessels.",
"Trauma: control catastrophic bleeding first; open the airway with spinal care where possible.",
"Suspected opioid overdose: support breathing and start CPR if needed; give naloxone if trained and available.",
"Hypothermia: keep going. People in cold-related cardiac arrest can survive long resuscitations.",
"Don't start, or stop, if there's a valid DNACPR decision or the injuries are clearly incompatible with life, following your organisation's policy."]],
["After return of circulation (ROSC)",[
"Signs: breathing normally, moving, coughing, opening eyes.",
"Reassess ABCDE. Oxygen to 94–98%. Recovery position if breathing but unresponsive. Leave the AED pads on.",
"Re-arrest is common: watch breathing constantly and be ready to restart CPR.",
"Look after yourself and bystanders afterwards: resuscitation can be distressing, and support is normal."]]
],
w:"New in 2025: call 999 for any unresponsive person before checking breathing, and infants now get two-thumb encircling compressions."},

{id:"resp",t:"Breathing difficulties",min:35,
efaw:"EFAW covered asthma and helping with an inhaler. FREC 3 adds assessing breathing properly, grading asthma severity, oxygen targets and recognising other causes.",
s:[
["Assessing breathing",[
"Rate, depth, effort, both sides moving equally, noises, colour, SpO2.",
"Quickest severity check: can they speak in full sentences, short phrases, single words or not at all?",
"Distress signs: tripod position (leaning forward on hands), using neck and shoulder muscles, nasal flaring, pursed lips, sweating, anxiety, confusion, blue lips (late).",
"Children: recession (skin sucking in between and under the ribs), head bobbing, grunting, see-saw breathing. A tired child who slows down may be about to stop breathing.",
"Most breathless patients want to sit up: let them choose their position."]],
["Asthma",[
"Inflamed, narrowed airways with extra mucus. Triggers include colds, exercise, cold air, smoke, pollen, pets and stress.",
"Acute severe: can't finish a sentence in one breath, RR 25 or more, HR 110 or more, peak flow 33–50% of best.",
"Life-threatening: silent chest, cyanosis, poor effort, SpO2 under 92%, exhaustion, confusion, peak flow under 33%.",
"Blue reliever (NHS and Asthma + Lung UK): 1 puff every 30–60 seconds, up to 10 puffs, through a spacer if available. Shake between puffs.",
"Combined AIR or MART inhaler: 1 puff every 1–3 minutes, up to 6 puffs. Follow their asthma action plan if they have one.",
"Call 999 if they're worse at any point or not better after the maximum puffs. If the ambulance hasn't arrived after 10 minutes, repeat the puffs.",
"Oxygen if SpO2 is below 94%, aiming for 94–98%. Sit them upright, slightly forward, and keep them calm."]],
["COPD",[
"Chronic obstructive pulmonary disease: long-term lung damage, usually from smoking. Chronic cough, sputum and breathlessness; flare-ups often follow infections.",
"Many are at risk of retaining CO2: target 88–92%, often by Venturi mask, unless their alert card or care plan says otherwise.",
"Sit them up and help with their own inhalers. Watch for drowsiness, which can mean rising CO2."]],
["Other causes to recognise",[
"Pulmonary embolism (clot in the lungs): sudden breathlessness, sharp chest pain worse on breathing in, fast heart rate, sometimes coughing blood. Risk factors: recent surgery or immobility, long journeys, pregnancy, a swollen calf.",
"Pneumothorax (collapsed lung): sudden one-sided chest pain and breathlessness, often in tall thin young men or after chest trauma.",
"Chest infection: fever, cough with coloured sputum, breathlessness; may lead to sepsis.",
"Heart failure: breathless lying flat, swollen ankles, frothy sputum. Sit them up.",
"Hyperventilation from anxiety: tingling round the mouth and fingers, light-headedness. Rule out medical causes first, then coach slow breathing. No paper bags.",
"Also think of anaphylaxis, choking and carbon monoxide."]]
],
w:"A quiet chest in an asthmatic isn't improvement: very little air is moving. Oxygen is never withheld from a hypoxic asthmatic."},

{id:"med1",t:"Medical emergencies 1: heart, stroke, sepsis",min:45,
efaw:"EFAW covered heart attack and stroke briefly. FREC 3 adds sepsis, meningococcal disease and how these conditions can show up in less obvious ways.",
s:[
["Heart: angina and acute coronary syndrome",[
"Angina: chest pain from narrowed coronary arteries, usually brought on by exertion and eased by rest and GTN within a few minutes.",
"Acute coronary syndrome (including heart attack): central crushing, heavy or tight chest pain that may spread to the arms, jaw, neck, back or upper abdomen. Sweating, nausea, breathlessness, grey or pale skin, sense of doom. Not eased by rest.",
"Women, older people and people with diabetes may have vague discomfort, breathlessness or tiredness, or no pain at all.",
"Treatment: 999, rest in the most comfortable position (often sitting up, knees bent), reassure, oxygen only if SpO2 is below 94%.",
"RCUK 2025 first aid: 300 mg aspirin, chewed, for adults without an aspirin allergy. Help with their own GTN if prescribed, but not if they're faint or clammy. Follow your organisation's protocols on what you can give.",
"Arrest risk is highest early: keep the AED close and monitor constantly."]],
["Stroke and TIA",[
"Stroke: a blocked or burst blood vessel in the brain. FAST: Face drooping, Arm weakness, Speech problems, Time to call 999.",
"Other signs: sudden loss of vision, dizziness or loss of balance, confusion, sudden severe headache.",
"Note when symptoms started or when the person was last seen well: clot-busting and clot-removing treatments depend on it.",
"TIA (mini-stroke): the same symptoms, but they resolve within 24 hours. Still needs urgent assessment; if symptoms are still present, treat it as a stroke.",
"Check blood glucose if trained: a hypo can look exactly like a stroke.",
"Nothing by mouth (swallowing may be affected). Recovery position if responsiveness is reduced, weak side down. Oxygen only if SpO2 is below target."]],
["Sepsis",[
"Sepsis is the body's extreme response to an infection, damaging its own organs. It kills more people than many cancers, and every hour of delay matters.",
"Higher risk: the very young and very old, diabetes, chemotherapy or immunosuppression, recent surgery or wounds, pregnancy or recent pregnancy.",
"Red flags (UK Sepsis Trust; the adult prehospital tool now uses NEWS2): any single observation scoring 3 (RR 25 or more, HR 131 or more, systolic BP 90 or less, new confusion, SpO2 91% or less), a NEWS2 total of 7 or more, mottled or ashen skin, non-blanching rash, blue lips or tongue, looking extremely unwell or getting worse, chemotherapy or immunosuppression.",
"Treatment: 999, oxygen to target, keep warm, monitor, and tell the crew it's red flag sepsis."]],
["Meningitis and meningococcal septicaemia",[
"Meningitis is inflammation of the brain's lining; meningococcal septicaemia is blood poisoning from the same bacteria. Both kill fast.",
"Signs: fever, headache, stiff neck, dislike of bright light, vomiting, drowsiness or confusion, cold hands and feet, leg pain, pale or mottled skin.",
"A rash that doesn't fade under a pressed glass (non-blanching) is an emergency. It can appear late or not at all, so never wait for it. On darker skin, check paler areas: palms, soles, inside the eyelids and the roof of the mouth.",
"Babies: bulging soft spot, high-pitched cry, floppy, refusing feeds, unusually sleepy.",
"Treatment: 999 immediately, oxygen to target, keep them comfortable, monitor."]]
],
w:"Someone who looks fairly well can still be septic. Always note the stroke onset time, and check glucose because a hypo can mimic a stroke."},

{id:"med2",t:"Medical emergencies 2: diabetes, seizures, anaphylaxis, environment",min:50,
efaw:"EFAW touched on diabetic emergencies, seizures and anaphylaxis. FREC 3 adds glucose numbers, when to escalate, faints, and heat and cold injuries in detail.",
s:[
["Diabetes",[
"Insulin, made by the pancreas, moves glucose from the blood into cells. Type 1: the pancreas makes none, so they need insulin. Type 2: the body doesn't respond to it well; managed by diet, tablets or insulin.",
"Hypoglycaemia (below 4.0 mmol/L): fast onset. Sweaty, pale, shaky, hungry, confused, irritable or aggressive (can look drunk), slurred speech, seizures, unresponsive. Causes: too much insulin, missed meals, exercise, alcohol.",
"Treatment if they can swallow: 15–20 g fast-acting glucose (tablets or gel), recheck after 15 minutes, repeat if still low, then a longer-acting carbohydrate like a sandwich. Can't swallow: nothing by mouth, recovery position, 999.",
"Hyperglycaemia and DKA (diabetic ketoacidosis): slower onset over hours or days. Thirst, passing lots of urine, tiredness, abdominal pain, vomiting, deep sighing breaths, pear-drop smelling breath. Needs hospital.",
"Not sure if it's high or low and they can swallow? Give glucose: it fixes a hypo fast and does little harm in a high."]],
["Seizures, faints and altered consciousness",[
"Seizure care: protect from injury (cushion the head, move hazards), time it, don't restrain, nothing in the mouth. Afterwards: check the airway, recovery position, reassure.",
"Call 999 if: over 5 minutes, first ever seizure, injured, repeated seizures without recovery, breathing problems, in water, pregnant or diabetic. Help with prescribed buccal medication only if trained.",
"Status epilepticus: a seizure of 5 minutes or more, or repeated seizures without recovery in between. Emergency.",
"Postictal phase: drowsy, confused, sometimes incontinent, for minutes to hours. Protect their dignity and stay with them.",
"Febrile convulsions: children aged about 6 months to 5 years with a high temperature. Protect them, remove excess clothing (no cold sponging or baths), call 999 for a first one or one lasting over 5 minutes.",
"Faint (syncope): brief loss of consciousness from reduced blood flow to the brain, usually with warning signs (light-headed, sweaty, tunnel vision) and quick recovery lying flat. Lie them down and raise their legs if there's no injury; let them get up slowly.",
"Collapse during exercise, with chest pain or palpitations, or without any warning can be the heart: call 999."]],
["Anaphylaxis",[
"A severe, life-threatening allergic reaction. Common triggers: nuts, shellfish, wasp and bee stings, medicines, latex.",
"Recognise it: sudden airway problems (swelling of the tongue or throat, stridor, hoarse voice), breathing problems (wheeze, breathlessness) and/or circulation problems (pale, clammy, faint, collapse). Often, but not always, with hives or flushing.",
"Treatment: 999; adrenaline auto-injector into the outer thigh (through clothing is fine); if no better after 5 minutes, a second dose, ideally in the other leg.",
"Position: lie them down, and don't let them stand or walk. If breathing is difficult, sit them up with legs out straight. Pregnant: lie on the left side. Unresponsive and breathing: recovery position.",
"High-flow oxygen. Be ready for cardiac arrest. Symptoms can return hours later, so they always go to hospital."]],
["Heat and cold",[
"Heat exhaustion: sweaty, pale, headache, dizziness, nausea, cramps, fast pulse, temperature up to about 40 °C, but thinking clearly. Cool place, lie down, fluids, cool the skin.",
"Heat stroke: core temperature above 40 °C with confusion, odd behaviour, seizures or collapse; skin may be hot and dry. Emergency: 999 and cool hard with whole-body cold-water immersion (1–26 °C) until core temperature is below 39 °C, or for 15 minutes if you can't measure it.",
"Hypothermia: core temperature below 35 °C. Mild: shivering, cold pale skin. Worse: confusion, slurred speech, clumsiness, drowsiness. Severe: shivering stops, slow pulse and breathing, unresponsive.",
"Treatment: shelter from wind and wet, remove wet clothing, insulate (including from the ground), cover the head, warm sweet drinks only if fully alert. Handle gently and keep them horizontal: rough handling can trigger cardiac arrest. Don't rub limbs or give alcohol.",
"Cold water shock: in the first minutes in cold water, gasping and fast breathing can cause drowning. Float first to let it pass.",
"Frostbite: white, hard, numb skin. Don't rub it; rewarm only if there's no risk of it refreezing."]]
],
w:"A drunk-looking patient may be hypoglycaemic, so check. Anaphylaxis patients can collapse if they stand up."},

{id:"burn",t:"Burns, poisoning, eyes and minor injuries",min:45,
efaw:"EFAW covered cooling burns and basic minor injuries. FREC 3 adds burn size and depth, referral criteria, chemical and electrical injuries, poisoning and circulation checks.",
s:[
["Burns: assess",[
"Types: thermal (heat, flame, scald), chemical, electrical, radiation (including sunburn) and cold.",
"Depth: superficial (red, painful, no blisters, like sunburn), partial thickness (blisters, very painful), full thickness (white, waxy, leathery or charred, may be painless because nerves are destroyed).",
"Size: the patient's palm with fingers is about 1% of their body surface. Don't count simple redness.",
"Airway burns: soot around the mouth or nose, singed facial or nasal hair, hoarse voice, stridor, burns from being in an enclosed space. Swelling can block the airway: 999 now."]],
["Burns: treat",[
"Stop the burning: stop, drop and roll; remove from the source.",
"Cool with cool running water for 20 minutes as soon as possible; it still helps up to 3 hours later. No ice, creams or butter.",
"Remove jewellery and clothing near the burn before it swells, unless stuck to the skin.",
"Keep the rest of the patient warm: cool the burn, warm the patient. Stop cooling if a child starts shivering.",
"Cover with cling film laid in strips over the burn (never wrapped round a limb, never on the face) or a clean non-fluffy dressing. Don't burst blisters.",
"Hospital needed: burns in children, larger than the patient's palm, full thickness, on the face, hands, feet, genitals or joints, all the way round a limb, chemical or electrical burns, or any airway signs."]],
["Chemical and electrical",[
"Chemical: protect yourself first. Brush off dry powder, then irrigate with plenty of water. Remove contaminated clothing. Find out what the chemical is.",
"Electrical: isolate the supply before touching the casualty. With high voltage (power lines, railways), stay at least 18 m away until the operator says it's safe.",
"Electrical burns are often small on the surface but deep inside. Look for entry and exit wounds. The current can disturb the heart rhythm, so these patients always need hospital, and you should be ready for cardiac arrest."]],
["Eyes",[
"Chemical splash: irrigate with plenty of clean water for 10 to 20 minutes, injured eye lowest so run-off doesn't reach the other eye. Keep going on the way to hospital if possible.",
"Loose foreign body (dust, eyelash): rinse with clean water. Don't rub.",
"Embedded object or penetrating injury: don't remove it, don't press on the eye, pad around it and get urgent help. Asking them to keep the other eye still helps."]],
["Poisoning",[
"Routes: swallowed, inhaled, injected, absorbed through the skin.",
"Find out what, how much, when and how. Keep the packaging or container to send with the patient.",
"Don't make them vomit: corrosives burn again on the way up and vomit can be inhaled.",
"999 for reduced responsiveness, breathing problems, seizures or corrosive substances; otherwise get medical advice.",
"Opioids: pinpoint pupils, slow or absent breathing, reduced responsiveness. Support the airway and breathing; naloxone if trained.",
"Alcohol: risk of vomiting and choking, hypothermia and missed injuries. Recovery position, monitor, and check for head injury and hypoglycaemia.",
"Carbon monoxide: headache, nausea, dizziness, confusion, several people ill in one building, symptoms easing away from home. Get everyone into fresh air without putting yourself at risk. SpO2 reads falsely normal; give high-flow oxygen."]],
["Minor injuries and circulation",[
"Nosebleed: sit them up, lean forward, pinch the soft part of the nose for 10–15 minutes and breathe through the mouth. Get help if it won't stop or follows a head injury.",
"Knocked-out adult tooth: hold it by the crown, don't scrub the root, keep it in milk or the patient's saliva and get to a dentist urgently.",
"Sprain (ligament) or strain (muscle): rest, ice wrapped in cloth, compression, elevation.",
"Cuts and grazes: clean with running water, cover. Bites and dirty wounds need medical advice about infection and tetanus.",
"CMS checks below any injury, bandage or splint, before and after: Circulation (colour, warmth, capillary refill, pulse), Movement, Sensation. Pale, cold, numb or tingling means loosen and reassess.",
"Compartment syndrome: pressure building in a muscle compartment, usually after a fracture or crush. Severe pain out of proportion to the injury and pain on stretching the muscle. Emergency."]]
],
w:"Cooling is 20 minutes, and cling film goes on in strips, never wrapped. Pulse oximetry can't be trusted in carbon monoxide poisoning."},

{id:"trauma",t:"Trauma: head, spine, chest and limbs",min:50,
efaw:"EFAW covered fractures and head injuries at a basic level. FREC 3 adds manual in-line stabilisation, helmet removal, chest injuries and proper splinting.",
s:[
["Head injuries",[
"Concussion: a brief disturbance of brain function. Brief confusion or loss of consciousness, headache, dizziness, nausea, memory gaps. Remove them from the activity and get them assessed.",
"Red flags: reduced or falling responsiveness, repeated vomiting, seizure, severe or worsening headache, unequal pupils, weakness on one side, clear fluid or blood from the nose or ears, bruising behind the ears (Battle's sign) or round both eyes (panda eyes), memory loss, taking blood thinners.",
"Treatment: <C>ABCDE with spinal care, oxygen to target, monitor ACVPU and pupils closely, recovery position if unresponsive (with spinal precautions), 999.",
"Scalp wounds bleed heavily: firm pressure, but not over a suspected skull fracture."]],
["Spinal injuries",[
"Suspect it with a significant mechanism, neck or back pain, numbness, tingling or weakness in limbs, or a head injury with reduced responsiveness.",
"Manual in-line stabilisation (MILS): kneel at the head and hold it still in line with the body, or grip both trapezius muscles with your forearms supporting the head. Tell the patient not to move.",
"RCUK 2025: cervical collars only for specially trained responders. A conscious patient who can move may keep themselves still better than anything you can apply.",
"Move only if you must, with enough people, keeping the head, neck and body in line. The person at the head gives the commands.",
"The airway always comes before the spine."]],
["Helmet removal",[
"Leave the helmet on if the airway and breathing are fine.",
"Remove it only to manage the airway or breathing, or to do CPR.",
"Two people: one holds the head still from the side, then takes over from below, supporting the neck and back of the head; the other undoes the strap, spreads the sides and eases it off, tilting it back to clear the nose. Then hold MILS."]],
["Chest injuries",[
"Rib fractures: pain on breathing, tenderness, shallow breathing. Sit them up if possible, oxygen to target.",
"Flail chest: a section of ribs broken in two or more places moves in the opposite direction to the rest of the chest. Serious: 999, oxygen, sit up.",
"Open (sucking) chest wound: air bubbling through the wound. Treat according to your centre's scope: a vented chest seal or leaving it open. Never a fully sealed dressing.",
"Tension pneumothorax: worsening breathlessness, falling SpO2, rising heart rate, shock. Time-critical: 999 and tell the crew.",
"Any penetrating injury to the chest, back or abdomen makes the patient P1."]],
["Limbs",[
"Fracture signs: pain, swelling, deformity, loss of function, grating (crepitus), wound with bone showing (open fracture).",
"Support in the position found and immobilise the joint above and below. Pad gaps. Check CMS before and after.",
"Open fracture: control bleeding without pressing on the bone ends, cover with a sterile dressing.",
"A closed femur fracture can hide more than a litre of blood loss: watch for shock.",
"Dislocations: don't try to put them back. Support and immobilise. Check CMS.",
"Arm and collarbone injuries: support with a sling if comfortable. Leg injuries: pad between the legs and immobilise, or use a vacuum or box splint if you're trained."]]
],
w:"The airway beats the spine every time. Collars are no longer routine for first responders, and you only remove a helmet to manage the airway, breathing or CPR."},

{id:"ap",t:"Anatomy and physiology",min:45,
efaw:"EFAW didn't test anatomy. FREC 3 has an invigilated anatomy and physiology exam, so learn the systems below and how they explain the conditions in other modules.",
s:[
["Heart and circulation",[
"Four chambers: right atrium and ventricle, left atrium and ventricle.",
"Blood flow: body → vena cavae → right atrium → right ventricle → pulmonary artery → lungs → pulmonary veins → left atrium → left ventricle → aorta → body.",
"The left ventricle has the thickest wall because it pumps blood around the whole body.",
"Valves stop backflow. Coronary arteries supply the heart muscle itself; blocking one causes a heart attack.",
"The heart's electrical system makes it beat: the natural pacemaker is in the right atrium. Cardiac arrest is often a chaotic rhythm (ventricular fibrillation), which is what an AED shocks.",
"Arteries carry blood away from the heart (thick muscular walls, you feel the pulse). Veins carry it back (thinner, with valves). Capillaries exchange gases and nutrients with the tissues."]],
["Blood",[
"About 5 litres in an adult (about 70 ml per kg).",
"Red cells carry oxygen on haemoglobin. White cells fight infection. Platelets help clotting. Plasma, the fluid part, carries everything else.",
"Losing more than about a third of blood volume becomes life-threatening."]],
["Breathing",[
"The diaphragm contracts and flattens to breathe in; the intercostal muscles lift the ribs. Breathing out at rest is passive.",
"Gas exchange happens in the alveoli: oxygen diffuses into the capillaries and carbon dioxide diffuses out.",
"Air is about 21% oxygen; breathed-out air still has about 16%, enough to keep someone alive with rescue breaths.",
"Breathing is driven mainly by the level of carbon dioxide in the blood. A normal adult breath (tidal volume) is about 500 ml.",
"Lungs are covered by the pleura: two thin layers with fluid between them. Air between the layers is a pneumothorax."]],
["Nervous system",[
"Central nervous system: brain and spinal cord. Peripheral nervous system: all other nerves.",
"Autonomic system: sympathetic (fight or flight: faster heart, sweating, pale skin, dilated pupils) and parasympathetic (rest and digest).",
"The brain needs a constant supply of oxygen and glucose: low oxygen or low glucose shows up first as confusion and changing behaviour.",
"Cerebrospinal fluid cushions the brain and spinal cord. Clear fluid from the nose or ears after a head injury may be CSF."]],
["Skeleton, muscles and skin",[
"206 bones in an adult. Spine: 7 cervical, 12 thoracic, 5 lumbar vertebrae, then the sacrum and coccyx. 12 pairs of ribs. The femur is the largest bone.",
"Ligaments join bone to bone; tendons join muscle to bone.",
"Skin: epidermis (outer layer), dermis (nerves, blood vessels, sweat glands, hair roots) and subcutaneous fat. Skin protects, controls temperature and senses.",
"Burn depth matches these layers: superficial is the epidermis only, partial thickness reaches the dermis, full thickness goes through both."]],
["Other systems and body terms",[
"Abdomen: liver (upper right) and spleen (upper left) bleed heavily when injured. The pancreas makes insulin. The kidneys filter blood and make urine.",
"Directions: anterior (front), posterior (back), superior (above), inferior (below), medial (towards the midline), lateral (away from it), proximal (nearer the trunk), distal (further away).",
"Positions: supine (on the back), prone (face down), lateral (on the side).",
"Children are different: larger head and tongue, narrower airway, faster breathing and heart rates, less blood. They compensate well, then deteriorate quickly."]]
],
w:"The pulmonary artery carries deoxygenated blood and the pulmonary veins carry oxygenated blood. It's a favourite trick question."}
];

var SK=[
{id:"k-survey",t:"Primary survey out loud",st:["Gloves on, check for danger and say it: 'Scene safe, PPE on.'","Note mechanism and number of casualties. Introduce yourself and ask their name.","<C>: sweep for catastrophic bleeding and treat it.","A: talking? If not, open the airway; look, listen, feel; suction or adjunct if needed. Spinal care if indicated.","B: rate, depth, effort, symmetry, noises, SpO2. Oxygen to target or ventilate.","C: pulse rate and strength, skin, capillary refill, other bleeding. Treat shock.","D: ACVPU, pupils, glucose if trained.","E: expose to check for injuries and rashes, then cover and keep warm.","Decide: time-critical or not? Call or update 999. Then secondary survey, SAMPLE and repeat observations."],a:"Saying each letter out loud, treating problems as you find them and reassessing after every intervention."},
{id:"k-adult",t:"Adult BLS with AED",st:["Check for danger. Shake and shout.","No response: call 999 on speaker and send for an AED.","Open the airway; check breathing for up to 10 seconds.","Not breathing normally: 30 compressions, 5–6 cm, 100–120 a minute.","2 breaths with a pocket mask or BVM, each about 1 second, chest just rising.","AED arrives: switch on, pads on a bare chest, keep compressions going while the pads go on.","Stand clear for analysis. Shock if advised, making sure nobody touches the patient.","Restart compressions immediately. Swap compressors every 2 minutes."],a:"Calling 999 before the breathing check, minimal pauses, correct depth and rate, and safe shocking."},
{id:"k-child",t:"Child BLS (1 year to puberty)",st:["Check for danger. Speak to the child and touch them (no painful stimuli).","Call 999 on speaker (or send someone).","Open the airway with head tilt–chin lift; check breathing and signs of life for up to 10 seconds.","5 rescue breaths, each about 1 second, mouth to mouth with the nose pinched.","No signs of life: 15 compressions, at least one-third of chest depth, one or two hands, 100–120 a minute.","Continue 15:2. Attach the AED on paediatric mode if under 25 kg."],a:"5 initial breaths, 15:2 and the right depth for the child's size."},
{id:"k-infant",t:"Infant BLS (under 1 year)",st:["Check for danger. Talk to and touch the infant.","Call 999 on speaker.","Neutral head position, chin lifted with two fingers; check breathing and signs of life for up to 10 seconds.","5 rescue breaths, your mouth over the infant's mouth and nose, just enough to see the chest rise.","No signs of life: 15 compressions with the two-thumb encircling technique, at least one-third of chest depth.","Continue 15:2. AED in paediatric mode with front-and-back pads."],a:"Neutral head position, two-thumb encircling (2025) and gentle breaths."},
{id:"k-choke",t:"Choking: adult, child and infant",st:["Ask 'Are you choking?' If they can cough, encourage coughing.","Adult or child: lean them forward, up to 5 sharp back blows between the shoulder blades.","Then up to 5 abdominal thrusts: fist between navel and breastbone, pull in and up.","Infant: face down along your forearm, head low, up to 5 back blows; then on their back, up to 5 chest thrusts with two-thumb encircling.","Repeat the cycles until it clears.","Becomes unresponsive: 999 and CPR (5 rescue breaths first for children and infants).","Anyone given abdominal thrusts must see a clinician afterwards."],a:"Back blows before thrusts, no abdominal thrusts for infants, no blind finger sweeps."},
{id:"k-recov",t:"Recovery position",st:["Kneel beside them; remove glasses and bulky items from pockets.","Near arm out at right angles, elbow bent, palm up.","Far arm across the chest, back of the hand against their near cheek.","Bend the far knee up, foot flat.","Pull the far knee towards you to roll them onto their side, keeping the hand against the cheek.","Tilt the head back to keep the airway open; adjust the top leg so hip and knee are at right angles.","Check breathing continuously; turn them to the other side after 30 minutes if they stay like this."],a:"A stable position, an open airway and continuous breathing checks."},
{id:"k-airway",t:"Head tilt–chin lift and jaw thrust",st:["Head tilt–chin lift: hand on the forehead, fingertips under the bony chin, tilt and lift.","Jaw thrust: kneel at the head, fingertips behind the angles of the jaw, thumbs on the cheekbones, push the jaw forwards.","Check: look, listen and feel for breathing for up to 10 seconds.","If jaw thrust fails, use head tilt: the airway takes priority."],a:"Not pressing on soft tissue under the chin and knowing when to switch."},
{id:"k-suction",t:"Suction",st:["Check the unit works (cover the tip, feel the vacuum).","Turn the head to the side if no spinal concern, or use the recovery position.","Insert the rigid tip under direct vision only, no further than you can see.","Suction as you withdraw, about 10 seconds per attempt (less in children).","Re-oxygenate between attempts. Reassess the airway."],a:"Direct vision, short attempts and re-oxygenating."},
{id:"k-opa",t:"Oropharyngeal airway (OPA)",st:["Confirm they're deeply unresponsive.","Size: centre of the front teeth to the angle of the jaw.","Open the mouth and check for obstructions.","Adults: insert upside down until the tip reaches the soft palate, rotate 180°, slide in until the flange sits at the lips.","Children: insert the right way up, using a tongue depressor.","Reassess breathing. Gagging or coughing: remove it."],a:"Correct sizing, correct technique and removing it when the patient gags."},
{id:"k-npa",t:"Nasopharyngeal airway (NPA), if in scope",st:["Choose a size (commonly 6 mm women, 7 mm men).","Check for base-of-skull fracture signs and nasal injury.","Lubricate the tip. Fit the safety pin if supplied.","Insert into the right nostril, bevel towards the septum, straight back along the floor of the nose with a gentle twist.","If you meet resistance, remove and try the other nostril.","Reassess the airway and breathing."],a:"Going straight back (not up) and stopping if there's resistance."},
{id:"k-bvm",t:"Bag-valve-mask (two-person)",st:["Assemble: mask, bag, reservoir, oxygen at 15 L/min.","Person 1: kneel at the head, both hands holding the mask in a C–E grip while opening the airway (jaw thrust or head tilt).","Person 2: squeeze the bag over about 1 second until the chest just rises.","Patient with a pulse: about 10 breaths a minute. Cardiac arrest: 30:2.","Watch for chest rise and SpO2. Too hard or fast fills the stomach."],a:"A good seal, gentle breaths, the right rate and an adjunct if needed."},
{id:"k-oxygen",t:"Oxygen cylinder and non-rebreather",st:["Check: medical oxygen, in date, intact, contents enough for the job.","Explain to the patient what you're doing and why.","Open the cylinder slowly; check for leaks.","Connect the mask tubing; set 15 L/min.","Fill the reservoir bag with your thumb over the valve before fitting the mask.","Fit the mask, mould the nose clip, check the bag doesn't fully collapse.","Monitor SpO2 and adjust to target. Record time, device and flow."],a:"Safety checks, pre-filling the reservoir and titrating to target."},
{id:"k-obs",t:"Baseline observations",st:["Respiratory rate: count 30 seconds and double it, without saying so.","Pulse: radial, 30 seconds × 2; note rhythm and strength.","SpO2 on a warm finger; wait for a steady trace.","Capillary refill: press 5 seconds, release, count.","ACVPU and pupils.","Temperature and blood glucose if trained and equipped.","Record each with the time; repeat every 5 minutes if unstable."],a:"Accuracy, recording with times and spotting a trend."},
{id:"k-tq",t:"Tourniquet",st:["Expose the limb. Shout for help if needed.","Place the band 5–7 cm above the wound, not over a joint.","Pull the strap tight, then turn the windlass until the bleeding stops.","Lock the windlass.","Write the time on the tag or the patient's forehead.","Still bleeding: tighten more, then a second tourniquet above the first.","Never loosen it. Tell the crew."],a:"Speed, correct placement, the bleeding stopped and the time recorded."},
{id:"k-pack",t:"Wound packing",st:["Expose the wound and find where the bleeding is coming from.","Push gauze (haemostatic if available) into the deepest part with your fingers.","Keep feeding gauze in until the cavity is full and the gauze stands proud.","Press hard on top with both hands for at least 3 minutes.","Apply a pressure bandage over the top. Don't remove the packing."],a:"Packing to the source, a full cavity and firm, continuous pressure."},
{id:"k-pelvis",t:"Pelvic binder",st:["Suspect it from mechanism, pain and shock. Don't spring the pelvis.","Remove items from pockets; keep the patient as still as possible.","Slide the binder under the knees, then ease it up to the level of the greater trochanters (the bony points at the side of the hips).","Tighten as per the device's instructions until it locks.","Bind the knees and ankles together with padding between."],a:"Placement at the greater trochanters, not the iliac crests, and minimal movement."},
{id:"k-mils",t:"Manual in-line stabilisation",st:["Tell the patient to keep still and not nod or shake their head.","Kneel at the head, hands either side, fingers spread, holding the head in line with the body. Or use the trapezius squeeze.","Don't pull or move the head against resistance or pain.","Stay in position until relieved; brief the next person before handing over."],a:"Holding still, clear communication and keeping the airway open."},
{id:"k-helmet",t:"Helmet removal (two-person)",st:["Decide: remove only to manage the airway, breathing or CPR.","Person 1 holds the helmet and head still from the top.","Person 2 opens the visor, removes glasses, undoes or cuts the strap.","Person 2 supports the jaw and the back of the head from below and takes over stabilisation.","Person 1 spreads the helmet sides and tilts it back to clear the nose, then lifts it off.","Person 1 takes over MILS from the top."],a:"Constant neck support and clear commands between you."},
{id:"k-splint",t:"Splinting and slings",st:["Expose and check CMS below the injury.","Support the limb in the position found.","Immobilise the joint above and below, padding the gaps.","Arm: sling if comfortable. Leg: padding between the legs, then bind or use a vacuum or box splint if trained.","Recheck CMS. Loosen if it goes pale, cold or numb."],a:"CMS before and after, and not moving a limb against pain."},
{id:"k-meds",t:"Helping with an auto-injector or inhaler",st:["Confirm it's their own medicine, for this problem, and in date.","Auto-injector: remove the safety cap, press firmly into the outer thigh (through clothing is fine), hold for the time on the device, note the time.","No better after 5 minutes: second dose in the other thigh.","Inhaler: shake, attach to a spacer, 1 puff into the spacer, breathe in and out slowly, repeat every 30–60 seconds up to 10 puffs.","Call 999 and record what was given and when."],a:"Checking the medicine, correct technique and recording the time."}
];

var SC=[
{id:"s-gym",t:"Collapse at the gym",set:"A 45-year-old man collapses on a treadmill. He's unresponsive and making short, panting breaths. A member of staff runs over with an AED.",ans:["Safe to approach? Treadmill stopped. Gloves on.","Unresponsive: call 999 on speaker straight away and send someone to meet the ambulance.","Open the airway, check breathing for up to 10 seconds. Panting or gasping is not normal breathing: this is cardiac arrest.","Start compressions 30:2 while the AED is opened. Pads on, no pause in compressions while they go on.","Clear for analysis, shock if advised, restart compressions immediately. Swap compressors every 2 minutes.","Signs of life: recovery position, oxygen to 94–98%, pads stay on, monitor closely. ATMIST or SBAR handover."],k:"Athletes in cardiac arrest can look as if they're just panting. Treat abnormal breathing as arrest."},
{id:"s-asthma",t:"Breathless teenager at football",set:"A 15-year-old girl is sitting on the touchline, leaning forward on her knees. She can only say two or three words at a time. Her inhaler is in her bag.",ans:["Scene safe; introduce yourself and get consent (Gillick competent, or a parent if present).","A: talking, airway open. B: RR 32, wheeze, using neck muscles, SpO2 91%.","Severe asthma signs (can't finish sentences, RR 25+); SpO2 under 92% makes it life-threatening: 999 now.","Sit her upright, leaning slightly forward. Help with her blue reliever through a spacer: 1 puff every 30–60 seconds, up to 10.","Oxygen to 94–98%. C, D, E: pulse 125, alert but anxious.","Reassess every few minutes. A quieter chest with tiredness is getting worse, not better. Hand over: puffs given, times, observations and trend."],k:"Grade the severity from speech, rate and SpO2. A silent chest is life-threatening."},
{id:"s-anaph",t:"Restaurant reaction",set:"A woman in a restaurant says her lips are tingling after a dessert. Within minutes her voice is hoarse, she's wheezy and she looks pale and clammy. She has a known nut allergy and an auto-injector.",ans:["Recognise anaphylaxis: sudden airway (hoarse voice) and breathing (wheeze) and circulation (pale, clammy) problems after a trigger.","999, stating anaphylaxis.","Help her use her auto-injector in the outer thigh; note the time.","Position: she's struggling to breathe, so sit her up with legs out straight. Don't let her stand or walk.","High-flow oxygen. Monitor ABCDE.","No better after 5 minutes: second auto-injector in the other thigh.","If she becomes unresponsive and stops breathing normally: CPR and AED. Hand over the used pens and times."],k:"Adrenaline early, never let them stand, and repeat after 5 minutes if needed."},
{id:"s-ladder",t:"Fall from a ladder",set:"A 60-year-old man fell about 3 m from a ladder onto concrete. He's lying on his back, groaning and confused, with blood coming from his scalp. He takes blood thinners.",ans:["Scene safe; ask a bystander to steady or move the ladder only if it's a hazard.","<C>: no catastrophic bleeding. Scalp bleeding: firm pressure later, not over any skull deformity.","A: groaning, so the airway is partly open; jaw thrust with MILS held by a helper. Suction if needed.","B: RR 22, SpO2 93%: oxygen to 94–98%. C: pulse 98, skin pale.","D: responds to voice (V on ACVPU), pupils unequal: a red flag. E: check for other injuries, keep warm.","Time-critical: 999 with mechanism, confusion, unequal pupils and blood thinners. Repeat observations every 5 minutes; ATMIST handover."],k:"Mechanism, blood thinners and falling responsiveness make a head injury time-critical. Airway still beats spine."},
{id:"s-stab",t:"Stab wound to the thigh",set:"Outside a bar, a young man has been stabbed in the upper thigh. Blood is pumping from the wound and pooling on the pavement. Police are on scene and say it's safe.",ans:["Confirm safety with police; gloves on.","<C>: catastrophic bleeding. Direct pressure while a tourniquet is fetched.","Tourniquet 5–7 cm above the wound, not over a joint, tightened until the bleeding stops. Write the time.","If the wound is too high for a tourniquet: pack it with haemostatic gauze and press for at least 3 minutes.","Check front and back for other wounds (a penetrating injury makes him P1).","ABCDE: watch for shock (rising pulse, pale, clammy, confused). Lie flat, keep warm, oxygen to target, nothing by mouth.","ATMIST handover, including the tourniquet time."],k:"Bleeding control comes before the airway, and you never loosen the tourniquet."},
{id:"s-hypo",t:"Drunk or something else?",set:"Door staff call you to a man slumped in a corner of a club. He smells of alcohol, is sweaty and pale, mumbling and getting aggressive. He's wearing a medical bracelet.",ans:["Safety: enough staff around, calm approach, don't corner him.","A: talking. B: RR 18, SpO2 97%. C: pulse 110, sweaty and pale.","D: confused (C on ACVPU). Read the bracelet: type 1 diabetes. Check glucose if trained: 2.6 mmol/L.","He can swallow: 15–20 g fast-acting glucose (gel or tablets). Recheck after 15 minutes; repeat if still below 4.","Once better, a longer-acting carbohydrate. If he deteriorates or can't swallow: nothing by mouth, recovery position, 999.","Also check for head injury, since alcohol hides both. Hand over with glucose readings and times."],k:"Never assume someone is just drunk. Check for a hypo and a head injury."},
{id:"s-rash",t:"Child with a fever and rash",set:"A worried parent tells you their 3-year-old has had a fever since this morning, is now very sleepy, has cold hands and a few dark spots on the legs.",ans:["A: crying weakly, airway open. B: RR 40, SpO2 95%. C: pulse 160, cold hands and feet, capillary refill 4 seconds.","D: only responds to voice. E: glass test on the spots: they don't fade.","Non-blanching rash with fever, drowsiness and poor circulation: suspected meningococcal septicaemia. 999 immediately.","Oxygen to target. Keep the child comfortable and warm. Keep the parent with them.","Monitor every 5 minutes. Hand over the time the rash was noticed and the observations."],k:"Don't wait for the rash, and when it's there, act immediately. Children's normal ranges are higher than adults'."},
{id:"s-sepsis",t:"Confused grandmother",set:"An 82-year-old woman's daughter says her mum has been off her food for two days, is newly confused today and has been burning when passing urine.",ans:["A: talking but muddled. B: RR 26, SpO2 93%: oxygen to 94–98%.","C: pulse 118, skin mottled on the knees, feels hot. D: new confusion. E: temperature 38.9 °C.","Likely source: urine infection. Red flags: RR 25+, new confusion, mottled skin.","Red flag sepsis: 999 and say so.","Keep her warm and comfortable, monitor every 5 minutes. Gather a medication list and allergies.","SBAR handover: Situation, Background, Assessment, Recommendation."],k:"New confusion in an older person is a red flag. Use the observations to spot sepsis."},
{id:"s-chest",t:"Chest pain at work",set:"A 58-year-old builder has had heavy central chest pain for 20 minutes, spreading to his left arm and jaw. He's grey and sweaty and feels sick.",ans:["Sit him in a comfortable position, usually half sitting with knees bent. Stop all exertion.","999: suspected heart attack.","ABCDE: SpO2 97% on air, so no oxygen needed. Pulse 96 and irregular.","No aspirin allergy: 300 mg aspirin chewed, if your protocol allows. Help with his own GTN if prescribed and he isn't faint.","AED close by. Reassure and monitor; be ready for cardiac arrest.","Hand over the time the pain started, medicines given and times."],k:"Give oxygen only if SpO2 is below 94%. Keep the AED close."},
{id:"s-stroke",t:"Sudden slurred speech",set:"A 70-year-old woman at a bus stop suddenly can't get her words out and her right arm is weak. Her friend says she was fine 10 minutes ago.",ans:["FAST: face droop, arm weakness, speech problems: 999 straight away.","Note the time symptoms started, or when she was last seen well.","ABCDE. Check glucose if trained: a hypo can mimic a stroke.","Nothing by mouth. Sit her supported, or recovery position (weak side down) if responsiveness falls.","Oxygen only if SpO2 is below target.","Hand over the onset time and the symptom changes."],k:"The onset time decides treatment. Rule out a hypo."}
];

var G=[
["ACVPU","Alert, new Confusion, Voice, Pain, Unresponsive: quick level-of-consciousness scale"],
["ACS","Acute coronary syndrome: heart attack and unstable angina"],
["AED","Automated external defibrillator"],
["Agonal breathing","Slow, gasping breaths in cardiac arrest: not normal breathing"],
["Alveoli","Tiny air sacs in the lungs where gas exchange happens"],
["Anaphylaxis","Severe, life-threatening allergic reaction"],
["Anterior / posterior","Front / back"],
["Apnoea","Not breathing"],
["ATMIST","Trauma handover: Age, Time, Mechanism, Injuries, Signs, Treatment"],
["Battle's sign","Bruising behind the ear: possible base-of-skull fracture"],
["Bradycardia","Slow heart rate (adult under 60)"],
["Bradypnoea","Slow breathing rate"],
["BVM","Bag-valve-mask, used to ventilate a patient"],
["Capacity","Ability to understand, retain, weigh up and communicate a decision"],
["CMS","Circulation, Movement, Sensation: limb checks"],
["COPD","Chronic obstructive pulmonary disease"],
["CRT","Capillary refill time"],
["CSF","Cerebrospinal fluid around the brain and spinal cord"],
["Cyanosis","Blue colour from low oxygen; central (lips, tongue) is serious"],
["Crepitus","Grating feel or sound from broken bone ends"],
["Distal / proximal","Further from / nearer to the trunk"],
["DKA","Diabetic ketoacidosis: dangerous high blood sugar state"],
["DNACPR","Do Not Attempt Cardiopulmonary Resuscitation decision"],
["Dyspnoea","Difficulty breathing"],
["Epistaxis","Nosebleed"],
["Febrile convulsion","Seizure in a young child caused by a high temperature"],
["GCS","Glasgow Coma Scale, scored 3–15"],
["Gillick competence","A child under 16 mature enough to consent"],
["GTN","Glyceryl trinitrate: spray or tablet for angina"],
["Haematemesis","Vomiting blood"],
["Haemoptysis","Coughing up blood"],
["Haemostatic","Something that stops bleeding, such as treated gauze"],
["Hypercapnia","Too much carbon dioxide in the blood"],
["Hypoglycaemia","Low blood sugar (below 4.0 mmol/L)"],
["Hypotension / hypertension","Low / high blood pressure"],
["Hypothermia","Core body temperature below 35 °C"],
["Hypovolaemia","Low blood or fluid volume"],
["Hypoxaemia / hypoxia","Low oxygen in the blood / in the tissues"],
["Infarction","Tissue death from loss of blood supply (as in a heart attack)"],
["Ischaemia","Reduced blood supply to tissue"],
["Lateral / medial","Away from / towards the body's midline"],
["Mechanism of injury","How the injury happened, and the forces involved"],
["METHANE","Major incident report format"],
["MILS","Manual in-line stabilisation of the head and neck"],
["NEWS2","National Early Warning Score: scores observations to spot deterioration"],
["NPA / OPA","Nasopharyngeal / oropharyngeal airway"],
["Occiput","Back of the head"],
["Perfusion","Blood flow through tissues"],
["Postictal","The drowsy, confused period after a seizure"],
["PRF","Patient report form"],
["Prone / supine","Face down / on the back"],
["ReSPECT","Form recording a person's emergency care and treatment wishes"],
["ROSC","Return of spontaneous circulation after cardiac arrest"],
["SAMPLE","History: Signs and symptoms, Allergies, Medications, Past history, Last oral intake, Events"],
["SBAR","Situation, Background, Assessment, Recommendation"],
["Sepsis","Life-threatening organ damage from the body's response to infection"],
["SpO2","Oxygen saturation measured by a pulse oximeter"],
["Status epilepticus","Seizure lasting 5 minutes or more, or repeated seizures without recovery"],
["Stridor","High-pitched noise breathing in: upper airway narrowing"],
["Syncope","Faint: brief loss of consciousness"],
["Tachycardia","Fast heart rate (adult over 100)"],
["Tachypnoea","Fast breathing rate"],
["TBSA","Total body surface area (used for burns)"],
["TIA","Transient ischaemic attack: stroke symptoms that resolve within 24 hours"],
["Tidal volume","Volume of one normal breath (about 500 ml in an adult)"],
["Wheeze","Whistling noise breathing out: narrowed lower airways"]
];
