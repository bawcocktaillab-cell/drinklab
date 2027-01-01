/* ============================================================
   DRINKLAB — RECIPES: a library of published drinks + the
   Mixer's library-first builder.

   The Mixer no longer assembles a spec from empty slots. It
   searches this library for drinks that fit the build (spirit,
   taste direction, strength, glass), states which published
   recipe each card came from and what was changed, and says so
   when the library has nothing that fits instead of forcing one.

   Every ingredient carries a job, and every amount is written
   down: a 5 ml pour that cannot be tasted is not in the library.
   ============================================================ */

/* what each ingredient is doing in the glass — one line, both languages */
const RX_JOB = {
  'ไรย์': ['ธัญพืชอบแห้งและความเผ็ดอ่อน ๆ เป็นแกนของแก้ว', 'baked grain and a light pepper: the spine of the glass'],
  'เบอร์เบิน': ['ข้าวโพดให้ความหวานและวานิลลาจากถังไม้', 'corn gives sweetness and barrel vanilla'],
  'วิสกี้': ['ธัญพืชและควันอ่อน ๆ ตามแหล่งผลิต', 'grain with a soft smoke from where it was made'],
  'วิสกี้พีต': ['ควันพีตจากถ่านและไอทะเล แทนเหล้าฐานบางส่วน', 'peat smoke and sea air, standing in for part of the base'],
  'จิน': ['จูนิเปอร์และเครื่องเทศเป็นแกนของแก้ว', 'juniper and botanicals carry the glass'],
  'รัม': ['น้ำตาลอ้อยและกลิ่นผลไม้สุกเป็นแกน', 'cane sugar and ripe fruit carry it'],
  'รัมบ่ม': ['น้ำตาลไหม้และวานิลลาจากถังไม้', 'burnt sugar and barrel vanilla'],
  'เตกีลา': ['อากาเวอบให้กลิ่นหญ้าหวานและพริกไทย', 'baked agave: sweet grass and pepper'],
  'เมซกัล': ['ควันจากหลุมเผามาพร้อมเนื้ออากาเว ไม่ใช่ควันเปล่า ๆ', 'pit smoke that arrives with agave body, not smoke alone'],
  'คอนยัค': ['องุ่นและไม้โอ๊ก ให้เนื้อกลม', 'grape and oak give the body'],
  'วอดก้า': ['สะอาด ไม่มีกลิ่นของตัวเอง เปิดทางให้ตัวอื่น', 'clean and neutral, so the rest can speak'],
  'เวอร์มุตหวาน': ['ไวน์ปรุงให้ความหวานสมุนไพรและเนื้อ เชื่อมเหล้ากับของขม', 'fortified wine: herbal sweetness and body that joins spirit to bitter'],
  'เวอร์มุตแห้ง': ['ไวน์แห้งให้ความเค็มอ่อนและทำให้แก้วบางลง', 'dry wine: a saline edge that thins the glass'],
  'พุนเตเมส': ['เวอร์มุตหวานที่ขมกว่า ให้ทั้งความหวานและความขมสมุนไพร', 'a bitter sweet vermouth: sweetness and herbal bitterness at once'],
  'คัมปารี': ['ความขมส้มและสีแดง ให้ปลายขมชัด', 'orange bitterness and colour: a clear bitter finish'],
  'ชีนาร์': ['อาร์ติโชกให้ความขม earthy กลางแก้ว', 'artichoke: an earthy bitterness through the middle'],
  'อามาโร': ['สมุนไพรขม ใช้ปิดปลายแก้ว', 'herbal bitterness that closes the finish'],
  'มาราสคีโน': ['เชอร์รีสดและอัลมอนด์ ดึงผลไม้ขึ้นมา', 'fresh cherry and almond: it lifts the fruit'],
  'ชาร์ทรูสเหลือง': ['สมุนไพรและน้ำผึ้ง เข้มข้น ใส่น้อยแต่ดัง', 'herbs and honey: concentrated, loud in small measure'],
  'ชาร์ทรูสเขียว': ['สมุนไพรเข้มและความเผ็ดจากแอลกอฮอล์สูง', 'deep herbs and heat from its strength'],
  'เบเนดิกทีน': ['น้ำผึ้งสมุนไพรและวานิลลา ให้ความกลม', 'herbal honey and vanilla round the middle'],
  'เฟอร์เนต': ['ขมจัด เมนทอลและเครื่องเทศ ใส่ทีละน้อยแต่ถึง', 'fiercely bitter: menthol and spice, small but loud'],
  'แอ็บซินธ์': ['โป๊ยกั้กและอนิศ ให้กลิ่นชั้นบนสุด', 'anise and fennel: the top note over everything'],
  'เชอร์รีเฮอริ่ง': ['เชอร์รีดำและอัลมอนด์ ให้ผลไม้แดงเข้ม', 'dark cherry and almond: deep red fruit'],
  'กงโตว์': ['เปลือกส้มสด ให้กลิ่นส้มที่ชัด', 'bright orange peel'],
  'คูราโซ': ['ส้มและความหวาน ให้สีและกลิ่นส้ม', 'orange sweetness, colour and aroma'],
  'เกรนาดีน': ['ทับทิมเปรี้ยวหวาน ให้สีแดงและความสด', 'pomegranate: red colour and a tart lift'],
  'น้ำเชื่อม': ['ความหวานล้วน ไม่มีกลิ่นอื่น', 'pure sweetness, no other flavour'],
  'เดเมอรารา': ['น้ำตาลอ้อยรสเข้ม ให้ความหวานที่มีรส', 'deep cane sugar: sweetness with a flavour of its own'],
  'อากาเว': ['น้ำตาลอากาเว เข้ากับเหล้าฐานโดยตรง', 'agave syrup: sweetness that belongs to the spirit'],
  'แองกอสตูรา': ['เครื่องเทศและความฝาด ปิดปลายให้แห้ง', 'spice and grip: dries the finish'],
  'ออเรนจ์บิทเทอร์ส': ['ผิวส้มสด ๆ ลอยขึ้นมาจมูกตอนยกแก้ว', 'fresh citrus peel on the nose as you lift the glass'],
  'เปย์โชด์': ['โป๊ยกั้กและเชอร์รี ให้กลิ่นหอมเฉพาะตัว', 'anise and cherry: a perfume of its own'],
  'มะนาว': ['กรดสด ตัดความหวานให้สมดุล', 'fresh acid that cuts the sugar'],
  'ฟาเลอร์นัม': ['กานพลูและขิง ให้ความหวานแบบเผ็ด', 'clove and ginger: spiced sweetness'],
  'ออร์เจียต': ['อัลมอนด์ ให้ความหวานมัน', 'almond: nutty sweetness'],
  'รัมขาว': ['น้ำตาลอ้อยและกลิ่นสะอาด เป็นแกนที่เปิดทางให้มะนาว', 'clean cane spirit: a neutral spine that lets the lime speak'],
  'ทริปเปิลเซก': ['ส้มหวานและเปลือกส้ม เชื่อมเหล้ากับมะนาว', 'sweet orange that joins the spirit to the lime']
};

/* the English name of every ingredient the library uses, so an English card never
   falls back to a Thai word or to an empty string */
const RX_EN = {
  'ไรย์': 'rye', 'เบอร์เบิน': 'bourbon', 'วิสกี้': 'scotch', 'วิสกี้พีต': 'peated Islay malt',
  'จิน': 'gin', 'รัมบ่ม': 'aged rum', 'รัมขาว': 'white rum', 'เตกีลา': 'tequila', 'เมซกัล': 'mezcal',
  'คอนยัค': 'cognac', 'วอดก้า': 'vodka',
  'เวอร์มุตหวาน': 'sweet vermouth', 'เวอร์มุตแห้ง': 'dry vermouth', 'พุนเตเมส': 'Punt e Mes',
  'คัมปารี': 'Campari', 'ชีนาร์': 'Cynar', 'อามาโร': 'amaro', 'มาราสคีโน': 'maraschino',
  'ชาร์ทรูสเหลือง': 'yellow Chartreuse', 'ชาร์ทรูสเขียว': 'green Chartreuse',
  'เบเนดิกทีน': 'B\u00e9n\u00e9dictine', 'เฟอร์เนต': 'Fernet', 'แอ็บซินธ์': 'absinthe',
  'เชอร์รีเฮอริ่ง': 'Cherry Heering', 'คูราโซ': 'orange cura\u00e7ao', 'กงโตว์': 'Cointreau',
  'เกรนาดีน': 'grenadine', 'น้ำเชื่อม': 'simple syrup', 'เดเมอรารา': 'demerara syrup',
  'อากาเว': 'agave syrup', 'แองกอสตูรา': 'Angostura bitters', 'ออเรนจ์บิทเทอร์ส': 'orange bitters',
  'เปย์โชด์': 'Peychaud\u2019s bitters', 'มะนาว': 'lime juice', 'ฟาเลอร์นัม': 'falernum',
  'ออร์เจียต': 'orgeat', 'ทริปเปิลเซก': 'triple sec',
  'น้ำผึ้ง': 'honey syrup', 'น้ำสับปะรด': 'pineapple juice', 'น้ำส้ม': 'orange juice',
  'น้ำเกรปฟรุต': 'grapefruit juice', 'แครนเบอร์รี': 'cranberry juice', 'อาเปโรล': 'Aperol',
  'ครีมเดอคาสซิส': 'crème de cassis', 'เกรปฟรุตโซดา': 'grapefruit soda', 'ขิง': 'ginger beer', 'ginger beer': 'ginger beer',
  'ราสป์เบอร์รี': 'raspberry syrup', 'พีชแบรนดี': 'peach brandy'
};

/* spec item: [name, ml, abv, sugar g/100ml, flags]
   'd' = a dash, not a measured pour. The first item is the base spirit. */
const RX_LIB = [
  /* ---------------- whisky ---------------- */
  { id: 'manhattan', th: 'แมนฮัตตัน', en: 'Manhattan', fam: 'whisky', spirit: 'rye', method: 'stir', glass: 'Coupe', dil: 1.18, sf: 1,
    tags: ['sweet', 'boozy'], src: ['แมนฮัตตันคลับ นิวยอร์ก ราวปี 1880', 'Manhattan Club, New York, c. 1880'],
    gar: ['เชอร์รีเชื่อมหนึ่งลูกหย่อนลงก้นแก้ว', 'one brandied cherry dropped to the bottom'],
    sp: [['ไรย์', 50, 45], ['เวอร์มุตหวาน', 20, 16, 14], ['แองกอสตูรา', 2, 45, 0, 'd']] },
  { id: 'greenpoint', th: 'กรีนพอยต์', en: 'Greenpoint', fam: 'whisky', spirit: 'rye', method: 'stir', glass: 'Coupe', dil: 1.18, sf: 1,
    tags: ['herbal', 'sweet', 'boozy'], src: ['ไมเคิล แมคอิลรอย บาร์มิลก์แอนด์ฮันนี่ นิวยอร์ก 2006', 'Michael McIlroy, Milk & Honey, New York, 2006'],
    gar: ['ผิวมะนาวบีบน้ำมันลงหน้าแก้วแล้วทิ้ง', 'a lemon peel expressed over the top and discarded'],
    sp: [['ไรย์', 60, 45], ['ชาร์ทรูสเหลือง', 15, 40, 25], ['เวอร์มุตหวาน', 15, 16, 12], ['แองกอสตูรา', 1, 45, 0, 'd'], ['ออเรนจ์บิทเทอร์ส', 1, 40, 0, 'd']] },
  { id: 'redhook', th: 'เรดฮุก', en: 'Red Hook', fam: 'whisky', spirit: 'rye', method: 'stir', glass: 'Coupe', dil: 1.18, sf: 1,
    tags: ['sweet', 'fruity', 'boozy'], src: ['วินเชนโซ เออร์ริโก บาร์มิลก์แอนด์ฮันนี่ 2005', 'Vincenzo Errico, Milk & Honey, 2005'],
    gar: ['เชอร์รีเชื่อมหนึ่งลูก', 'one brandied cherry'],
    sp: [['ไรย์', 60, 45], ['พุนเตเมส', 20, 16, 15], ['มาราสคีโน', 10, 32, 30]] },
  { id: 'boulevardier', th: 'บูลวาร์ดิเยร์', en: 'Boulevardier', fam: 'whisky', spirit: 'bourbon', method: 'stir', glass: 'Rocks', dil: 1.16, sf: 1,
    tags: ['bitter', 'sweet', 'boozy'], src: ['แฮร์รี แมคเอลโฮน บาร์แฮร์รีส์ ปารีส 1927', 'Harry MacElhone, Harry\u2019s New York Bar, Paris, 1927'],
    gar: ['ผิวส้มบีบน้ำมันลงหน้าแก้วแล้ววางพาดปากแก้ว', 'an orange peel expressed and laid across the rim'],
    sp: [['เบอร์เบิน', 45, 45], ['คัมปารี', 30, 25, 20], ['เวอร์มุตหวาน', 30, 16, 14]] },
  { id: 'littleitaly', th: 'ลิตเติลอิตาลี', en: 'Little Italy', fam: 'whisky', spirit: 'rye', method: 'stir', glass: 'Coupe', dil: 1.18, sf: 1,
    tags: ['bitter', 'sweet', 'boozy'], src: ['ออเดรย์ ซอนเดอร์ส เปกูคลับ นิวยอร์ก 2005', 'Audrey Saunders, Pegu Club, New York, 2005'],
    gar: ['เชอร์รีเชื่อมหนึ่งลูก หรือผิวมะนาว', 'a brandied cherry, or a lemon peel'],
    sp: [['ไรย์', 45, 45], ['ชีนาร์', 15, 17, 10], ['เวอร์มุตหวาน', 30, 16, 14]] },
  { id: 'delalouisiane', th: 'เดอลาลุยเซียน', en: 'De La Louisiane', fam: 'whisky', spirit: 'rye', method: 'stir', glass: 'Copita', dil: 1.16, sf: 1, smokeOk: 0,
    tags: ['herbal', 'sweet', 'boozy'], src: ['นิวออร์ลีนส์ ทศวรรษ 1930', 'New Orleans, 1930s'],
    gar: ['เชอร์รีเชื่อมหนึ่งลูก', 'one brandied cherry'],
    sp: [['ไรย์', 60, 45], ['เวอร์มุตหวาน', 20, 16, 14], ['เบเนดิกทีน', 5, 40, 30], ['แอ็บซินธ์', 5, 68, 3], ['เปย์โชด์', 3, 35, 0, 'd']] },
  { id: 'vieuxcarre', th: 'วีเยอ กาเร', en: 'Vieux Carré', fam: 'whisky', spirit: 'rye', method: 'stir', glass: 'Rocks', dil: 1.16, sf: 1, twoSpirit: 1,
    tags: ['herbal', 'sweet', 'boozy'], src: ['วอลเตอร์ เบอร์เจอรอน โรงแรมมอนติลีโอน นิวออร์ลีนส์ 1938', 'Walter Bergeron, Hotel Monteleone, New Orleans, 1938'],
    gar: ['ผิวมะนาวหรือเชอร์รี', 'a lemon peel or a cherry'],
    sp: [['ไรย์', 30, 45], ['คอนยัค', 30, 40], ['เวอร์มุตหวาน', 30, 16, 14], ['เบเนดิกทีน', 5, 40, 30], ['เปย์โชด์', 2, 35, 0, 'd'], ['แองกอสตูรา', 2, 45, 0, 'd']] },
  { id: 'remembermaine', th: 'รีเมมเบอร์ เดอะ เมน', en: 'Remember the Maine', fam: 'whisky', spirit: 'rye', method: 'stir', glass: 'Coupe', dil: 1.18, sf: 1, smokeOk: 0,
    tags: ['sweet', 'herbal', 'boozy'], src: ['ชาร์ลส เอช เบเกอร์ 1939', 'Charles H. Baker, 1939'],
    gar: ['เชอร์รีเชื่อมหนึ่งลูก', 'one brandied cherry'],
    sp: [['ไรย์', 60, 45], ['เวอร์มุตหวาน', 20, 16, 14], ['เชอร์รีเฮอริ่ง', 15, 24, 30], ['แอ็บซินธ์', 5, 68, 3], ['แองกอสตูรา', 2, 45, 0, 'd']] },
  { id: 'improved', th: 'อิมพรูฟว์ด วิสกี้ค็อกเทล', en: 'Improved Whiskey Cocktail', fam: 'whisky', spirit: 'rye', method: 'stir', glass: 'Copita', dil: 1.18, sf: 1,
    tags: ['boozy', 'herbal'], src: ['เจอร์รี โทมัส เดอะบาร์เทนเดอร์สไกด์ 1876', 'Jerry Thomas, The Bar-Tender\u2019s Guide, 1876'],
    gar: ['ผิวมะนาวบีบน้ำมันลงหน้าแก้วแล้วทิ้ง', 'a lemon peel expressed over the top and discarded'],
    sp: [['ไรย์', 60, 45], ['มาราสคีโน', 5, 32, 30], ['แอ็บซินธ์', 1, 68, 3, 'd'], ['เปย์โชด์', 2, 35, 0, 'd'], ['แองกอสตูรา', 2, 45, 0, 'd']] },
  { id: 'robroy', th: 'ร็อบรอย', en: 'Rob Roy', fam: 'whisky', spirit: 'scotch', method: 'stir', glass: 'Coupe', dil: 1.18, sf: 1,
    tags: ['sweet', 'boozy'], src: ['ร็อบรอย นิวยอร์ก 1894', 'Rob Roy, New York, 1894'],
    gar: ['เชอร์รีเชื่อมหนึ่งลูก', 'one brandied cherry'],
    sp: [['วิสกี้', 50, 40], ['เวอร์มุตหวาน', 20, 16, 14], ['แองกอสตูรา', 2, 45, 0, 'd']] },
  { id: 'oldfashioned', th: 'โอลด์แฟชันด์', en: 'Old Fashioned', fam: 'whisky', spirit: 'rye', method: 'stir', glass: 'Rocks', dil: 1.18, sf: 1, syrup: 1,
    tags: ['sweet', 'boozy'], src: ['วิสกี้ค็อกเทล เจอร์รี โทมัส 1862', 'Whiskey Cocktail, Jerry Thomas, 1862'],
    gar: ['ผิวมะนาวหรือส้มบีบน้ำมันลงหน้าแก้วแล้วทิ้ง', 'a citrus peel expressed over the top and discarded'],
    sp: [['ไรย์', 60, 45], ['เดเมอรารา', 5, 0, 67], ['แองกอสตูรา', 2, 45, 0, 'd']] },

  /* ---------------- gin ---------------- */
  { id: 'martini', th: 'มาร์ตินี', en: 'Martini', fam: 'gin', spirit: 'gin', method: 'stir', glass: 'Coupe', dil: 1.18, sf: 1,
    tags: ['boozy', 'herbal'], src: ['มาร์ตินี ราวปี 1900', 'Martini, c. 1900'],
    gar: ['ผิวมะนาวบีบน้ำมันแล้วทิ้ง หรือมะกอกหนึ่งลูก', 'a lemon peel expressed and discarded, or one olive'],
    sp: [['จิน', 60, 42], ['เวอร์มุตแห้ง', 10, 15, 3], ['ออเรนจ์บิทเทอร์ส', 1, 40, 0, 'd']] },
  { id: 'smokymartini', th: 'สโมกี มาร์ตินี', en: 'Smoky Martini', fam: 'gin', spirit: 'gin', method: 'stir', glass: 'Coupe', dil: 1.18, sf: 1, smoke: 1,
    tags: ['smoky', 'boozy', 'herbal'], src: ['Martini ที่ใช้วิสกี้พีตแทนจินบางส่วน ทศวรรษ 2000 — ไม่มีสูตรต้นตำรับเดียวที่ชี้ได้', 'a modern Martini variant with peated whisky in place of part of the gin, 2000s — no single published original'],
    gar: ['ผิวมะนาวบีบน้ำมันลงหน้าแก้วแล้วทิ้ง', 'a lemon peel expressed over the top and discarded'],
    sp: [['จิน', 60, 42], ['เวอร์มุตแห้ง', 10, 15, 3], ['วิสกี้พีต', 5, 43]] },
  { id: 'negroni', th: 'เนโกรนี', en: 'Negroni', fam: 'gin', spirit: 'gin', method: 'stir', glass: 'Rocks', dil: 1.15, sf: 1,
    tags: ['bitter', 'sweet'], src: ['กามิลโล เนโกรนี ฟลอเรนซ์ 1919', 'Camillo Negroni, Florence, 1919'],
    gar: ['ผิวส้มบีบน้ำมันลงหน้าแก้วแล้ววางพาดปากแก้ว', 'an orange peel expressed and laid across the rim'],
    sp: [['จิน', 30, 42], ['คัมปารี', 30, 25, 20], ['เวอร์มุตหวาน', 30, 16, 14]] },
  { id: 'hankypanky', th: 'แฮงกีแพงกี', en: 'Hanky Panky', fam: 'gin', spirit: 'gin', method: 'stir', glass: 'Coupe', dil: 1.18, sf: 1,
    tags: ['bitter', 'herbal', 'boozy'], src: ['เอดา โคลแมน เดอะซาวอย ลอนดอน 1903', 'Ada Coleman, The Savoy, London, 1903'],
    gar: ['ผิวส้มบีบน้ำมันลงหน้าแก้วแล้วทิ้ง', 'an orange peel expressed and discarded'],
    sp: [['จิน', 45, 42], ['เวอร์มุตหวาน', 45, 16, 12], ['เฟอร์เนต', 7.5, 40, 5]] },
  { id: 'bijou', th: 'บีฌู', en: 'Bijou', fam: 'gin', spirit: 'gin', method: 'stir', glass: 'Coupe', dil: 1.18, sf: 1,
    tags: ['herbal', 'sweet', 'boozy'], src: ['แฮร์รี จอห์นสัน 1900', 'Harry Johnson, 1900'],
    gar: ['เชอร์รีเชื่อมหนึ่งลูกกับผิวมะนาว', 'a brandied cherry and a lemon peel'],
    sp: [['จิน', 45, 42], ['เวอร์มุตหวาน', 30, 16, 14], ['ชาร์ทรูสเขียว', 15, 55, 25], ['ออเรนจ์บิทเทอร์ส', 1, 40, 0, 'd']] },
  { id: 'martinez', th: 'มาร์ติเนซ', en: 'Martinez', fam: 'gin', spirit: 'gin', method: 'stir', glass: 'Coupe', dil: 1.18, sf: 1,
    tags: ['sweet', 'herbal'], src: ['มาร์ติเนซ ซานฟรานซิสโก ทศวรรษ 1880', 'Martinez, San Francisco, 1880s'],
    gar: ['ผิวมะนาวบีบน้ำมันแล้วทิ้ง หรือเชอร์รีหนึ่งลูก', 'a lemon peel expressed and discarded, or a cherry'],
    sp: [['จิน', 45, 42], ['เวอร์มุตหวาน', 30, 16, 14], ['มาราสคีโน', 7.5, 32, 30], ['แองกอสตูรา', 2, 45, 0, 'd']] },
  { id: 'alaska', th: 'อะแลสกา', en: 'Alaska', fam: 'gin', spirit: 'gin', method: 'stir', glass: 'Copita', dil: 1.18, sf: 1,
    tags: ['herbal', 'boozy'], src: ['เจอร์รี โทมัส 1887', 'Jerry Thomas, 1887'],
    gar: ['ผิวมะนาวบีบน้ำมันลงหน้าแก้วแล้วทิ้ง', 'a lemon peel expressed over the top and discarded'],
    sp: [['จิน', 45, 42], ['ชาร์ทรูสเหลือง', 15, 40, 25], ['ออเรนจ์บิทเทอร์ส', 2, 40, 0, 'd']] },

  /* ---------------- rum ---------------- */
  { id: 'elpresidente', th: 'เอลเปรซิเดนเต', en: 'El Presidente', fam: 'rum', spirit: 'rum', method: 'stir', glass: 'Coupe', dil: 1.18, sf: 1,
    tags: ['sweet', 'fruity'], src: ['เอ็ดดี วูลแมน บาร์ฮาวานา คิวบา ทศวรรษ 1920', 'Eddie Woelmann, El Floridita, Havana, 1920s'],
    gar: ['ผิวมะนาวบีบน้ำมันแล้วทิ้ง หรือเชอร์รีหนึ่งลูก', 'a lemon peel expressed and discarded, or a cherry'],
    sp: [['รัมบ่ม', 50, 40], ['เวอร์มุตแห้ง', 20, 15, 3], ['คูราโซ', 10, 20, 30]] },
  { id: 'palmetto', th: 'พาลเมตโต', en: 'Palmetto', fam: 'rum', spirit: 'rum', method: 'stir', glass: 'Coupe', dil: 1.18, sf: 1,
    tags: ['sweet', 'boozy'], src: ['พาลเมตโต ค็อกเทลตระกูลแมนฮัตตันที่ใช้รัมแทนวิสกี้ ต้นตำรับอเมริกันต้นศตวรรษที่ 20', 'the Palmetto: a rum Manhattan from early 20th-century American bartending'],
    gar: ['ผิวมะนาวบีบน้ำมันลงหน้าแก้วแล้วทิ้ง', 'a lemon peel expressed over the top and discarded'],
    sp: [['รัมบ่ม', 60, 40], ['เวอร์มุตหวาน', 20, 16, 14], ['ออเรนจ์บิทเทอร์ส', 2, 40, 0, 'd']] },
  { id: 'cornoil', th: 'คอร์นแอนด์ออยล์', en: 'Corn \u2019n\u2019 Oil', fam: 'rum', spirit: 'rum', method: 'stir', glass: 'Rocks', dil: 1.15,
    tags: ['sweet', 'spicy'], src: ['', ''],
    gar: ['มะนาวฝานหนึ่งแว่น', 'a lime wheel'],
    sp: [['รัมบ่ม', 60, 40], ['ฟาเลอร์นัม', 15, 11, 40], ['มะนาว', 10, 0, 2.5, 1]] },

  { id: 'rumoldfashioned', th: 'รัมโอลด์แฟชันด์', en: 'Rum Old Fashioned', fam: 'rum', spirit: 'rum', method: 'stir', glass: 'Rocks', dil: 1.18, sf: 1, syrup: 1,
    tags: ['sweet', 'boozy'], src: ['วิสกี้ค็อกเทลปี 1862 ที่ใช้รัมบ่มแทนวิสกี้', 'the 1862 whiskey cocktail with aged rum in place of the whiskey'],
    gar: ['ผิวส้มบีบน้ำมันลงหน้าแก้วแล้วทิ้ง', 'an orange peel expressed over the top and discarded'],
    sp: [['รัมบ่ม', 60, 40], ['เดเมอรารา', 5, 0, 67], ['แองกอสตูรา', 2, 45, 0, 'd']] },

  /* ---------------- agave ---------------- */
  { id: 'oaxaca', th: 'โออาฮากาโอลด์แฟชันด์', en: 'Oaxaca Old Fashioned', fam: 'agave', spirit: 'tequila', method: 'stir', glass: 'Rocks', dil: 1.18, sf: 1, smoke: 1, syrup: 1,
    tags: ['smoky', 'sweet', 'boozy'], src: ['ฟิล วอร์ด เดธแอนด์โค นิวยอร์ก 2007', 'Phil Ward, Death & Co, New York, 2007'],
    gar: ['ผิวส้มบีบน้ำมันลงหน้าแก้วแล้วทิ้ง', 'an orange peel expressed and discarded'],
    sp: [['เตกีลา', 45, 40], ['เมซกัล', 15, 45], ['อากาเว', 5, 0, 65], ['แองกอสตูรา', 2, 45, 0, 'd']] },
  { id: 'rosita', th: 'โรซิตา', en: 'Rosita', fam: 'agave', spirit: 'tequila', method: 'stir', glass: 'Rocks', dil: 1.15, sf: 1,
    tags: ['bitter', 'sweet'], src: ['Mr. Boston Official Bartender\u2019s Guide, 1974; popularised by Gary Regan, 1991', 'Mr. Boston Official Bartender\u2019s Guide, 1974; popularised by Gary Regan, 1991'],
    gar: ['ผิวมะนาวบีบน้ำมันลงหน้าแก้วแล้วทิ้ง', 'a lemon peel expressed over the top and discarded'],
    sp: [['เตกีลา', 45, 40], ['คัมปารี', 15, 25, 20], ['เวอร์มุตหวาน', 15, 16, 12], ['แองกอสตูรา', 2, 45, 0, 'd']] },
  { id: 'mezcalnegroni', th: 'เมซกัลเนโกรนี', en: 'Mezcal Negroni', fam: 'agave', spirit: 'mezcal', method: 'stir', glass: 'Rocks', dil: 1.15, sf: 1, smoke: 1,
    tags: ['smoky', 'bitter', 'boozy'], src: ['Negroni (ฟลอเรนซ์ 1919) ที่เปลี่ยนจินเป็นเมซกัล — สมัยนิยม mezcal ราวทศวรรษ 2010', 'a Negroni (Florence, 1919) with mezcal in place of the gin, a 2010s bar habit'],
    gar: ['ผิวส้มบีบน้ำมันลงหน้าแก้วแล้ววางพาดปากแก้ว', 'an orange peel expressed and laid across the rim'],
    sp: [['เมซกัล', 30, 45], ['คัมปารี', 30, 25, 20], ['เวอร์มุตหวาน', 30, 16, 14]] },

  /* ---------------- spicy, with the heat in the glass ---------------- */
  { id: 'spicyfifty', th: 'สไปซีฟิฟตี้', en: 'Spicy Fifty', fam: 'vodka', spirit: 'vodka', method: 'shake', glass: 'Coupe', dil: 1.2,
    tags: ['spicy', 'sour'], src: ['Salvatore Calabrese, ลอนดอน ทศวรรษ 2000', 'Salvatore Calabrese, London, 2000s'],
    gar: ['พริกแดงหนึ่งแว่น', 'a slice of red chilli'],
    sp: [['วอดก้า', 60, 40], ['เอลเดอร์ฟลาวเวอร์คอร์เดียล', 20, 0, 50], ['มะนาว', 25, 0, 2.5, 1], ['พริก', 5, 0, 0, 0]] },
  { id: 'picante', th: 'ปิกันเต', en: 'Picante', fam: 'agave', spirit: 'mezcal', method: 'shake', glass: 'Rocks', dil: 1.2,
    tags: ['spicy', 'sour'], src: ['ฟิล วอร์ด สูตรที่กลายเป็นมาตรฐานบาร์สมัยใหม่ ทศวรรษ 2000', 'Phil Ward: a modern bar standard of the 2000s'],
    gar: ['พริกเขียวหนึ่งแว่น', 'a green chilli slice'],
    sp: [['เมซกัล', 55, 45], ['มะนาว', 25, 0, 2.5, 1], ['น้ำเชื่อม', 20, 0, 50], ['พริก', 5, 0, 0, 0]] },
  { id: 'jalapenomargarita', th: 'ฮาลาเปญโญมาร์การิตา', en: 'Jalapeño Margarita', fam: 'agave', spirit: 'tequila', method: 'shake', glass: 'Coupe', dil: 1.2,
    tags: ['spicy', 'sour'], src: ['มาร์การิตา (เม็กซิโก 1930) ที่เติมฮาลาเปญโญ สมัยนิยมบาร์ราวทศวรรษ 2000', 'a Margarita (Mexico, 1930s) with jalapeño, a 2000s bar habit'],
    gar: ['ฮาลาเปญโญหนึ่งแว่น', 'a jalapeño slice'],
    sp: [['เตกีลา', 55, 40], ['มะนาว', 25, 0, 2.5, 1], ['น้ำเชื่อม', 20, 0, 50], ['พริก', 5, 0, 0, 0]] },
  { id: 'ginginmule', th: 'จินจินมิวล์', en: 'Gin-Gin Mule', fam: 'gin', spirit: 'gin', method: 'build', glass: 'Highball', dil: 1.1,
    tags: ['spicy', 'sour'], src: ['ออเดรย์ ซอนเดอร์ส เปกูคลับ นิวยอร์ก ราวปี 2000', 'Audrey Saunders, Pegu Club, New York, c. 2000'],
    gar: ['สะระแหน่หนึ่งกิ่ง', 'a mint sprig'],
    sp: [['จิน', 45, 40], ['มะนาว', 20, 0, 2.5, 1], ['น้ำเชื่อม', 15, 0, 50], ['ginger beer', 90, 0, 9, 0.1]] },
  /* ---------------- brandy ---------------- */
  { id: 'japanese', th: 'เจแปนีสค็อกเทล', en: 'Japanese Cocktail', fam: 'brandy', spirit: 'cognac', method: 'stir', glass: 'Coupe', dil: 1.18, sf: 1,
    tags: ['sweet', 'boozy'], src: ['เจอร์รี โทมัส 1862', 'Jerry Thomas, 1862'],
    gar: ['ผิวมะนาวบีบน้ำมันลงหน้าแก้วแล้วทิ้ง', 'a lemon peel expressed over the top and discarded'],
    sp: [['คอนยัค', 60, 40], ['ออร์เจียต', 7.5, 0, 65], ['แองกอสตูรา', 2, 45, 0, 'd']] },
  { id: 'brandycrusta', th: 'แบรนดีครัสตา', en: 'Brandy Crusta', fam: 'brandy', spirit: 'cognac', method: 'shake', glass: 'Coupe', dil: 1.2,
    tags: ['sweet', 'fruity'], src: ['โจเซฟ ซานตินา นิวออร์ลีนส์ 1850', 'Joseph Santini, New Orleans, 1850'],
    gar: ['ผิวมะนาวยาวรอบปากแก้วกับเชอร์รีหนึ่งลูก', 'a long lemon peel around the rim and one cherry'],
    sp: [['คอนยัค', 50, 40], ['มาราสคีโน', 7.5, 32, 30], ['คูราโซ', 7.5, 20, 30], ['เลมอน', 15, 0, 2.5, 1], ['แองกอสตูรา', 2, 45, 0, 'd']] },

  { id: 'sazerac', th: 'ซาซารัก', en: 'Sazerac', fam: 'brandy', spirit: 'cognac', method: 'stir', glass: 'Rocks', dil: 1.04, sf: 1,
    tags: ['sweet', 'boozy'], src: ['นิวออร์ลีนส์ ราวทศวรรษ 1850 — ต้นตำรับใช้คอนยัค ไม่ใช่ไรย์', 'New Orleans, c. 1850s; the original was cognac, not rye'],
    gar: ['ผิวมะนาวบีบน้ำมันทิ้งแล้ว', 'a lemon peel expressed and discarded'],
    sp: [['คอนยัค', 60, 40], ['น้ำตาล', 5, 0, 100], ['เพย์โชด์', 3, 45, 0, 'd'], ['แอ็บซินธ์', 1, 60, 0, 'd']] },
  { id: 'harvard', th: 'ฮาร์วาร์ด', en: 'Harvard', fam: 'brandy', spirit: 'cognac', method: 'stir', glass: 'Coupe', dil: 1.18, sf: 1,
    tags: ['sweet', 'boozy'], src: ['ฮาร์วาร์ด คลับนิวยอร์ก ทศวรรษ 1890', 'the Harvard, a New York club drink of the 1890s'],
    gar: ['ผิวมะนาวบีบน้ำมันลงหน้าแก้วแล้วทิ้ง', 'a lemon peel expressed over the top and discarded'],
    sp: [['คอนยัค', 45, 40], ['เวอร์มุตหวาน', 30, 16, 14], ['แองกอสตูรา', 2, 45, 0, 'd']] },

  /* ---------------- grappa ---------------- */
  { id: 'grappino', th: 'กรัปปิโน', en: 'Grappino', fam: 'grappa', spirit: 'grappa', method: 'build', glass: 'Rocks', dil: 1.02, sf: 1,
    tags: ['boozy'], src: ['', ''],
    gar: ['ผิวมะนาวบีบน้ำมันแล้วทิ้ง หรือเมล็ดกาแฟหนึ่งเมล็ด', 'a lemon peel expressed and discarded, or one coffee bean'],
    sp: [['กราปปา', 50, 40]] },
  { id: 'grappasour', th: 'กราปปาซาวร์', en: 'Grappa Sour', fam: 'grappa', spirit: 'grappa', method: 'shake', glass: 'Coupe', dil: 1.2,
    tags: ['sour', 'sweet'], src: ['', ''],
    gar: ['ผิวมะนาวบีบน้ำมันแล้วทิ้ง', 'a lemon peel expressed and discarded'],
    sp: [['กราปปา', 50, 40], ['เลมอน', 20, 0, 2.5, 1], ['น้ำเชื่อม', 15, 0, 50]] },
  { id: 'resentin', th: 'เรเซนติน', en: 'Resentin', fam: 'grappa', spirit: 'grappa', method: 'build', glass: 'Rocks', dil: 1.05, sf: 1,
    tags: ['bitter', 'boozy'], src: ['เวนิส ราวทศวรรษ 1950 — ธรรมเนียมล้างแก้วด้วยกราปปาและอามาโร (ที่มาไม่ชัดเจน)', 'Venice, c. 1950s: the glass rinsed with grappa and amaro (the record is not settled)'],
    gar: ['ผิวมะนาวบีบน้ำมันแล้วทิ้ง', 'a lemon peel expressed and discarded'],
    sp: [['กราปปา', 30, 40], ['อามาโร', 30, 24, 20]] },
  /* ---------------- vodka ---------------- */
  { id: 'vodkamartini', th: 'วอดก้ามาร์ตินี', en: 'Vodka Martini', fam: 'vodka', spirit: 'vodka', method: 'stir', glass: 'Coupe', dil: 1.18, sf: 1,
    tags: ['boozy'], src: ['มาร์ตินีที่เปลี่ยนจินเป็นวอดก้า กลางศตวรรษที่ 20', 'a Martini with vodka, mid 20th century'],
    gar: ['ผิวมะนาวบีบน้ำมันแล้วทิ้ง หรือมะกอกหนึ่งลูก', 'a lemon peel expressed and discarded, or one olive'],
    sp: [['วอดก้า', 60, 40], ['เวอร์มุตแห้ง', 10, 15, 3]] },
  { id: 'vesper', th: 'เวสเปอร์', en: 'Vesper', fam: 'vodka', spirit: 'vodka', method: 'shake', glass: 'Coupe', dil: 1.2, sf: 1,
    tags: ['boozy'], src: ['เอียน เฟลมมิ่ง, คาสิโนรอยัล 1953 — วอดก้า จิน และลิลเลต์', 'Ian Fleming, Casino Royale, 1953: vodka, gin and Lillet'],
    gar: ['ผิวมะนาวยาวเส้นบาง', 'a long thin lemon peel'],
    sp: [['วอดก้า', 30, 40], ['จิน', 30, 44], ['ลิลเลต์', 15, 17, 12]] },
  { id: 'kangaroo', th: 'แคงการู', en: 'Kangaroo', fam: 'vodka', spirit: 'vodka', method: 'stir', glass: 'Coupe', dil: 1.18, sf: 1,
    tags: ['boozy'], src: ['แคงการู ชื่อเดิมของวอดก้ามาร์ตินี กลางศตวรรษที่ 20', 'the Kangaroo, the vodka Martini under its older name, mid 20th century'],
    gar: ['ผิวมะนาวบีบน้ำมันลงหน้าแก้วแล้วทิ้ง', 'a lemon peel expressed over the top and discarded'],
    sp: [['วอดก้า', 50, 40], ['เวอร์มุตแห้ง', 20, 15, 3]] },

  /* ---- sours and fruit drinks that fill the sweet, sour and fruity directions ---- */
  { id: 'beesknees', th: 'บีส์นีส', en: "Bee's Knees", fam: 'gin', spirit: 'gin', method: 'shake', glass: 'Coupe', dil: 1.2,
    tags: ['sour', 'sweet'], src: ['ยุคโปรหิบิชัน สหรัฐอเมริกา 1920-1933', 'Prohibition era, United States, 1920-1933'],
    gar: ['ผิวมะนาวบีบน้ำมันแล้วทิ้ง', 'a lemon peel expressed and discarded'],
    sp: [['จิน', 60, 44], ['เลมอน', 20, 0, 2.5, 1], ['น้ำผึ้ง', 15, 0, 75]] },
  { id: 'whitelady', th: 'ไวต์เลดี', en: 'White Lady', fam: 'gin', spirit: 'gin', method: 'shake', glass: 'Coupe', dil: 1.2,
    tags: ['sour'], src: ['แฮร์รี แม็คเอลโฮน ปารีส ทศวรรษ 1920', 'Harry MacElhone, Paris, 1920s'],
    gar: ['ผิวมะนาวบีบน้ำมันแล้วทิ้ง', 'a lemon peel expressed and discarded'],
    sp: [['จิน', 40, 44], ['ทริปเปิลเซก', 20, 20, 30], ['เลมอน', 20, 0, 2.5, 1]] },
  { id: 'pinklady', th: 'พิงก์เลดี', en: 'Pink Lady', fam: 'gin', spirit: 'gin', method: 'shake', glass: 'Coupe', dil: 1.2,
    tags: ['sour', 'fruity'], src: ['นิวยอร์ก ราวปี 1912 ก่อนยุคโปรหิบิชัน', 'New York, c. 1912, before Prohibition'],
    gar: ['เชอร์รีหนึ่งลูก', 'one cherry'],
    sp: [['จิน', 45, 44], ['เลมอน', 20, 0, 2.5, 1], ['เกรนาดีน', 15, 0, 60]] },
  { id: 'marypickford', th: 'แมรี พิกฟอร์ด', en: 'Mary Pickford', fam: 'rum', spirit: 'rum', method: 'shake', glass: 'Coupe', dil: 1.2,
    tags: ['sweet', 'fruity'], src: ['ฮาวานา ทศวรรษ 1920', 'Havana, 1920s'],
    gar: ['เชอร์รีหนึ่งลูก', 'one cherry'],
    sp: [['รัมขาว', 60, 40], ['น้ำสับปะรด', 40, 0, 10, 0.7], ['เกรนาดีน', 7.5, 0, 60], ['มาราสคีโน', 7.5, 32, 30]] },
  { id: 'hemingway', th: 'เฮมิงเวย์ ไดกิริ', en: 'Hemingway Daiquiri', fam: 'rum', spirit: 'rum', method: 'shake', glass: 'Coupe', dil: 1.22,
    tags: ['sour', 'fruity'], src: ['เอล ฟลอริดิตา ฮาวานา ทศวรรษ 1930', 'El Floridita, Havana, 1930s'],
    gar: ['มะนาวฝานหนึ่งแว่น', 'a lime wheel'],
    sp: [['รัมขาว', 60, 40], ['มะนาว', 20, 0, 2.5, 1], ['น้ำเกรปฟรุต', 15, 0, 8, 1], ['มาราสคีโน', 7.5, 32, 30]] },
  { id: 'junglebird', th: 'จังเกิลเบิร์ด', en: 'Jungle Bird', fam: 'rum', spirit: 'rum', method: 'shake', glass: 'Rocks', dil: 1.22,
    tags: ['sweet', 'bitter', 'fruity'], src: ['โรงแรมฮิลตัน กัวลาลัมเปอร์ ราวปี 1978', 'the Kuala Lumpur Hilton, c. 1978'],
    gar: ['สับปะรดหนึ่งชิ้น', 'a pineapple wedge'],
    sp: [['รัมบ่ม', 45, 40], ['คัมปารี', 15, 25, 20], ['น้ำสับปะรด', 45, 0, 10, 0.7], ['มะนาว', 15, 0, 2.5, 1], ['น้ำเชื่อม', 15, 0, 50]] },
  { id: 'kingstonnegroni', th: 'คิงส์ตัน เนโกรนี', en: 'Kingston Negroni', fam: 'rum', spirit: 'rum', method: 'stir', glass: 'Rocks', dil: 1.15, sf: 1,
    tags: ['bitter', 'sweet'], src: ['โฮอากิน ซีโม เดธแอนด์โค นิวยอร์ก ทศวรรษ 2010', 'Joaquín Simó, Death & Co, New York, 2010s'],
    gar: ['ผิวส้มบีบน้ำมันลงหน้าแก้ว', 'an orange peel expressed over the top'],
    sp: [['รัมบ่ม', 30, 43], ['คัมปารี', 30, 25, 20], ['เวอร์มุตหวาน', 30, 16, 14]] },
  { id: 'goldrush', th: 'โกลด์รัช', en: 'Gold Rush', fam: 'whisky', spirit: 'bourbon', method: 'shake', glass: 'Rocks', dil: 1.22,
    tags: ['sour', 'sweet'], src: ['มิลค์แอนด์ฮันนี่ นิวยอร์ก ต้นทศวรรษ 2000', 'Milk & Honey, New York, early 2000s'],
    gar: ['ผิวมะนาวบีบน้ำมันแล้วทิ้ง', 'a lemon peel expressed and discarded'],
    sp: [['เบอร์เบิน', 60, 45], ['เลมอน', 20, 0, 2.5, 1], ['น้ำผึ้ง', 15, 0, 75]] },
  { id: 'penicillin', th: 'เพนิซิลลิน', en: 'Penicillin', fam: 'whisky', spirit: 'scotch', method: 'shake', glass: 'Rocks', dil: 1.22,
    tags: ['sour', 'sweet', 'spicy'], src: ['แซม รอสส์ มิลค์แอนด์ฮันนี่ นิวยอร์ก ราวปี 2005', 'Sam Ross, Milk & Honey, New York, c. 2005'],
    gar: ['ขิงเชื่อมหนึ่งแผ่น', 'a piece of candied ginger'],
    sp: [['วิสกี้', 60, 43], ['มะนาว', 20, 0, 2.5, 1], ['น้ำผึ้ง', 20, 0, 75], ['ขิงสด', 5, 0, 0, 0], ['วิสกี้พีต', 7.5, 43]] },
  { id: 'bloodandsand', th: 'บลัดแอนด์แซนด์', en: 'Blood and Sand', fam: 'whisky', spirit: 'scotch', method: 'shake', glass: 'Coupe', dil: 1.2,
    tags: ['fruity', 'sweet'], src: ['ตั้งชื่อตามภาพยนตร์ปี 1922', 'named for the 1922 film'],
    gar: ['ผิวส้มบีบน้ำมันแล้ววางพาดปากแก้ว', 'an orange peel laid across the rim'],
    sp: [['วิสกี้', 25, 43], ['น้ำส้ม', 25, 0, 9, 0.8], ['เวอร์มุตหวาน', 25, 16, 14], ['เชอร์รีเฮอริ่ง', 25, 24, 25]] },
  { id: 'scofflaw', th: 'สกอฟลอว์', en: 'Scofflaw', fam: 'whisky', spirit: 'rye', method: 'shake', glass: 'Coupe', dil: 1.2,
    tags: ['sour', 'fruity'], src: ['ปารีส ราวปี 1924', 'Paris, c. 1924'],
    gar: ['ผิวมะนาวบีบน้ำมันแล้วทิ้ง', 'a lemon peel expressed and discarded'],
    sp: [['ไรย์', 50, 45], ['เวอร์มุตแห้ง', 20, 15, 3], ['เลมอน', 20, 0, 2.5, 1], ['เกรนาดีน', 10, 0, 60]] },
  { id: 'paloma', th: 'ปาโลมา', en: 'Paloma', fam: 'agave', spirit: 'tequila', method: 'build', glass: 'Highball', dil: 1.1,
    tags: ['sour', 'fruity'], src: ['เม็กซิโก กลางศตวรรษที่ 20', 'Mexico, mid 20th century'],
    gar: ['มะนาวฝานหนึ่งแว่นกับเกลือรอบปากแก้ว', 'a lime wheel and a salt rim'],
    sp: [['เตกีลา', 50, 40], ['มะนาว', 15, 0, 2.5, 1], ['เกรปฟรุตโซดา', 90, 0, 8, 0.3]] },
  { id: 'eldiablo', th: 'เอลเดียโบล', en: 'El Diablo', fam: 'agave', spirit: 'tequila', method: 'build', glass: 'Highball', dil: 1.1,
    tags: ['fruity', 'sweet'], src: ['เม็กซิโก ทศวรรษ 1940', 'Mexico, 1940s'],
    gar: ['มะนาวฝานหนึ่งแว่น', 'a lime wheel'],
    sp: [['เตกีลา', 45, 40], ['ครีมเดอคาสซิส', 15, 15, 40], ['มะนาว', 15, 0, 2.5, 1], ['ginger beer', 60, 0, 9, 0.1]] },
  { id: 'tiamia', th: 'เตีย เมีย', en: 'Tia Mia', fam: 'agave', spirit: 'mezcal', method: 'shake', glass: 'Rocks', dil: 1.2,
    tags: ['sour', 'fruity', 'smoky'], src: ['Ivy Mix, Lani Kai, New York, 2010 — a mezcal Mai Tai', 'Ivy Mix, Lani Kai, New York, 2010 — a mezcal Mai Tai'],
    gar: ['สับปะรดหนึ่งชิ้น', 'a pineapple wedge'],
    sp: [['เมซกัล', 30, 45], ['รัมบ่ม', 30, 40], ['คูราโซ', 15, 20, 30], ['มะนาว', 20, 0, 2.5, 1], ['ออร์เจียต', 10, 0, 65]] },
  { id: 'divisionbell', th: 'ดิวิชันเบลล์', en: 'Division Bell', fam: 'agave', spirit: 'mezcal', method: 'shake', glass: 'Coupe', dil: 1.2,
    tags: ['sour', 'bitter', 'smoky'], src: ['ฟิล วอร์ด เดธแอนด์โค นิวยอร์ก ทศวรรษ 2010', 'Phil Ward, Death & Co, New York, 2010s'],
    gar: ['ผิวมะนาวบีบน้ำมันแล้วทิ้ง', 'a lime peel expressed and discarded'],
    sp: [['เมซกัล', 30, 45], ['อาเปโรล', 20, 11, 24], ['ชาร์ทรูสเหลือง', 20, 40, 25], ['มะนาว', 20, 0, 2.5, 1]] },
  { id: 'nakedfamous', th: 'เนกิดแอนด์เฟมัส', en: 'Naked and Famous', fam: 'agave', spirit: 'mezcal', method: 'shake', glass: 'Coupe', dil: 1.2,
    tags: ['sour', 'fruity', 'smoky'], src: ['โฮอากิน ซีโม เดธแอนด์โค นิวยอร์ก ทศวรรษ 2010', 'Joaquín Simó, Death & Co, New York, 2010s'],
    gar: ['ผิวมะนาวบีบน้ำมันแล้วทิ้ง', 'a lime peel expressed and discarded'],
    sp: [['เมซกัล', 22.5, 45], ['อาเปโรล', 22.5, 11, 24], ['ชาร์ทรูสเหลือง', 22.5, 40, 25], ['มะนาว', 22.5, 0, 2.5, 1]] },
  { id: 'sidecar', th: 'ไซด์คาร์', en: 'Sidecar', fam: 'brandy', spirit: 'cognac', method: 'shake', glass: 'Coupe', dil: 1.2,
    tags: ['sour'], src: ['ปารีสหรือลอนดอน ราวปี 1919 (ที่มาไม่ชัดเจน)', 'Paris or London, c. 1919 (the record is not settled)'],
    gar: ['ผิวมะนาวบีบน้ำมันแล้วทิ้ง', 'a lemon peel expressed and discarded'],
    sp: [['คอนยัค', 50, 40], ['ทริปเปิลเซก', 20, 20, 30], ['เลมอน', 20, 0, 2.5, 1]] },
  { id: 'betweensheets', th: 'บีทวีนเดอะชีตส์', en: 'Between the Sheets', fam: 'brandy', spirit: 'cognac', method: 'shake', glass: 'Coupe', dil: 1.2,
    tags: ['sour', 'sweet'], src: ['ปารีส ทศวรรษ 1920', 'Paris, 1920s'],
    gar: ['ผิวมะนาวบีบน้ำมันแล้วทิ้ง', 'a lemon peel expressed and discarded'],
    sp: [['คอนยัค', 30, 40], ['รัมขาว', 30, 40], ['ทริปเปิลเซก', 20, 20, 30], ['เลมอน', 20, 0, 2.5, 1]] },
  { id: 'champselysees', th: 'ช็องเซลีเซ', en: 'Champs-Élysées', fam: 'brandy', spirit: 'cognac', method: 'shake', glass: 'Coupe', dil: 1.2,
    tags: ['sour', 'fruity'], src: ['ปารีส ทศวรรษ 1930', 'Paris, 1930s'],
    gar: ['ผิวมะนาวบีบน้ำมันแล้วทิ้ง', 'a lemon peel expressed and discarded'],
    sp: [['คอนยัค', 45, 40], ['ชาร์ทรูสเหลือง', 15, 40, 25], ['เลมอน', 15, 0, 2.5, 1], ['แองกอสตูรา', 2, 45, 0, 'd']] },
  { id: 'kamikaze', th: 'คามิคาเซ', en: 'Kamikaze', fam: 'vodka', spirit: 'vodka', method: 'shake', glass: 'Coupe', dil: 1.2,
    tags: ['sour'], src: ['สหรัฐอเมริกา ทศวรรษ 1970', 'United States, 1970s'],
    gar: ['มะนาวฝานหนึ่งแว่น', 'a lime wheel'],
    sp: [['วอดก้า', 30, 40], ['ทริปเปิลเซก', 30, 20, 30], ['มะนาว', 30, 0, 2.5, 1]] },
  { id: 'cosmopolitan', th: 'คอสโมโพลิทัน', en: 'Cosmopolitan', fam: 'vodka', spirit: 'vodka', method: 'shake', glass: 'Coupe', dil: 1.2,
    tags: ['sour', 'fruity', 'sweet'], src: ['สหรัฐอเมริกา ทศวรรษ 1980-90', 'United States, 1980s-90s'],
    gar: ['ผิวมะนาวบีบน้ำมันแล้วทิ้ง หรือมะนาวฝาน', 'a lemon peel expressed, or a lime wheel'],
    sp: [['วอดก้า', 40, 40], ['ทริปเปิลเซก', 15, 20, 30], ['แครนเบอร์รี', 30, 0, 12, 1], ['มะนาว', 15, 0, 2.5, 1]] },

  { id: 'planterspunch', th: 'แพลนเทอส์พันช์', en: "Planter's Punch", fam: 'rum', spirit: 'rum', method: 'shake', glass: 'Highball', dil: 1.18,
    tags: ['sweet', 'sour', 'fruity'], src: ['จาเมกา คริสต์ศตวรรษที่ 19', 'Jamaica, 19th century'],
    gar: ['ส้มฝานหนึ่งแว่นกับเชอร์รี', 'an orange slice and a cherry'],
    sp: [['รัมบ่ม', 60, 43], ['มะนาว', 20, 0, 2.5, 1], ['น้ำเชื่อม', 15, 0, 50], ['เกรนาดีน', 10, 0, 60], ['น้ำส้ม', 30, 0, 9, 0.8]] },
  { id: 'moscowmule', th: 'มอสโกมูน', en: 'Moscow Mule', fam: 'vodka', spirit: 'vodka', method: 'build', glass: 'Highball', dil: 1.1,
    tags: ['sour', 'spicy'], src: ['สหรัฐอเมริกา ทศวรรษ 1940', 'United States, 1940s'],
    gar: ['มะนาวฝานหนึ่งแว่น', 'a lime wheel'],
    sp: [['วอดก้า', 45, 40], ['มะนาว', 15, 0, 2.5, 1], ['ginger beer', 90, 0, 9, 0.1]] },
  { id: 'seabreeze', th: 'ซีบรีซ', en: 'Sea Breeze', fam: 'vodka', spirit: 'vodka', method: 'build', glass: 'Highball', dil: 1.1,
    tags: ['sour', 'fruity'], src: ['สหรัฐอเมริกา กลางศตวรรษที่ 20', 'United States, mid 20th century'],
    gar: ['มะนาวฝานหนึ่งแว่น', 'a lime wheel'],
    sp: [['วอดก้า', 45, 40], ['แครนเบอร์รี', 90, 0, 12, 1], ['น้ำเกรปฟรุต', 45, 0, 8, 1]] },

  { id: 'cloverclub', th: 'โคลเวอร์คลับ', en: 'Clover Club', fam: 'gin', spirit: 'gin', method: 'shake', glass: 'Coupe', dil: 1.2,
    tags: ['sour', 'fruity'], src: ['ฟิลาเดลเฟีย ราวปี 1910 ก่อนยุคโปรหิบิชัน', 'Philadelphia, c. 1910, before Prohibition'],
    gar: ['ราสป์เบอร์รีหนึ่งลูก', 'one raspberry'],
    sp: [['จิน', 45, 44], ['เลมอน', 20, 0, 2.5, 1], ['ราสป์เบอร์รี', 15, 0, 55]] },
  { id: 'fishhouse', th: 'ฟิชเฮาส์พันช์', en: 'Fish House Punch', fam: 'brandy', spirit: 'cognac', method: 'build', glass: 'Rocks', dil: 1.1,
    tags: ['sweet', 'sour', 'fruity'], src: ['ฟิลาเดลเฟีย ราวปี 1732', 'Philadelphia, c. 1732'],
    gar: ['มะนาวฝานหนึ่งแว่น', 'a lime wheel'],
    sp: [['คอนยัค', 45, 40], ['รัมบ่ม', 15, 43], ['พีชแบรนดี', 15, 20, 20], ['เลมอน', 20, 0, 2.5, 1], ['น้ำเชื่อม', 10, 0, 50]] },
  /* ---------------- sours and long drinks ---------------- */
  { id: 'whiskeysour', th: 'วิสกี้ซาวร์', en: 'Whiskey Sour', fam: 'whisky', spirit: 'bourbon', method: 'shake', glass: 'Rocks', dil: 1.2,
    tags: ['sour', 'sweet'], src: ['วิสกี้ซาวร์ เจอร์รี โทมัส 1862', 'Whiskey Sour, Jerry Thomas, 1862'],
    gar: ['มะนาวฝานหนึ่งแว่นกับเชอร์รีหนึ่งลูก', 'a lime wheel and a cherry'],
    sp: [['เบอร์เบิน', 50, 45], ['เลมอน', 25, 0, 2.5, 1], ['น้ำเชื่อม', 15, 0, 50]] },
  { id: 'daiquiri', th: 'ไดกิริ', en: 'Daiquiri', fam: 'rum', spirit: 'rum', method: 'shake', glass: 'Coupe', dil: 1.22,
    tags: ['sour'], src: ['เจนนิงส์ ค็อกซ์ เมืองไดกิรี คิวบา ราวปี 1898', 'Jennings Cox, Daiquirí, Cuba, c. 1898'],
    gar: ['มะนาวฝานหนึ่งแว่น', 'a lime wheel'],
    sp: [['รัมขาว', 60, 40], ['มะนาว', 25, 0, 2.5, 1], ['น้ำเชื่อม', 12.5, 0, 50]] },
  { id: 'margarita', th: 'มาร์การิตา', en: 'Margarita', fam: 'agave', spirit: 'tequila', method: 'shake', glass: 'Coupe', dil: 1.22,
    tags: ['sour'], src: ['มาร์การิตา เม็กซิโก ทศวรรษ 1930', 'Margarita, Mexico, 1930s'],
    gar: ['เกลือที่ปากแก้วครึ่งเดียวกับมะนาวฝาน', 'salt on half the rim and a lime wheel'],
    sp: [['เตกีลา', 50, 40], ['มะนาว', 25, 0, 2.5, 1], ['ทริปเปิลเซก', 20, 30, 30]] },
  { id: 'gimlet', th: 'กิมเลต', en: 'Gimlet', fam: 'gin', spirit: 'gin', method: 'shake', glass: 'Coupe', dil: 1.22,
    tags: ['sour'], src: ['กิมเลต ราชนาวีอังกฤษ ราวปี 1928', 'Gimlet, Royal Navy, c. 1928'],
    gar: ['มะนาวฝานหนึ่งแว่น', 'a lime wheel'],
    sp: [['จิน', 60, 42], ['มะนาว', 20, 0, 2.5, 1], ['น้ำเชื่อม', 15, 0, 50]] },
  { id: 'charredchiledaiquiri', th: 'ชาร์ดชิลีไดกิริ', en: 'Charred Chile Daiquiri', fam: 'rum', spirit: 'rum', method: 'shake', glass: 'Coupe', dil: 1.22,
    tags: ['spicy', 'sour'], src: ['เลสลี พารีโซ, เซฟเวอร์, 2016', 'Leslie Pariseau, Saveur, 2016'],
    gar: ['พริกเซอร์ราโนย่างหนึ่งแว่น', 'a grilled serrano slice'],
    sp: [['รัมขาว', 60, 40], ['มะนาว', 22.5, 0, 2.5, 1], ['น้ำเชื่อม', 15, 0, 50], ['พริก', 5, 0, 0, 0]] },
  { id: 'frenchmule', th: 'เฟรนช์มิวล์', en: 'French Mule', fam: 'brandy', spirit: 'cognac', method: 'build', glass: 'Mug', dil: 1.05,
    tags: ['spicy', 'sour'], src: ['สูตรของเรมี มาร์แตง ซึ่งทางแบรนด์เขียนว่าต้นตำรับคิดที่โรงแรมแชธัม นิวยอร์ก ยุค 1940', "Remy Martin's own recipe, which the brand says was created at the Chatham Hotel, New York, in the 1940s"],
    gar: ['มะนาวฝานหนึ่งแว่น', 'a lime wheel'],
    sp: [['คอนยัค', 60, 40], ['มะนาว', 15, 0, 2.5, 1], ['ginger beer', 120, 0, 9, 0.1]] },
  { id: 'tomcollins', th: 'ทอม คอลลินส์', en: 'Tom Collins', fam: 'gin', spirit: 'gin', method: 'build', glass: 'Collins', dil: 1.12,
    tags: ['sour', 'sweet'], src: ['เจอร์รี โทมัส คู่มือบาร์เทนเดอร์ 1876', "Jerry Thomas, The Bar-Tender's Guide, 1876"],
    gar: ['มะนาวฝานหนึ่งแว่นกับเชอร์รี', 'a lemon wheel and a cherry'],
    sp: [['จิน', 45, 42], ['เลมอน', 30, 0, 2.5, 1], ['น้ำเชื่อม', 15, 0, 50], ['โซดา', 60, 0, 0, 0]] },
  { id: 'whiskyhighball', th: 'วิสกี้ไฮบอล', en: 'Whisky Highball', fam: 'whisky', spirit: 'whisky', method: 'build', glass: 'Highball', dil: 1.12,
    tags: ['boozy'], src: ['', ''],
    gar: ['ผิวมะนาวบีบน้ำมันลงหน้าแก้ว', 'an expressed lemon peel'],
    sp: [['วิสกี้', 45, 43], ['โซดา', 120, 0, 0, 0]] },
  { id: 'cubalibre', th: 'คิวบา ลีเบร', en: 'Cuba Libre', fam: 'rum', spirit: 'rum', method: 'build', glass: 'Highball', dil: 1.12,
    tags: ['sweet', 'sour'], src: ['', ''],
    gar: ['มะนาวฝานหนึ่งแว่น', 'a lime wheel'],
    sp: [['รัมขาว', 45, 40], ['โคล่า', 120, 0, 10.6, 0.1], ['มะนาว', 10, 0, 2.5, 1]] },
  { id: 'darknstormy', th: 'ดาร์กแอนด์สตอร์มี', en: 'Dark \u2019n\u2019 Stormy', fam: 'rum', spirit: 'rum', method: 'build', glass: 'Highball', dil: 1.12,
    tags: ['spicy', 'sour'], src: ['', ''],
    gar: ['มะนาวฝานหนึ่งแว่น', 'a lime wheel'],
    sp: [['รัมบ่ม', 45, 40], ['ginger beer', 100, 0, 9, 0.1], ['มะนาว', 10, 0, 2.5, 1]] },
  { id: 'mojito', th: 'โมฮีโต', en: 'Mojito', fam: 'rum', spirit: 'rum', method: 'build', glass: 'Collins', dil: 1.12,
    tags: ['sour', 'sweet'], src: ['', ''],
    gar: ['สะระแหน่หนึ่งกิ่ง', 'a mint sprig'],
    sp: [['รัมขาว', 45, 40], ['มะนาว', 20, 0, 2.5, 1], ['น้ำเชื่อม', 15, 0, 50], ['โซดา', 60, 0, 0, 0]] },
  { id: 'ginandtonic', th: 'จินแอนด์โทนิก', en: 'Gin & Tonic', fam: 'gin', spirit: 'gin', method: 'build', glass: 'Highball', dil: 1.12,
    tags: ['bitter', 'sour'], src: ['', ''],
    gar: ['มะนาวฝานหนึ่งแว่น', 'a lime wheel'],
    sp: [['จิน', 45, 42], ['โทนิก', 120, 0, 9, 0.2], ['มะนาว', 10, 0, 2.5, 1]] },
  { id: 'negroski', th: 'เนกรอสกี', en: 'Negroski', fam: 'vodka', spirit: 'vodka', method: 'stir', glass: 'Rocks', dil: 1.15, sf: 1,
    tags: ['bitter', 'boozy'], src: ['เนโกรนีที่เปลี่ยนจินเป็นวอดก้า สูตรของคัมปารี', "the Negroni rebuilt on vodka, Campari's own recipe"],
    gar: ['ผิวส้มบีบน้ำมันลงหน้าแก้ว', 'an expressed orange peel'],
    sp: [['วอดก้า', 30, 40], ['คัมปารี', 30, 25, 24], ['เวอร์มุตหวาน', 30, 16, 14]] },
];

/* the spirit families the Mixer can answer for */
/* he types fast and Thai on a phone keyboard drops and swaps marks: read the spirit
   word by sound, not by exact spelling, and when it still does not match, say what it
   might have meant instead of "unknown" */
function rxTone(s) {
  return String(s == null ? '' : s).toLowerCase()
    .replace(/[\u0E47-\u0E4E]/g, '')      /* tone marks and diacritics */
    .replace(/[\u0E31\u0E34-\u0E3A]/g, '')  /* above and below vowels */
    .replace(/\s+/g, '')
    .replace(/^เหลา?/, '');
}
function rxDist(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}
function rxSpiritLookup(word) {
  const raw = String(word == null ? '' : word).toLowerCase();
  const w = rxTone(word);
  if (!w) return { key: '', near: [], mod: '' };
  /* what the modifier says about the bottle, never about whether the word can be read */
  let mod = '';
  const mods = [
    [/ขาว|white|blanc|blanco|silver/, 'white'],
    [/ดำ|dark|แก่|เก่า|บ่ม|aged|anejo|añejo|reserva/, 'aged'],
    [/พีต|peat|รมควัน|smok/, 'peat'],
    [/ลอนดอนดราย|london dry/, 'london'],
    [/เบอร์เบิน|bourbon/, 'bourbon'],
    [/ไรย์|rye/, 'rye']
  ];
  mods.forEach(m => { if (!mod && (m[0].test(raw) || m[0].test(w))) mod = m[1]; });
  const keys = Object.keys(RX_SPIRIT);
  /* the head noun decides: รัมขาว is rum, วิสกี้พีต is whisky, จินลอนดอนดราย is gin */
  const inside = keys.filter(k => {
    const kk = rxTone(k);
    if (!kk) return false;
    if (w === kk) return true;
    /* a Latin spirit word has to be its own word: "Daiginjo" is not a gin and a bottle of
       sake was being poured as a Gimlet because "gin" sat inside it (v448) */
    if (/^[a-z]+$/.test(kk)) {
      if (new RegExp('(^|[^a-z])' + kk + '($|[^a-z])').test(w)) return true;
    } else if (w.indexOf(kk) >= 0) return true;
    return kk.indexOf(w) >= 0 && w.length >= 3;
  });
  if (inside.length) {
    inside.sort((a, b) => rxTone(b).length - rxTone(a).length);
    return { key: RX_SPIRIT[inside[0]], near: [], mod };
  }
  const scored = keys.map(k => ({ k, d: rxDist(rxTone(k), w) })).sort((a, b) => a.d - b.d);
  const best = scored[0];
  const lim = w.length <= 4 ? 1 : 2;
  if (best && best.d <= lim) return { key: RX_SPIRIT[best.k], near: [], mod };
  const near = scored.filter(x => x.d <= lim + 1).slice(0, 3).map(x => x.k);
  return { key: '', near, mod };
}

const RX_FAM = {
  'ไรย์': 'whisky', 'วิสกี้': 'whisky', 'เบอร์เบิน': 'whisky', 'สก็อต': 'whisky', 'scotch': 'whisky', 'rye': 'whisky',
  'จิน': 'gin', 'gin': 'gin',
  'รัม': 'rum', 'rum': 'rum',
  'เตกีลา': 'agave', 'เมซกัล': 'agave', 'tequila': 'agave', 'mezcal': 'agave',
  'คอนยัค': 'brandy', 'บรั่นดี': 'brandy', 'cognac': 'brandy', 'brandy': 'brandy',
  'กราปปา': 'grappa', 'แกรปปา': 'grappa', 'grappa': 'grappa',
  'วอดก้า': 'vodka', 'vodka': 'vodka'
};
/* the typed spirit, as a key the library uses */
const RX_SPIRIT = {
  /* Thai spellings, transliterations and the English words a bartender actually types.
     Loose matching does the rest, so a dropped or swapped mark still lands here. */
  'ไรย์': 'rye', 'rye': 'rye', 'เบอร์เบิน': 'bourbon', 'บูร์บง': 'bourbon', 'เบอร์บอน': 'bourbon', 'bourbon': 'bourbon',
  'วิสกี้': 'scotch', 'วิสกี่': 'scotch', 'สก็อต': 'scotch', 'สก็อตช์': 'scotch', 'สกอต': 'scotch', 'scotch': 'scotch', 'whisky': 'scotch', 'whiskey': 'scotch',
  'จิน': 'gin', 'gin': 'gin', 'รัม': 'rum', 'เหล้ารัม': 'rum', 'rum': 'rum', 'rhum': 'rum',
  'เตกีลา': 'tequila', 'เตกีล่า': 'tequila', 'เตคีลา': 'tequila', 'tequila': 'tequila',
  'เมซกัล': 'mezcal', 'เมซคัล': 'mezcal', 'เมสกัล': 'mezcal', 'mezcal': 'mezcal',
  'คอนยัค': 'cognac', 'คอนญัก': 'cognac', 'คอนญัค': 'cognac', 'คอนยัก': 'cognac', 'คอนยาค': 'cognac', 'cognac': 'cognac',
  'บรั่นดี': 'brandy', 'บรันดี': 'brandy', 'บรั่นดีร์': 'brandy', 'brandy': 'brandy',
  'วอดก้า': 'vodka', 'วอดกา': 'vodka', 'vodka': 'vodka',
  'กราปปา': 'grappa', 'แกรปปา': 'grappa', 'กรัปปา': 'grappa', 'กราปา': 'grappa', 'grappa': 'grappa',
  'คาลวาโดส': 'calvados', 'คาลวาดอส': 'calvados', 'calvados': 'calvados',
  'อาร์มักนัค': 'armagnac', 'อาร์มัญญัค': 'armagnac', 'อาร์มันยัค': 'armagnac', 'armagnac': 'armagnac',
  'แชมเปญ': 'champagne', 'แชมเปน': 'champagne', 'แชมเปญญ': 'champagne', 'champagne': 'champagne',
  'เชอร์รี': 'sherry', 'เชอร์รี่': 'sherry', 'เชอรี': 'sherry', 'sherry': 'sherry',
  'พอร์ต': 'port', 'พอร์ท': 'port', 'port': 'port',
  'แวร์มุท': 'vermouth', 'เวอร์มุท': 'vermouth', 'เวอร์มุธ': 'vermouth', 'แวร์มุธ': 'vermouth', 'vermouth': 'vermouth',
  'อะบซินธ์': 'absinthe', 'แอ็บซินธ์': 'absinthe', 'อบซินธ์': 'absinthe', 'absinthe': 'absinthe',
  'ซาเก': 'sake', 'สาเก': 'sake', 'sake': 'sake', 'โซจู': 'soju', 'โซชู': 'soju', 'soju': 'soju'
};
const RX_SPIRIT_LABEL = {
  rye: ['ไรย์', 'rye'], bourbon: ['เบอร์เบิน', 'bourbon'], scotch: ['วิสกี้', 'whisky'], gin: ['จิน', 'gin'],
  rum: ['รัม', 'rum'], tequila: ['เตกีลา', 'tequila'], mezcal: ['เมซกัล', 'mezcal'], cognac: ['คอนยัค', 'cognac'],
  brandy: ['บรั่นดี', 'brandy'], vodka: ['วอดก้า', 'vodka'], grappa: ['กราปปา', 'grappa'], calvados: ['คาลวาโดส', 'calvados'],
  armagnac: ['อาร์มักนัค', 'armagnac'], champagne: ['แชมเปญ', 'champagne'], sherry: ['เชอร์รี', 'sherry'],
  port: ['พอร์ต', 'port'], vermouth: ['แวร์มุท', 'vermouth'], absinthe: ['อะบซินธ์', 'absinthe'],
  sake: ['ซาเก', 'sake'], soju: ['โซจู', 'soju']
};
/* how a smoky build is made without dragging agave into a whisky drink */
/* set while a probe build runs: it must not offer a suggestion of its own */
let RX_PROBE = false;
let RX_OFFER = false;   /* an offer probe: build like the page does, but do not set an offer */
let RX_PROBING = false;   /* a band probe may not start another band probe (v474) */
/* true while a suggestion chip is being worked out: the probe may use nearest cards but
   must not look for a chip of its own */
let RX_IN_CHIP = false;
const RX_SMOKE = {
  whisky: { th: 'วิสกี้พีต', en: 'peated Islay malt', ml: 10, abv: 43 },
  rum: { th: 'เมซกัล', en: 'mezcal', ml: 10, abv: 45 },
  agave: { th: 'เมซกัล', en: 'mezcal', ml: 10, abv: 45 },
  gin: { th: 'วิสกี้พีต', en: 'peated Islay malt', ml: 8, abv: 43 },
  brandy: { th: 'วิสกี้พีต', en: 'peated Islay malt', ml: 8, abv: 43 },
  grappa: { th: 'วิสกี้พีต', en: 'peated Islay malt', ml: 8, abv: 43 },
  vodka: { th: 'วิสกี้พีต', en: 'peated Islay malt', ml: 8, abv: 43 }
};


/* ---------------- his bar: the same library the Spirits pages read ----------------
   One source, no copy: data/cats/search.json is the flat index of every bottle the
   app already shows under Spirits (whisky, gin, tequila, mezcal, cognac, vodka,
   vermouth, sake, soju, ...). The Mixer reads it instead of the old rum-only pool,
   so a card can name the bottle he would actually pick up. */
async function ensureBar() {
  if (S.bar) return S.bar;
  const url = (typeof stamped === 'function') ? stamped('data/cats/search.json') : 'data/cats/search.json';
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) throw new Error('bar ' + res.status);
  const j = await res.json();
  S.bar = (j && j.brands) || [];
  S.barCounts = {};
  S.bar.forEach(b => { const k = b.cat || 'other'; S.barCounts[k] = (S.barCounts[k] || 0) + 1; });
  return S.bar;
}
function rxBar() { return S.bar || []; }

/* which shelf a bottle sits on, and the shelf a category word points at */
function rxCatOfBottle(name) {
  const hit = rxBar().filter(b => b.name === name)[0];
  return hit ? hit.cat : '';
}
const RX_CAT_WORDS = [
  /* the Latin words take word boundaries: "Dassai 45 Junmai Daiginjo" is a sake, not a gin,
     and it was being poured as a Gimlet because "gin" sits inside "Daiginjo" (v448) */
  [/เมซกัล|\bmezcal\b/i, 'mezcal'], [/เตกีลา|\btequila\b/i, 'tequila'],
  [/กราปปา|\bgrappa\b/i, 'grappa'], [/คอนยัค|บรั่นดี|\bcognac\b|\bbrandy\b/i, 'cognac'],
  [/วิสกี้|\bwhisk|\bbourbon\b|ไรย์|\brye\b/i, 'whisky'], [/จิน|\bgin\b/i, 'gin'],
  [/รัม|\brum\b/i, 'rum'], [/วอดก้า|\bvodka\b/i, 'vodka'], [/เวอร์มุต|\bvermouth\b/i, 'vermouth'],
  [/สาเก|\bsake\b/i, 'sake'], [/โซจู|\bsoju\b/i, 'soju'], [/โชจู|\bshochu\b/i, 'shochu'],
  [/อามาโร|\bamaro\b|ลิเคียว|\bliqueur\b|ชาร์ทรูส|\bchartreuse\b|คัมปารี|\bcampari\b|แอปเปอโรล|\baperol\b|คูราโซ|\bcura|คาสซิส|\bcassis\b|แอ็บซินธ์|\babsinthe\b|ทริปเปิลเซก|\btriple sec\b/i, 'liqueur'],
  [/บิทเทอร์|\bbitters\b|แองกอสตูรา|\bangostura\b|เปย์โชด์|\bpeychaud|ออเรนจ์บิทเทอร์ส|\borange bitters\b/i, 'bitters']
];
function rxBottleForCategoryWord(name) {
  /* a word that names a mixer, a fruit or a beer is not a spirit category: "ginger beer"
     used to match the gin pattern inside "ginger" and pour a bottle of gin */
  if (/ขิง|ginger|เบียร์|beer|โซดา|soda|โทนิก|tonic|โคล่า|cola|น้ำ(?!แข็ง)|juice|เลมอนเนด|lemonade|แชมเปญ|champagne|prosecco|โปรเซกโก|ไวน์|wine|เชอร์รี|sherry|ไซรัป|syrup|น้ำเชื่อม|น้ำผึ้ง|honey|egg|ไข่|พริก|chilli|chili|เปเปอร์|pepper|สับปะรด|pineapple|มะนาว|lime|lemon|เลมอน|ส้ม|orange|เกรปฟรุต|grapefruit/i.test(String(name || ''))) return null;
  const aged = /บ่ม|aged|anejo|añejo|reserva|vintage|extra old|xo/i.test(name || '');
  const white = /ขาว|white|silver|blanco|light/i.test(name || '');
  /* "aged rum" is not "any rum": the bottle has to show its age on the label, and when no
     bottle does, the row has no answer rather than a fresh agricole standing in for it */
  const AGED_RE = /aged|anejo|añejo|reserva|vintage|extra old|\bxo\b|\bvsop\b|\bvs\b|\d+\s*(yo|year|años|anos)/i;
  const WHITE_RE = /white|silver|blanco|light|clairin|blanc/i;
  /* only a kind of spirit is a shelf you can point at: a liqueur or a bitter is one bottle,
     and "cassis" must never come back as Campari */
  const SPIRIT_CATS = { rum: 1, gin: 1, whisky: 1, tequila: 1, mezcal: 1, cognac: 1, brandy: 1, vodka: 1, grappa: 1, sake: 1, soju: 1, shochu: 1, vermouth: 1 };
  for (const [re, cat] of RX_CAT_WORDS) {
    if (!re.test(name || '')) continue;
    if (!SPIRIT_CATS[cat]) return null;
    let hit = null;
    if (aged) { hit = rxPickBottle(cat, AGED_RE, false); if (!hit) return null; }
    else if (white) { hit = rxPickBottle(cat, WHITE_RE, false); if (!hit) return null; }
    else hit = rxPickBottle(cat, /./, false);
    if (hit) return hit;
  }
  return null;
}
/* the word a name uses for the base: read off the bottle's own shelf, so a mezcal bottle is
   never called tequila just because the recipe file files it under agave */
function rxWordFromBottle(name) {
  const cat = rxCatOfBottle(name);
  const map = { mezcal: ['Mezcal', 'เมซกัล'], tequila: ['Tequila', 'เตกีลา'], gin: ['Gin', 'จิน'], rum: ['Rum', 'รัม'], whisky: ['Whisky', 'วิสกี้'], cognac: ['Cognac', 'คอนยัค'], grappa: ['Grappa', 'กราปปา'], vodka: ['Vodka', 'วอดก้า'], sake: ['Sake', 'สาเก'], soju: ['Soju', 'โซจู'], shochu: ['Shochu', 'โชจู'], vermouth: ['Vermouth', 'เวอร์มุต'] };
  const w = map[cat];
  return w ? { en: w[0], th: w[1] } : null;
}
function rxPickBottle(cat, re, preferHeavy, exclude, maxAbv) {
  const abvOf = b => Number(String(b.abv || '40%').replace('%', '')) || 40;
  const list = rxBar().filter(b => (!cat || b.cat === cat) && re.test(((b.name || '') + ' ' + (b.style || '')))
    && !(exclude && exclude.test((b.name || '') + ' ' + (b.style || '')))
    && !(maxAbv && abvOf(b) > maxAbv));
  if (!list.length) return null;
  const abv = b => Number(String(b.abv || '40%').replace('%', '')) || 40;
  const heavy = b => {
    const t = b.style || '';
    if (/heavily peated|heavy peat/i.test(t)) return 3;
    if (/medium peat/i.test(t)) return 2;
    if (/light(ly)? peat/i.test(t)) return 1;
    if (/peat/i.test(t)) return 2;
    return 0;
  };
  const sorted = list.slice().sort((a, b) => preferHeavy ? heavy(b) - heavy(a) : heavy(a) - heavy(b));
  const pick = sorted[0];
  return { name: pick.name, abv: abv(pick), id: pick.id, cat: pick.cat, style: pick.style };
}
/* the bottle a typed spirit word points at */
/* The index holds every bottle the app knows. A name typed by hand has to find its bottle
   even with accents (Añejo), a house spelling, or only part of the name. normIng already
   folds diacritics and case, so the work here is the shape of the match: the whole name,
   then a contained name, then every word, then any word. One bottle is used outright;
   several are handed back so the screen can ask which one he meant. */
/* A card may only name what is in the glass. The name is checked against the final rows
   (after the merge), and a name that claims a spirit the glass does not hold is rebuilt from
   the base row and the style: "Poire Williams Sour", never "Rum Cognac Sour". */
const NAME_SPIRITS = ['rum', 'gin', 'whisky', 'whiskey', 'tequila', 'mezcal', 'cognac', 'brandy', 'vodka', 'soju', 'sake', 'shochu', 'grappa', 'armagnac', 'calvados'];
function invNameGuard(d) {
  if (!d || !d.name) return d;
  const glass = (d.parts || []).map(p => ((p.th || '') + ' ' + (p.en || '')).toLowerCase()).join(' | ');
  const bad = NAME_SPIRITS.filter(sp => new RegExp('\\b' + sp + '\\b', 'i').test(String(d.name)) && glass.indexOf(sp) < 0);
  if (!bad.length) return d;
  const basePart = (d.parts || []).filter(p => p.role === 'base')[0];
  if (!basePart) return d;
  const styleEn = (typeof STYLE_EN !== 'undefined' && STYLE_EN[d.styleKey]) || '';
  const styleTh = (typeof STYLE_TH !== 'undefined' ? String(STYLE_TH[d.styleKey] || '').split(' ')[0] : '');
  d.name = ((typeof invTitleWord === 'function' ? invTitleWord(basePart.en || basePart.th) : (basePart.en || basePart.th)) + ' ' + styleEn).trim();
  d.nameTh = ((typeof invThTitle === 'function' ? invThTitle(String(basePart.th || '') + ' ' + styleTh) : (String(basePart.th || '') + ' ' + styleTh))).trim();
  d.nameFixed = bad;
  return d;
}
function rxIndexMatch(text) {
  const t = normIng(text || '');
  if (!t) return { bottle: null, hits: [] };
  const src = ((typeof CATS !== 'undefined' && CATS && CATS.search && CATS.search.length) ? CATS.search : (S.bar || []));
  const seen = {};
  const all = [];
  src.forEach(b => {
    if (!b || !b.name) return;
    const k = b.id || b.name;
    if (seen[k]) return;
    seen[k] = 1;
    all.push({ b, n: normIng(b.name) });
  });
  if (!all.length) return { bottle: null, hits: [] };
  let hits = all.filter(x => x.n === t);
  if (!hits.length) hits = all.filter(x => x.n.indexOf(t) >= 0 || (t.length >= 4 && t.indexOf(x.n) >= 0));
  if (!hits.length) {
    const words = t.split(' ').filter(w => w.length >= 3);
    if (words.length > 1) hits = all.filter(x => words.every(w => x.n.indexOf(w) >= 0));
  }
  if (!hits.length) {
    const words = t.split(' ').filter(w => w.length >= 3);
    hits = all.filter(x => words.some(w => x.n.indexOf(w) >= 0))
      .sort((a, b) => a.n.length - b.n.length);
  }
  /* the shortest name that contains the text is the closest thing to an exact hit */
  hits.sort((a, b) => a.n.length - b.n.length);
  const uniq = [];
  hits.forEach(h => { if (!uniq.some(u => u.b.id === h.b.id)) uniq.push(h); });
  return { bottle: uniq.length === 1 ? uniq[0].b : null, hits: uniq.slice(0, 6).map(h => h.b) };
}
function rxBaseBottle(typedTh, mod) {
  const t = normIng(typedTh || '');
  const modRe = mod === 'white' ? /white|blanc|blanco|silver|clairin/i
    : mod === 'aged' ? /aged|anejo|añejo|reserva|dark|7 year|12 year|gran/i
      : mod === 'peat' ? /peat|islay|smoke/i : null;
  const withMod = (cat, sty, excl) => {
    if (modRe) {
      /* "peated" must land on the peated bottle, not on the lightest one on the shelf */
      const heavy = mod === 'peat';
      const hit = rxPickBottle(cat, modRe, heavy, excl, 50) || rxPickBottle(cat, modRe, heavy, excl);
      if (hit) return hit;
    }
    return rxPickBottle(cat, sty, false, excl, 50);
  };
  const map = [
    [/ไรย์|rye/, 'whisky', /straight rye|rye whiskey|rye$/i],
    [/เบอร์เบิน|bourbon/, 'whisky', /bourbon/i],
    [/วิสกี้|scotch|whisky|whiskey/, 'whisky', /blended scotch|single malt/i],
    [/จิน|gin/, 'gin', /london dry/i],
    [/รัม|rum/, 'rum', /rum|rhum|agricole|cacha/i, /coconut|malibu|liqueur|flavou?red|spiced|cream/i],
    [/เตกีลา|tequila/, 'tequila', /blanco|reposado/i],
    [/เมซกัล|mezcal/, 'mezcal', /espadin|espadín|mezcal/i],
    [/คอนยัค|cognac/, 'cognac', /vsop|vs\b/i],
    [/บรั่นดี|brandy/, 'cognac', /brandy|cognac/i],
    [/วอดก้า|vodka/, 'vodka', /vodka/i],
    [/กราปปา|grappa/, 'grappa', /grappa/i]
  ];
  for (const [re, cat, sty, excl] of map) {
    if (!re.test(t) && !re.test(typedTh || '')) continue;
    /* a base pour is a normal-strength bottle: an overproof one would put every recipe
       outside the strength band the bartender picked */
    const hit = withMod(cat.indexOf('|') >= 0 ? null : cat, sty, excl)
      || rxPickBottle(cat, /./, false, excl, 50)
      || rxPickBottle(cat, /./, false, excl);
    if (hit) return hit;
  }
  return null;
}
/* liqueurs and bitters now live in the library too: a row names the bottle, not the style */
const RX_BOTTLE_MAP = [
  [/ฟาเลอร์นัม|falernum/i, 'liqueur', /falernum/i],
  [/ลิลเลต์|lillet/i, 'liqueur', /lillet/i],
  [/ครีมเดอคาซิส|ครีมเดอคาสซิส|cassis/i, 'liqueur', /cassis/i],
  [/อามาโร|amaro/i, 'liqueur', /montenegro|amaro/i],
  [/พีชแบรนดี|peach brandy/i, 'liqueur', /peach brandy/i],
  [/คัมปารี|campari/i, 'liqueur', /campari/i],
  [/ชีนาร์|cynar/i, 'liqueur', /cynar/i],
  [/อาเปโรล|อเพอรอล|แอปเปอโรล|aperol/i, 'liqueur', /aperol/i],
  [/เฟอร์เนต|fernet/i, 'liqueur', /fernet/i],
  [/ชาร์ทรูสเหลือง|yellow chartreuse/i, 'liqueur', /chartreuse jaune|yellow/i],
  [/ชาร์ทรูสเขียว|green chartreuse/i, 'liqueur', /chartreuse verte|green/i],
  [/ชาร์ทรูส|chartreuse/i, 'liqueur', /chartreuse/i],
  [/เบเนดิกทีน|b[eé]n[eé]dictine/i, 'liqueur', /b[eé]n[eé]dictine/i],
  [/มาราสคีโน|maraschino/i, 'liqueur', /maraschino/i],
  [/เชอร์รีเฮอริ่ง|cherry heering/i, 'liqueur', /heering/i],
  [/กงโตว์|cointreau/i, 'liqueur', /cointreau/i],
  [/คูราโซ|cura[cç]ao/i, 'liqueur', /cura[cç]ao/i],
  [/แอ็บซินธ์|absinthe/i, 'liqueur', /absinthe/i],
  [/แองกอสตูรา|angostura/i, 'bitters', /angostura aromatic/i],
  [/ออเรนจ์บิทเทอร์ส|orange bitters/i, 'bitters', /orange bitters/i],
  [/เพย์โชด์|เปย์โชด์|peychaud/i, 'bitters', /peychaud/i],
  [/ทริปเปิลเซก|triple sec|กงโตว์|cointreau/i, 'liqueur', /cointreau|triple sec/i],
  [/พุนเตเมส|punt e mes/i, 'vermouth', /punt/i],
  [/ลิลเลต์|lillet/i, 'liqueur', /lillet/i],
  [/วิสกี้พีต|peated islay malt|peated/i, 'whisky', /peat|islay|ardbeg|laphroaig|lagavulin|caol ila|port charlotte|talisker|longrow/i]
];
function rxBottleFor(nameTh) {
  for (const [re, cat, bottleRe] of RX_BOTTLE_MAP) {
    if (!re.test(nameTh || '')) continue;
    const hit = rxPickBottle(cat, bottleRe, false);
    if (hit) return hit;
  }
  return null;
}
/* a vermouth bottle for a wine slot */
function rxVermouthBottle(sweet) {
  return rxPickBottle('vermouth', sweet ? /sweet|rosso|rojo/i : /dry|extra dry|fino/i, false);
}

/* the smoke has to come off his own shelf: pick the peated bottle he actually stocks,
   heaviest first when he asked for smoky. Nothing is invented if the shelf has none. */
const RX_PEAT_RE = /lagavulin|laphroaig|ardbeg|caol\s?ila|bowmore|port\s?charlotte|kilchoman|octomore|ardnahoe|islay|talisker|longrow|peat/i;
function rxPeatedBottles() {
  return rxBar().filter(b => RX_PEAT_RE.test((b.name || '') + ' ' + (b.style || '')));
}
function rxIslayBottle(wantHeavy) {
  const hit = rxPickBottle('whisky', RX_PEAT_RE, wantHeavy);
  if (hit) return hit;
  const any = rxPeatedBottles();
  return any.length ? { name: any[0].name, abv: Number(String(any[0].abv || '43%').replace('%', '')) || 43 } : null;
}
/* bottles he can buy here, for the card that has none in the shelf yet */
const RX_PEAT_EXAMPLES = ['Lagavulin 16', 'Ardbeg 10', 'Laphroaig 10'];

/* ---------------- maths over a spec ---------------- */
function rxParts(r) {
  return r.sp.map((it, i) => {
    const dash = it[4] === 'd';
    return {
      th: it[0], key: it[0], en: rxEnName(it[0]), ml: it[1], abv: it[2] || 0,
      sugar: it[3] || 0, dash: dash,
      /* the fifth slot is a flag ('d' for a dash) or, when it is a number, how acidic
         the ingredient is against lime = 1; without this no sour could ever qualify */
      acid: typeof it[4] === 'number' ? it[4] : 0,
      role: (dash && !/แอ็บซินธ์/.test(it[0])) ? 'bitter'
        : i === 0 ? 'base'
          : /มะนาว|น้ำส้ม|น้ำเกรปฟรุต|น้ำสับปะรด|แครนเบอร์รี|ราสป์เบอร์รี|lime|lemon|juice/i.test(it[0]) ? 'acid'
            : /น้ำเชื่อม|น้ำผึ้ง|เกรนาดีน|เดเมอรารา|อากาเว|syrup|honey|grenadine/i.test(it[0]) ? 'sweet'
              : /โซดา|ขิง|soda|beer/i.test(it[0]) ? 'fizz'
          : /วิสกี้|whisky|scotch|ไรย์|เบอร์เบิน|เมซกัล|เตกีลา|จิน|รัม|cognac|คอนยัค|brandy/i.test(it[0]) ? 'spirit2'
            : /เวอร์มุต|พุนเตเมส|เชอร์รี|พอร์ต|ลิลเลต์/.test(it[0]) ? 'wine' : 'mod'
    };
  });
}
function rxEnName(th) {
  return RX_EN[th] || (typeof enOf === 'function' ? (enOf(th) || th) : th);
}
/* how much water the ice adds, by the way the drink is made: a shaken sour lands at
   25-30% dilution, a stirred drink at about 20%, a built drink a little over 10%. The
   recipe's own number is a floor, so a drink may dilute more, never less. */
const RX_DIL_MODEL = { shake: 1.30, stir: 1.20, build: 1.12 };
function rxDilOf(r) {
  const base = Number(r && r.dil) || 1.15;
  const model = RX_DIL_MODEL[r && r.method] || base;
  return Math.max(base, model);
}
function rxTotals(parts, dil) {
  let sugar = 0, acid = 0, eth = 0, vol = 0;
  parts.forEach(p => {
    if (p.dash) return;
    sugar += p.ml * (p.sugar || 0) / 100;
    acid += p.ml * (p.acid || 0);
    eth += p.ml * (p.abv || 0) / 100;
    vol += p.ml;
  });
  const total = vol * dil;
  return { sugar, acidEq: acid, eth, vol, total, abv: total > 0 ? eth / total * 100 : 0 };
}


/* ---------------- does this recipe pass his rules? ----------------
   one: every part you can taste (nothing under 5 ml except a dash).
   two: one identifiable sweet source carrying most of the sugar.
   three: not sweet-led, and either acid or bitterness to lean on.
   four: nothing on the spec that a bar cannot do on a shift. */
function rxCheck(parts, r) {
  const bad = [];
  parts.forEach(p => { if (!p.dash && p.ml < 5) bad.push('small'); });
  const juiceRe = /น้ำส้ม|น้ำสับปะรด|น้ำเกรปฟรุต|แครนเบอร์รี|เกรปฟรุตโซดา|ขิง|juice|soda|beer/i;
  const sweeters = parts.filter(p => !p.dash && (p.sugar || 0) > 0 && !juiceRe.test((p.key || '') + ' ' + p.th))
    .map(p => ({ p, g: p.ml * (p.sugar || 0) / 100 }))
    .sort((a, b) => b.g - a.g);
  const sugar = sweeters.reduce((a, x) => a + x.g, 0);
  /* a bitter liqueur and a sweet vermouth are meant to share the sugar: half is enough,
     and a drink with real acid in it is balanced by that acid, not by one sweet source */
  const acidNow = parts.reduce((a, p) => a + p.ml * (p.acid || 0), 0);
  if (sweeters.length > 1 && sweeters[0].g / sugar < 0.5 && acidNow < 10) bad.push('sweet');
  const t = rxTotals(parts, rxDilOf(r));
  const per100 = t.total > 0 ? sugar / t.total * 100 : 0;
  if (per100 > 12) bad.push('sweet');
  const bitterMl = parts.filter(p => /คัมปารี|ชีนาร์|อามาโร|เฟอร์เนต|แอ็บซินธ์|campari|cynar|amaro|fernet|absinthe/i.test((p.key || '') + ' ' + p.th)).reduce((a, p) => a + p.ml, 0);
  const dashes = parts.filter(p => p.dash).reduce((a, p) => a + p.ml, 0);
  /* a drink with almost no sugar needs nothing to lean on; a sweeter one does */
  if (per100 >= 4 && !(bitterMl >= 10 || dashes >= 2 || t.acidEq >= 3)) bad.push('flat');
  if (r.method === 'stir' && t.acidEq >= 3) bad.push('method');
  return bad;
}

/* a direction is a promise about the glass: if spicy is picked, the drink has to carry
   something hot or aromatic, or it is not an answer to this build */
const RX_SPICE_RE = /พริก|ขิง|พริกไทย|อบเชย|กานพลู|กระวาน|จันทน์เทศ|โป๊ยกั้ก|chilli|chili|pepper|ginger|clove|cinnamon|cardamom|nutmeg|anise|spice/i;
const RX_FAM_CATS = { gin: ['gin'], rum: ['rum'], whisky: ['whisky'], agave: ['tequila', 'mezcal'], brandy: ['cognac', 'brandy'], vodka: ['vodka'], grappa: ['grappa'] };
function rxSpicyBottle(fam) {
  const cats = RX_FAM_CATS[fam] || [];
  const bar = (S.bar || []).filter(b => cats.indexOf(String(b.cat || '').toLowerCase()) >= 0);
  const hit = bar.filter(b => RX_SPICE_RE.test((b.bot || '') + ' ' + (b.style || '') + ' ' + (b.name || '')));
  return hit[0] || null;
}
function rxSpiceAccent() {
  /* heat has to come off the shelf the app can name: no bottle in the index, no row */
  const b = rxPickBottle('ancho', /ancho reyes/i, false)
    || rxPickBottle('liqueur', /ancho|chili|พริก/i, false);
  return b ? { name: b.name, abv: b.abv, libBottle: true } : null;
}
/* the ingredients the user actually put in the mixer. A library card may only come back when
   every row of it is inside this set: picked ingredients are filters, not hints. */
let RX_SET = null;
let RX_SET_DROPS = 0;
let RX_SODA_PROBE = false;
/* bar staples the app may add on its own: an egg white is not an ingredient the guest picks,
   it is a texture the bar keeps behind the counter */
const RX_STAPLE = /ไข่ขาว|egg white/i;
function rxPartAllowed(p) {
  if (!RX_SET || !RX_SET.length) return true;
  if (RX_STAPLE.test(String((p.th || '') + ' ' + (p.en || '')))) return true;
  const t = normIng((p.th || '') + ' ' + (p.en || ''));
  if (!t) return true;
  return RX_SET.some(a => a && (t.indexOf(a) >= 0 || a.indexOf(t) >= 0));
}
function rxSetFromComps(comps) {
  const out = [];
  (comps || []).forEach(c => {
    if (!c || (c.r === 'base')) return;
    [c.raw, c.th, c.en].forEach(x => { const n = normIng(x || ''); if (n && out.indexOf(n) < 0) out.push(n); });
  });
  return out;
}
/* Fruit means fruit you can pour: juice, puree or a fruit syrup. An orange liqueur, a
   bitter, or a twist of peel is not a fruit drink, and a lime squeeze is the acid, not the
   fruit. The word "ส้ม" alone is not enough: it has to be juice or the fruit itself. */
const RX_REAL_FRUIT = /น้ำส้ม|น้ำสับปะรด|น้ำเกรปฟรุต|น้ำแครนเบอร์รี|น้ำเสาวรส|น้ำราสป์เบอร์รี|น้ำแอปเปิล|น้ำองุ่น|น้ำพีช|น้ำมะม่วง|น้ำลิ้นจี่|น้ำทับทิม|น้ำมะพร้าว|น้ำส้มโอ|เกรนาดีน|สับปะรด|เสาวรส|แครนเบอร์รี|ราสป์เบอร์รี|ส้มโอ|ลิ้นจี่|มะม่วง|พีช(?!ชแนปส์)|กล้วย|ทับทิม|orange juice|pineapple|grapefruit|cranberry|passion ?fruit|raspberry|apple juice|grape juice|peach(?! schnapps)|mango|lychee|banana|grenadine|pomegranate|coconut/i;
function rxHasDirection(r, parts, dir, extra) {
  if (extra && extra.length) {
    const ex = extra.map(c => (c.th || '') + ' ' + (c.raw || '') + ' ' + (c.en || '')).join(' ').toLowerCase();
    /* an ingredient he typed carries its own taste: raspberry is fruity whatever slot it
       landed in, and telling him he typed nothing fruity would be a lie */
    const FRUITY = /ราสป์เบอร์รี|สับปะรด|เสาวรส|ส้ม|เกรปฟรุต|แครนเบอร์รี|องุ่น|แอปเปิล|พีช|เชอร์รี|ทับทิม|กล้วย|มะพร้าว|มะม่วง|ลิ้นจี่|raspberry|pineapple|passion|orange|grapefruit|cranberry|grape|apple|peach|cherry|pomegranate|banana|coconut|mango|lychee/i;
    const SOUR = /มะนาว|เลมอน|ส้ม|เกรปฟรุต|เสาวรส|สับปะรด|lime|lemon|orange|grapefruit|passion|pineapple|yuzu/i;
    const SWEET = /น้ำเชื่อม|น้ำผึ้ง|เกรนาดีน|น้ำตาล|ราสป์เบอร์รี|ทับทิม|syrup|honey|grenadine|sugar|raspberry/i;
    if (dir === 'spicy' && /ขิง|พริก|อบเชย|กานพลู|กระวาน|จันทน์เทศ|โป๊ยกั้ก|ginger|chilli|chili|pepper|clove|cinnamon|cardamom|nutmeg|anise|spice/i.test(ex)) return true;
    if (dir === 'sweet' && (SWEET.test(ex) || extra.some(c => c.r === 'sweet'))) return true;
    if (dir === 'bitter' && extra.some(c => c.r === 'bitter')) return true;
    /* an egg white is texture: it is neither sour nor fruit */
    const wet = extra.filter(c => !/ไข่|egg/i.test((c.th || '') + ' ' + (c.raw || '') + ' ' + (c.en || '')));
    if (dir === 'sour' && (SOUR.test(ex) || wet.some(c => c.r === 'acid' || c.r === 'juice'))) return true;
    if (dir === 'fruity' && (RX_REAL_FRUIT.test(ex) || wet.some(c => c.r === 'juice'))) return true;
    if (dir === 'smoky' && /เมซกัล|mezcal|พีต|peat|smok/i.test(ex)) return true;
  }
  const txt = parts.map(p => (p.key || '') + ' ' + p.th + ' ' + (p.en || '')).join(' ').toLowerCase();
  const t = rxTotals(parts, rxDilOf(r));
  const bitterMl = parts.filter(p => /คัมปารี|ชีนาร์|อามาโร|เฟอร์เนต|แอ็บซินธ์|campari|cynar|amaro|fernet|absinthe|bitter/i.test((p.key || '') + ' ' + p.th)).reduce((a, p) => a + p.ml, 0);
  const dashes = parts.filter(p => p.dash).reduce((a, p) => a + p.ml, 0);
  const per100 = t.sugar / Math.max(1, t.total) * 100;
  switch (dir) {
    case 'spirit': return !!r.sf;
    /* smoke has to be in the glass: the recipe being a mezcal drink does not make a tequila
       version smoky, and a swapped base takes the smoke out with it */
    case 'smoky': {
      if (parts.some(p => p.smoke)) return true;
      const smokeTxt = parts.map(p => (p.key || '') + ' ' + (p.th || '') + ' ' + (p.en || '')).join(' ').toLowerCase();
      if (/เมซกัล|mezcal|พีต|peat|islay|smok|chipotle|มีสกีต|lapsang/.test(smokeTxt)) return true;
      return parts.some(p => {
        const b = (S.bar || []).filter(x => x.name === p.th)[0];
        return !!(b && /mezcal|peated/i.test((b.cat || '') + ' ' + (b.style || '')));
      });
    }
    /* two dashes of bitters flavour a glass, they do not make it bitter: the taste he picked
       has to be in the drink at a level a person can taste (v472) */
    case 'bitter': return bitterMl >= 10;
    /* heat comes from what was put in the glass, not from the botanicals of the base bottle:
       a peppery gin is not a spicy drink on its own */
    case 'spicy': return /ขิง|พริก|อบเชย|กานพลู|กระวาน|จันทน์เทศ|โป๊ยกั้ก|ginger|chilli|chili|pepper|clove|cinnamon|cardamom|nutmeg|anise|spice/i.test(parts.slice(1).map(p => (p.th || '') + ' ' + (p.en || '')).join(' '));
    case 'sour': return t.acidEq >= 3;
    case 'sweet': return per100 >= 6;   /* the card calls below 6 "lightly sweet" */
    /* a squeeze of citrus is not a fruit drink, and neither is an orange liqueur: fruity means
       real fruit in the glass — juice, puree, or a fruit syrup. No fruit, no label. */
    case 'fruity': return RX_REAL_FRUIT.test(txt);
  }
  return true;
}

/* ---------------- search the library for this build ---------------- */
function rxCandidates(fam, spiritKey, dirs, glasses, band, baseTh, baseAbv, extra) {
  const wantSmoke = dirs.indexOf('smoky') >= 0;
  const wantSpirit = dirs.indexOf('spirit') >= 0;
  const wantSour = dirs.indexOf('sour') >= 0 || dirs.indexOf('fruity') >= 0;
  const out = [];
  RX_LIB.forEach(r => {
    if (r.fam !== fam) return;
    const parts = rxParts(r);
    /* judge the recipe with the bottle he actually typed, not the one in the book */
    if (baseTh && baseAbv) parts[0] = Object.assign({}, parts[0], { th: baseTh, abv: baseAbv });
    /* an ingredient he did not put in the mixer is not an ingredient he gets */
    if (parts.some((p, i) => i > 0 && !rxPartAllowed(p))) { RX_SET_DROPS++; return; }
    const t = rxTotals(parts, rxDilOf(r));
    if (wantSpirit && !r.sf) return;
    /* every picked direction at once, not some of them */
    if (dirs.some(d => {
      if (rxHasDirection(r, parts, d, extra)) return false;
      if (d === 'spicy' && rxSpiceAccent()) return false;
      /* the app can add a smoky spirit to any family that has one (a mezcal split base for
         rum, a peated float for whisky); the finished card is checked for the smoke */
      if (d === 'smoky' && RX_SMOKE[fam]) return false;
      return true;
    })) return;
    /* spirit-forward means no juice; a single measured spoon of syrup is still one
       identifiable sweet source, so it is allowed when the drink stays dry */
    if (r.syrup && wantSpirit && (t.sugar / Math.max(1, t.total) * 100) > 8) return;
    if (wantSour && t.acidEq < 4) return;
    if (band.any) { /* no band picked: anything goes */ }
    else if (t.abv < band.lo - 0.6 || t.abv > band.hi + 0.6) return;
    if (wantSmoke && !r.smoke && (!RX_SMOKE[fam] || r.smokeOk === 0)) return;
    if (rxCheck(parts, r).length) return;        /* a recipe that breaks his rules is not an answer */

    let s = 0;
    if (!band.any) s += 0.4;
    else {
      const target = (band.lo + band.hi) / 2;
      s += 3 - Math.abs(t.abv - target) * 0.5;
    }
    if (glasses.length) s += glasses.indexOf(r.glass) >= 0 ? 3 : -1.6;
    if (wantSmoke) s += r.smoke ? 4 : 1.2;
    if (dirs.indexOf('bitter') >= 0) s += (r.tags.indexOf('bitter') >= 0 ? 2.2 : -0.8);
    if (dirs.indexOf('sweet') >= 0) s += (t.sugar >= 5 ? 1.6 : -0.5);
    if (dirs.indexOf('spicy') >= 0) s += (r.tags.indexOf('spicy') >= 0 ? 2.2 : -0.4);
    if (wantSour) s += t.acidEq > 6 ? 1.6 : -1;
    if (r.twoSpirit) return;              /* it needs a bottle the build did not name */
    /* a recipe that already holds what he typed is the better answer: a cognac + triple sec +
       lime build should land on the Sidecar before a Sazerac */
    if ((extra || []).length) {
      const typed = (extra || []).map(c => String(c.th || ''));
      const hits = parts.filter((p, i) => i > 0 && typed.some(n => n && (p.th === n || p.key === n))).length;
      /* how much of the recipe he has already named, not just whether he named anything */
      if (hits) s += (hits / Math.max(1, parts.length - 1)) * 9;
    }
    if (spiritKey && r.spirit === spiritKey) s += 2.6;
    else if (spiritKey) s -= 1.4;                 /* a real swap, and the card says so */
    out.push({ r, s, t, parts });
  });
  return out.sort((a, b) => b.s - a.s);
}

/* three cards that differ in what is in the glass and in how it is served */
function rxSignature(r) {
  const mods = r.sp.slice(1).map(x => x[0]).filter(n => RX_JOB[n] && !/บิทเทอร์ส|แองกอสตูรา|เปย์โชด์/.test(n));
  return mods.sort().join('+') + '|' + (r.spirit || '') + '|' + r.glass + '|' + r.method;
}

function famThOf(fam) { return { gin: 'จิน', rum: 'รัม', whisky: 'วิสกี้', agave: 'เตกีลา/เมซกัล', brandy: 'คอนยัค', vodka: 'วอดก้า', grappa: 'กราปปา' }[fam] || ''; }
function famEnOf(fam) { return { gin: 'gin', rum: 'rum', whisky: 'whisky', agave: 'tequila/mezcal', brandy: 'cognac', vodka: 'vodka', grappa: 'grappa' }[fam] || ''; }

/* ---------------- a name you could print on a menu ---------------- */
const RX_SHORT = [
  [/\bmezcal\b|เมซกัล/i, 'Mezcal', 'เมซกัล'],
  [/\bpeat\w*\b|\bislay\b|พีต/i, 'Peated', 'พีต'],
  [/\bbourbon\b|บอร์เบิน/i, 'Bourbon', 'บอร์เบิน'],
  [/\brye\b|ไรย์/i, 'Rye', 'ไรย์'],
  [/\bwhisk\w*\b|วิสกี้/i, 'Whisky', 'วิสกี้'],
  [/\bgin\b|จิน/i, 'Gin', 'จิน'],
  [/\brum\b|รัม/i, 'Rum', 'รัม'],
  [/\btequila\b|เตกีลา/i, 'Tequila', 'เตกีลา'],
  [/\bcognac\b|คอนยัค/i, 'Cognac', 'คอนยัค'],
  [/\barmagnac\b|อาร์มาญัก/i, 'Armagnac', 'อาร์มาญัก'],
  [/\bcalvados\b|กาลวาโดส/i, 'Calvados', 'กาลวาโดส'],
  [/\bgrappa\b|กราปปา/i, 'Grappa', 'กราปปา'],
  [/\bbrandy\b|บรั่นดี/i, 'Brandy', 'บรั่นดี'],
  [/\bvodka\b|วอดก้า/i, 'Vodka', 'วอดก้า'],
  [/\babsinthe\b|แอ็บซินธ์/i, 'Absinthe', 'แอ็บซินธ์'],
  [/\bsake\b|สาเก/i, 'Sake', 'สาเก'],
  [/\bsoju\b|โซจู/i, 'Soju', 'โซจู'],
  [/\bshochu\b|โชจู/i, 'Shochu', 'โชจู'],
  [/\bpisco\b|ปิสโก/i, 'Pisco', 'ปิสโก'],
  [/\bcachac\w*\b|คาชาซา/i, 'Cachaca', 'Cachaca'],
  [/\bamaro\b|อามาโร/i, 'Amaro', 'อามาโร'],
  [/\bcampari\b|คัมปารี/i, 'Campari', 'คัมปารี'],
  [/\bchartreuse\b|ชาร์ทรูส/i, 'Chartreuse', 'ชาร์ทรูส'],
  [/\bsherry\b|เชอร์รี/i, 'Sherry', 'เชอร์รี'],
  [/\bvermouth\b|เวอร์มุต/i, 'Vermouth', 'เวอร์มุต'],
  [/\bcoffee\b|กาแฟ/i, 'Coffee', 'กาแฟ'],
  [/\bcoconut\b|มะพร้าว/i, 'Coconut', 'มะพร้าว'],
  [/\braspberr\w*\b|ราสป์เบอร์รี/i, 'Raspberry', 'ราสป์เบอร์รี'],
  [/\bginger\b|ขิง/i, 'Ginger', 'ขิง'],
  [/\bchill?i\b|พริก/i, 'Chilli', 'พริก']
];
function rxShortWord(p) {
  const txt = ((p && (p.key || '')) + ' ' + (p && p.th || '') + ' ' + (p && p.en || ''));
  for (let i = 0; i < RX_SHORT.length; i++) if (RX_SHORT[i][0].test(txt)) return { en: RX_SHORT[i][1], th: RX_SHORT[i][2] };
  return null;
}
const RX_BASEW = { gin: ['Gin', 'จิน'], rum: ['Rum', 'รัม'], whisky: ['Whisky', 'วิสกี้'], agave: ['Tequila', 'เตกีลา'], brandy: ['Cognac', 'คอนยัค'], vodka: ['Vodka', 'วอดก้า'], grappa: ['Grappa', 'กราปปา'] };
function rxBaseWord(fam, parts) {
  /* the name he sees on the row decides the word, never the recipe's category key */
  const byCat = parts && parts[0] ? rxWordFromBottle(parts[0].th) : null;
  if (byCat) return byCat;
  const w = parts && parts[0] ? rxShortWord({ th: parts[0].th, en: parts[0].en }) : null;
  if (w) return w;
  const b = RX_BASEW[fam];
  return b ? { en: b[0], th: b[1] } : { en: 'Spirit', th: 'สปิริต' };
}
/* the style the glass actually is, read off what is in it */
function rxStyleWord(parts) {
  const txt = parts.slice(1).map(p => (p.th || '') + ' ' + (p.en || '')).join(' ');
  const citrus = /มะนาว|เลมอน|lime|lemon|เกรปฟรุต|grapefruit|ส้ม|orange|ยูซุ|yuzu|สับปะรด|pineapple|เสาวรส|passion|แครนเบอร์รี|cranberry|มะกรูด|bergamot/i.test(txt);
  const sweet = /น้ำตาล|ไซรัป|น้ำเชื่อม|น้ำผึ้ง|honey|syrup|grenadine|เกรนาดีน|orgeat|ออร์แจ|ไข่ขาว|egg white|ลิ้นจี่|litchi|วานิลลา|vanilla|ช็อกโกแลต|chocolate/i.test(txt);
  const top = /โซดา|soda|โทนิก|tonic|สปาร์กลิง|sparkling|แชมเปญ|champagne|โปรเซกโก|prosecco|จินเจอร์|ginger ale|ginger beer|โคล่า|cola/i.test(txt);
  const vermouth = /เวอร์มุต|vermouth/i.test(txt);
  if (citrus && top) return { en: 'Fizz', th: 'ฟิซซ์' };
  if (citrus) return { en: 'Sour', th: 'เซาว์' };
  if (top) return { en: 'Highball', th: 'ไฮบอล' };
  if (vermouth && parts.length <= 2) return { en: 'Martini', th: 'มาร์ตินี' };
  if (sweet) return { en: 'Old Fashioned', th: 'โอลด์แฟชั่น' };
  return null;
}
/* a menu name: style + base, two to four words, never a bottle name */
function rxMenuName(fam, parts, addedSpirit, dirs, modWord) {
  const base = rxBaseWord(fam, parts);
  const style = rxStyleWord(parts);
  const w = addedSpirit ? rxShortWord(addedSpirit) : null;
  let prefix = null;
  if (addedSpirit) {
    if (w && w.en === 'Peated') prefix = { en: 'Smoked', th: 'สโมคด์' };
    else if (w && w.en === base.en) prefix = { en: 'Double', th: 'ดับเบิล' };
    else if (w) prefix = w;
  } else if ((dirs || []).indexOf('smoky') >= 0 || parts.some(p => p.smoke)) {
    prefix = { en: 'Smoked', th: 'สโมคด์' };
  }
  const en = [], th = [];
  if (style) {
    if (prefix) { en.push(prefix.en); th.push(prefix.th); }
    en.push(base.en); th.push(base.th);
    if (modWord) { en.push(modWord.en); th.push(modWord.th); }
    en.push(style.en); th.push(style.th);
  } else if (w && w.en !== 'Peated' && w.en !== base.en) {
    /* no style word fits: "[base] & [what was added]", short and still a name */
    en.push(base.en, '&', w.en); th.push(base.th, '&', w.th);
  } else {
    if (prefix) { en.push(prefix.en); th.push(prefix.th); }
    en.push(base.en); th.push(base.th);
    if (modWord) { en.push(modWord.en); th.push(modWord.th); }
  }
  return { en: en.join(' '), th: th.join(' ') };
}
/* when the base itself is a different spirit from the one the book names, the classic name
   stops being true: "Mezcal Negroni" with tequila in the glass is "Tequila Negroni" */
function rxBaseRename(r, parts) {
  const ownBase = (r.sp && r.sp[0] && r.sp[0][0]) || '';
  if (!ownBase || !parts[0] || parts[0].th === ownBase) return null;
  const oldW = rxShortWord({ th: ownBase, en: '' });
  const newW = rxBaseWord(r.fam, parts);
  if (!oldW || oldW.en === newW.en) return null;
  let en = String(r.en || ''), th = String(r.th || '');
  /* only when the name itself claims that spirit: a Boulevardier made with another whisky is
     still a Boulevardier, but a Mezcal Negroni with tequila in it is not */
  const claims = new RegExp('\\b' + oldW.en + '\\b', 'i').test(en) || th.indexOf(oldW.th) >= 0;
  if (!claims) return null;
  en = en.replace(new RegExp('\\b' + oldW.en + '\\b', 'i'), '').replace(/\s+/g, ' ').trim();
  th = th.split(oldW.th).join('').trim();
  return { en: (newW.en + ' ' + en).trim(), th: (newW.th + th).trim() };
}
/* What a row asks for decides which bottle may fill it. A recipe that says cognac is poured
   from a cognac; if the index holds none, the row stays empty and the card is not offered.
   Filling it with the nearest brandy is a substitution, and a substitution is not allowed
   (v457). */
const RX_WORD_CAT = [
  [/พีชแบรนดี|peach brandy/i, ['liqueur', 'brandy', 'eau-de-vie'], /peach/i],
  [/คอนยัค|cognac/i, ['cognac'], /cognac/i],
  [/อาร์มักนยัค|armagnac/i, ['armagnac', 'cognac'], /armagnac|cognac/i],
  [/แบรนดี|brandy/i, ['brandy', 'cognac', 'eau-de-vie'], /brandy|cognac|eau-de-vie/i],
  [/ไรย์|^rye$|rye whiskey/i, ['whisky'], /rye/i],
  [/เบอร์เบิน|bourbon/i, ['whisky'], /bourbon/i],
  [/วิสกี้|whisky|whiskey|scotch|สกอตช์/i, ['whisky'], /./i],
  [/รัม|rum/i, ['rum', 'thai-spirits'], /./i],
  [/จิน|gin/i, ['gin'], /./i],
  [/เตกีลา|tequila/i, ['tequila'], /./i],
  [/วอดก้า|vodka/i, ['vodka'], /./i],
  [/สาเก|sake/i, ['sake'], /./i],
  [/โซจู|soju/i, ['soju', 'shochu'], /./i],
  [/กรัปปา|grappa/i, ['grappa'], /./i]
];
function rxWordCats(word) {
  const w = String(word || '');
  if (!w) return null;
  /* "ginger beer" and "จินเจอร์เบียร์" carry the letters of gin and are not gin */
  if (/จินเจอร์|ginger|ขิง/i.test(w)) return null;
  const hit = RX_WORD_CAT.filter(x => x[0].test(w))[0];
  return hit ? { cats: hit[1], re: hit[2] } : null;
}
function rxBottleForWord(word) {
  const spec = rxWordCats(word);
  if (!spec) return { bottle: null, asked: false };
  for (const c0 of spec.cats) {
    const hit = rxPickBottle(c0, spec.re, false);
    if (hit) return { bottle: hit, asked: true };
  }
  return { bottle: null, asked: true };
}
function rxBuildCard(c, build, i, why) {
  const r = c.r;
  const parts = c.parts.map(p => Object.assign({}, p));
  const changes = [];
  let peatMissing = false;
  let smokeSwap = null;

  /* the base the bartender typed, in place of the recipe's own */
  const typed = build.baseTh || '';
  const typedKey = build.spiritKey;
  if (typed && r.spirit && typedKey && r.spirit !== typedKey && parts[0].th !== typed) {
    const old = parts[0].th;
    const abv = build.baseAbv || parts[0].abv;
    changes.push({ th: `เปลี่ยน${old}เป็น${typed} ${abv}%`, en: `${old} becomes ${typed} at ${abv}%` });
    parts[0].th = typed;
    parts[0].en = RX_EN[typed] || typed;
    parts[0].abv = abv;
  } else if (typed) {
    parts[0].th = typed;
    parts[0].key = typed;
    parts[0].en = RX_EN[typed] || (/[\u0E00-\u0E7F]/.test(typed) ? parts[0].en : typed);
    if (build.baseAbv) parts[0].abv = build.baseAbv;
  }

  /* the base row's strength is the bottle's own, even when he typed the name himself */
  if (!build.bottle) {
    const b0 = (S.bar || []).filter(x => x.name === parts[0].th)[0];
    if (b0 && b0.abv) parts[0].abv = Number(String(b0.abv).replace('%', '')) || parts[0].abv;
  }
  /* the base row names the bottle he would pick up, not a spirit category */
  if (build.bottle && build.bottle.name) {
    const bn = build.bottle.name;
    parts[0].en = bn;
    parts[0].th = bn;
    /* the recipe's own category must not linger on the row: a tequila pour keeps the word
       "mezcal" otherwise, and the card then claims smoke it does not have */
    parts[0].key = bn;
    if (build.bottle.abv) parts[0].abv = Number(build.bottle.abv) || parts[0].abv;
    parts[0].libBottle = true;
  }
  /* every other row names a bottle from the same library, when the library holds one */
  parts.forEach((p, i) => {
    if (i === 0) return;
    if (p.smoke) {
      const sb = r.fam === 'agave'
        ? rxPickBottle('mezcal', /mezcal|espad[ií]n|tobala|tobalá/i, false)
        : (rxPickBottle('whisky', /islay|ardbeg|laphroaig|lagavulin|caol ila|port charlotte|peated/i, false) || rxIslayBottle(true));
      if (sb) { p.th = sb.name; p.en = sb.name; p.abv = Number(sb.abv) || p.abv; p.libBottle = true; }
      return;
    }
    if (/เวอร์มุตหวาน|เวอร์มุตแห้ง/.test(p.th)) {
      const v = rxVermouthBottle(/หวาน/.test(p.th));
      if (v) { p.th = v.name; p.en = v.name; p.abv = Number(v.abv) || p.abv; p.libBottle = true; }
      return;
    }
    if (/^เมซกัล$|^mezcal$/i.test(p.key || p.th)) {
      const baseNm = String(parts[0].th || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const mz = rxPickBottle('mezcal', /mezcal|espad[ií]n|tobala|tobalá/i, false, new RegExp(baseNm, 'i'));
      if (mz) { p.th = mz.name; p.en = mz.name; p.abv = Number(mz.abv) || p.abv; p.libBottle = true; }
      return;
    }
    /* a row that names a kind of spirit (aged rum, white rum) is a real bottle on the shelf:
       resolve it the same way a typed spirit word is resolved */
    /* a row that names a kind with a modifier ("aged rum", "white rum") is answered by that
       shelf first: the plain word map would pour any rum at all */
    const modWord = /บ่ม|ขาว|aged|white/i.test(p.key || p.th);
    let b = (modWord ? rxBottleForCategoryWord(p.key || p.th) : null)
      || rxBottleFor(p.key || p.th) || rxBottleForCategoryWord(p.key || p.th);
    /* the row's own word decides which kind may fill it: a cognac row is poured from a cognac.
       When the nearest match belongs to another category, the row is empty and the card is not
       offered - a peach brandy is not a cognac (v457) */
    const spec = rxWordCats(p.key || p.th);
    if (spec && (!b || spec.cats.indexOf(b.cat) < 0)) {
      b = null;
      for (const c0 of spec.cats) { const hit = rxPickBottle(c0, spec.re, false); if (hit) { b = hit; break; } }
      if (!b) { p.unresolved = true; return; }
    }
    if (b) { p.th = b.name; p.en = b.name; p.abv = Number(b.abv) || p.abv; p.libBottle = true; }
    else if (p.role === 'sweet' && !/น้ำเชื่อม|น้ำผึ้ง|syrup|honey/i.test(p.th)) { p.th = 'น้ำเชื่อม' + p.th + ' (ทำเอง)'; p.libBottle = true; }
    else if (/น้ำเชื่อม|syrup/i.test(p.th)) { p.th = p.th + ' (ทำเอง)'; p.libBottle = true; }
  });

  /* no row may be a category and no ingredient may be swapped: every alcohol row is the
     bottle the recipe itself names. If the index cannot name it, the card is not offered at
     all - a White Lady with Campari in place of the triple sec is not a White Lady. */
  for (let i = 1; i < parts.length; i++) {
    const p = parts[i];
    if (p.libBottle || p.typed || p.smoke) continue;
    if (p.role === 'sweet' || p.role === 'acid' || p.role === 'egg' || !(p.abv > 0)) continue;
    p.unresolved = true;                 /* an alcohol row the index cannot name */
  }

  /* everything he typed has to be in the glass: it replaces the recipe's own part of the
     same kind, or it is added at a measured amount, and the card says which */
  const swapped = [];
  let acidNeed = null;
  (build.extra || []).forEach(c => {
    if (!c || !c.th) return;
    const eggy = /ไข่ขาว|ไข่แดง|egg white|egg yolk/i.test((c.th || '') + ' ' + (c.raw || '') + ' ' + (c.en || ''));
    const role = eggy ? 'egg' : c.r === 'sweet' ? 'sweet' : c.r === 'acid' || c.r === 'juice' ? 'acid' : c.r === 'bitter' ? 'bitter' : 'mod';
    /* one typed ingredient takes one part: the next one of the same kind is added,
       never stacked on top of the first, or two of his ingredients would collapse into one */
    /* a dash is not a slot: bitters keep their dash and a typed ingredient is added, never
       shrunk into one millilitre */
    const same = parts.filter((p, i) => i > 0 && !p.smoke && !p.dash && swapped.indexOf(p) < 0 && (p.role === role || (role === 'acid' && p.role === 'wine')));
    const ml = eggy ? 20 : role === 'acid' ? 15 : role === 'bitter' ? 2 : 10;
    if (same.length) {
      const t = same[0];
      /* the juice is never substituted: if the book says lemon and the acid slot holds lime,
         the card is not offered and the screen asks for the lemon */
      if (role === 'acid' && /มะนาว|เลมอน|lime|lemon/i.test(String(t.th) + ' ' + String(t.en || ''))
        && !new RegExp(String(t.th).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '|' + String(t.en || t.th).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(String(c.th) + ' ' + String(c.raw || ''))) {
        acidNeed = { need: t.th, needEn: t.en || t.th, has: c.th };
        return;
      }
      /* nothing changed when he typed what the recipe already uses: no line about it */
      const sameThing = String(c.th) === String(t.th) || String(c.th) === String(t.key || '');
      if (!sameThing) changes.push({
        th: `ใช้ ${c.th} ${t.ml} มล. แทน ${t.th} ตามที่พิมพ์`,
        en: `${c.en || c.th} ${t.ml} ml goes in where the ${t.en} was, because you asked for it`
      });
      t.th = c.th; t.en = c.en || c.th; t.key = c.th; t.typed = true;
      t.abv = eggy ? 0 : (c.abv || 0); t.sugar = eggy ? 0 : (c.sugar || 0); t.acid = eggy ? 0 : (c.acid || 0); t.libBottle = true;
      swapped.push(t);
    } else {
      const added = { th: c.th, en: c.en || c.th, key: c.th, ml: ml, abv: eggy ? 0 : (c.abv || 0), sugar: eggy ? 0 : (c.sugar || 0), acid: eggy ? 0 : (c.acid || 0), role: role, libBottle: true, typed: true };
      parts.push(added);
      swapped.push(added);
      changes.push({
        dup: c.r === 'spirit',
        th: `เพิ่ม ${c.th} ${ml} มล. ตามที่พิมพ์`,
        en: `${c.en || c.th} ${ml} ml is added because you asked for it`
      });
    }
  });
  if (acidNeed) { S.invAcidNeed = acidNeed; return null; }

  /* smoke: a whisky drink gets peated malt in place of part of its base, never mezcal */
  if (build.dirs.indexOf('smoky') >= 0 && !r.smoke) {
    const sm = Object.assign({}, RX_SMOKE[r.fam]);
    sm.key = sm.th;                       /* the job follows the ingredient, not the bottle */
    /* the bottle in the row has to be the spirit the card says it is: peated malt means a
       real peated bottle, mezcal means a real mezcal, never a name the row contradicts */
    const wantPeat = /peat/i.test(sm.en || '');
    let noSmokeBottle = false;
    /* the base may already be the smoky thing: a mezcal base needs no second mezcal, and a
       peated whisky base needs no second peat. One bottle may never fill two rows. */
    const baseName0 = (build.bottle && build.bottle.name) || parts[0].th;
    const baseCat0 = (build.bottle && build.bottle.cat) || rxCatOfBottle(baseName0);
    /* a recipe that already carries a peated bottle needs no second peat */
    const recipeHasPeat = parts.slice(1).some(p => RX_PEAT_RE.test((p.th || '') + ' ' + (p.en || '')) || p.smoke);
    const baseAlreadySmoky = recipeHasPeat || (baseCat0 === 'mezcal') || RX_PEAT_RE.test(baseName0);
    const already = parts.map(p => String(p.th || '')).filter(Boolean);
    const baseExcl = new RegExp(already.map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') || '\u0000', 'i');
    if (baseAlreadySmoky && !wantPeat) {
      sm.th = '';                       /* the glass is already smoky: no second row */
    } else if (wantPeat && RX_PEAT_RE.test(baseName0)) {
      sm.th = '';
    } else if (wantPeat) {
      const islay = rxPickBottle('whisky', RX_PEAT_RE, true, baseExcl) || rxIslayBottle(true);
      if (islay && !baseExcl.test(islay.name)) { sm.th = islay.name; sm.en = islay.name; sm.abv = islay.abv; }
      else { sm.th = ''; }
    } else {
      const mz = rxPickBottle('mezcal', /mezcal|espad[ií]n|tobala|tobalá/i, false, baseExcl);
      if (mz && !baseExcl.test(mz.name)) { sm.th = mz.name; sm.en = mz.name; sm.abv = mz.abv; }
      else { sm.th = ''; }
    }
    if (sm.th) {
      const take = Math.min(sm.ml, Math.max(8, Math.round(parts[0].ml * 0.2)));
      parts[0].ml -= take;
      parts.splice(1, 0, { th: sm.th, en: sm.en, key: sm.key, ml: take, abv: sm.abv, sugar: 0, acid: 0, role: 'spirit2', smoke: true, libBottle: !noSmokeBottle });
      if (noSmokeBottle) peatMissing = true;
      smokeSwap = { ml: take, th: sm.th };
      changes.push({
        dup: true,
        th: `แบ่ง ${typed || parts[0].th} ${take} มล. ออก แล้วใช้ ${sm.th} แทน เพื่อให้ได้ควันโดยไม่พากลิ่นอื่นเข้ามาทั้งแก้ว`,
        en: `${take} ml of the base is swapped for ${sm.en}, so the smoke arrives without dragging another spirit through the whole glass`
      });
    }
  }

  /* spicy: the heat has to be in the glass, from a bottle, and the card says which */
  if (build.dirs.indexOf('spicy') >= 0 && !rxHasDirection({ fam: r.fam, sf: r.sf, dil: r.dil }, parts, 'spicy', [])) {
    /* heat has to be an ingredient in the glass. Swapping the base for a bottle whose
       botanicals read peppery is not heat, and saying so on the card was a false claim. */
    {
      const ac = rxSpiceAccent();
      const ml = 10;
      if (!ac) { /* nothing on the shelf carries heat: no invented row, no heat */ }
      else parts.splice(1, 0, { th: ac.name, en: ac.name, key: ac.name, ml: ml, abv: Number(String(ac.abv).replace('%', '')) || 0, sugar: 12, acid: 0, role: 'mod', libBottle: !!ac.libBottle, typed: true });
      if (ac) changes.push({
        th: `เพิ่ม ${ac.name} ${ml} มล. ให้เผ็ดจริง`,
        en: `${ac.name} ${ml} ml goes in for real heat`
      });
    }
  }

  /* last pass: no row may carry a category where a bottle exists on his shelf */
  const bar = S.bar || [];
  parts.forEach(p => {
    if (p.libBottle) return;
    const txt = (p.key || '') + ' ' + p.th + ' ' + (p.en || '');
    let b = null;
    if (/พีต|peat|islay|smoke/i.test(txt)) {
      /* the row has to be a bottle that actually carries peat: a red-label blend is not smoke */
      const cand = bar.filter(x => RX_PEAT_RE.test((x.name || '') + ' ' + (x.style || '')));
      cand.sort((a, b2) => (/heavily|ardbeg|laphroaig|lagavulin|caol ila|port charlotte/i.test(JSON.stringify(b2)) ? 1 : 0) - (/heavily|ardbeg|laphroaig|lagavulin|caol ila|port charlotte/i.test(JSON.stringify(a)) ? 1 : 0));
      b = cand[0] || null;
    } else if (/เมซกัล|mezcal/i.test(txt)) {
      b = bar.filter(x => /mezcal|espad[ií]n|tobala|tobalá/i.test((x.style || '') + ' ' + (x.name || '')))[0] || null;
    } else {
      b = rxBottleFor(p.key || p.th);
    }
    if (b) { p.th = b.name; p.en = b.name; p.abv = Number(String(b.abv || '').replace('%', '')) || p.abv; p.libBottle = true; return; }
    if (/น้ำเชื่อม|syrup|เดเมอรารา|demerara|น้ำผึ้ง|honey|น้ำตาล|sugar/i.test(txt)) {
      p.th = /ทำเอง/.test(p.th) ? p.th : p.th + ' (ทำเอง)';
      p.en = /made at home/i.test(p.en || '') ? p.en : (p.en || p.th) + ' (made at home)';
      p.libBottle = true;
    }
  });

  /* strength: nudge the base pour, never more than a fifth, and say so */
  const band = build.band;
  if (!band.any) {
    const target = (band.lo + band.hi) / 2;
    const before = rxTotals(parts, rxDilOf(r)).abv;
    if (before < band.lo) {
      const basePart = parts.filter(p => p.role === 'base')[0];
      const others = parts.filter(p => p !== basePart && !p.dash);
      const fixedMl = others.reduce((a, p) => a + p.ml, 0);
      const fixedEth = others.reduce((a, p) => a + p.ml * p.abv / 100, 0);
      const t = target / 100;
      const den = basePart.abv / 100 - t * r.dil;
      if (den > 0.02) {
        const need = (t * r.dil * fixedMl - fixedEth) / den;
        const lo = Math.round(basePart.ml * 0.8), hi = Math.round(basePart.ml * 1.2);
        const ml = Math.max(lo, Math.min(hi, Math.round(need)));
        if (Math.abs(ml - basePart.ml) >= 2) {
          const was = basePart.ml;
          changes.push({
            th: `ปรับ${basePart.th}จาก ${was} เป็น ${ml} มล. ให้ดีกรีลงช่วงที่เลือก`,
            en: `${basePart.th} goes from ${was} to ${ml} ml so the strength lands in the band you picked`
          });
          basePart.ml = ml;
        }
      }
    }
  }

  /* the glass the bartender asked for, when the drink can carry it */
  let glass = r.glass;
  if (build.glasses.length && build.glasses.indexOf(r.glass) < 0) {
    const asked = build.glasses[0];
    glass = asked;
    changes.push({
      th: `เปลี่ยนแก้วจาก${glassTH(r.glass) || r.glass}เป็น${glassTH(asked) || asked}ตามที่เลือก`,
      en: `served in a ${asked.toLowerCase()} rather than the ${r.glass.toLowerCase()} the recipe uses`
    });
  }

  /* a fermented chilli is not a fresh one: it brings salt and a little sourness, and the card
     says so rather than letting the numbers move quietly */
  const ferm = parts.filter(p => /พริกหมัก|fermented chill?i/i.test((p.th || '') + ' ' + (p.en || '')))[0];
  if (ferm) changes.push({
    th: `${ferm.th} ${ferm.ml} มล. ให้ความเค็มและความเปรี้ยวจากการหมัก ซึ่งพริกสดไม่มี`,
    en: `${ferm.ml} ml of fermented chilli brings the salt and sourness of the ferment, which a fresh chilli does not have`
  });

  /* one bottle, one row: a typed ingredient that is already in the glass tops up that row
     instead of opening a second one with the same name */
  for (let i = parts.length - 1; i > 0; i--) {
    const a = parts[i];
    if (!a.typed) continue;              /* only what he typed folds into an existing row */
    const key = x => String(rxEnName(x.th || '') || x.th || '').toLowerCase().replace(/[^a-z0-9ก-๙]/g, '');
    const j = parts.findIndex((p, k) => k < i && p.th && a.th && key(p) === key(a));
    if (j < 0) continue;
    parts[j].ml = Math.round(((parts[j].ml || 0) + (a.ml || 0)) * 10) / 10;
    parts.splice(i, 1);
  }

  /* a row the index still cannot name kills the card, checked after every pass that can
     resolve a bottle */
  if (parts.some(p => p.unresolved && !p.libBottle)) {
    if (why) { why.reason = 'bottle'; const u = parts.filter(p => p.unresolved && !p.libBottle)[0]; why.missing = (u && (u.th || u.en)) || ''; }
    return null;
  }
  /* one base and one secondary spirit, no third */
  if (parts.filter(p => p.role === 'base' || p.role === 'spirit2').length > 2) { if (why) why.reason = 'spirits'; return null; }
  /* every direction he picked has to hold on the finished glass, judged by the app's own
     rule for that direction - a tequila Negroni is not smoky just because the book used mezcal */
  const dirsPicked = (build.dirs || []);
  if (dirsPicked.some(d => !rxHasDirection({ fam: r.fam, sf: r.sf, dil: r.dil }, parts, d, build.extra || []))) {
    if (why) why.reason = 'dirs';
    return null;
  }

  const t = rxTotals(parts, rxDilOf(r));
  /* the band the bartender picked is a filter, not a suggestion: a card that lands outside
     it is not offered */
  if (!build.band.any && (t.abv < build.band.lo - 0.3 || t.abv > build.band.hi + 0.3)) {
    if (why) { why.reason = 'band'; why.abv = t.abv; }
    return null;
  }
  const d = {
    rxId: r.id, rxName: r.en, rxNameTh: r.th, styleKey: 'rx', sf: !!r.sf,
    name: r.en, nameTh: r.th, baseName: parts[0].th, baseAbv: parts[0].abv, base: build.bottle || null,
    parts, glass, dil: r.dil, index: i, method: null, garnish: null, steps: null,
    why: null, jobs: null, notes: null, adapted: null, tasteLine: null
  };
  d.bal = { sugar: t.sugar, acidEq: t.acidEq, eth: t.eth, vol: t.vol, total: t.total, abv: t.abv };

  /* a drink's name must not lie: a second spirit in the glass is a different drink, and a
     classic name on it would be a false claim. Only proportions or a single swapped
     ingredient keep the name, and then it carries (ปรับ). */
  const addedSpirit = parts.filter(p => p.role === 'spirit2' && (p.ml || 0) >= 8)[0]
    || (build.extra || []).map(c => parts.filter(p => p.typed && p.th === c.th && c.r === 'spirit')[0]).filter(Boolean)[0]
    || null;
  const famTh2 = famThOf(r.fam), famEn2 = famEnOf(r.fam);
  if (addedSpirit) {
    /* a menu name, not a row of bottles: style + base, two to four words */
    const nm = rxMenuName(r.fam, parts, addedSpirit, build.dirs, null);
    d.nameTh = nm.th;
    d.name = nm.en;
    d.renamed = true;
    d.nameBits = { added: addedSpirit, fam: r.fam };
  } else if (rxBaseRename(r, parts)) {
    const nm = rxBaseRename(r, parts);
    d.nameTh = nm.th; d.name = nm.en; d.renamed = true;
  } else if (changes.length) {
    d.nameTh = `${r.th} (ปรับ)`;
    d.name = `${r.en} (adjusted)`;
    d.tweaked = true;
  }

  /* the source string sometimes opens by naming the drink again: strip that, so the line
     reads "Adapted from the Smoky Martini (a modern Martini variant...)" and not the same
     words twice */
  const cleanSrc = (txt, name) => {
    let t = String(txt || '').trim();
    const n = String(name || '');
    const re = new RegExp('^(the\\s+)?' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*[,:–—-]\\s*', 'i');
    t = t.replace(re, '');
    return t.trim();
  };
  const srcTh = cleanSrc(r.src[0], r.th), srcEn = cleanSrc(r.src[1], r.en);
  /* one sentence, one story: when a second spirit is why the drink changed, the swap and the
     rename are the same act, so they are told once */
  const whyRenamed = addedSpirit
    ? {
      th: ` · ${smokeSwap ? `แบ่ง ${parts[0].th} ${smokeSwap.ml} มล. ออกและเติม ${addedSpirit.th} ${smokeSwap.ml} มล. เป็นสปิริตที่สอง` : `เติม ${addedSpirit.th} ${addedSpirit.ml} มล. เป็นสปิริตที่สอง`} แก้วนี้จึงไม่ใช่${r.th} อีกแล้ว ชื่อจึงตั้งจากสไตล์และฐาน`,
      en: ` · ${smokeSwap ? `${smokeSwap.ml} ml of the base is swapped for ${addedSpirit.en || addedSpirit.th}` : `${addedSpirit.ml} ml of ${addedSpirit.en || addedSpirit.th} goes in`} as a second spirit, so this is no longer a ${r.en}; the name comes from the style and the base`
    }
    : null;
  if (whyRenamed) {
    /* drop the change lines this sentence already covers */
    for (let k = changes.length - 1; k >= 0; k--) if (changes[k].dup) changes.splice(k, 1);
  }
  /* no citable source means no source claim: the line keeps only what was changed */
  /* the line about the source is computed from a real comparison of the finished rows with
     the recipe's own rows, every time. A ready-made "nothing changed" may only appear when
     every row matches the book: name and millilitres. */
  const book = rxParts(r);
  const rowDiff = [];
  const n = Math.max(parts.length, book.length);
  for (let k = 0; k < n; k++) {
    const a = parts[k], b = book[k];
    if (!a || !b) { rowDiff.push({ th: (a || b).th, from: b ? b.th : '—', to: a ? a.th : '—' }); continue; }
    if (String(a.th) !== String(b.th)) rowDiff.push({ th: a.th, from: b.th, to: a.th });
    else if (Math.abs((a.ml || 0) - (b.ml || 0)) >= 0.6) rowDiff.push({ th: a.th, from: `${b.ml} ml`, to: `${a.ml} ml` });
  }
  if (rowDiff.length && !changes.length && !whyRenamed) {
    rowDiff.slice(0, 3).forEach(x => changes.push({
      th: `${x.from} เป็น ${x.to}`,
      en: `${x.from} becomes ${x.to}`
    }));
  }
  const unchanged = rowDiff.length === 0 && !changes.length;
  const adTh = changes.length ? changes.map(x => x.th).join(' · ') : (whyRenamed ? whyRenamed.th : '');
  const adEn = changes.length ? changes.map(x => x.en).join(' · ') : (whyRenamed ? whyRenamed.en : '');
  d.adapted = srcEn
    ? {
      th: `ดัดแปลงจาก ${r.en}` + ` (${srcEn})` + (changes.length ? ' · ' + changes.map(x => x.th).join(' · ') : (whyRenamed || d.renamed || !unchanged ? '' : ' · ใช้สูตรเดิมไม่เปลี่ยนอะไร')) + (whyRenamed ? whyRenamed.th : ''),
      en: `Adapted from the ${r.en}` + ` (${srcEn})` + (changes.length ? ' · ' + changes.map(x => x.en).join(' · ') : (whyRenamed || d.renamed || !unchanged ? '' : ' · straight from the book, nothing changed')) + (whyRenamed ? whyRenamed.en : '')
    }
    : (adTh || adEn ? { th: adTh.replace(/^ · /, ''), en: adEn.replace(/^ · /, '') } : null);
  d.method = bothLangs(() => rxMethod(d, r.method));
  d.steps = rxSteps(d, r.method);
  d.garnish = { th: r.gar[0], en: r.gar[1] };
  d.jobs = {
    th: parts.map(p => `${p.th} ${p.dash ? p.ml + ' แดช' : p.ml + ' มล.'} — ${(RX_JOB[p.key || p.th] || ['', ''])[0] || 'ให้กลิ่นและเนื้อกับแก้ว'}`),
    en: parts.map(p => `${p.en} ${p.dash ? p.ml + ' dash' : p.ml + ' ml'} — ${(RX_JOB[p.key || p.th] || ['', ''])[1] || 'flavour and body'}`)
  };
  d.tasteLine = rxTaste(parts, r);
  d.styleLabel = (r.fam === 'whisky' ? 'วิสกี้' : r.fam === 'gin' ? 'จิน' : r.fam === 'rum' ? 'รัม' : r.fam === 'agave' ? 'อากาเว' : r.fam === 'brandy' ? 'บรั่นดี' : r.fam === 'grappa' ? 'กราปปา' : 'วอดก้า') + ' · ' + (r.method === 'stir' ? 'คน' : r.method === 'shake' ? 'เขย่า' : 'เท');
  d.styleLabelEn = (r.fam.charAt(0).toUpperCase() + r.fam.slice(1)) + ' · ' + (r.method === 'stir' ? 'stirred' : r.method === 'shake' ? 'shaken' : 'built');
  d.why = bothLangs(() => rxWhy(d, r, parts));
  d.need = {
    th: parts.slice(1).map(p => p.th).join(' · '),
    en: parts.slice(1).map(p => p.en).join(' · ')
  };
  d.notes = { th: [], en: [] };
  /* the library covers spirits and vermouth, not liqueurs and bitters: say so instead of
     pretending the row is a bottle he can pick up */
  /* only a liqueur or a bitters belongs in this note: a syrup, a juice or a ginger beer is
     not a missing category, and saying so would be a false claim */
  const notALiqueur = /ออร์เจียต|orgeat|ไซรัป|syrup|น้ำเชื่อม|grenadine|เกรนาดีน|น้ำผึ้ง|honey|มะนาว|เลมอน|lime|lemon|เกรปฟรุต|grapefruit|ส้ม|orange|โซดา|soda|โทนิก|tonic|ขิง|ginger|น้ำเปล่า|water|เวอร์มุต|vermouth/i;
  const missing = parts.filter((p, i) => i > 0 && !p.smoke && !p.libBottle
    && !notALiqueur.test((p.th || '') + ' ' + (p.en || ''))
    && (p.role === 'bitter' || p.role === 'mod' || /ลิเคียว|เหล้าหวาน|บิทเทอร์|bitter|liqueur|amaro|อามาโร|คัมปารี|campari|ชาร์ทรูส|chartreuse|แอ็บซินธ์|absinthe|คูราโซ|cura/i.test((p.th || '') + ' ' + (p.en || ''))))
    .map(p => p.en || p.th);
  if (!build.bottle && parts[0].th) {
    d.notes.th.push(`คลังยังไม่มีขวด${parts[0].th} — แถวฐานจึงเป็นชื่อหมวด ไม่ใช่ขวดที่หยิบได้`);
    d.notes.en.push(`The library holds no ${parts[0].en || parts[0].th} bottle yet, so the base row is a category, not a bottle you can pick up`);
  }
  if (missing.length) {
    const uniq = missing.filter((x, i, a) => a.indexOf(x) === i);
    d.notes.th.push(`คลังในแอปยังไม่มีหมวดลิเคียวและบิทเทอร์: ${uniq.join(' · ')} — สูตรนี้ต้องมีของพวกนี้ที่บาร์`);
    d.notes.en.push(`The app's library has no liqueur or bitters category yet: ${uniq.join(' · ')} — the bar still needs them for this recipe`);
  }
  /* one bottle fills one row, whatever role it was given: a sake poured as the base and again
     as a 10 ml "flavour" is the same bottle twice, so the amounts are folded together (v452) */
  try {
    const bkey = nm => {
      const q = String(nm || '');
      /* exact bottle only: the category fallback hands the same bottle to orange bitters and
         to aromatic bitters, and folding two different bottles together is worse than a repeat */
      const bb = (typeof rxBottleFor === 'function') ? rxBottleFor(q) : null;
      return bb && bb.name ? bb.name : '';
    };
    /* narrow on purpose: only a row that is the SAME bottle as the base is folded into it.
       Folding any two rows that resolve alike once swallowed an orange bitters row and left
       the card without an ingredient the recipe names. */
    const baseBottle = (typeof rxBottleFor === 'function' && parts[0]) ? rxBottleFor(String(parts[0].th || '')) : null;
    const baseKey = baseBottle && baseBottle.name ? baseBottle.name : '';
    const merged = [];
    (d.parts || []).forEach((p, i) => {
      if (i > 0 && baseKey) {
        const bb = (typeof rxBottleFor === 'function') ? (rxBottleFor(String(p.th || '')) || rxBottleForCategoryWord(String(p.th || ''))) : null;
        const sameKind = bb && baseBottle && bb.name === baseKey;
        /* a category word that names the base's own kind ("สาเก" for a Dassai base) is the same
           bottle again; a liqueur or a bitters is never folded into a spirit */
        const sameCat = bb && baseBottle && bb.cat && baseBottle.cat && bb.cat === baseBottle.cat
          && ['liqueur', 'bitters', 'vermouth'].indexOf(bb.cat) < 0;
        if (sameKind || sameCat) {
          const first = merged[0];
          if (first) { first.ml = Math.round((first.ml + p.ml) * 10) / 10; return; }
        }
      }
      merged.push(p);
    });
    if (merged.length !== (d.parts || []).length) {
      d.parts = merged;
      const tt = rxTotals(merged, rxDilOf(r));
      d.bal = { sugar: tt.sugar, acidEq: tt.acid, eth: tt.eth, vol: tt.vol, total: tt.total, abv: tt.abv };
    }
  } catch (e) { }
  if (peatMissing) {
    d.notes.th.push(`ยังไม่มีวิสกี้พีตในคลังของคุณ — สูตรนี้ต้องมี 1 ขวด ตัวอย่างที่หาได้ในไทย: ${RX_PEAT_EXAMPLES.join(' · ')}`);
    d.notes.en.push(`No peated whisky on your shelf yet: this one needs one bottle. Examples you can buy here: ${RX_PEAT_EXAMPLES.join(' · ')}`);
    d.need.th = d.need.th.replace('วิสกี้พีตจาก Islay', 'วิสกี้พีตจาก Islay (ยังไม่มีในคลัง)');
    d.need.en = d.need.en.replace('peated Islay malt', 'peated Islay malt (not on the shelf yet)');
  }
  return d;
}

function rxMethod(d, method) {
  if (method === 'shake') return g2('เขย่าแรงกับน้ำแข็ง 12 วินาที กรองสองชั้นลงแก้วที่แช่เย็น', 'Shake hard with ice for 12 s, then double strain into a chilled glass');
  if (method === 'build') return g2('เติมน้ำแข็งเต็มแก้ว ตวงของเหลวเทลงไป คนเบา ๆ 1 ครั้ง', 'Fill the glass with ice, pour the measured liquids in and stir once');
  if (d.glass === 'Rocks') return g2('คนกับน้ำแข็ง 20 วินาที กรองลงแก้วที่มีน้ำแข็งก้อนใหญ่', 'Stir with ice for 20 s, then strain over one large cube');
  return g2('คนกับน้ำแข็ง 20 วินาที กรองลงแก้วที่แช่เย็น', 'Stir with ice for 20 s, strain into a chilled glass');
}
function rxSteps(d, method) {
  if (method === 'shake') return {
    th: ['แช่แก้วให้เย็น', 'ตวงทุกอย่างลงเชคเกอร์ตามลำดับ', 'เติมน้ำแข็งให้เต็ม 3/4', 'เขย่าแรง 12 วินาที', 'กรองสองชั้นลงแก้ว', 'ตกแต่งแล้วเสิร์ฟทันที'],
    en: ['Chill the glass', 'Measure everything into the shaker in order', 'Fill the shaker three quarters with ice', 'Shake hard for 12 s', 'Double strain into the glass', 'Garnish and serve at once']
  };
  if (method === 'build') return {
    th: ['เติมน้ำแข็งเต็มแก้ว', 'ตวงของเหลวเทลงไป', 'คนเบา ๆ 1 ครั้ง', 'ตกแต่งแล้วเสิร์ฟ'],
    en: ['Fill the glass with ice', 'Pour in the measured liquids', 'Stir once', 'Garnish and serve']
  };
  const overRock = d.glass === 'Rocks';
  return {
    th: ['แช่แก้วให้เย็น', 'ตวงทุกอย่างลงแก้วผสมตามลำดับ', 'เติมน้ำแข็ง คน 20 วินาที', overRock ? 'กรองลงแก้วที่มีน้ำแข็งก้อนใหญ่' : 'กรองลงแก้วที่แช่เย็น', 'ตกแต่ง'],
    en: ['Chill the glass', 'Measure everything into a mixing glass in order', 'Add ice and stir for 20 s', overRock ? 'Strain over one large cube' : 'Strain into the chilled glass', 'Garnish']
  };
}
/* one sentence about the glass, built from what the two loudest parts do */
function rxTaste(parts, r) {
  const loud = parts.filter(p => !p.dash && p.role !== 'base').sort((a, b) => b.ml - a.ml).slice(0, 2);
  const base = parts[0];
  const pick = (p, i) => (RX_JOB[p.key || p.th] || ['', ''])[i] || '';
  return {
    th: `${base.th} เป็นแกน · ` + loud.map(p => `${p.th} — ${pick(p, 0)}`).join(' · '),
    en: `${base.en} is the spine · ` + loud.map(p => `${p.en} — ${pick(p, 1)}`).join(' · ')
  };
}
function rxWhy(d, r, parts) {
  const t = d.bal;
  const out = [];
  if (t.acidEq >= 3) {
    const rr = t.sugar / t.acidEq;
    out.push(g2(`น้ำตาล ${t.sugar.toFixed(0)} กรัม ต่อกรดระดับมะนาว ${t.acidEq.toFixed(0)} มล. = ${rr.toFixed(2)} กรัม/มล.`,
      `${t.sugar.toFixed(0)} g sugar to ${t.acidEq.toFixed(0)} ml lime-level acid = ${rr.toFixed(2)} g/ml`));
  } else {
    out.push(g2(`ไม่มีน้ำมะนาวในสูตร ความสมดุลจึงมาจากไวน์ปรุงกับบิทเทอร์ ไม่ได้มาจากน้ำตาล`,
      `No lime here, so the balance comes from the fortified wine and the bitters, not from sugar`));
  }
  out.push(g2(`ทุกตัวมีปริมาณถึงระดับที่รับรู้ได้ ไม่มีตัวไหนใส่ให้ครบช่อง${parts.some(p => p.smoke) ? ' และควันมาจากวิสกี้พีตที่แทนเหล้าฐานบางส่วน ไม่ใช่ของตกแต่ง' : ''}`,
    `Every part is at a level you can taste; nothing is in the glass just to fill a slot${parts.some(p => p.smoke) ? ', and the smoke comes from peated malt standing in for part of the base, not from a garnish' : ''}`));
  const up = /Coupe|Copita/.test(d.glass);
  out.push(g2(`เสิร์ฟในแก้ว${glassTH(d.glass) || d.glass} เพราะ` + (up ? 'ไม่มีน้ำแข็งในแก้ว ดีกรีและกลิ่นจึงอยู่ครบจนถึงแก้วสุดท้าย' : 'น้ำแข็งก้อนใหญ่ทำให้เย็นและเจือจางช้า ดีกรีจึงค่อย ๆ เปิด'),
    `Served in a ${String(d.glass).toLowerCase()} because ` + (up ? 'there is no ice in the glass, so the strength and the aroma stay intact to the last sip' : 'a big rock keeps it cold and dilutes it slowly, so the strength opens as you drink')));
  return out;
}

function rxBuildWords(build, dirs, band, glasses) {
  const dirTh = { sweet: 'หวาน', sour: 'เปรี้ยว', bitter: 'ขม', smoky: 'รมควัน', spicy: 'เผ็ด', fruity: 'ผลไม้', spirit: 'สปิริตฟอร์เวิร์ด' };
  const dirEn = { sweet: 'sweet', sour: 'sour', bitter: 'bitter', smoky: 'smoky', spicy: 'spicy', fruity: 'fruity', spirit: 'spirit-forward' };
  const bandTh = band.any ? '' : (band.lo <= 10 ? ' ดีกรีเบา' : band.lo <= 20 ? ' ดีกรีกลาง' : ' ดีกรีแรง');
  const bandEn = band.any ? '' : (band.lo <= 10 ? ' light' : band.lo <= 20 ? ' medium' : ' strong');
  return {
    th: (build.baseTh || '') + (dirs.length ? ' ' + dirs.map(d => dirTh[d] || d).join(' ') : '') + bandTh,
    en: (build.baseTh ? (RX_EN[build.baseTh] || (typeof enOf === 'function' ? enOf(build.baseTh) : '') || build.baseTh) : '') + (dirs.length ? ' ' + dirs.map(d => dirEn[d] || d).join(' ') : '') + bandEn
  };
}

/* ---------------- the Mixer's entry point ---------------- */

/* A bottle that is not a base spirit still makes a real glass: a vermouth is a Martini's
   body, an amaro is an aperitivo, bitters carry a house aperitif. The shapes are the light
   ones, and the strength is whatever that bottle can actually reach (v444). */
function rxLowBaseCard(bottle, comps, dirs, band, glasses) {
  if (typeof invMake !== 'function' || !bottle) return null;
  const abv = (typeof bottle.abv === 'number' ? bottle.abv : invAbvOf(bottle));
  const baseObj = { name: bottle.name, abv: abv };
  const ST_TH = { sf_float: 'อเพอริทิฟ', spritz: 'สปริตซ์', highball: 'ไฮบอล', rocks: 'ร็อกส์' };
  const ST_EN = { sf_float: 'Aperitif', spritz: 'Spritz', highball: 'Highball', rocks: 'Rocks' };
  let card = null, sk = '';
  for (const k of ['sf_float', 'spritz', 'highball', 'rocks']) {
    let c2 = null;
    try { c2 = invMake(0, k, baseObj, comps, [], { lo: 0, hi: 99, any: true }, glasses, 5); } catch (e) { c2 = null; }
    if (c2 && c2.parts && c2.parts.filter(p => p.ml > 0).length >= 2) { card = c2; sk = k; break; }
  }
  if (!card) return null;
  const lab = { liqueur: ['ลิเคียว', 'liqueur'], vermouth: ['เวอร์มุธ', 'vermouth'], bitters: ['บิตเทอร์ส', 'bitters'] }[bottle.cat] || [bottle.cat || '', bottle.cat || ''];
  /* one bottle fills one row: the style's own slot can pour the same bottle again under its
     generic name (Campari 35 and คัมปารี 30 in one glass), so the repeat is folded in (v445) */
  const baseP = (card.parts || []).filter(p => p.role === 'base')[0];
  if (baseP) {
    card.parts = (card.parts || []).filter(p => {
      if (p === baseP) return true;
      let same = false;
      try {
        const b2 = (typeof rxBottleFor === 'function') ? rxBottleFor(String(p.th || '')) : null;
        same = !!(b2 && ((b2.id && bottle.id && b2.id === bottle.id) || b2.name === bottle.name));
      } catch (e) { same = false; }
      if (!same) return true;
      baseP.ml = Math.round((baseP.ml + p.ml) * 10) / 10;
      return false;
    });
  }
  /* the title names the kind of drink, not the bottle on the shelf: a single-word house name
     that the drink is called by stays (Campari Spritz is the drink's name), a long shelf
     label does not ("Angostura aromatic bitters Spritz") */
  const single = String(bottle.name || '').trim().split(/\s+/).length === 1;
  const kindEn = single ? bottle.name : (bottle.cat === 'vermouth' ? 'Vermouth' : bottle.cat === 'bitters' ? 'Bitters' : (String(bottle.name || '').trim().split(/\s+/)[0]));
  const kindTh = single ? bottle.name : (bottle.cat === 'vermouth' ? 'เวอร์มุธ' : bottle.cat === 'bitters' ? 'บิตเทอร์ส' : (lab[0] || ''));
  card.name = (kindEn + ' ' + (ST_EN[sk] || '')).trim();
  card.nameTh = (kindTh + ' ' + (ST_TH[sk] || '')).trim();
  card.near = true;
  card.garnish = '';
  card.notes = card.notes || { th: [], en: [] };
  card.notes.th.unshift(`ใกล้ที่สุด: ${card.name} — สร้างรอบขวดนี้โดยตรง เพราะเป็น${lab[0]} ${abv}% จึงเป็นเหล้าหลักของแก้วเบา ๆ อย่าง${ST_TH[sk] || ''} ไม่ใช่ของเหล้าหลักปกติ`);
  card.notes.en.unshift(`nearest: ${card.name} — built around this bottle: at ${abv}% it is ${lab[1]}, so it leads a light ${(ST_EN[sk] || '').toLowerCase()} rather than a full-strength base`);
  if (!band || band.any || !S.invBandNote) {
    if (band && !band.any) S.invBandNote = {
      th: 'ขวดนี้ให้ดีกรีได้เท่าที่มันมี ระดับความแรงที่เลือกจึงทำได้ไม่เต็ม',
      en: 'this bottle can only reach its own strength, so the band you picked is not fully reachable'
    };
  }
  /* a name that claims a spirit the glass does not hold is a wrong title, whatever built it */
  return (typeof invNameGuard === 'function') ? invNameGuard(card) : card;
}


/* The count he asked for is a floor: if the book and the composer together come up short,
   the app keeps building from the set until the count is met, with the shapes a bartender
   would use for that spirit and those tastes (v451). A card that misses the strength band or
   one of his tastes is not a top-up, it is a wrong answer. */
function invFromLibrary() {
  /* the bar index is one fetch; if it is still on its way, build with what is here and
     rebuild the cards the moment it lands */
  if (!S.bar && typeof ensureBar === 'function') {
    ensureBar().then(() => {
      if (!S.invResults || !S.invResults.length) return;
      S.invResults = invFromLibrary();
      const v = document.getElementById('view');
      if (v && typeof viewMixer === 'function') v.innerHTML = viewMixer();
    }).catch(() => { });
  }
  S.invBandOffer = null;
  S.invBandNote = null;
  S.invAcidNeed = null;
  S.invAddOffer = null;
  /* a probe build (a chip or a header count) must not wipe the suggestion the build on
     screen has already earned */
  if (!(RX_IN_CHIP || RX_PROBE || RX_OFFER)) S.invDirOffer = null;
  const dirs = (S.mixer.dirs || []).slice();
  const rawBand = strBand(S.mixer.strs);
  const RX_ZONE = { light: [4, 14], medium: [14, 24], strong: [24, 40] };
  let band = rawBand;
  if (!rawBand.any) {
    const zs = (S.mixer.strs || []).map(k => RX_ZONE[k]).filter(Boolean);
    band = zs.length
      ? { lo: Math.min.apply(null, zs.map(z => z[0])), hi: Math.max.apply(null, zs.map(z => z[1])), any: false }
      : rawBand;
  }
  const glasses = (S.mixer.glass || []).slice();
  const raws = invInputList();
  const comps = invSlotsActive() ? invParseSlots().comps : invParse(raws).comps;
  const want = S.mixer.count;
  /* the picked ingredients are filters for the whole build, library cards included */
  RX_SET = rxSetFromComps(comps);
  RX_SET_DROPS = 0;
  const spiritWord = invSpiritWord(comps);
  let typedTh = spiritWord ? (spiritWord.typedRaw || spiritWord.th) : '';
  /* a spirit typed in the base slot that the lexicon does not class as a base (โซจู is a `mod`)
     used to read as "nothing typed", and the build then poured whatever bottle the shelf offered:
     a glass of Absolut Vodka for a man who asked for soju (v475). The text he typed is the base
     question, whatever role the lexicon gave it. */
  if (!typedTh) {
    const slotBase = String((((S.mixer || {}).slots) || {}).base || '').trim();
    if (slotBase) typedTh = slotBase;
  }
  /* anything typed outside the slots counts too: lime, a herb, a soda. It is part of the set
     he gave, so a card may use it, and a card that needs something else still may not. */
  (raws || []).forEach(x => {
    const n = normIng(x || '');
    if (!n || n === normIng(typedTh || '')) return;
    if (RX_SET.indexOf(n) < 0) RX_SET.push(n);
  });
  const look = typedTh ? rxSpiritLookup(typedTh) : { key: '', near: [] };
  let key = look.key;
  let fam = key ? (RX_FAM[key] || RX_FAM[typedTh] || '') : '';
  /* when he said which kind (ขาว, ดำ, พีต), that decides the bottle before any name match */
  const modBottle = (key && look.mod) ? rxBaseBottle(typedTh, look.mod) : null;
  let named = modBottle || invNamedBottle() || (key ? rxBaseBottle(typedTh) : null);
  /* a bottle picked by its own name ("Havana Club Añejo 3 Años") carries no spirit word, so the
     family comes from the bottle's own category instead of from the text */
  const BOTTLE_CAT_FAM = { rum: 'rum', gin: 'gin', whisky: 'whisky', tequila: 'agave', mezcal: 'agave', cognac: 'brandy', 'eau-de-vie': 'brandy', grappa: 'grappa', vodka: 'vodka', 'thai-spirits': 'rum', soju: 'soju', shochu: 'shochu', sake: 'sake' };


  const build = {
    dirs, band, glasses, spiritKey: key, extra: comps.filter(c => c && c.r && c.r !== 'base'),
    baseTh: named ? named.name : typedTh,
    baseAbv: named ? (typeof named.abv === 'number' ? named.abv : invAbvOf(named)) : (spiritWord ? (spiritWord.abv || 40) : 0),
    bottle: named || null
  };

  /* a bottle picked from the shelf by its own name ("Avión Silver") carries no spirit word in
     the text, so the family comes from the bottle's category before any gap is reported */
  if (!fam && named && named.cat) fam = BOTTLE_CAT_FAM[named.cat] || '';
  /* names with accents or a house spelling ("Avión Silver") miss the text lookup, so the shelf
     itself is asked: the bottle he picked knows what it is */
  if (!fam && typedTh) {
    /* the index is asked first: every bottle in it knows its own category and strength */
    const m = rxIndexMatch(typedTh);
    const cand = m.bottle || null;
    if (cand) {
      const f = BOTTLE_CAT_FAM[cand.cat] || '';
      if (f) { fam = f; if (!named) named = cand; }
      else if (cand.cat) {
        /* a liqueur or a vermouth is a modifier, not a base: say what it is, with its number */
        const lab = { liqueur: ['ลิเคียว', 'a liqueur'], vermouth: ['เวอร์มุธ', 'a vermouth'], bitters: ['บิตเทอร์ส', 'bitters'] }[cand.cat] || [cand.cat, cand.cat];
        const ab = (typeof cand.abv === 'number' ? cand.abv : invAbvOf(cand));
        const low = rxLowBaseCard(cand, comps, dirs, band, glasses);
        if (low) { S.invSpiritPick = null; S.invResults = [low]; S.invShort = null; return [low]; }
        S.invSpiritPick = null;
        S.invGap = bothLangs(() => g2(
          `อ่าน "${typedTh}" ได้คือ ${cand.name} ${ab}% แต่เป็น${lab[0]} ใช้เป็นตัวกลางในแก้ว ไม่ใช่เหล้าหลัก เลือกเหล้าหลักก่อนแล้วใส่ขวดนี้ช่องวัตถุดิบอื่น`,
          `"${typedTh}" reads as ${cand.name} at ${ab}% — that is ${lab[1]}, a modifier rather than a base spirit. Pick the base first, then put this bottle in the other ingredients`));
        S.invResults = [];
        return [];
      }
    } else if (m.hits.length > 1) {
      /* several bottles answer to the same text: ask, do not guess */
      S.invSpiritPick = m.hits.map(b => b.name);
      S.invGap = bothLangs(() => g2(
        `"${typedTh}" ตรงกับหลายขวด เลือกขวดที่ต้องการได้เลย ของที่ใส่ไว้ช่องอื่นยังอยู่ครบ`,
        `"${typedTh}" matches more than one bottle. Pick the one you mean below; the rest of what you filled in stays as it is`));
      S.invResults = [];
      return [];
    }
  }
  /* the bottle the index recognises outranks a word guess: "Dassai 45 Junmai Daiginjo" was
     read as a gin (the "gin" inside Daiginjo) and poured as a Gimlet on the live site (v449) */
  if (named && named.cat && BOTTLE_CAT_FAM[named.cat] && BOTTLE_CAT_FAM[named.cat] !== fam) {
    fam = BOTTLE_CAT_FAM[named.cat];
    key = '';
  }
  if (!fam && key) {
    /* the word was read, the library simply has no recipes for that spirit yet */
    const lab = RX_SPIRIT_LABEL[key] || [key, key];
    S.invSpiritPick = null;
    S.invGap = bothLangs(() => g2(
      `อ่าน "${typedTh}" ได้ว่า ${lab[0]} (${lab[1]}) แต่คลังสูตรยังไม่มีสูตร${lab[0]}เลย จึงยังสร้างให้ไม่ได้`,
      `"${typedTh}" reads as ${lab[1]}, but the recipe library holds no ${lab[1]} drinks yet, so there is nothing to build from`));
    S.invResults = [];
    return [];
  }
  if (!fam) {
    /* no base word was read, but a typed line may still name a bottle from the index:
       either it is a spirit that becomes the base, or a modifier that must be named as one */
    let idxHit = null;
    (raws || []).forEach(r => { if (!idxHit) { const m = rxIndexMatch(r); if (m.bottle) idxHit = m.bottle; } });
    if (idxHit && BOTTLE_CAT_FAM[idxHit.cat]) {
      fam = BOTTLE_CAT_FAM[idxHit.cat];
      if (!named) named = idxHit;
    } else if (idxHit && idxHit.cat) {
      const lab2 = { liqueur: ['ลิเคียว', 'a liqueur'], vermouth: ['เวอร์มุธ', 'a vermouth'], bitters: ['บิตเทอร์ส', 'bitters'] }[idxHit.cat] || [idxHit.cat, idxHit.cat];
      const ab2 = (typeof idxHit.abv === 'number' ? idxHit.abv : invAbvOf(idxHit));
      const low2 = rxLowBaseCard(idxHit, comps, dirs, band, glasses);
      if (low2) { S.invSpiritPick = null; S.invResults = [low2]; S.invShort = null; return [low2]; }
      S.invSpiritPick = null;
      S.invGap = bothLangs(() => g2(
        `อ่าน "${idxHit.name}" ได้ ${ab2}% แต่เป็น${lab2[0]} ใช้เป็นตัวกลางในแก้ว ไม่ใช่เหล้าหลัก เลือกเหล้าหลักก่อนแล้วใส่ขวดนี้ช่องวัตถุดิบอื่น`,
        `"${idxHit.name}" reads as ${ab2}% — that is ${lab2[1]}, a modifier rather than a base spirit. Pick the base first, then put this bottle in the other ingredients`));
      S.invResults = [];
      return [];
    }
  }
  if (!fam) {
    /* no bottle named at all: the taste and the strength are the whole build, so every bottle
       on the shelf that fits the profile gets its own glass (v453) */
    if (!typedTh && !named && !comps.some(c => c && c.r === 'base') && typeof rxComposeShape === 'function' && !RX_PROBE && typeof RX_NO_SHAPE === 'undefined' && S.bar && S.bar.length) {
      const outN = [], seenN = {};
      try {
        /* round robin by family, so the page shows whisky, gin, rum and the rest side by side
           instead of nine whiskies in a row */
        const bucket = {};
        S.bar.forEach(bN => { const fN = BOTTLE_CAT_FAM[bN.cat] || ''; if (fN) { (bucket[fN] = bucket[fN] || []).push(bN); } });
        const famsN = ['vodka', 'gin', 'rum', 'whisky', 'agave', 'brandy', 'sake', 'soju', 'grappa'].filter(f => bucket[f]);
        let rot = 0;
        for (let round = 0; outN.length < want && round < 4; round++) {
          for (const fN of famsN) {
            if (outN.length >= want) break;
            const bN = bucket[fN][round];
            if (!bN) continue;
            const boN = { name: bN.name, abv: (typeof bN.abv === 'number' ? bN.abv : invAbvOf(bN)), bottle: true };
            (rxComposeShape(want - outN.length, fN, boN, dirs, band, glasses, comps, rot++) || []).forEach(c => { const sg = c.name + '|' + (c.parts || []).map(p => p.th + p.ml).join(','); if (!seenN[sg]) { seenN[sg] = 1; outN.push(c); } });
          }
        }
      } catch (e) { }
      if (outN.length) { S.invSpiritPick = null; S.invGap = null; S.invResults = outN; return outN; }
    }
    const near = look.near.filter(x => RX_SPIRIT[x]);
    S.invSpiritPick = ['จิน', 'รัม', 'วิสกี้', 'เตกีลา', 'เมซกัล', 'คอนยัค', 'วอดก้า'];
    S.invGap = typedTh
      ? bothLangs(() => g2(
        `อ่าน "${typedTh}" เป็นชื่อเหล้าไม่ได้ เลือกจากปุ่มด้านล่างได้เลย ของที่ใส่ไว้ช่องอื่นยังอยู่ครบ ไม่ต้องกรอกใหม่`,
        `"${typedTh}" did not read as a spirit. Pick one below and the rest of what you filled in stays as it is.`))
      : bothLangs(() => g2('พิมพ์เหล้าฐานมาก่อน (ไรย์ วิสกี้ จิน รัม เตกีลา คอนยัค หรือวอดก้า) คลังสูตรจึงจะหาสูตรที่ตรงให้ได้',
        'Name the base spirit first (rye, whisky, gin, rum, tequila, cognac or vodka) and the library can look for a recipe that fits'));
    S.invResults = [];
    return [];
  }

  /* the base read fine, so the "pick a spirit" buttons are not an answer to this build */
  S.invSpiritPick = null;
  const cands = rxCandidates(fam, key, dirs, glasses, band, build.baseTh, build.baseAbv, build.extra);
  const chosen = [];
  const seen = [];
  const seenGlass = [];
  while (chosen.length < want) {
    let best = null, bestS = -1e9;
    cands.forEach(c => {
      if (chosen.indexOf(c) >= 0) return;
      if (seen.indexOf(rxSignature(c.r)) >= 0) return;
      let s = c.s;
      /* a set where every glass is served the same way reads as one drink three times */
      if (seenGlass.indexOf(c.r.glass) >= 0) s -= 4.2;
      if (chosen.length && chosen[0].r.method !== c.r.method) s -= 0.4;
      if (s > bestS) { bestS = s; best = c; }
    });
    if (!best) break;
    seen.push(rxSignature(best.r));
    seenGlass.push(best.r.glass);
    chosen.push(best);
  }

  const out = chosen.map((c, i) => rxBuildCard(c, build, i)).filter(Boolean);

  /* two cards may not carry the same menu name: the second one takes the ingredient that
     sets it apart into its name ("Grappa Amaro Sour"), never a number */
  const usedNames = {};
  out.forEach(d => {
    if (!d.renamed || !d.nameBits) { usedNames[d.name] = d; return; }
    if (!usedNames[d.name]) { usedNames[d.name] = d; return; }
    const skip = /มะนาว|เลมอน|lime|lemon|น้ำตาล|ไซรัป|น้ำเชื่อม|โซดา|soda|โทนิก|tonic|น้ำเปล่า/i;
    const cands = d.parts.slice(1)
      .filter(p => p !== d.nameBits.added && !skip.test((p.th || '') + ' ' + (p.en || '')))
      .sort((a, b) => (b.ml || 0) - (a.ml || 0))
      .map(p => rxShortWord({ th: p.th, en: p.en })).filter(Boolean);
    const pick = cands[0];
    if (pick) {
      const nm = rxMenuName(d.nameBits.fam, d.parts, d.nameBits.added, build.dirs, pick);
      d.name = nm.en; d.nameTh = nm.th;
    }
    if (usedNames[d.name]) {
      /* last resort: the ingredient that actually differs, never the glass (a shaken sour
         called Highball is a name that lies about how it is made) */
      const other = usedNames[d.name];
      const mine = d.parts.map(p => (p.th || '') + ' ' + (p.en || '')).join(' ');
      const theirs = other && other.parts ? other.parts.map(p => (p.th || '') + ' ' + (p.en || '')).join(' ') : '';
      const diff = d.parts.filter(p => theirs.indexOf(p.th) < 0).map(p => rxShortWord({ th: p.th, en: p.en })).filter(Boolean)[0];
      if (diff) {
        d.name = (d.name + ' ' + diff.en).trim();
        d.nameTh = (d.nameTh + ' ' + diff.th).trim();
      }
    }
    usedNames[d.name] = d;
  });

  /* anything he typed that the source recipe does not use is left out, and the card says so
     rather than quietly dropping it */
  /* a value that was the wrong kind for its field is refused, and the card says why */
  const bad = ((typeof invParseSlots === 'function' && (invParseSlots().notes || [])) || []).filter(n => n.k === 'wrongkind' || n.k === 'notinstock');
  if (bad.length) {
    out.forEach(d => {
      bad.forEach(n => {
        const slotTh = { base: 'เหล้าหลัก', sec: 'เหล้ารอง/ลิเคียว', juice: 'น้ำผลไม้', syrup: 'น้ำเชื่อม', puree: 'เพียวเร่', bitter: 'บิทเทอร์' }[n.slot] || n.slot;
        const slotEn = { base: 'primary spirit', sec: 'secondary spirit or liqueur', juice: 'juice', syrup: 'syrup', puree: 'puree', bitter: 'bitters' }[n.slot] || n.slot;
        if (n.k === 'wrongkind') {
          d.notes.th.push(`"${n.raw}" ไม่ใช่ชนิดของช่อง${slotTh} จึงไม่ถูกใช้ในสูตร`);
          d.notes.en.push(`"${n.raw}" is not a ${slotEn}, so it is not used in this recipe`);
        } else {
          d.notes.th.push(`"${n.raw}" ไม่อยู่ในรายการน้ำเชื่อมของคุณ จึงไม่ถูกใช้`);
          d.notes.en.push(`"${n.raw}" is not on your syrup list, so it is not used`);
        }
      });
    });
  }
  /* nothing matched exactly: show the nearest glass and say what it misses, rather than an
     empty page that tells him nothing */
  if (!out.length && !RX_PROBE) {
    const anyBand = { lo: 0, hi: 99, any: true };
    const tryBuild = (d2, band2) => {
      const b2 = Object.assign({}, build, { dirs: d2, band: band2 });
      const cs = rxCandidates(fam, key, d2, glasses, band2, build.baseTh, build.baseAbv, build.extra) || [];
      const got = [], seen2 = {};
      for (let i = 0; i < cs.length && got.length < 2; i++) {
        const card = rxBuildCard(cs[i], b2, i);
        if (!card) continue;
        const sig2 = card.name + '|' + card.parts.map(x => x.th + x.ml).join(',');
        if (seen2[sig2]) continue;
        seen2[sig2] = 1;
        got.push(card);
      }
      return got;
    };
    const dirTh2 = { sweet: 'หวาน', sour: 'เปรี้ยว', bitter: 'ขม', smoky: 'รมควัน', spicy: 'เผ็ด', fruity: 'ผลไม้', spirit: 'สปิริตฟอร์เวิร์ด' };
    const dirEn2 = { sweet: 'sweet', sour: 'sour', bitter: 'bitter', smoky: 'smoky', spicy: 'spicy', fruity: 'fruity', spirit: 'spirit-forward' };
    let near = tryBuild(dirs, anyBand);
    if (!near.length && dirs.length) {
      const order = ['fruity', 'sweet', 'spirit', 'bitter', 'sour', 'spicy', 'smoky'].filter(d => dirs.indexOf(d) >= 0);
      for (const drop of order) {
        near = tryBuild(dirs.filter(x => x !== drop), anyBand);
        if (near.length) break;
      }
      /* three boxes at once can out-run a library this size: try taking two out, the least
         specific first, before telling him nothing exists */
      if (!near.length && order.length > 1) {
        for (let i = 0; i < order.length && !near.length; i++) {
          for (let j = i + 1; j < order.length && !near.length; j++) {
            near = tryBuild(dirs.filter(x => x !== order[i] && x !== order[j]), anyBand);
          }
        }
      }
    }
    /* the line on a nearest card is about that card: every criterion it misses, computed
       from its own glass, not from the first card of the set */
    const missLines = card => {
      const rec = RX_LIB.filter(x => x.id === card.rxId)[0] || {};
      const abv = (card.bal && card.bal.abv) || 0;
      const outTh = [], outEn = [];
      if (!band.any && (abv < band.lo - 0.3 || abv > band.hi + 0.3)) {
        outTh.push(`ความแรง ${abv.toFixed(1)}% อยู่นอกช่วง ${band.lo}-${band.hi}%`);
        outEn.push(`strength ${abv.toFixed(1)}% sits outside ${band.lo}-${band.hi}%`);
      }
      dirs.forEach(d => {
        if (!rxHasDirection({ fam: rec.fam, sf: rec.sf, dil: rec.dil }, card.parts, d, [])) {
          outTh.push(`ไม่มีรส${dirTh2[d] || d}`);
          outEn.push(`no ${dirEn2[d] || d}`);
        }
      });
      return {
        th: `ใกล้ที่สุด: ${card.name}${outTh.length ? ' — ไม่ตรง: ' + outTh.join(', ') : ''}`,
        en: `nearest: ${card.name}${outEn.length ? ' — misses: ' + outEn.join(', ') : ''}`
      };
    };
    if (near.length) {
      near = near.filter(card => {
        const rec0 = RX_LIB.filter(x => x.id === card.rxId)[0] || {};
        const abv0 = (card.bal && card.bal.abv) || 0;
        const bandOk = band.any || (abv0 >= band.lo - 0.3 && abv0 <= band.hi + 0.3);
        const dirsOk = dirs.every(d => rxHasDirection({ fam: rec0.fam, sf: rec0.sf, dil: rec0.dil }, card.parts, d, []));
        return !(bandOk && dirsOk);        /* it meets the build: it is an exact card */
      });
      /* a card outside the strength he picked, or with none of the tastes he picked, is not a
         near miss: it is another drink, and printing it under his build says the app answered
         when it did not (v472) */
      near = near.filter(card => {
        const rec1 = RX_LIB.filter(x => x.id === card.rxId)[0] || {};
        const abv1 = (card.bal && card.bal.abv) || 0;
        const inBand = band.any || (abv1 >= band.lo - 0.3 && abv1 <= band.hi + 0.3);
        const hits = dirs.filter(d => rxHasDirection({ fam: rec1.fam, sf: rec1.sf, dil: rec1.dil }, card.parts, d, [])).length;
        return inBand && (dirs.length === 0 || hits >= 1);
      });
      near.forEach(card => {
        const line = missLines(card);
        card.notes = card.notes || { th: [], en: [] };
        card.notes.th.unshift(line.th);
        card.notes.en.unshift(line.en);
        card.near = true;               /* it does not meet the build: the note says what it misses */
        out.push(card);
      });
    }
    /* nothing at all came back, not even a nearest glass: offer to take one taste out, and
       only when that really returns a card */
    S.invDirOffer = null;
    /* a taste chip is a promise: draw it only when the build it leads to hands back that
       exact card at the strength on screen. Anything else stays words. */
    const dirChipOK = cand => {
      const saveDirs3 = S.mixer.dirs, saveStrs3 = S.mixer.strs, saveRes = S.invResults, saveGap = S.invGap, saveShort = S.invShort;
      const saveBand2 = S.invBandOffer, saveNote2 = S.invBandNote, saveDir2 = S.invDirOffer;
      let ok = false;
      RX_IN_CHIP = true;
      try {
        S.mixer.dirs = (cand.setDirs !== undefined) ? (cand.setDirs === '' ? [] : [cand.setDirs]) : dirs.filter(x => x !== cand.dir && x !== cand.dir2);
        /* the target build is asked through invAll, so the chip carries the same name the
           page will print after the title guard has run (v458) */
        const got = (typeof invAll === 'function' ? invAll() : invFromLibrary()) || [];
        const hit = got.filter(c => c && !c.near && c.name === cand.name)[0] || got.filter(c => c && !c.near)[0];
        /* the chip names the change, not a card: no name is stamped back on it (v474) */
        ok = !!hit;
      } catch (e) { ok = false; }
      RX_IN_CHIP = false;
      S.mixer.dirs = saveDirs3; S.mixer.strs = saveStrs3; S.invResults = saveRes; S.invGap = saveGap; S.invShort = saveShort;
      S.invBandOffer = saveBand2; S.invBandNote = saveNote2; S.invDirOffer = saveDir2;
      return ok;
    };
    if (!out.length && !RX_IN_CHIP && dirs.length) {
      const order2 = ['fruity', 'sweet', 'spirit', 'bitter', 'sour', 'spicy', 'smoky'].filter(d => dirs.indexOf(d) >= 0);
      const bandNow = band.any ? anyBand : band;
      const offerDir = cand => {
        if (dirChipOK(cand)) { S.invDirOffer = cand; return true; }
        return false;
      };
      for (const drop of order2) {
        const got = tryBuild(dirs.filter(x => x !== drop), bandNow).filter(c => !c.near);
        if (got.length && offerDir({ dir: drop, labelTh: dirTh2[drop] || drop, labelEn: dirEn2[drop] || drop })) break;
      }
      if (!S.invDirOffer) {
        /* five boxes at once can out-run the library: offer the single taste that does
           return a glass at this strength, and say which one it is */
        for (const one of order2) {
          const got = tryBuild([one], bandNow).filter(c => !c.near);
          if (got.length && offerDir({ setDirs: one, labelTh: dirTh2[one] || one, labelEn: dirEn2[one] || one })) break;
        }
      }
      if (!S.invDirOffer) {
        /* the boxes themselves may be the problem: offer the build with no taste picked */
        const got = tryBuild([], bandNow).filter(c => !c.near);
        if (got.length) offerDir({ setDirs: '', labelTh: 'ไม่ระบุทิศทางรส', labelEn: 'no taste picked' });
      }
      if (!S.invDirOffer) {
        for (let i = 0; i < order2.length && !S.invDirOffer; i++) {
          for (let j = i + 1; j < order2.length && !S.invDirOffer; j++) {
            const got = tryBuild(dirs.filter(x => x !== order2[i] && x !== order2[j]), bandNow).filter(c => !c.near);
            if (got.length) offerDir({ dir: order2[i], dir2: order2[j], labelTh: (dirTh2[order2[i]] || order2[i]) + ' กับ ' + (dirTh2[order2[j]] || order2[j]), labelEn: (dirEn2[order2[i]] || order2[i]) + ' and ' + (dirEn2[order2[j]] || order2[j]) });
          }
        }
      }
    }
    /* last resort: a bottle whose family has no published recipe at all (a soju, a sake, a
       bottle outside the book) came back with a blank page. Compose the plainest drink that
       bottle can carry, say which of his picks it could not honour, and never leave the
       screen empty (v442). */
    if (!out.length && !RX_PROBE && !RX_IN_CHIP && typeof invMake === 'function') {
      const baseObj2 = build.bottle ? { name: build.bottle.name, abv: build.baseAbv } : { name: build.baseTh, abv: build.baseAbv };
      const ST_TH = { rocks: 'ร็อกส์', sf_float: 'สปิริตฟอร์เวิร์ด', highball: 'ไฮบอล', sour: 'ซาวร์' };
      const ST_EN = { rocks: 'Rocks', sf_float: 'Spirit-forward', highball: 'Highball', sour: 'Sour' };
      const SP_TH = { soju: 'โซจู', sake: 'สาเก', shochu: 'โชจู', vodka: 'วอดก้า', gin: 'จิน', rum: 'รัม', whisky: 'วิสกี้', whiskey: 'วิสกี้', tequila: 'เตกีลา', mezcal: 'เมซกัล', cognac: 'คอนยัค', brandy: 'บรั่นดี', grappa: 'กรัปปา', pisco: 'ปิสโก' };
      let card = null, sk = '';
      for (const k of ['rocks', 'sf_float', 'highball', 'sour']) {
        let c2 = null;
        try { c2 = invMake(0, k, baseObj2, comps, [], { lo: 0, hi: 99, any: true }, glasses, 11); } catch (e) { c2 = null; }
        if (c2 && c2.parts && c2.parts.filter(p => p.ml > 0).length >= 2) { card = c2; sk = k; break; }
      }
      if (card) {
        /* the title is the drink, not the bottle: the bottle is on the line under it */
        const bnm = String((build.bottle && build.bottle.name) || build.baseTh || '');
        const spKey = bnm.toLowerCase().split(/\s+/).filter(w => SP_TH[w])[0]
          || String((build.bottle && build.bottle.cat) || '').toLowerCase();
        const spTh = SP_TH[spKey] || '';
        const spEn = spKey ? spKey.charAt(0).toUpperCase() + spKey.slice(1) : '';
        card.name = (spEn + ' ' + (ST_EN[sk] || '')).trim();
        card.nameTh = ((spTh + ' ' + (ST_TH[sk] || '')).trim()) || card.nameTh;
        card.near = true;
        card.notes = card.notes || { th: [], en: [] };
        const missTh = dirs.map(d => 'ไม่มีรส' + (dirTh2[d] || d));
        const missEn = dirs.map(d => 'no ' + (dirEn2[d] || d));
        const abvCard = (card.bal && card.bal.abv) || 0;
        const bandOut = !band.any && (abvCard < band.lo - 0.3 || abvCard > band.hi + 0.3);
        const headTh = ['ใกล้ที่สุด: ' + card.name].concat(bandOut ? [`ความแรง ${abvCard.toFixed(1)}% อยู่นอกช่วง ${band.lo}-${band.hi}%`] : []).concat(missTh);
        const headEn = ['nearest: ' + card.name].concat(bandOut ? [`strength ${abvCard.toFixed(1)}% sits outside ${band.lo}-${band.hi}%`] : []).concat(missEn);
        card.notes.th.unshift(headTh.join(' — '));
        card.notes.en.unshift(headEn.join(' — '));
        if (!band.any && !S.invBandOffer && !S.invBandNote && !RX_IN_CHIP) {
          S.invBandNote = {
            th: 'เปลี่ยนระดับความแรงแล้วก็ยังไม่มีใบที่ผ่านทุกเงื่อนไข',
            en: 'no other strength brings a card that meets every box either'
          };
        }
        /* a composed glass carries no source recipe, so it may not claim a fruit it does not
           pour: no garnish rather than a peel that is not in the drink */
        card.garnish = '';
        /* a glass outside the strength he picked, with none of the tastes he picked, is another
           drink and stays off the page (v474) */
        const dirHits2 = dirs.filter(d => rxHasDirection({ fam: fam, sf: !!card.sf, dil: card.dil }, card.parts, d, [])).length;
        if (!bandOut && (dirs.length === 0 || dirHits2 >= 1)) out.push(card);
      }
    }
    /* the suggestion chip belongs to any build that could not be answered exactly */
    if (near.length && !S.invBandOffer && !RX_IN_CHIP) {
      const pickedKey2 = ['light', 'medium', 'strong'].find(k => { const b = strBand([k]); return !b.any && b.lo === band.lo && b.hi === band.hi; }) || '';
      for (const k of ['light', 'medium', 'strong']) {
        if (k === pickedKey2) continue;
        const saveStrs = S.mixer.strs, saveShort = S.invShort, saveGap = S.invGap, saveRes = S.invResults;
        let alt = [];
        RX_IN_CHIP = true;
        try { S.mixer.strs = [k]; alt = invFromLibrary() || []; } catch (e) { alt = []; }
        RX_IN_CHIP = false; S.mixer.strs = saveStrs;
        S.invShort = saveShort; S.invGap = saveGap; S.invResults = saveRes; S.invBandOffer = null;
        /* a chip promises an exact card: if the target band only brings a nearest card,
           say so in words instead of drawing a button */
        const exact = alt.filter(c => !c.near);
        if (exact.length) {
          /* the band is the promise; the title is not printed unless it is certain (v459) */
          S.invBandOffer = { band: k, label: (k === 'light' ? 'Light' : k === 'medium' ? 'Medium' : 'Strong'), name: '' };
          break;
        }
        if (alt.length && !S.invBandNote) {
          S.invBandNote = {
            th: `เปลี่ยนเป็น ${k === 'light' ? 'เบา' : k === 'medium' ? 'กลาง' : 'แรง'} ได้แค่ใบใกล้ที่สุด (${alt[0].name}) ไม่ใช่ใบตรงเงื่อนไข`,
            en: `switching to ${k} only brings a nearest card (${alt[0].name}), not one that meets every box`
          };
        }
      }
      if (!S.invBandOffer && !S.invBandNote && !band.any) {
        S.invBandNote = {
          th: 'เปลี่ยนระดับความแรงแล้วก็ยังไม่มีใบที่ผ่านทุกเงื่อนไข',
          en: 'no other strength brings a card that meets every box either'
        };
      }
    }
  }
  /* an empty page always carries one suggestion it can keep: the simplest build that
     really returns an exact card, checked here before it is offered */
  if (!out.length && !S.invDirOffer && !RX_PROBE && !RX_OFFER) {
    const anyB = { lo: 0, hi: 99, any: true };
    const bTry = (d2, band2) => {
      const b2 = Object.assign({}, build, { dirs: d2, band: band2 });
      const cs = rxCandidates(fam, key, d2, glasses, band2, build.baseTh, build.baseAbv, build.extra) || [];
      for (let i = 0; i < cs.length; i++) {
        const card = rxBuildCard(cs[i], b2, i);
        if (card && !card.near) return card;
      }
      return null;
    };
    const DTH = { sweet: 'หวาน', sour: 'เปรี้ยว', bitter: 'ขม', smoky: 'รมควัน', spicy: 'เผ็ด', fruity: 'ผลไม้', spirit: 'สปิริตฟอร์เวิร์ด' };
    const DEN = { sweet: 'sweet', sour: 'sour', bitter: 'bitter', smoky: 'smoky', spicy: 'spicy', fruity: 'fruity', spirit: 'spirit-forward' };
    const bandNow2 = band.any ? anyB : band;
    let card = null, offer = null;
    const keep = (dirs || []).slice();
    for (let i = keep.length - 1; i >= 0 && !card; i--) {
      const d2 = keep.filter((x, j) => j !== i);
      card = bTry(d2, bandNow2);
      /* the chip names the change, not a card: a card name here was a promise the page could not
         always keep (v474) */
      if (card) offer = { dir: keep[i], labelTh: DTH[keep[i]] || keep[i], labelEn: DEN[keep[i]] || keep[i] };
    }
    if (!card) { card = bTry([], bandNow2); if (card) offer = { setDirs: '', labelTh: 'ไม่ระบุทิศทางรส', labelEn: 'no taste picked' }; }
    if (!card && keep.length) {
      for (const one of keep) {
        card = bTry([one], bandNow2);
        if (card) { offer = { setDirs: one, labelTh: DTH[one] || one, labelEn: DEN[one] || one }; break; }
      }
    }
    if (offer && dirChipOK(offer)) S.invDirOffer = offer;
    /* nothing exact and no chip to promise: the page offers the spirits instead of a card that
       misses everything he asked for (v474) */

  }
  /* the library answers with published recipes first; whatever it cannot answer, the app
     composes from the set itself, and the card says so in words */
  out.forEach(c => { if (!c.invented) c.classic = true; });
  /* a build of taste + strength + bottle is a build too: the shape decides what the glass
     must contain, then the app fills it (v453) */
  /* a bottle and the ingredients he typed himself are a build the app may compose: the typed
     syrup is part of the set, not a reason to leave the page empty (v474) */
  const bareBuild = comps.filter(Boolean).every(c => ['base', 'mod', 'sweet', 'acid', 'juice', 'fizz', 'bitter'].indexOf(c.r) >= 0);
  /* a bottle and nothing else is not a three-card question: the page offers the spread */
  const bareTarget = (typeof RX_SPREAD_CAP === 'number' && RX_SPREAD_CAP > 0) ? Math.min(want, RX_SPREAD_CAP) : Math.max(want, 80);
  if (bareBuild && out.length < bareTarget && typeof rxComposeShape === 'function' && !RX_PROBE && typeof RX_NO_SHAPE === 'undefined') {
    try {
      const hasBase0 = comps.some(c => c && c.r === 'base');
      const twoBases = comps.filter(c => c && c.r === 'base').length > 1 || comps.some(c => c && c.r === 'mod');
      /* the check samples the spread instead of running it on all 1,700 builds: the full
         spread is validated by its own probe, and the grid still meets it regularly */
      const spreadOn = (typeof RX_SPREAD_EVERY !== 'number' || RX_SPREAD_EVERY <= 1) ? true
        : (((globalThis.__SPREADN = (globalThis.__SPREADN || 0) + 1) % RX_SPREAD_EVERY) === 0);
      if (hasBase0 && !twoBases && spreadOn && typeof rxShelfSpread === 'function') {
        /* one bottle typed: the shelf answers with a long list, not one card */
        const boS = build.bottle ? { name: build.bottle.name, abv: build.baseAbv, bottle: true } : { name: build.baseTh, abv: build.baseAbv };
        const spread = rxShelfSpread(Math.max(want - out.length, 80), fam, boS, dirs, band, glasses, comps, (typeof RX_SPREAD_CAP === 'number' ? RX_SPREAD_CAP : 0)) || [];
        /* a composed glass may not repeat a card the library already put on the page (v460) */
        const sigOf = c => c.name + '|' + (c.parts || []).map(p => p.th + p.ml).join(',');
        const seenOut = {};
        out.forEach(c => { seenOut[sigOf(c)] = 1; });
        spread.forEach(c => { const sg = sigOf(c); if (!seenOut[sg]) { seenOut[sg] = 1; out.push(c); } });
      } else if (hasBase0) {
        const baseObj0 = build.bottle ? { name: build.bottle.name, abv: build.baseAbv, bottle: true } : { name: build.baseTh, abv: build.baseAbv };
        /* the second spirit he typed keeps the second-spirit role on the card (v468) */
        const secComp = comps.filter(c => c && c.r === 'base')[1] || comps.filter(c => c && c.r === 'mod')[0];
        let secName = secComp ? String(secComp.th || secComp.raw || '') : '';
        try {
          const sb = secName ? (typeof rxBottleForWord === 'function' ? rxBottleForWord(secName) : null) : null;
          if (sb && sb.bottle) secName = sb.bottle.name;
        } catch (e) { }
        (rxComposeShape(want - out.length, fam, baseObj0, dirs, band, glasses, comps) || []).forEach(c => {
          if (secName) (c.parts || []).forEach(p => { if (normIng(p.th) === normIng(secName)) p.role = 'spirit2'; });
          out.push(c);
        });
      } else if (S.bar && S.bar.length) {
        /* no bottle typed: every bottle on the shelf that fits the profile gets its own glass */
        const seenN0 = {};
        out.forEach(c => { seenN0[c.name] = 1; });
        for (const b0 of S.bar) {
          if (out.length >= want) break;
          const f0 = BOTTLE_CAT_FAM[b0.cat] || '';
          if (!f0) continue;
          const bo = { name: b0.name, abv: (typeof b0.abv === 'number' ? b0.abv : invAbvOf(b0)), bottle: true };
          const made0 = rxComposeShape(want - out.length, f0, bo, dirs, band, glasses, comps) || [];
          made0.forEach(c => { if (!seenN0[c.name]) { seenN0[c.name] = 1; out.push(c); } });
        }
      }
    } catch (e) { }
  }
  if (RX_SET && RX_SET.length && out.length < want && typeof invComposeSet === 'function') {
    const usedSig = {};
    out.forEach(c => { usedSig[c.name + '|' + c.parts.map(p => p.th + p.ml).join(',')] = 1; });
    const baseObj = build.bottle ? { name: build.bottle.name, abv: build.baseAbv } : { name: build.baseTh, abv: build.baseAbv };
    let composed = [];
    try { composed = invComposeSet(want - out.length, baseObj, comps, dirs, glasses, usedSig) || []; } catch (e) { composed = []; }
    composed.forEach(c => out.push(c));
    /* the bar rule: a helper of up to 10 ml may carry a taste he picked. When nothing else
       can be built and he asked for a spirit-forward glass with a taste the set cannot give,
       the float shape answers it, and the card says what went in and why. */
    if (!out.length && dirs.indexOf('spirit') >= 0 && typeof invMake === 'function') {
      const bandNow = build.band;
      try {
        const fl = invMake(0, 'sf_float', baseObj, comps, dirs, bandNow, glasses, 7);
        if (fl && fl.parts && fl.parts.length >= 2 && !fl.near) out.push(fl);
      } catch (e) { }
    }
  }
  /* a bottle under 30% cannot reach the sour bands with five ingredients: say so, and offer
     the one thing that opens them (a soda), instead of leaving him with an empty page */
  S.invSodaOffer = null;
  if (build.baseAbv && build.baseAbv < 30 && out.length < 9 && !RX_SODA_PROBE) {
    /* the number on the button has to be the number he gets: run the same build with a soda
       added, then put his set back exactly as it was */
    const saveOther = (S.mixer.slots && S.mixer.slots.other) ? S.mixer.slots.other.slice() : null;
    const saveRes2 = out.slice(), saveGap2 = S.invGap, saveShort2 = S.invShort;
    let withSoda = 0;
    RX_SODA_PROBE = true;
    try {
      if (!S.mixer.slots) S.mixer.slots = {};
      S.mixer.slots.other = (saveOther || []).concat(['โซดา']);
      withSoda = (invFromLibrary() || []).length;
    } catch (e) { withSoda = 0; }
    RX_SODA_PROBE = false;
    if (S.mixer.slots) S.mixer.slots.other = saveOther || [];
    S.invResults = saveRes2; S.invGap = saveGap2; S.invShort = saveShort2;
    if (withSoda > out.length) S.invSodaOffer = { now: out.length, withSoda };
  }
  /* a card outside the strength he picked is not an answer when a card inside it exists:
     the nearest glass only stands when nothing else can be poured (v451) */
  if (!band.any && out.length > 1) {
    const inBand = out.filter(c => !c.bal || (c.bal.abv >= band.lo - 0.3 && c.bal.abv <= band.hi + 0.3));
    if (inBand.length && inBand.length < out.length) { out.length = 0; inBand.forEach(c => out.push(c)); }
  }
  S.invResults = out;
  S.invShown = (typeof INV_PAGE === 'number' ? INV_PAGE : 5);   /* a new build starts on the first set */
  S.invWant = 0; S.invPoolDone = false;
  S.invComps = comps;
  S.invGap = null;
  /* the header has to say how many the library could actually answer, before the cards */
  S.invShort = null;
  /* one name, one card: five glasses called "เลมอน ซาวร์" read as the same recipe printed
     five times, whatever the glass. Done here, before the page counts its cards (v464) */
  (function () {
    const seenNm = {}, keep = [];
    out.forEach(c => {
      const nm = String(c.name || '') + '|' + String(c.nameTh || '');
      if (seenNm[nm]) return;
      seenNm[nm] = 1;
      keep.push(c);
    });
    if (keep.length !== out.length) { out.length = 0; keep.forEach(c => out.push(c)); }
  })();
  if (out.length < want) {
    const words = rxBuildWords(build, dirs, band, glasses);
    const dirTh = { sweet: 'หวาน', sour: 'เปรี้ยว', bitter: 'ขม', smoky: 'รมควัน', spicy: 'เผ็ด', fruity: 'ผลไม้', spirit: 'สปิริตฟอร์เวิร์ด' };
    const dirEn = { sweet: 'sweet', sour: 'sour', bitter: 'bitter', smoky: 'smoky', spicy: 'spicy', fruity: 'fruity', spirit: 'spirit-forward' };
    const dTh = dirs.map(d => dirTh[d] || d).join(' + ');
    const dEn = dirs.map(d => dirEn[d] || d).join(' + ');
    const need = want - out.length;
    const famTh = { gin: 'จิน', rum: 'รัม', whisky: 'วิสกี้', agave: 'เตกีลา/เมซคัล', brandy: 'คอนยัค', vodka: 'วอดก้า' }[fam] || '';
    const famEn = { gin: 'gin', rum: 'rum', whisky: 'whisky', agave: 'tequila/mezcal', brandy: 'cognac', vodka: 'vodka' }[fam] || '';
    /* filled in below, once the real cause is known: the header and the reason under it
       have to name the same thing, or one of them is a guess */
    S.invShort = null;
    /* say which condition actually stopped it, in the order the app checks them */
    const famRecipes = RX_LIB.filter(r => r.fam === fam);
    const partsOf = r => { const p = rxParts(r); if (build.baseTh && build.baseAbv) p[0] = Object.assign({}, p[0], { th: build.baseTh, abv: build.baseAbv }); return p; };
    /* which taste the library cannot deliver for this spirit is decided by building it, not
       by reading the source recipe: a recipe's own smoke may come from a bottle this build
       does not pour, so the question is whether a finished card carries the taste */
    const probeDir = d => {
      /* the card builder reads the mixer's own state, so the probe has to look exactly like
         a real build with one taste picked: swap the state in, build, put it back */
      const saveDirs = S.mixer.dirs, saveStrs = S.mixer.strs;
      let ok = false;
      try {
        S.mixer.dirs = [d]; S.mixer.strs = [];
        const b2 = Object.assign({}, build, { dirs: [d], band: { lo: 0, hi: 99, any: true } });
        const cs = rxCandidates(fam, key, [d], glasses, { lo: 0, hi: 99, any: true }, build.baseTh, build.baseAbv, build.extra) || [];
        ok = cs.some(c => {
          let card = null;
          try { card = rxBuildCard(c, b2, 0); } catch (e) { return false; }
          return !!card && rxHasDirection({ fam: c.r.fam, sf: c.r.sf, dil: c.r.dil }, card.parts, d, []);
        });
      } catch (e) { ok = false; }
      S.mixer.dirs = saveDirs; S.mixer.strs = saveStrs;
      return ok;
    };
    const missingDirs = dirs.filter(d => !probeDir(d));
    /* The reason has to be about the ingredients he put in, not about the shelf. Each taste
       the set cannot carry names the thing that is missing and offers it as a button. */
    const setText = (((build.extra || []).map(c => (c.th || '') + ' ' + (c.raw || '') + ' ' + (c.en || '')).join(' ')) + ' '
      + (raws || []).join(' ') + ' '
      + String(build.baseTh || '') + ' ' + String((build.bottle && build.bottle.name) || '')).toLowerCase();
    const LACK = {
      smoky: { re: /เมซกัล|mezcal|พีต|peat|islay|smoke|รมควัน|chipotle|มีสกีต/, th: 'ไม่มีอะไรให้กลิ่นควันในชุดนี้', en: 'nothing in this set brings smoke', add: [{ th: 'เมซกัล', en: 'mezcal' }, { th: 'วิสกี้พีต', en: 'peated whisky' }] },
      spicy: { re: /ขิง|พริก|ginger|chilli|chili|pepper|อบเชย|cinnamon|จันทน์เทศ|nutmeg/, th: 'ไม่มีอะไรให้ความเผ็ดในชุดนี้', en: 'nothing in this set brings heat', add: [{ th: 'ขิง', en: 'ginger' }, { th: 'พริก', en: 'chilli' }] },
      fruity: { re: RX_REAL_FRUIT, th: 'ไม่มีผลไม้ในชุดนี้', en: 'there is no fruit in this set', add: [{ th: 'น้ำสับปะรด', en: 'pineapple juice' }, { th: 'น้ำส้ม', en: 'orange juice' }] },
      sour: { re: /มะนาว|เลมอน|lime|lemon|เกรปฟรุต|grapefruit|เสาวรส|passion/, th: 'ไม่มีน้ำเปรี้ยวในชุดนี้', en: 'there is no citrus in this set', add: [{ th: 'มะนาว', en: 'lime' }, { th: 'เลมอน', en: 'lemon' }] },
      sweet: { re: /น้ำเชื่อม|น้ำผึ้ง|เกรนาดิน|เกรนาดีน|syrup|honey|grenadine|น้ำตาล|sugar/, th: 'ไม่มีน้ำเชื่อมหรือของหวานในชุดนี้', en: 'there is no syrup in this set', add: [{ th: 'น้ำเชื่อม', en: 'simple syrup' }] },
      bitter: { re: /คัมปารี|ชีนาร์|อามาโร|เฟอร์เนต|บิทเทอร์|campari|cynar|amaro|fernet|bitter/, th: 'ไม่มีอะไรให้ความขมในชุดนี้', en: 'nothing in this set is bitter', add: [{ th: 'คัมปารี', en: 'Campari' }] }
    };
    /* only the tastes that come from an ingredient can be "missing from the set"; a shape
       like spirit-forward is not an ingredient, so it never counts as a lack */
    const lackDirs = missingDirs.filter(d => LACK[d]);
    const lacks = lackDirs.map(d => LACK[d]).filter(x => !x.re.test(setText));
    const lacksAll = lackDirs.length > 0 && lacks.length === lackDirs.length;
    if (lacksAll) S.invAddOffer = [];

    const passAll = famRecipes.filter(r => {
      const p = partsOf(r);
      return dirs.every(d => rxHasDirection(r, p, d, build.extra)) && rxCheck(p, r).length === 0 && !(r.twoSpirit);
    });
    const bandFits = passAll.map(r => ({ r, abv: rxTotals(partsOf(r), rxDilOf(r)).abv }));
    const bandName = { light: 'Light', medium: 'Medium', strong: 'Strong' };
    const linesTh = [], linesEn = [];
    /* what actually stopped it: build the recipes that carry the tastes and read the reason
       the card builder gave, instead of guessing a cause */
    const fails = [];
    if (!RX_PROBE) {
      passAll.slice(0, 8).forEach(r => {
        const parts = partsOf(r);
        const why = {};
        rxBuildCard({ r, s: 0, t: rxTotals(parts, rxDilOf(r)), parts }, Object.assign({}, build, { dirs: dirs.slice() }), 0, why);
        if (why.reason) fails.push(why);
      });
    }
    const missingBottle = fails.filter(w => w.reason === 'bottle').map(w => w.missing).filter(Boolean)[0];
    const bandFail = fails.filter(w => w.reason === 'band' && typeof w.abv === 'number');
    const dirFail = fails.filter(w => w.reason === 'dirs').length;
    const spiritFail = fails.filter(w => w.reason === 'spirits').length;
    const outside = bandFail.filter(w => w.abv < band.lo - 0.3 || w.abv > band.hi + 0.3);
    if (missingDirs.length && lacksAll) {
      /* the set itself cannot carry the taste: say that, and offer the ingredient */
      linesTh.push(`${lacks.map(x => x.th).join(' และ')}`);
      linesEn.push(`${lacks.map(x => x.en).join(' and ')}`);
    } else if (missingDirs.length) {
      linesTh.push(`ยังไม่มีสูตร${famThOf(fam)}ที่${missingDirs.map(d => dirTh[d]).join(' + ')}`);
      linesEn.push(`there is no ${missingDirs.map(d => dirEn[d]).join(' + ')} recipe for ${famEnOf(fam)} yet`);
    } else if (missingBottle) {
      linesTh.push(`สูตรที่รสตรงกันมี แต่สร้างไม่ได้เพราะยังไม่มี "${missingBottle}" ในดัชนี`);
      linesEn.push(`the recipes with these tastes need "${missingBottle}", which the index does not have`);
    } else if (outside.length) {
      const nearestAbv = outside.slice().sort((a, b) => Math.abs(a.abv - (band.lo + band.hi) / 2) - Math.abs(b.abv - (band.lo + band.hi) / 2))[0].abv;
      linesTh.push(`สูตรที่รสตรงกันมีดีกรีประมาณ ${nearestAbv.toFixed(0)}% ซึ่งไม่เข้าเกณฑ์ความแรงที่เลือก`);
      linesEn.push(`the recipes with these tastes land around ${nearestAbv.toFixed(0)}%, outside the strength you picked`);
    } else if (dirFail) {
      linesTh.push('สูตรที่รสตรงกันมี แต่ในแก้วไม่มีรสที่เลือกครบ');
      linesEn.push('the recipes with these tastes do not carry every taste you picked in the glass');
    } else if (spiritFail) {
      linesTh.push('สูตรที่รสตรงกันมี แต่ต้องใช้สปิริตเกินหนึ่งฐานกับหนึ่งตัวรอง');
      linesEn.push('the recipes with these tastes need more than one base and one secondary spirit');
    } else {
      linesTh.push(`ไม่มีสูตรที่ผ่านทุกเงื่อนไขพร้อมกัน (${dirs.map(d => dirTh[d] || d).join(' + ')})`);
      linesEn.push(`no recipe meets every condition at once (${dirs.map(d => dirEn[d] || d).join(' + ')})`);
    }
    /* a suggestion is a promise: the other strength is built here, and only a strength
       that really returns a card is offered, with the name that card carries */
    const probeBand = k => {
      const saveStrs = S.mixer.strs, saveShort = S.invShort, saveGap = S.invGap, saveRes = S.invResults;
      let card = null;
      try {
        S.mixer.strs = [k]; RX_PROBING = true;
        /* the strength chip carries the name the page will print, guard included, and the
           probe must build the same cards the page builds (v458) */
        const alt = (typeof invAll === 'function' ? invAll() : invFromLibrary()) || [];
        if (alt.length) card = alt.filter(c => c && !c.near)[0] || null;
        /* the chip may only promise a band that really brings that card back: build it twice
           and keep the offer only when both builds agree (v474) */
        if (card) {
          const again = (typeof invAll === 'function' ? invAll() : invFromLibrary()) || [];
          if (!again.some(c => c && !c.near && c.name === card.name)) card = null;
        }
      } catch (e) { card = null; }
      RX_PROBING = false; S.mixer.strs = saveStrs;
      S.invShort = saveShort; S.invGap = saveGap; S.invResults = saveRes; S.invBandOffer = null;
      return card;
    };
    const pickedKey = ['light', 'medium', 'strong'].find(k => { const b = strBand([k]); return !b.any && b.lo === band.lo && b.hi === band.hi; }) || '';
    const center = (band.lo + band.hi) / 2;
    /* the probe itself builds the other bands: a probe may not probe again (v474) */
    const fits = (RX_PROBE || RX_OFFER || RX_PROBING || out.length) ? [] : ['light', 'medium', 'strong']
      .filter(k => k !== pickedKey)
      .map(k => { const card = probeBand(k); return card ? { k, card, abv: (card.bal && card.bal.abv) || 0 } : null; })
      .filter(Boolean)
      .sort((a, b) => Math.abs(a.abv - center) - Math.abs(b.abv - center));
    /* a strength chip is a refinement of the cards on screen: when the page has no cards at all
       the spirit picker is the way out, not a band that may come back empty (v474) */
    if (fits.length && out.length) {
      const f = fits[0];
      /* the chip promises the band, not a title: the probe and the page can disagree on which
         card comes first, and a wrong title on a button is worse than no title (v459) */
      S.invBandOffer = { band: f.k, label: bandName[f.k], name: '' };
      linesTh.push(`ถ้าเปลี่ยนเป็น ${bandName[f.k]} จะได้ ${f.card.name}`);
      linesEn.push(`switch to ${bandName[f.k]} and ${f.card.name} comes back`);
    }
    if (!S.invShort) {
      const nearestAbv = bandFits.length ? bandFits.slice().sort((a, b) => Math.abs(a.abv - (band.lo + band.hi) / 2) - Math.abs(b.abv - (band.lo + band.hi) / 2))[0].abv : 0;
      /* cards came back: the line counts them and says nothing about why they did not */
      const allNear = out.length && out.every(c => c.near);
      const causeTh = out.length
        ? (allNear
          ? 'ยังไม่มีสูตรที่ผ่านทุกเงื่อนไขในชุดนี้ — ที่เห็นคือใบที่ใกล้ที่สุด พร้อมบอกว่าขาดอะไร'
          : `มีสูตรที่ผ่านเงื่อนไขทั้งหมด ${out.length} ใบ`)
        : (missingDirs.length && lacksAll
          ? `${lacks.map(x => x.th).join(' และ')}`
          : (missingDirs.length
          ? `ยังไม่มีสูตร${famThOf(fam)}ที่${missingDirs.map(d => dirTh[d]).join(' + ')}`
          : (passAll.length && !band.any && nearestAbv
            ? `สูตรที่รสตรงกันมีดีกรีประมาณ ${nearestAbv.toFixed(0)}% ซึ่งไม่เข้าเกณฑ์ความแรงที่เลือก`
            : (RX_SET.length && RX_SET_DROPS
              ? `ไม่มีสูตรที่ใช้แค่วัตถุดิบที่เลือก (${comps.filter(c => c && c.r !== 'base').map(c => c.th).join(' + ')}) สูตรที่เหลือต้องเพิ่มอย่างอื่น`
              : `ไม่มีสูตรที่ผ่านทุกเงื่อนไขพร้อมกัน (${dTh})`))));
      const causeEn = out.length
        ? (allNear
          ? 'nothing in this set meets every box yet; the card below is the nearest one and says what it misses'
          : `${out.length} recipe${out.length === 1 ? '' : 's'} meet every condition`)
        : (missingDirs.length && lacksAll
          ? `${lacks.map(x => x.en).join(' and ')}`
          : (missingDirs.length
          ? `there is no ${missingDirs.map(d => dirEn[d]).join(' + ')} recipe for ${famEnOf(fam)} yet (${need} more needed)`
          : (passAll.length && !band.any && nearestAbv
            ? `the recipes with these tastes land around ${nearestAbv.toFixed(0)}%, outside the strength you picked`
            : (RX_SET.length && RX_SET_DROPS
              ? `no recipe uses only the ingredients you picked (${comps.filter(c => c && c.r !== 'base').map(c => c.th).join(', ')}) — every other recipe needs something more`
              : `no recipe meets every condition at once (${dEn})`))));
      /* no number is asked for any more: the line says how many of the passing cards are on
         screen, and the reason the rest is not (v472) */
      const pageN = Math.min((typeof INV_PAGE === 'number' ? INV_PAGE : 5), out.length);
      S.invShort = bothLangs(() => g2(
        `แสดง ${pageN} ใบ จาก ${out.length} ใบที่ผ่านเงื่อนไข — ${causeTh}`,
        `showing ${pageN} of ${out.length} that pass — ${causeEn}`));
    }
    if (linesTh.length && !out.length) {
      const why = {
        th: 'ไม่ได้เพราะ ' + linesTh.map((t, i) => `(${i + 1}) ${t}`).join(' '),
        en: 'Nothing came back because ' + linesEn.map((t, i) => `(${i + 1}) ${t}`).join(' ')
      };
      out.forEach(d => { d.notes.th.unshift(why.th); d.notes.en.unshift(why.en); });
      if (!out.length) S.invGap = why;
    }
    const what = rxBuildWords(build, dirs, band, glasses);
    const msg = bothLangs(() => g2(
      `มีสูตรที่เข้ากับชุดนี้ ${out.length} สูตร จึงให้เท่าที่มี ไม่ได้ประกอบสูตรขึ้นเองให้ครบ ${want} แก้ว` + (out.length ? '' : ` — ยังไม่มีสูตร${what.th} ที่ผ่านกติกา ลองเปลี่ยนความแรงหรือแก้ว`),
      `The library holds ${out.length} recipe${out.length === 1 ? '' : 's'} that fit this build, so that is what you get; nothing was invented to fill ${want} cards` + (out.length ? '' : ` — there is no ${what.en} recipe in it that passes the rules; try another strength or glass`)));
    /* a nearest card keeps its own line about what it misses */
    /* the count line belongs to a card that came from the book; a composed card keeps its own
       notes, which say what the glass actually holds */
    const lastCard = out[out.length - 1];
    if (lastCard && !lastCard.near && lastCard.rxId) lastCard.notes = { th: [msg.th], en: [msg.en] };
    else if (!out.length && !linesTh.length) S.invGap = msg;
  }
  return out;
}
