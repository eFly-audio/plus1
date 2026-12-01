/* +1% — Lithuanian translation layer. English is the source; this maps visible text after render. */
const LT_DICT = {
  // nav + common
  'Today': 'Šiandien', 'Plan': 'Planas', 'Prep': 'Prep', 'Body': 'Kūnas', 'Gym': 'Gym',
  'NEXT': 'KITAS', 'offline': 'offline', 'no account': 'be paskyros', 'Done': 'Atlikta', 'Save': 'Išsaugoti', 'Close': 'Uždaryti', 'Back': 'Atgal', 'Next': 'Toliau', 'Start': 'Pradėti', 'Add': 'Pridėti',
  'Yes': 'Taip', 'No': 'Ne', 'Off': 'Išj.', 'On': 'Įj.', 'Now': 'Dabar', 'Less': 'Mažiau', 'More': 'Daugiau', 'Finish': 'Baigti',
  'kcal left': 'kcal liko', 'Calories': 'Kalorijos', 'Protein': 'Baltymai', 'Steps': 'Žingsniai', 'Remind me': 'Priminti',
  'Ate something else': 'Valgiau kitką', 'Gym day': 'Gym diena', 'Rest day': 'Poilsio diena', 'Today’s plan': 'Šiandienos planas',
  '+ Extra snack': '+ Papildomas užkandis', "Kid's asleep": 'Vaikas miega', 'Studio mode is on': 'Studijos režimas įjungtas',
  'Starts studio mode · snack, then kitchen closes': 'Įjungia studijos režimą · užkandis, tada virtuvė užsidaro',
  'Profile and settings': 'Profilis ir nustatymai', 'All meals done': 'Visi valgymai atlikti', 'All meals logged today': 'Šiandien viskas pažymėta',
  'time to eat': 'laikas valgyti',
  // slots
  'Breakfast': 'Pusryčiai', 'Post-gym': 'Po gym', 'Lunch': 'Pietūs', 'Dinner': 'Vakarienė', 'Studio snack': 'Studijos užkandis', 'Snack': 'Užkandis',
  'After alarm': 'Po žadintuvo', 'Leaving the gym': 'Išeinant iš gym', 'At work': 'Darbe', 'Arriving home': 'Grįžus namo', 'Next': 'Toliau',
  // plan
  'Pick once on Sunday · follow all week': 'Išsirink sekmadienį · laikykis visą savaitę', 'Week': 'Savaitė', 'Recipes': 'Receptai',
  'Same calories per meal · pick what you like': 'Tos pačios kalorijos · rinkis ką nori', 'gym day': 'gym diena', 'rest day': 'poilsio diena',
  'Copy this day to all gym days': 'Kopijuoti į visas gym dienas', 'Copy this day to all rest days': 'Kopijuoti į visas poilsio dienas',
  'Pick a recipe': 'Pasirink receptą', 'Add photo': 'Pridėti foto', 'Change photo': 'Keisti foto', 'Method ›': 'Gamyba ›', 'Method': 'Gamyba',
  '+ New recipe': '+ Naujas receptas', 'Ingredients': 'Ingredientai', 'Share recipes': 'Dalintis receptais', 'Import recipes': 'Importuoti receptus',
  'Bright amounts scale with your calorie target. Sauces, veg and fixed items stay the same.': 'Ryškūs kiekiai skaliuojasi pagal kalorijų tikslą. Padažai, daržovės ir fiksuoti produktai nesikeičia.',
  'Edit recipe': 'Redaguoti receptą', '✓ Gym days': '✓ Gym dienos', '✓ Rest days': '✓ Poilsio dienos', 'Use · Gym days': 'Naudoti · gym dienos', 'Use · Rest days': 'Naudoti · poilsio dienos',
  'your gym day': 'tavo gym dienai', 'your rest day': 'tavo poilsio dienai', 'Bright amounts are scaled to your target. Muted ones stay fixed.': 'Ryškūs kiekiai pritaikyti tavo tikslui. Blankūs – fiksuoti.',
  'Start cooking': 'Pradėti gaminti', 'One portion': 'Viena porcija', 'Ingredients': 'Ingredientai', 'Start timer': 'Paleisti laikmatį', 'Tap to stop': 'Bakstelk sustabdyti',
  'Timer done': 'Laikas!', 'Close cooking mode': 'Uždaryti gaminimo režimą',
  // prep
  'Sunday · about 3 hours': 'Sekmadienis · apie 3 valandos', 'Fridge': 'Šaldytuvas', 'Freezer': 'Šaldiklis', 'Cooking': 'Gaminimas',
  'Counts update as you tick lunches. Wednesday evening — move the freezer boxes to the fridge.': 'Skaičiai mažėja pažymint pietus. Trečiadienio vakarą – dėžutes iš šaldiklio į šaldytuvą.',
  '− fridge box': '− dėžutė šaldytuve', 'Freezer → fridge': 'Šaldiklis → šaldytuvas', 'Shopping · this week': 'Pirkiniai · ši savaitė',
  'Dinner portions': 'Vakarienės porcijos', 'you + family, for the shopping list': 'tu + šeima, pirkinių sąrašui', 'This week ≈': 'Ši savaitė ≈',
  'Edit prices': 'Keisti kainas', 'Check you have': 'Patikrink ar turi', 'Prices are estimates — set your own per pack in Ingredients.': 'Kainos apytikslės – savas kainas nustatyk Ingredientuose.',
  'Share shopping list': 'Dalintis pirkinių sąrašu', 'Mark step done': 'Pažymėti žingsnį', 'Fewer portions': 'Mažiau porcijų', 'More portions': 'Daugiau porcijų',
  'Pre-portion snacks (chips 25 g bags)': 'Supakuok užkandžius (traškučiai po 25 g)', 'Freezer is empty': 'Šaldiklis tuščias',
  // body
  'Thursday morning · before breakfast': 'Ketvirtadienio rytas · prieš pusryčius', 'Weight': 'Svoris', 'Last 7 days': 'Paskutinės 7 dienos',
  'Weight vs week before': 'Svoris vs praeita sav.', 'Meals on plan': 'Valgymai pagal planą', 'Protein per day': 'Baltymai per dieną', 'Gym sessions': 'Treniruotės',
  'Save weigh-in': 'Išsaugoti svorį', 'Trend': 'Tendencija', 'All': 'Viskas', '7-day average': '7 d. vidurkis', '7-day avg': '7 d. vid.', 'avg': 'vid.', 'weigh-in': 'svėrimas',
  'Saving a weigh-in also updates your profile, so calorie targets and recipe portions follow you down.': 'Išsaugotas svoris atnaujina profilį, tad kalorijos ir porcijos mažėja kartu su tavimi.',
  'Waist': 'Liemuo', 'Measure at the belly button, relaxed, morning': 'Matuok per bambą, atsipalaidavęs, ryte', 'Progress photos': 'Progreso foto',
  'Take your start photo': 'Nusifotografuok startui', 'Add today’s photo': 'Pridėti šiandienos foto', 'Same mirror, same light, every 4 weeks. Photos stay on this phone.': 'Tas pats veidrodis, ta pati šviesa, kas 4 savaites. Foto lieka šiame telefone.',
  'History': 'Istorija', 'Calorie check': 'Kalorijų patikra', 'Not now': 'Ne dabar', 'Off-plan:': 'Ne pagal planą:',
  'Weight with 7-day average and plan': 'Svoris su 7 d. vidurkiu ir planu',
  // gym
  'Workout mode': 'Treniruotės režimas', 'Rest timer ·': 'Poilsis ·', 'Rest timer': 'Poilsio laikmatis', 'Rest ·': 'Poilsis ·', 'Finish workout': 'Baigti treniruotę', 'Edit program': 'Redaguoti programą',
  'Recent': 'Paskutinės', 'set kg': '? kg', 'tap to rest': 'bakstelk poilsiui', 'tap to stop': 'bakstelk sustabdyti', 'Close workout mode': 'Uždaryti treniruotės režimą',
  'first time': 'pirmas kartas', 'Keep trying': 'Bandau toliau', 'Chest + triceps': 'Krūtinė + tricepsas', 'Back + biceps': 'Nugara + bicepsas', 'Legs + abs': 'Kojos + pilvas',
  'Logged. Same weights next time.': 'Užfiksuota. Kitą kartą tie patys svoriai.',
  // profile
  'Welcome to +1%': 'Sveikas, čia +1%', 'Set your weight, height, age and pace below. Calories, protein and every recipe portion are worked out from these. Everything stays on this phone.': 'Įvesk svorį, ūgį, amžių ir tempą. Iš jų skaičiuojamos kalorijos, baltymai ir kiekviena porcija. Viskas lieka šiame telefone.',
  'Set once · everything adapts': 'Nustatai kartą · viskas prisitaiko', 'Profile': 'Profilis', 'Height': 'Ūgis', 'Age': 'Amžius', 'Sex': 'Lytis', 'Male': 'Vyras', 'Female': 'Moteris',
  'Activity': 'Aktyvumas', 'Low': 'Mažas', 'Medium': 'Vidutinis', 'High': 'Didelis', 'Pace': 'Tempas', 'Fast cut': 'Greitas cut', 'Steady': 'Stabilus', 'Steady cut': 'Stabilus cut',
  'Maintain': 'Palaikymas', 'Maintenance': 'Palaikymas', 'Maintenance week': 'Palaikymo savaitė', 'Keep going': 'Tęsti', 'Daily target': 'Dienos tikslas', 'Gym days': 'Gym dienos',
  'Default meal times (reminders adapt to what you log)': 'Valgymų laikai (priminimai prisitaiko prie to, ką žymi)', 'Reminders via Shortcuts': 'Priminimai per Shortcuts',
  'Auto-remind after each meal': 'Auto priminimas po kiekvieno valgymo', 'Off = only the bell on “Next meal”. On = jumps to Shortcuts after every tick.': 'Išj. = tik varpelis prie „Kitas valgymas“. Įj. = po kiekvieno pažymėjimo šoka į Shortcuts.',
  'Kitchen closes after': 'Virtuvė užsidaro po', 'Step goal': 'Žingsnių tikslas', 'Data · stays on this phone': 'Duomenys · lieka šiame telefone', 'Export backup': 'Eksportuoti backup',
  'Import': 'Importuoti', 'Reset everything': 'Ištrinti viską', 'Language': 'Kalba', 'Maintenance — weight should stay stable.': 'Palaikymas – svoris turėtų laikytis stabilus.',
  'Break is over. Back to cutting — fresh and with full energy.': 'Pertrauka baigta. Atgal į cut – pailsėjęs ir su energija.',
  'Time to change gear. A maintenance week resets hunger and energy; a steadier pace keeps the progress going.': 'Laikas perjungti bėgį. Palaikymo savaitė atstato alkį ir energiją, ramesnis tempas laiko progresą.',
  // sheets
  'Add your own — from the label': 'Pridėk savo – iš etiketės', 'per 100 g': '100 g', 'per 100 ml': '100 ml', 'per piece': 'vienetui', 'Pack size': 'Pakuotė',
  '€ per pack': '€ už pakuotę', 'Pantry': 'Sandėliukas', 'Add ingredient': 'Pridėti ingredientą', 'Name': 'Pavadinimas', 'protein g': 'baltymai g',
  'Day name': 'Dienos pavadinimas', 'Sets': 'Serijos', 'Reps': 'Kartai', '+ Add exercise': '+ Pridėti pratimą', 'Remove exercise': 'Pašalinti pratimą',
  '“+kg” is the jump after a workout where you finish all sets. Use a negative number for assisted machines.': '„+kg“ – šuolis po treniruotės, kai įveiki visas serijas. Treniruokliams su pagalba – neigiamas skaičius.',
  'Replaces your lunch. Honest numbers keep the plan working — a guess is fine.': 'Pakeičia tavo pietus. Sąžiningi skaičiai laiko planą gyvą – spėjimas tinka.',
  'Restaurant': 'Restoranas', 'Forgot my box': 'Pamiršau dėžutę', 'Guests': 'Svečiai', 'Other': 'Kita', 'Quick estimates': 'Greiti įverčiai',
  'Forgot your box? It stays in the fridge — eat it tomorrow instead of cooking.': 'Pamiršai dėžutę? Ji lieka šaldytuve – suvalgyk rytoj vietoj gaminimo.',
  'What did you eat?': 'Ką valgei?', 'Steps today': 'Šiandienos žingsniai', '1 · Get from Health': '1 · Paimti iš Health', '2 · Paste': '2 · Įklijuoti',
  'Be honest — it keeps the numbers useful.': 'Būk sąžiningas – tada skaičiai turi prasmę.', 'What (optional)': 'Kas (nebūtina)', 'Chocolate bar': 'Šokolado batonėlis',
  'Pizza slice': 'Picos gabalas', 'Beer 0.5 l': 'Alus 0.5 l', 'e.g. 6240': 'pvz. 6240',
  // toasts
  'Add an ingredient': 'Pridėk ingredientą', 'Add the calories — a guess is fine': 'Įvesk kalorijas – spėjimas tinka', 'Add the calories': 'Įvesk kalorijas',
  'All meals done today': 'Šiandien viskas suvalgyta', 'Backup restored': 'Backup atkurtas', 'Could not read that photo': 'Nepavyko nuskaityti foto',
  'Could not save — storage full?': 'Nepavyko išsaugoti – pilna atmintis?', 'Could not store the photo': 'Nepavyko išsaugoti foto', 'Day one. Let’s go.': 'Pirma diena. Važiuojam.',
  'Enter a number': 'Įvesk skaičių', 'Give it a name': 'Duok pavadinimą', 'Keep at least one recipe per meal': 'Palik bent vieną receptą valgymui', 'List copied': 'Sąrašas nukopijuotas',
  'Name and kcal are needed': 'Reikia pavadinimo ir kcal', 'No number on the clipboard': 'Iškarpinėje nėra skaičiaus', 'Paste not available — type it in': 'Įklijuoti negalima – įvesk ranka',
  'Paste was blocked': 'Įklijavimas užblokuotas', 'Photo removed': 'Foto ištrinta', 'Photo saved': 'Foto išsaugota', 'Recipe saved': 'Receptas išsaugotas', 'Saved': 'Išsaugota',
  'That file is not a +1% backup': 'Tai ne +1% backup failas',
  // recipes
  'Kibinas + coffee': 'Kibinas + kava', 'Skyr bowl': 'Skyr dubenėlis', 'Eggs, cottage cheese + rye': 'Kiaušiniai, varškė + ruginė', 'Overnight oats': 'Naktinė avižinė košė',
  'Cottage cheese pancakes': 'Varškėčiai', 'Kefir protein smoothie': 'Kefyro baltymų kokteilis', 'Whey shake + creatine': 'Baltymų kokteilis + kreatinas',
  'Teriyaki chicken + rice': 'Teriyaki vištiena + ryžiai', 'Chicken breast + roast potatoes': 'Vištienos krūtinėlė + kepintos bulvės', 'Tuna rice bowl': 'Tuno ryžių dubuo',
  'Chicken fried rice': 'Kepti ryžiai su vištiena', 'Chicken pasta salad': 'Makaronų salotos su vištiena', 'Chicken bolognese': 'Vištienos bolonezė',
  'Oven thighs + potatoes': 'Orkaitės šlaunelės + bulvės', 'Chicken curry + rice': 'Vištienos karis + ryžiai', 'Chicken cutlets + mash': 'Vištienos kotletai + košė',
  'Sweet chili chicken + rice': 'Sweet chili vištiena + ryžiai', 'Protein pudding': 'Baltyminis pudingas', 'Cottage cheese + honey': 'Varškė + medus', '25 g chips + 0% beer': '25 g traškučių + 0% alus',
  'Gym mornings': 'Gym rytais', 'fuel before training': 'kuras prieš treniruotę', '5 min': '5 min', 'high protein': 'daug baltymų', '10 min': '10 min', 'savoury': 'sūrus',
  'Make it the night before': 'Pasidaryk vakare', '3 min': '3 min', 'Varškėčiai': 'Varškėčiai', '15 min': '15 min', 'Blender': 'Blenderis', '2 min': '2 min',
  'Straight after training': 'Iškart po treniruotės', 'Meal prep': 'Meal prep', 'box A': 'dėžutė A', 'box B': 'dėžutė B', 'No cooking': 'Be gaminimo', 'wok': 'wok', '20 min': '20 min',
  'Eat cold': 'Valgyk šaltą', 'no microwave needed': 'mikrobangės nereikia', 'Family dinner': 'Šeimos vakarienė', 'weigh your plate': 'pasverk lėkštę', 'one tray': 'viena skarda',
  '25 min': '25 min', 'Lithuanian classic': 'lietuviška klasika', 'one pan': 'viena keptuvė', 'sweet': 'saldu', 'most protein': 'daugiausia baltymų', 'the ritual': 'ritualas',
  // ingredients
  'Chicken thigh fillet': 'Vištienos šlaunelių filė', 'Chicken breast': 'Vištienos krūtinėlė', 'Chicken mince': 'Vištienos faršas', 'Rice, dry': 'Ryžiai, sausi', 'Pasta, dry': 'Makaronai, sausi',
  'Potatoes': 'Bulvės', 'Broccoli, frozen': 'Brokoliai, šaldyti', 'Carrots + peppers': 'Morkos + paprikos', 'Frozen veg mix': 'Šaldytų daržovių mišinys', 'Cucumber + tomato': 'Agurkas + pomidoras',
  'Teriyaki sauce': 'Teriyaki padažas', 'Sweet chili sauce': 'Sweet chili padažas', 'Light mayo': 'Lengvas majonezas', 'Ketchup, no sugar': 'Kečupas be cukraus', 'Passata': 'Passata',
  'Light coconut milk': 'Lengvas kokosų pienas', 'Oil': 'Aliejus', 'Tuna in water, drained': 'Tunas savo sultyse, nusunktas', 'Skyr': 'Skyr', 'Oats': 'Avižiniai dribsniai', 'Apple': 'Obuolys',
  'Eggs': 'Kiaušiniai', 'Rye bread': 'Ruginė duona', 'Cottage cheese 0.5%': 'Varškė 0.5%', 'Honey': 'Medus', 'Whey protein': 'Išrūgų baltymai', 'Chips': 'Traškučiai',
  '0% beer': '0% alus', 'Banana': 'Bananas', 'Kefir 1%': 'Kefyras 1%', 'Soy sauce': 'Sojų padažas', 'Milk 1.5%': 'Pienas 1.5%', 'Wheat flour': 'Kvietiniai miltai',
  'Chicken kibinas': 'Kibinas su vištiena', 'Coffee, sugar + cream': 'Kava, cukrus + grietinėlė', 'Kibinas': 'Kibinas', 'Burger': 'Burgeris', 'Burger + fries': 'Burgeris + bulvytės',
  'Pizza, 2 slices': 'Pica, 2 gabalai', 'Kebab wrap': 'Kebabas lavaše', 'Kebab plate + fries': 'Kebabo lėkštė + bulvytės', 'Schnitzel + potatoes': 'Šnicelis + bulvės', 'Cepelinai, 2': 'Cepelinai, 2',
  'Sushi, 12 pcs': 'Sušiai, 12 vnt', 'Caesar salad': 'Cezario salotos', 'Poke bowl': 'Poke dubuo', 'Soup + bread': 'Sriuba + duona',
  // packs
  'bag': 'maišas', 'bottle': 'butelis', 'jar': 'stiklainis', 'can': 'skardinė', 'cup': 'indelis', 'carton': 'pakelis', 'loaf': 'kepalas', '10 eggs': '10 kiaušinių', '~6 bananas': '~6 bananai',
  '1 kg bag': '1 kg maišas', '2 kg bag': '2 kg maišas',
  // steps
  'Buy a fresh kibinas, or warm one at 180 °C for 5–7 min.': 'Nusipirk šviežią kibiną arba pašildyk 180 °C 5–7 min.', 'Coffee: one sugar and a splash of cream per cup.': 'Kava: vienas cukrus ir šlakelis grietinėlės į puodelį.',
  'Eat it before the gym — the carbs are your fuel.': 'Suvalgyk prieš gym – angliavandeniai yra kuras.', 'Spoon the skyr into a bowl.': 'Skyr į dubenėlį.', 'Top with the oats and the sliced apple.': 'Ant viršaus dribsniai ir pjaustytas obuolys.',
  'Optional: cinnamon — no calories, more taste.': 'Pasirinktinai: cinamonas – nulis kalorijų, daugiau skonio.', 'Whisk the eggs with a pinch of salt.': 'Išplak kiaušinius su žiupsneliu druskos.',
  'Cook on low heat in a non-stick pan, stirring, until just set. No oil needed.': 'Kepk ant mažos ugnies nelimpančioje keptuvėje maišydamas, kol sutirštės. Aliejaus nereikia.',
  'Plate with the cottage cheese, rye bread and the cucumber–tomato salad.': 'Į lėkštę su varške, rugine duona ir agurkų–pomidorų salotomis.',
  'Two scoops of whey and the creatine into the shaker.': 'Du kaušeliai baltymų ir kreatinas į šeikerį.', 'Add about 400 ml of cold water and shake for 15 s.': 'Įpilk apie 400 ml šalto vandens ir plak 15 s.',
  'Drink it within 30 min after training.': 'Išgerk per 30 min po treniruotės.', 'Cook the rice (weigh it dry), 12–15 min.': 'Išvirk ryžius (svėrei sausus), 12–15 min.',
  'Cut the thighs into bite-size pieces and pan-fry 8–10 min until golden.': 'Supjaustyk šlauneles gabalėliais ir kepk 8–10 min iki auksinės.', 'Add the teriyaki sauce and toss 1–2 min until glossy.': 'Įpilk teriyaki padažo ir pamaišyk 1–2 min, kol sublizgės.',
  'Steam or microwave the broccoli for 4 min.': 'Brokolius garink ar mikrobangėje 4 min.', 'Portion into boxes, weighing each part. Sesame on top.': 'Sudėliok į dėžutes sverdamas kiekvieną dalį. Sezamas ant viršaus.',
  'Heat the oven to 200 °C.': 'Įkaitink orkaitę iki 200 °C.', 'Cut the potatoes into wedges and toss with the oil, salt and paprika.': 'Bulves supjaustyk skiltelėmis, išmaišyk su aliejumi, druska ir paprika.',
  'Season the chicken and roast it with the potatoes and veg for 30–35 min, until 74 °C inside.': 'Pagardink vištieną ir kepk su bulvėmis ir daržovėmis 30–35 min, kol viduje 74 °C.',
  'Slice the chicken. Mix the light mayo with crushed garlic for the dip.': 'Supjaustyk vištieną. Padažui majonezą sumaišyk su česnaku.', 'Portion and weigh.': 'Porcijuok ir sverk.',
  'Use cooked rice from prep, or a microwave pouch.': 'Naudok ryžius iš prep arba mikrobangės pakelį.', 'Drain the tuna well.': 'Gerai nusunk tuną.', 'Top the rice with the tuna, cucumber and tomatoes.': 'Ant ryžių – tunas, agurkas ir pomidorai.',
  'Drizzle the sweet chili and light mayo, sesame on top.': 'Užpilk sweet chili ir majonezo, sezamas ant viršaus.', 'Brown the chicken mince in a hot pan, 6–8 min.': 'Apkepk faršą įkaitintoje keptuvėje, 6–8 min.',
  'Add grated carrot, garlic, the passata, salt and oregano. Simmer 15 min.': 'Sudėk tarkuotą morką, česnaką, passatą, druską ir raudonėlį. Troškink 15 min.', 'Boil the pasta al dente (weigh it dry).': 'Išvirk makaronus al dente (sverk sausus).',
  'Your plate: weigh the pasta and sauce. The rest is for the family.': 'Tavo lėkštė: pasverk makaronus ir padažą. Likusi – šeimai.', 'Toss the potatoes with the oil and salt and spread them on a tray.': 'Bulves išmaišyk su aliejumi ir druska, paskleisk ant skardos.',
  'Season the thighs with paprika, garlic and salt, lay them on top and roast 35–40 min.': 'Šlauneles pagardink paprika, česnaku ir druska, dėk ant viršaus ir kepk 35–40 min.', 'Add the broccoli for the last 12 min.': 'Brokolius įdėk paskutinėms 12 min.',
  'Ketchup on the side. Weigh your plate.': 'Kečupas šalia. Pasverk lėkštę.', 'Cook the rice.': 'Išvirk ryžius.', 'Cube the chicken breast and brown it in a pan, 5–6 min.': 'Krūtinėlę kubeliais ir apkepk keptuvėje, 5–6 min.',
  'Add curry paste, the frozen veg and the light coconut milk. Simmer 10 min.': 'Sudėk kario pastą, šaldytas daržoves ir kokosų pieną. Troškink 10 min.', 'Coriander on top. Weigh your portion.': 'Kalendra ant viršaus. Pasverk porciją.',
  'In a jar mix the oats, skyr and milk.': 'Stiklainyje sumaišyk dribsnius, skyr ir pieną.', 'Close it and leave it in the fridge overnight.': 'Uždaryk ir palik šaldytuve per naktį.', 'In the morning slice the banana on top.': 'Ryte ant viršaus supjaustyk bananą.',
  'Mash the cottage cheese with the egg and a pinch of salt.': 'Sutrink varškę su kiaušiniu ir žiupsneliu druskos.', 'Stir in the flour until it holds together.': 'Įmaišyk miltų, kol masė laikosi.',
  'Shape small patties and fry on low–medium heat in the oil, 3–4 min per side.': 'Formuok mažus paplotėlius ir kepk aliejuje ant vidutinės ugnies, 3–4 min kiekvieną pusę.', 'Serve with the honey on top.': 'Patiekk su medumi.',
  'Put the kefir, whey, oats and banana in a blender.': 'Kefyras, baltymai, dribsniai ir bananas – į blenderį.', 'Blend for 30–40 s until smooth.': 'Plak 30–40 s iki vientisos masės.', 'Drink cold.': 'Gerk šaltą.',
  'Use cold cooked rice (from prep) — fresh rice goes mushy.': 'Naudok šaltus virtus ryžius (iš prep) – švieži sulimpa.', 'Cube the chicken and stir-fry in the oil 5–6 min.': 'Vištieną kubeliais ir kepk aliejuje 5–6 min.',
  'Push aside, scramble the egg, add the frozen veg and the rice.': 'Pastumk į šoną, išplak kiaušinį, sudėk daržoves ir ryžius.', 'Toss with the soy sauce for 2–3 min on high heat.': 'Pamaišyk su sojų padažu 2–3 min ant stiprios ugnies.',
  'Portion into boxes and weigh.': 'Sudėliok į dėžutes ir pasverk.', 'Boil the pasta (weigh it dry), rinse in cold water.': 'Išvirk makaronus (sverk sausus), perplauk šaltu vandeniu.', 'Cook and cube the chicken breast.': 'Iškepk ir supjaustyk krūtinėlę kubeliais.',
  'Mix with the cucumber, tomatoes and light mayo. Salt and pepper.': 'Sumaišyk su agurku, pomidorais ir majonezu. Druska, pipirai.', 'Box it — eat cold at work.': 'Į dėžutę – valgyk šaltą darbe.',
  'Mix the chicken mince with the egg, salt, pepper and garlic.': 'Faršą sumaišyk su kiaušiniu, druska, pipirais ir česnaku.', 'Shape cutlets and fry on medium heat 5–6 min per side.': 'Formuok kotletus ir kepk ant vidutinės ugnies 5–6 min kiekvieną pusę.',
  'Boil the potatoes, mash with the milk and a pinch of salt.': 'Išvirk bulves, sutrink su pienu ir žiupsneliu druskos.', 'Serve with the cucumber–tomato salad. Weigh your plate.': 'Patiekk su agurkų–pomidorų salotomis. Pasverk lėkštę.',
  'Cut the thighs into strips and fry 8–10 min until golden.': 'Šlauneles juostelėmis ir kepk 8–10 min iki auksinės.', 'Add the peppers and carrots, fry 3–4 min.': 'Sudėk paprikas ir morkas, kepk 3–4 min.',
  'Stir in the sweet chili sauce for the last minute.': 'Paskutinei minutei įmaišyk sweet chili padažą.', 'One protein pudding (200 g).': 'Vienas baltyminis pudingas (200 g).',
  'Eat it from a glass with a small spoon — slower is more satisfying.': 'Valgyk iš stiklinės mažu šaukšteliu – lėčiau, sotesnis jausmas.', 'That’s the snack. The kitchen closes after.': 'Tai ir yra užkandis. Po jo virtuvė užsidaro.',
  '200 g of cottage cheese into a bowl.': '200 g varškės į dubenėlį.', 'One teaspoon of honey (10 g) on top. Cinnamon optional.': 'Arbatinis šaukštelis medaus (10 g) ant viršaus. Cinamonas – pasirinktinai.',
  'Weigh 25 g of chips into a bowl — the bag goes back in the cupboard.': 'Atsisverk 25 g traškučių į dubenėlį – pakelis atgal į spintelę.', 'Pour a cold 0% beer into a glass.': 'Įsipilk šalto 0% alaus į stiklinę.', 'Enjoy the session.': 'Gero sešno.'
};
const LT_DAYS = { Sunday: 'Sekmadienis', Monday: 'Pirmadienis', Tuesday: 'Antradienis', Wednesday: 'Trečiadienis', Thursday: 'Ketvirtadienis', Friday: 'Penktadienis', Saturday: 'Šeštadienis' };
const LT_SHORT = { Sun: 'Sk', Mon: 'Pr', Tue: 'An', Wed: 'Tr', Thu: 'Kt', Fri: 'Pn', Sat: 'Št', Su: 'Sk', Mo: 'Pr', Tu: 'An', We: 'Tr', Th: 'Kt', Fr: 'Pn', Sa: 'Št' };
const LT_MONTHS_G = { January: 'sausio', February: 'vasario', March: 'kovo', April: 'balandžio', May: 'gegužės', June: 'birželio', July: 'liepos', August: 'rugpjūčio', September: 'rugsėjo', October: 'spalio', November: 'lapkričio', December: 'gruodžio' };
const LT_LOWER = {};
for (const [k, v] of Object.entries(LT_DICT)) LT_LOWER[k.toLowerCase()] = v;

const LT_RULES = [
  [/^(\w+day), (\d+) (\w+)$/, (m) => `${LT_DAYS[m[1]] || m[1]}, ${LT_MONTHS_G[m[3]] || m[3]} ${m[2]}`],
  [/^(\w+day)$/, (m) => LT_DAYS[m[1]] || null],
  [/^(Sun|Mon|Tue|Wed|Thu|Fri|Sat|Su|Mo|Tu|We|Th|Fr|Sa)$/, (m) => LT_SHORT[m[1]]],
  [/^· (.+)$/, (m) => `· ${trRaw(m[1])}`],
  [/^(.+) ·$/, (m) => `${trRaw(m[1])} ·`],
  [/^(.+) · (\d+ ml)$/, (m) => `${trRaw(m[1])} · ${m[2]}`],
  [/^(\w+) · tap a set when done, tap again to change reps$/, (m) => `${LT_SHORT[m[1]] || m[1]} · bakstelk seriją kai atlikta, dar kartą – pakeisti kartus`],
  [/^week (\d+) of (\d+)$/, (m) => `savaitė ${m[1]} iš ${m[2]}`],
  [/^week (\d+)$/, (m) => `savaitė ${m[1]}`],
  [/^(\d+) min overdue$/, (m) => `vėluoja ${m[1]} min`],
  [/^([\d.]+) g protein$/, (m) => `${m[1]} g baltymų`],
  [/^(\d+) of (\d+)$/, (m) => `${m[1]} iš ${m[2]}`],
  [/^need (.+)$/, (m) => `reikia ${m[1]}`],
  [/^(\d+) × (.+)$/, (m) => `${m[1]} × ${tr(m[2])}`],
  [/^(\d+) pc$/, (m) => `${m[1]} vnt`],
  [/^(.+?) ([\d.]+ ?(?:g|kg|ml|l|pc))$/, (m) => { const n = LT_LOWER[m[1].toLowerCase()]; return n ? `${n} ${m[2].replace('pc', 'vnt')}` : null; }],
  [/^Cook (.+) × (\d+) — (.+)$/, (m) => `Gaminti: ${tr(m[1])} × ${m[2]} — ${m[3].split('; ').map((x) => tr(x).toLowerCase()).join('; ')}`],
  [/^Portion (\d+) boxes — weigh each one$/, (m) => `Sudėliok ${m[1]} dėžutes – pasverk kiekvieną`],
  [/^Thu–Fri boxes \((\d+)\) into the freezer$/, (m) => `Kt–Pn dėžutės (${m[1]}) į šaldiklį`],
  [/^(\d+) kcal ·$/, (m) => `${m[1]} kcal ·`],
  [/^last: (.+)$/, (m) => `paskutinis: ${tr(m[1])}`],
  [/^Step (\d+) of (\d+)$/, (m) => `Žingsnis ${m[1]} iš ${m[2]}`],
  [/^Batch × (\d+) — weigh into (\d+) boxes$/, (m) => `Partija × ${m[1]} – padalink į ${m[2]} dėžutes`],
  [/^Start cooking · × (\d+)$/, (m) => `Pradėti gaminti · × ${m[1]}`],
  [/^Move (\d+) box(?:es)? to the fridge$/, (m) => `Perkelk ${m[1]} dėž. į šaldytuvą`],
  [/^(\d+) left in the fridge — they need a night to thaw\.$/, (m) => `Šaldytuve liko ${m[1]} – atšilimui reikia nakties.`],
  [/^(\d+) box(?:es)? moved to the fridge$/, (m) => `${m[1]} dėž. perkelta į šaldytuvą`],
  [/^Snack, then the kitchen closes in (\d+) min\.$/, (m) => `Užkandis, tada virtuvė užsidaro po ${m[1]} min.`],
  [/^Stuck for (\d+) sessions\. Drop to (.+) and build back up — usually beats grinding\.$/, (m) => `Stovi vietoje ${m[1]} treniruotes. Nuleisk iki ${m[2]} ir statyk iš naujo – dažniausiai veikia geriau nei grindinti.`],
  [/^Drop to (.+)$/, (m) => `Nuleisti iki ${m[1]}`],
  [/^(.+): ([\d.]+) kg — build back from here$/, (m) => `${m[1]}: ${m[2]} kg – statom iš čia`],
  [/^Expected about ([\d.]+) kg per week\. The first two weeks drop faster \(water\)\.$/, (m) => `Tikėtina apie ${m[1]} kg per savaitę. Pirmos dvi savaitės krenta greičiau (vanduo).`],
  [/^You’re losing about ([\d.]+) kg a week — slower than planned\. Drop 100 kcal a day\?$/, (m) => `Meti apie ${m[1]} kg per savaitę – lėčiau nei planuota. Nuimti 100 kcal per dieną?`],
  [/^You’re losing about ([\d.]+) kg a week — fast enough to cost muscle\. Add 100 kcal a day\?$/, (m) => `Meti apie ${m[1]} kg per savaitę – taip greitai gali kentėti raumenys. Pridėti 100 kcal per dieną?`],
  [/^(.+) done · (\d+) weeks?$/, (m) => `${tr(m[1])} baigtas · ${m[2]} sav.`],
  [/^Start ([\d.]+) kg$/, (m) => `Startas ${m[1]} kg`],
  [/^Plan −([\d.]+) kg \/ week$/, (m) => `Planas −${m[1]} kg / sav.`],
  [/^([\d.]+) kg saved · targets updated$/, (m) => `${m[1]} kg išsaugota · tikslai atnaujinti`],
  [/^([\d.]+) cm saved$/, (m) => `${m[1]} cm išsaugota`],
  [/^([\d ,]+) steps synced$/, (m) => `${m[1]} žingsnių sinchronizuota`],
  [/^(\d+) recipes imported$/, (m) => `Importuota receptų: ${m[1]}`],
  [/^Copied to (\d+) (gym|rest) days?$/, (m) => `Nukopijuota į ${m[1]} ${m[2] === 'gym' ? 'gym' : 'poilsio'} d.`],
  [/^(.+) → (gym|rest) days$/, (m) => `${tr(m[1])} → ${m[2] === 'gym' ? 'gym' : 'poilsio'} dienos`],
  [/^New PR: (.+)$/, (m) => `Naujas PR: ${m[1]}`],
  [/^Next time: (.+)$/, (m) => `Kitą kartą: ${m[1]}`],
  [/^(\w+) program$/, (m) => `${LT_SHORT[m[1]] || m[1]} programa`],
  [/^Open (.+)$/, (m) => `Atidaryti: ${tr(m[1])}`],
  [/^Mark (.+) as eaten$/, (m) => `Pažymėti: ${tr(m[1])}`],
  [/^Set (\d+)$/, (m) => `Serija ${m[1]}`],
  [/^Off-plan: (.+)$/, (m) => `Ne pagal planą: ${m[1]}`],
  [/^(\d+)× (.+)$/, (m) => `${m[1]}× ${tr(m[2])}`],
  [/^(.+) · (\d+) \/ (\d+)$/, (m) => `${tr(m[1])} · ${m[2]} / ${m[3]}`],
  [/^(Burger \+ fries|Burger|Pizza, 2 slices|Kebab wrap|Kebab plate \+ fries|Schnitzel \+ potatoes|Cepelinai, 2|Sushi, 12 pcs|Caesar salad|Poke bowl|Soup \+ bread|Kibinas) · (\d+)$/, (m) => `${tr(m[1])} · ${m[2]}`]
];

function trRaw(t) {
  if (LT_DICT[t] != null) return LT_DICT[t];
  const lo = LT_LOWER[t.toLowerCase()];
  if (lo != null) return t === t.toUpperCase() && /[A-Z]/.test(t) ? lo.toUpperCase() : lo;
  for (const [re, fn] of LT_RULES) { const m = t.match(re); if (m) { const r = fn(m); if (r != null) return r; } }
  if (t.includes(' · ')) { const parts = t.split(' · '); const out = parts.map(trRaw); if (out.some((x, i) => x !== parts[i])) return out.join(' · '); }
  return t;
}
function tr(t) {
  if (typeof S === 'undefined' || !S.settings || S.settings.lang !== 'lt' || t == null) return t;
  const s = String(t); const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/);
  if (!m[2] || !/[A-Za-z]/.test(m[2])) return s;
  return m[1] + trRaw(m[2]).replace(/(\d) pc\b/g, '$1 vnt') + m[3];
}
function translateDom(root) {
  if (!root || typeof S === 'undefined' || S.settings.lang !== 'lt' || typeof document.createTreeWalker !== 'function') return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const nodes = [];
  while (w.nextNode()) nodes.push(w.currentNode);
  for (const n of nodes) { if (n.parentNode && /^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) continue; const v = tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
  root.querySelectorAll('[aria-label],[placeholder]').forEach((el) => { for (const a of ['aria-label', 'placeholder']) { const v = el.getAttribute(a); if (v) { const t = tr(v); if (t !== v) el.setAttribute(a, t); } } });
}
