DAWATNAMA - Invitation Card Maker (v3)
========================================

Kaise chalayen
--------------
1. Zip extract karein.
2. index.html ko double-click karke browser mein kholein (Chrome recommended).
   Urdu/English fonts aur photo-backgrounds ke liye internet chahiye (Google Fonts + Unsplash).
3. Online daalna ho to poora folder kisi bhi static hosting par rakh dein
   (Netlify, Vercel, GitHub Pages, ya apna hosting). Server code ki zaroorat nahi.

Kya naya hai (v3)
-----------------
- 238 designs: har bari category (Mehndi, Barat, Walima, Nikah, Engagement,
  Birthday, Complete Wedding) mein 21 card; Mayoun, Sangeet, Aqeeqa, Anniversary
  aur Housewarming mein 18-18 card. Kul 13 categories.
- Premium (★): har category mein 3 premium designs — bara title, double
  sunahri frame, chamakte sitare; aik photo-background wala. Upar "★ Premium"
  wale chip se sirf premium designs bhi dekhe ja sakte hain (kul 36).
- Nayi category "Mukammal Shaadi Set (3-in-1)": aik hi card par Mehndi, Barat
  aur Walima — teeno taqreebat, teeno tareekhein, aik hi andaz.
- Card background mein tasveer bhi lag sakti hai:
  * Editor mein Background (🎨) kholein — sab se upar "Apni photo lagayen"
    ka button hai, ya 7 tayyar tasveeron mein se koi aik chunein.
  * Tasveer par andhera (Darken) aur narmi (Blur) ka slider hai, aur
    Fit: "Card bhar dein" ya "Poori tasveer".
  * 37 designs pehle se hi photo-background wale hain (naam mein "Photo" likha hai).
- Home page: gehra sabz + sunahri hero (aahista zoom, chamakte sitare, sunahri
  frame ke andar), search bar, har category par card ki ginti, category-wise
  sections — homepage par har category ke sirf 4 behtareen card (pehle premium)
  dikhte hain, baaki dekhne ke liye category kholein. Har khulne, card aur
  button par narm animations aur transitions hain; smooth scrolling hai.
- Hero mein tairte hue asal invitation cards: Mehndi (premium, sabz/sunahri),
  Walima (ivory/gulabi mehrab) aur Complete 3-in-1 — sunahri frame ke saath,
  halki si tedhi, aahista upar-neeche tairti hain. Desktop par hero ke dono
  taraf, mobile par neeche aik strip mein. Hero ke rang bhi rich: gehri
  zamarrud + upar sunahri chamak + halki gulabi jhalak, title sunahri
  gradient mein, neeche sunahri lakeer. hero-cards/ folder mein teen
  card ki tasveerein hain — koi aur card dikhana ho to in ki jagah
  apni pasand ki tasveer rakh dein (naam wahi rakhein).
- Premium website look: Playfair Display serif headings, shisha jaisa sticky
  header (sunahri lakeer ke saath), 1-2-3 steps strip (chunein, badlein,
  bhej dein), sunahri ★ Premium chip, card par hover karte hi sunahri lakeer,
  aur neeche gehra sabz premium footer. Default language English hai
  (Urdu upar wale button se).
- Naya logo aur favicon (2 Dec): AI se banaya gaya sunahra mor (golden
  peacock) gehri sabz background par — icons/icon-192.png + icon-512.png
  + icon-maskable-512.png (header, favicon aur install icon — teeno yahi).
- Splash animation (2 Dec): app khulte hi mor wala logo pankh phailata
  hua khulta hai (bloom + fan reveal, sunahri glow, 1.5s — tap par skip).
- Category view + mobile polish (2 Dec): category khulte hi hero/feat/
  steps/chips gayab — sirf us category ke cards + back button + language
  button; mobile par 2-column card grid, chhota header, safe-area padding.
- Compact hero (2 Dec): hero taqreeban aik tihaai chhota — kam padding,
  chhota title, qareeb search aur stats; mobile par chhote floating cards;
  chips wali scrollbar chhupa di.
- Naya hero (2 Dec): purana gehra sabz photo wala hero hata kar halka
  ivory split hero — left: title + search + stats, right: asli cards ka
  showcase (Mehndi bara, Walima peeche jhalakta hua); mobile par neeche.
  REVERT (2 Dec): user ko naya hero pehle se bura aur bara laga — purana
  compact gehra hero wapas, sirf ooper halki si zeenat (sunahri lakeerein
  + chhota heera) add ki.
- Hero khatm (2 Dec): user ne hero bilkul hatane ko kaha — poora hero
  section delete; sirf chhoti si search bar header ke neeche rehti hai
  (category view mein woh bhi chhup jati hai).
- Navbar redesign (2 Dec): 3-in-1 feat card hata diya (layout kharab kar
  raha tha); search bar chhoti kar ke navbar mein daal di; category
  selector bhi navbar mein — sunahri premium style select (options mein
  counts, e.g. 'Mehndi (21)'); chips row hata di (select ne replace kar
  diya). Neeche professional start: 1-2-3 steps, phir cards.
- Wishing Cards (2 Dec): invitations se ALAG setup — header ke neeche
  mode switch (💌 Invitations / 🎉 Wishing Cards). Wish mode mein poori
  vibe badal jati hai (gulabi/banafshi theme, alag background); apni 6
  categories (Eid, Ramadan, Birthday, Congratulations, Thank You, Get
  Well Soon) × 12 designs = 72 cards (har category mein 3 Premium).
  Wish cards mein naam/tareekh/muqam nahi — greeting, paigham, naam aur
  'From' line. Editor wahi hai (kisi bhi text par tap kar ke badlein).
- Wishing theme naram (2 Dec): gehra gulabi hata kar halka mauve +
  narm sunahri — background halki lilac cream, header gehra mauve.
  Wish palettes se bhi teez gulabi (roseGold/purple) hata diye.
- Photo Wishes (2 Dec): nayi category 'تصویر والی' — 12 cards (3 Premium)
  jin ke ooper tasveer ka frame hota hai (محراب / نرم کونے / گول).
  Default mein achhi tasveer lagi hoti hai; editor mein photo par tap
  kar ke 'Change image' se apni photo lagayein. Greeting bhi badal
  sakte hain (Eid/Birthday waghera) — total wish cards ab 84.
- Royal bara update (12 Dec, v13): category 'شاہی' ab 56 ★ Premium
  cards — sab 3-in-1 (Mehndi/Barat/Walima), sab extraordinary style.
  8 AI frames (میرون، زمرد/نیلا/جامنی/فیروزی محراب، سیاہ سنہری،
  عاجی، گلابی) + 48 rich frames (12 rang x 4 border styles: فریم،
  محراب، دوہرا فریم، پٹیاں — damask pattern kinaron par gehra,
  beech mein halka). Purane 8 flat engine wale hata diye. Home page
  par sab se ooper. Total templates ab 378 (invitations 294).
  Frames dobara banane hon to ~/workspace/make_royal_frames.py full.
- Royal (11 Dec): nayi category 'شاہی' — 12 ★ Premium cards, sab
  3-in-1 (Mehndi/Barat/Walima). 4 AI frames (میرون، زمرد محراب، نیلا
  محراب، عاجی — frames/royal-*.jpg, beech khaali taake likhai
  editable rahe) + 8 engine-ornate (double frame + mehrab/kone,
  8 rang). Home page par sab se ooper dikhti hai. Total templates
  ab 334.
- Self-audit fixes (2 Dec): hero par design ki ginti 238 (pehle 200+ likha tha),
  khaali card ab chips mein "Blank card" ke tor par milta hai, category
  badalte hi purani search saaf ho jati hai, aur background panel mein
  duplicate upload button hataya gaya.
- Hero floating cards fix (2 Dec): cards chote (120x160) aur teesra card
  right side par — ab left par 1, right par 2, saaf faasle ke saath.
- PWA — ab ye aik installable app hai (2 Dec): phone par Chrome mein
  "Install app" / "Add to Home screen" se install ho jati hai, home screen
  par icon lag jata hai, app ki tarah bina browser bar ke khulti hai, aur
  offline bhi khulti hai (service worker sw.js app ki files save kar leta
  hai). Maskable icon bhi hai, is liye Android par icon kata nahi.
  Header mein sunahri "Install App" button bhi hai — dabate hi Chrome ka
  install prompt khul jata hai; iPhone par dabane se "Share → Add to Home
  Screen" ka tareeqa batata hai. App install ho jaye to button khud ghayab
  ho jata hai.
  Nayi release par sw.js mein VERSION badha dein (v1 -> v2 ...), warna
  purani files cache mein rehti hain.

Data kahan rehta hai
--------------------
Sab kuch sirf browser ki memory mein. Koi server, database ya localStorage nahi.
Tab/page band karte hi card aur uploaded images khatam.

Naam / logo badalna
-------------------
- Naam aur tagline:  config.js
- Logo:              icons/icon-192.png, icons/icon-512.png,
                     icons/icon-maskable-512.png (sunahra mor — AI logo)
- Rang:              style.css ke shuru mein :root { --g, --gold }
- manifest.json mein "name" bhi badal dein

Naya template add karna
-----------------------
templates.js mein CATPALS mein kisi category ke liye palette badlein,
ya LAYOUTS mein naya layout add karein — designs khud ban jayenge.
Premium design chahiye to genPremium() mein layout/palette badlein.
Hand-made design chahiye to mehndi() ko copy karke function banayein
aur TEMPLATES array mein entry add karein.

Files
-----
index.html   page ka dhancha
style.css    design (background pattern, animations, transitions)
config.js    naam / tagline
engine.js    card drawing, PNG/PDF export engine (photo bg: fit + blur + CORS)
templates.js 6 hand-made + generator (238 designs, 36 premium)
app.js       home page, editor, buttons, search, photo-background panel
manifest.json, icons/, sw.js   PWA — installable app (service worker + maskable icon)
