/* Bar techniques: the working methods behind the drinks.
   Written for a bartender who will teach from it. Numbers that are conventions are stated
   as conventions; numbers that depend on the fruit, the spirit or the kit say so. */

const TECHNIQUES = [
  {
    id: 'syrup',
    th: 'น้ำเชื่อม: simple, rich, demerara',
    en: 'Syrup: simple, rich, demerara',
    tag_th: 'พื้นฐาน',
    tag_en: 'Foundation',
    lead_th: 'น้ำเชื่อมคือทุกอย่างของความหวานในแก้ว ผสมด้วยน้ำหนัก ไม่ใช่ปริมาตร เพราะน้ำตาลหนึ่งถ้วยกับน้ำหนึ่งถ้วยไม่เท่ากันโดยน้ำหนัก',
    lead_en: 'Syrup is all the sweetness in the glass. Mix by weight, not volume: a cup of sugar and a cup of water do not weigh the same.',
    what_th: "น้ำตาลที่ละลายในน้ำจนเป็นของเหลวใส ใช้ตวงความหวานแทนการใส่น้ำตาลทรายตรง ๆ",
    what_en: "Sugar dissolved in water until clear, so sweetness is measured instead of spooned in.",
    why_th: "บาร์ทุกบาร์ต้องมี เพราะคุมความหวานได้แม่นกว่าและละลายในเครื่องดื่มเย็นได้ทันที คุ้มตั้งแต่ขวดแรก และเป็นฐานของ oleo กับ cordial",
    why_en: "Every bar needs it: it measures sweetness precisely, dissolves in a cold drink at once, and is the base of an oleo or a cordial. Worth it from the first bottle.",
    pros_th: ["ถูกและทำเร็ว", "ทำซ้ำได้ทุกครั้งถ้าชั่งน้ำหนัก", "เก็บได้เป็นสัปดาห์", "ต่อยอดเป็น oleo หรือ cordial ได้ทันที"],
    pros_en: ["Cheap and quick", "Repeatable when you weigh it", "Keeps for weeks", "Becomes an oleo or cordial in one step"],
    cons_th: ["กินที่ในตู้เย็น", "เสียถ้าขวดไม่สะอาด", "ต้องมีตาชั่ง ไม่งั้นแต่ละรอบหวานไม่เท่ากัน"],
    cons_en: ["Takes fridge space", "Spoils if the bottle is not clean", "Needs a scale, or every batch differs"],
    steps_th: [
      'ชั่งน้ำตาลและน้ำตามอัตราที่ต้องการ ใส่หม้อหรือโถ',
      'อุ่นให้ร้อนพอละลาย (ไม่ต้องเดือด) คนจนใส ถ้าใช้โถก็เขย่าได้เลย',
      'พักให้เย็นก่อนบรรจุขวด เพราะไอน้ำในขวดจะกลายเป็นน้ำและทำให้ขึ้นราเร็ว',
      'ติดฉลากวันที่และอัตราส่วนไว้ทุกขวด'
    ],
    steps_en: [
      'Weigh the sugar and the water at the ratio you want, into a pan or a jar.',
      'Warm it just enough to dissolve (no need to boil) and stir until clear; in a jar, just shake.',
      'Cool it fully before bottling: steam inside the bottle turns back to water and shortens its life.',
      'Label every bottle with the date and the ratio.'
    ],
    ratios_th: [
      'Simple (1:1 โดยน้ำหนัก) น้ำตาล 1 ส่วน น้ำ 1 ส่วน เป็นค่ามาตรฐานของบาร์',
      'Rich (2:1 โดยน้ำหนัก) หวานกว่าและใส่น้อยลงในแก้ว เนื้อสัมผัสหนักขึ้น',
      'Demerara ใช้สูตรเดียวกับ simple หรือ rich แต่เปลี่ยนเป็นน้ำตาลดีเมอารา ให้กลิ่นกากน้ำตาล',
      'น้ำเชื่อมเข้มข้นเก็บได้นานกว่า แต่ละลายในเครื่องดื่มเย็นได้ช้ากว่า จึงต้องคนนานขึ้น'
    ],
    ratios_en: [
      'Simple: 1:1 by weight, the bar standard.',
      'Rich: 2:1 by weight, sweeter, so you use less, and it has a heavier body.',
      'Demerara: same simple or rich formula with demerara sugar, for a molasses note.',
      'A richer syrup keeps longer but dissolves more slowly in a cold drink, so stir a little more.'
    ],
    kit_th: ['ตาชั่งดิจิทัล', 'โถแก้วหรือหม้อเล็ก', 'ขวด squirter หรือขวดแก้วมีฝา', 'ที่กรองเล็ก ๆ'],
    kit_en: ['Digital scale', 'Glass jar or small pan', 'Squirter bottle or a lidded glass bottle', 'Small funnel'],
    keeps_th: 'simple เก็บในตู้เย็นได้ราว 3-4 สัปดาห์, rich ราว 4-6 สัปดาห์เพราะน้ำตาลสูงกว่า ถ้าใส่เหล้าวอดก้าสัก 30 มล. ต่อลิตรจะอยู่นานขึ้นอีก ถ้าเห็นฝ้าขาวหรือได้กลิ่นเปรี้ยวให้ทิ้ง',
    keeps_en: 'Simple keeps about 3-4 weeks in the fridge, rich about 4-6 weeks because of the higher sugar. A splash of vodka (30 ml per litre) extends it. Cloudiness or a sour smell means throw it out.',
    notes_th: [
      'ตวงด้วยถ้วยแทนชั่งน้ำหนัก ทำให้แต่ละรอบหวานไม่เท่ากัน',
      'ต้มจนเดือดนาน ๆ ทำให้น้ำตาลแตกตัว (invert) สีเข้มขึ้นและรสเปลี่ยน',
      'บรรจุขวดขณะยังร้อน ทำให้เกิดน้ำ condensate และขึ้นราไว',
      'ไม่ล้างขวดให้แห้งสนิทก่อนใช้'
    ],
    notes_en: [
      'Measuring in cups instead of weighing makes every batch a different sweetness.',
      'Boiling it long inverts the sugar: the colour darkens and the taste shifts.',
      'Bottling while hot traps condensation and grows mould sooner.',
      'Not drying the bottle completely before filling it.'
    ]
  },
  {
    id: 'shrub',
    th: 'Shrub (น้ำส้มสายชูผลไม้)',
    en: 'Shrub (drinking vinegar)',
    tag_th: 'กรด',
    tag_en: 'Acid',
    lead_th: 'Shrub คือผลไม้ น้ำตาล และน้ำส้มสายชู ใช้แทนหรือเสริมมะนาว ให้ความเปรี้ยวที่ติดทนและกลิ่นผลไม้ชัด',
    lead_en: 'A shrub is fruit, sugar and vinegar. It replaces or backs up lime, giving a longer acidity with clear fruit.',
    what_th: "ผลไม้ น้ำตาล และน้ำส้มสายชู หมักรวมกันจนได้ของเหลวเปรี้ยวหวานที่เก็บได้นาน",
    what_en: "Fruit, sugar and vinegar left together until they become a sweet-sour liquid that keeps.",
    why_th: "ใช้เมื่ออยากได้ความเปรี้ยวที่ไม่ต้องพึ่งมะนาวสด และอยากให้กลิ่นผลไม้อยู่ในแก้วยาว ๆ คุ้มถ้าเครื่องดื่มของคุณมีผลไม้เป็นแกน",
    why_en: "Use it when you want acidity that does not depend on fresh lime, and fruit flavour that lasts through a long drink. Worth it if fruit is central to your drinks.",
    pros_th: ["เก็บได้เป็นเดือน", "ใช้ผลไม้ที่ใกล้เสียได้", "เป็นกลิ่นเฉพาะที่ร้านอื่นไม่มี"],
    pros_en: ["Keeps for months", "Uses up fruit that is going over", "A house flavour nobody else has"],
    cons_th: ["ต้องรอ 1-2 วันก่อนใช้", "กลิ่นน้ำส้มสายชูกลบเครื่องดื่มได้ถ้าใส่แรง", "แขกบางคนไม่คุ้นและถามว่าเปรี้ยวเพราะอะไร"],
    cons_en: ["You wait 1-2 days before it is usable", "The vinegar aroma can dominate if you overdo it", "Some guests do not know it and ask why it is sour"],
    steps_th: [
      'ชั่งผลไม้และน้ำตาลเท่ากันโดยน้ำหนัก คลุกให้เข้ากัน ปิดฝา ทิ้งไว้ 1-2 วันในที่เย็น ให้น้ำผลไม้ออกมา',
      'กรองเอาแต่น้ำ เติมน้ำส้มสายชูในปริมาณเท่าน้ำหนักผลไม้เริ่มต้น (หรือเท่ากับน้ำเชื่อมที่ได้)',
      'ชิมและปรับ ต้องเปรี้ยวชัดแต่ยังดื่มได้',
      'บรรจุขวดแก้ว ปิดฝาให้สนิท เก็บตู้เย็น'
    ],
    steps_en: [
      'Weigh equal amounts of fruit and sugar, mix, cover and leave 1-2 days somewhere cool so the juice draws out.',
      'Strain off the liquid and add vinegar equal to the original fruit weight (or equal to the syrup you got).',
      'Taste and adjust: it should be clearly sour but still drinkable neat.',
      'Bottle in glass, seal it, keep it cold.'
    ],
    ratios_th: [
      'ผลไม้ 1 : น้ำตาล 1 โดยน้ำหนัก เป็นค่ามาตรฐาน',
      'น้ำส้มสายชู 1 ส่วนต่อผลไม้ 1 ส่วน (โดยน้ำหนัก) เป็นจุดเริ่มต้น ถ้าชอบเปรี้ยวแรงให้เพิ่มได้',
      'ใช้แอปเปิลไซเดอร์หรือไวน์แดงสำหรับผลไม้ทั่วไป ไวน์ขาวสำหรับผลไม้สีอ่อน',
      'ถ้าใช้วิธีร้อน (ต้มน้ำตาลกับน้ำส้มสายชูแล้วเทบนผลไม้) จะได้ผลในวันเดียว แต่กลิ่นสดจะหายไป'
    ],
    ratios_en: [
      'Fruit 1 : sugar 1 by weight is the standard.',
      'Vinegar 1 part to 1 part fruit by weight is the starting point; add more if you want it sharper.',
      'Cider or red wine vinegar for most fruit, white wine vinegar for pale fruit.',
      'The hot method (boil sugar and vinegar, pour over the fruit) is ready in a day but loses the fresh note.'
    ],
    kit_th: ['โถแก้วมีฝา', 'ตาชั่ง', 'กระชอนและผ้าขาวบาง', 'ขวดแก้ว'],
    kit_en: ['Lidded glass jar', 'Scale', 'Strainer and muslin', 'Glass bottles'],
    keeps_th: 'เก็บตู้เย็นได้หลายเดือนเพราะน้ำส้มสายชูกันเสีย เปิดใช้แล้วปิดฝาให้สนิท ถ้ามีฟองหรือกลิ่นแปลกให้ทิ้ง',
    keeps_en: 'Months in the fridge; the vinegar preserves it. Reseal after use. Fizz or an off smell means bin it.',
    notes_th: [
      'ใส่น้ำส้มสายชูมากเกินไปตั้งแต่แรก แล้วแก้ด้วยน้ำตาลจนหวานกลบ',
      'ใช้แต่น้ำส้มสายชูกลั่นขาว รสแบนและคม',
      'ไม่กรองให้ละเอียด เศษผลไม้ทำให้ขุ่นและเสียไว',
      'ปิดฝาแน่นทั้งที่ยังหมักอยู่ ทำให้แก๊สระบายไม่ได้'
    ],
    notes_en: [
      'Overdoing the vinegar at the start, then fixing it with sugar until it is just sweet.',
      'Using only distilled white vinegar: flat and sharp.',
      'Not straining properly, so fruit solids cloud it and shorten its life.',
      'Sealing it tight while it is still fermenting, so gas cannot escape.'
    ]
  },
  {
    id: 'cordial',
    th: 'Cordial (น้ำหวานปรุงรส)',
    en: 'Cordial',
    tag_th: 'กรดและน้ำตาล',
    tag_en: 'Acid and sugar',
    lead_th: 'Cordial คือน้ำหวานที่เติมกรดและกลิ่นเข้าไปแล้ว ไม่ใช่ไซรัปเปล่า ๆ มันจึงเก็บได้นานและคุมรสได้แม่นกว่า',
    lead_en: 'A cordial is a sweetened liquid with acid and flavour built in, not a plain syrup. That makes it keep longer and taste more precise.',
    what_th: "น้ำหวานที่เติมกรดและกลิ่นเข้าไปแล้ว จึงเปรี้ยว หวาน และมีกลิ่นครบในขวดเดียว",
    what_en: "A sweet liquid with acid and flavour already built in, so one bottle carries sour, sweet and aroma.",
    why_th: "ใช้เมื่อต้องการความสม่ำเสมอและความเร็ว โดยไม่ต้องคั้นผลไม้ทุกแก้ว คุ้มกับเครื่องดื่ม signature ที่ขายทุกวัน",
    why_en: "Use it for consistency and speed without pressing fruit per glass. It pays off on a signature you sell every day.",
    pros_th: ["เสิร์ฟเร็วและได้รสเดิมทุกแก้ว", "อายุยืนกว่าน้ำผลไม้สด", "ปรับความหวานและกรดแยกกันได้"],
    pros_en: ["Fast service and the same result every glass", "Keeps longer than fresh juice", "Lets you tune sugar and acid separately"],
    cons_th: ["กลิ่นสดหายไปบ้าง", "แต่ละรอบรสจะขยับถ้าไม่ชิมปรับ", "ต้องมีตาชั่งและบันทึกสูตร ไม่งั้นทำซ้ำไม่ได้"],
    cons_en: ["Loses some of the fresh note", "Each batch drifts unless you taste and adjust", "Needs a scale and written ratios to repeat"],
    steps_th: [
      'ทำน้ำเชื่อมเข้มข้น (2:1) ตั้งไว้',
      'สกัดกลิ่นก่อน: ปอกผิว citrus กับน้ำตาล (oleo saccharum) หรือแช่สมุนไพรในน้ำเชื่อมอุ่น',
      'ผสมน้ำเชื่อมกับน้ำผลไม้หรือน้ำสกัด แล้วเติมกรดทีละน้อย ชิมทุกครั้ง',
      'เติมน้ำให้ได้ระดับความหวานที่ต้องการ บรรจุขวด เก็บเย็น'
    ],
    steps_en: [
      'Make a rich syrup (2:1) and set it aside.',
      'Extract the flavour first: citrus peel with sugar (oleo saccharum), or herbs steeped in warm syrup.',
      'Mix the syrup with the juice or infusion, then add acid a little at a time, tasting as you go.',
      'Add water until the sweetness sits where you want it, bottle and keep it cold.'
    ],
    ratios_th: [
      'น้ำเชื่อม 2:1 เป็นฐานเกือบทุกกรณี',
      'กรด: ใช้สารละลายกรดซิตริก 1:1 กับน้ำ เติมราว 5-15% ของปริมาตรสุดท้าย ขึ้นกับว่ามีน้ำผลไม้เปรี้ยวอยู่แล้วเท่าไร',
      'น้ำผลไม้: ถ้าใช้ juice ต้องเก็บเย็นและอายุสั้นลง ถ้าใช้น้ำสกัดสมุนไพรจะอยู่ได้นานกว่า',
      'จุดสมดุลที่ใช้ได้คือเปรี้ยวชัดและหวานตาม ไม่มีสูตรตายตัว ขึ้นกับผลไม้แต่ละรอบ'
    ],
    ratios_en: [
      'A 2:1 syrup is the base in almost every case.',
      'Acid: a 1:1 citric solution, added at roughly 5-15% of the final volume, depending on how much acid the juice already brings.',
      'Juice shortens the life and needs the fridge; a herb infusion keeps longer.',
      'The usable balance is clearly sour with sweetness behind it. There is no fixed number: it moves with the fruit.'
    ],
    kit_th: ['ตาชั่ง', 'ขวดแก้วมีฝา', 'ที่คั้นน้ำ', 'ขวดหยดหรือขวด squirter'],
    kit_en: ['Scale', 'Lidded glass bottles', 'Juicer', 'Dropper or squirter bottles'],
    keeps_th: 'ราว 1-3 เดือนในตู้เย็น ถ้ามีน้ำผลไม้สดให้ถือว่าสั้นกว่านั้น และเขย่าก่อนใช้ทุกครั้ง',
    keeps_en: 'About 1-3 months in the fridge; with fresh juice, assume shorter. Shake before every use.',
    notes_th: [
      'เติมกรดก่อนชิม แล้วต้องแก้วย้อนกลับด้วยน้ำตาล',
      'ใช้ไซรัป 1:1 เป็นฐาน ทำให้เจือจางเร็วและเสียไว',
      'ไม่บันทึกอัตราส่วนที่ใช้ ทำให้ทำซ้ำไม่ได้',
      'ใช้ผลไม้ต่างรอบแล้วคาดหวังรสเดิมโดยไม่ชิมปรับ'
    ],
    notes_en: [
      'Adding acid before tasting, then having to back it up with sugar.',
      'Building on a 1:1 syrup, which dilutes the drink and shortens its life.',
      'Not writing down the ratio, so it cannot be repeated.',
      'Expecting the same result from a different batch of fruit without tasting and adjusting.'
    ]
  },
  {
    id: 'oleo',
    th: 'Oleo saccharum (น้ำมันผิวส้มกับน้ำตาล)',
    en: 'Oleo saccharum',
    tag_th: 'กลิ่น',
    tag_en: 'Flavour',
    lead_th: 'น้ำตาลดูดน้ำมันหอมจากผิวมะนาวหรือส้มออกมาเป็นน้ำเชื่อมใส กลิ่นสะอาดกว่าการคั้นน้ำมาก และไม่มีความขมของเปลือกขาว',
    lead_en: 'Sugar draws the aromatic oil out of citrus peel into a clear syrup. Cleaner than juice, and without the bitterness of the pith.',
    what_th: "น้ำตาลที่ดูดเอาน้ำมันหอมจากผิวมะนาวหรือส้มออกมาจนกลายเป็นน้ำเชื่อมใส",
    what_en: "Sugar that has drawn the aromatic oil out of citrus peel until it turns into a clear syrup.",
    why_th: "ใช้เมื่ออยากได้กลิ่น citrus ที่สะอาดและแรงกว่าน้ำผลไม้ โดยไม่เพิ่มความเปรี้ยว คุ้มมากเพราะได้มาจากผิวที่จะทิ้งอยู่แล้ว",
    why_en: "Use it for a citrus aroma cleaner and stronger than juice, without adding acid. High value because the peel was going in the bin anyway.",
    pros_th: ["ต้นทุนต่ำเพราะใช้เศษผิว", "กลิ่นแรงและสะอาด", "ใช้แทนน้ำเชื่อมได้เลย"],
    pros_en: ["Low cost from peel you already have", "Strong, clean aroma", "Swaps in for syrup one for one"],
    cons_th: ["ต้องรอ 2-12 ชั่วโมง", "ได้ปริมาณน้อย", "อยู่ได้ 2-3 สัปดาห์ และต้องเก็บเย็น"],
    cons_en: ["Takes 2-12 hours", "Small yield", "Two to three weeks of life, and it needs the fridge"],
    steps_th: [
      'ปอกผิว citrus ด้วยมีดหรือ peeler เอาแต่ผิวสี ไม่เอาเปลือกขาว',
      'ชั่งผิวมะนาว 1 ส่วน น้ำตาล 1 ส่วน โดยน้ำหนัก ใส่โถ คลุกให้ทั่ว',
      'ทิ้งไว้ 2-12 ชั่วโมงที่อุณหภูมิห้อง คนเป็นครั้งคราวจนน้ำตาลเปียกและเป็นน้ำ',
      'กรองเอาแต่ของเหลว ไม่ต้องบีบผิว เก็บตู้เย็น'
    ],
    steps_en: [
      'Peel the citrus with a knife or peeler: coloured zest only, no white pith.',
      'Weigh 1 part peel to 1 part sugar, put it in a jar and toss to coat.',
      'Leave 2-12 hours at room temperature, stirring now and then, until the sugar is wet and syrupy.',
      'Strain the liquid off without squeezing the peel, and refrigerate.'
    ],
    ratios_th: [
      'ผิว 1 : น้ำตาล 1 โดยน้ำหนัก เป็นค่ามาตรฐาน',
      'ได้ของเหลวราว 60-70% ของน้ำหนักน้ำตาล ขึ้นกับความสดของผิว',
      'ถ้าต้องการเข้มข้นขึ้นให้ลดน้ำตาลเหลือ 0.8 ส่วน แต่อย่าลดเกินนั้นเพราะน้ำมันจะออกไม่หมด',
      'ใช้แทนน้ำเชื่อมในสูตรได้เลยในปริมาณเท่ากัน แต่กลิ่นจะแรงกว่ามาก'
    ],
    ratios_en: [
      'Peel 1 : sugar 1 by weight is the standard.',
      'It yields roughly 60-70% of the sugar weight in liquid, depending on how fresh the peel is.',
      'For a stronger oleo, drop to 0.8 parts sugar, but not lower or the oil will not all come out.',
      'It replaces syrup in a recipe one for one, though the flavour is far stronger.'
    ],
    kit_th: ['Peeler หรือมีดปอก', 'ตาชั่ง', 'โถแก้วมีฝา', 'กระชอน'],
    kit_en: ['Peeler or paring knife', 'Scale', 'Lidded jar', 'Strainer'],
    keeps_th: 'ราว 2-3 สัปดาห์ในตู้เย็น เพราะเป็นน้ำตาลล้วนกับน้ำมัน ไม่มีน้ำเจือปน',
    keeps_en: 'About 2-3 weeks in the fridge: it is sugar and oil with no water in it.',
    notes_th: [
      'ปอกติดเปลือกขาวลงไป ทำให้ขม',
      'ทิ้งไว้นานเกินไปในที่ร้อน น้ำตาลเริ่มหมักและรสเปลี่ยน',
      'บีบผิวเพื่อให้ได้มากขึ้น ได้ความขมมาด้วย',
      'ทำครั้งละมากเกินกว่าจะใช้ทัน'
    ],
    notes_en: [
      'Taking pith with the peel, which brings bitterness.',
      'Leaving it too long somewhere warm, so it starts to ferment and the taste turns.',
      'Squeezing the peel to get more out, which pulls the bitterness in.',
      'Making more than you will use in time.'
    ]
  },
  {
    id: 'infusion',
    th: 'Infusion (แช่สกัด)',
    en: 'Infusion',
    tag_th: 'กลิ่น',
    tag_en: 'Flavour',
    lead_th: 'การแช่วัตถุดิบในเหล้าเพื่อดึงกลิ่น เวลาขึ้นกับวัตถุดิบ ไม่มีตัวเลขเดียวที่ใช้ได้กับทุกอย่าง ต้องชิมเป็นระยะ',
    lead_en: 'Steeping an ingredient in spirit to pull out flavour. The time depends on the ingredient; there is no single number, so taste as you go.',
    what_th: "การแช่วัตถุดิบลงในเหล้าเพื่อดึงกลิ่นออกมาเป็นเหล้าปรุงรสของร้าน",
    what_en: "Steeping an ingredient in spirit so the spirit takes on its flavour.",
    why_th: "ใช้เมื่ออยากได้กลิ่นใหม่โดยไม่ต้องซื้อลิเคียวเพิ่ม และเมื่อทำเองถูกกว่าซื้อ คุ้มถ้าขายเครื่องดื่มนั้นบ่อยพอจะใช้หมดขวด",
    why_en: "Use it to add a flavour without buying another liqueur, and when making it costs less. Worth it if you sell that drink often enough to finish the bottle.",
    pros_th: ["ไม่ต้องสต็อกขวดใหม่", "ทำทีละน้อยได้", "ได้กลิ่นที่ไม่มีขายทั่วไป"],
    pros_en: ["No new bottle on the shelf", "You can work in small amounts", "A flavour you cannot buy"],
    cons_th: ["ต้องใช้ทั้งขวดเป็นเดิมพัน", "ต้องชิมเป็นระยะ ไม่งั้นฝาด", "ถ้าแช่เกินจะแก้ไม่ได้ ต้องทิ้ง"],
    cons_en: ["You commit a whole bottle", "It needs tasting as it goes, or it turns harsh", "Over-steeped cannot be fixed, only binned"],
    steps_th: [
      'เลือกเหล้าฐานที่แรงพอ (ราว 40%) และรสกลาง ๆ ไม่กลบวัตถุดิบ',
      'ชั่งของแห้งหรือของสดใส่ขวด เติมเหล้าท่วม',
      'ชิมทุก 15-30 นาทีในชั่วโมงแรก แล้วเว้นช่วงให้ห่างขึ้นเมื่อใกล้ได้ที่',
      'กรองด้วยผ้าขาวบางหรือกระดาษกรอง เก็บในขวดมืด'
    ],
    steps_en: [
      'Pick a base spirit strong enough (around 40%) and neutral enough not to bury the ingredient.',
      'Weigh the fresh or dry ingredient into a jar and cover it with spirit.',
      'Taste every 15-30 minutes in the first hour, then less often as it approaches the target.',
      'Strain through muslin or a paper filter and store in a dark bottle.'
    ],
    ratios_th: [
      'ของแห้งราว 5-10 กรัมต่อเหล้า 100 มล. เป็นจุดเริ่มต้น',
      'ของสดราว 10-20 กรัมต่อเหล้า 100 มล. และแช่สั้นกว่ามาก',
      'เวลา: พริกและพริกไทยเร็ว (นาทีถึงชั่วโมง) ผลไม้แห้งและเครื่องเทศทั้งเมล็ดช้า (ชั่วโมงถึงวัน)',
      'ถ้าใช้ความร้อนช่วย (sous vide หรืออุ่นอ่อน ๆ) เวลาจะสั้นลงมาก แต่กลิ่นสดจะหาย'
    ],
    ratios_en: [
      'Dry ingredients: about 5-10 g per 100 ml of spirit as a start.',
      'Fresh ingredients: about 10-20 g per 100 ml, and a much shorter steep.',
      'Time: chilli and pepper are fast (minutes to an hour); dried fruit and whole spice are slow (hours to a day).',
      'Heat (sous vide or a gentle warm steep) cuts the time sharply but loses the fresh note.'
    ],
    kit_th: ['ขวดแก้วมีฝา', 'ตาชั่ง', 'ผ้าขาวบางหรือกระดาษกรอง', 'ขวดมืดสำหรับเก็บ'],
    kit_en: ['Lidded jars', 'Scale', 'Muslin or paper filters', 'Dark bottles for storage'],
    keeps_th: 'เก็บได้หลายเดือนถึงปีในขวดมืด ถ้ามีของสดค้างอยู่จะเสียเร็วกว่า จึงต้องกรองให้หมด',
    keeps_en: 'Months to a year in a dark bottle. Anything fresh left in it spoils faster, so strain it all out.',
    notes_th: [
      'แช่นานเกินไปจนได้ความฝาดและขมจากเปลือกหรือเมล็ด',
      'ใช้เหล้าแรงเกินไปกับวัตถุดิบบอบบาง',
      'กรองไม่ละเอียด เศษเล็ก ๆ ทำให้ขุ่นและรสเปลี่ยน',
      'ชิมจากช้อนเดิมทุกครั้งจนปนเปื้อน'
    ],
    notes_en: [
      'Steeping too long, until tannin and bitterness come out of skins and seeds.',
      'Using too strong a spirit on a delicate ingredient.',
      'Filtering loosely, so fine particles cloud it and the taste drifts.',
      'Tasting with the same spoon every time and carrying it over.'
    ]
  },
  {
    id: 'tincture',
    th: 'Tincture และ bitters',
    en: 'Tincture and bitters',
    tag_th: 'กลิ่น',
    tag_en: 'Flavour',
    lead_th: 'Tincture คือการสกัดกลิ่นเข้มข้นด้วยเหล้าแรง ใช้หยดเป็นเครื่องปรุง Bitters คือ tincture หลายตัวผสมกันแล้วเจือจางด้วยน้ำ',
    lead_en: 'A tincture is a concentrated extraction in strong spirit, used by the drop. Bitters are several tinctures blended and diluted with water.',
    what_th: "การสกัดกลิ่นด้วยเหล้าแรงจนเข้มข้น ใช้หยดเป็นเครื่องปรุง และผสมหลายตัวเป็น bitters",
    what_en: "A concentrated extraction in strong spirit, used by the drop, and blended into bitters.",
    why_th: "ใช้เมื่อต้องการปรุงรสระดับหยด และเมื่ออยากมี bitters ของร้านเอง คุ้มถ้าสนใจรายละเอียดรสและมีที่เก็บขวดเล็ก",
    why_en: "Use it for seasoning at the drop level, and for house bitters. Worth it if you care about fine detail and have somewhere to keep small bottles.",
    pros_th: ["ใช้ทีละน้อย ต้นทุนต่อแก้วต่ำ", "เก็บได้เป็นปี", "ปรับ bitters ของร้านได้เอง"],
    pros_en: ["Tiny doses, so cost per drink is low", "Keeps for a year", "Gives the bar its own bitters"],
    cons_th: ["รอ 2-4 สัปดาห์", "ต้องมีตาชั่งละเอียดและฉลากทุกขวด", "ขวดเล็กบานปลายง่ายถ้าไม่ระวัง"],
    cons_en: ["Two to four weeks of waiting", "Needs a fine scale and a label on every bottle", "Small bottles multiply if you are not careful"],
    steps_th: [
      'ชั่งวัตถุดิบแต่ละอย่างแยกกัน บดหยาบ ๆ',
      'เติมเหล้าแรง 60-70% ให้ท่วม ในอัตราวัตถุดิบ 1 ส่วนต่อเหล้า 5-10 ส่วน',
      'เขย่าทุกวัน ทิ้งไว้ 2-4 สัปดาห์',
      'กรองแยกแต่ละตัว เก็บเป็น tincture เดี่ยว ๆ แล้วค่อยผสมเป็น bitters ตามสูตร ชิมและปรับ'
    ],
    steps_en: [
      'Weigh each botanical separately and crush it coarsely.',
      'Cover with strong spirit (60-70%) at 1 part botanical to 5-10 parts spirit.',
      'Shake daily and leave 2-4 weeks.',
      'Strain each one separately, keep them as single tinctures, then blend into bitters, tasting and adjusting.'
    ],
    ratios_th: [
      'วัตถุดิบ 1 : เหล้า 5-10 โดยน้ำหนัก เป็นช่วงมาตรฐาน',
      'bitters สำเร็จรูปมักเจือจางด้วยน้ำให้เหลือราว 40-45% ABV',
      'เวลาสกัด 2-4 สัปดาห์สำหรับรากและเปลือก, สั้นกว่าสำหรับดอกและผล',
      'การใช้: 1-3 dash ต่อแก้ว ถ้าเกินกว่านั้น bitters จะกลายเป็นส่วนผสมหลัก'
    ],
    ratios_en: [
      'Botanical 1 : spirit 5-10 by weight is the standard range.',
      'Finished bitters are usually diluted with water to about 40-45% ABV.',
      'Extraction runs 2-4 weeks for roots and barks, less for flowers and fruit.',
      'Dose: 1-3 dashes per drink; beyond that the bitters become an ingredient, not a seasoning.'
    ],
    kit_th: ['ขวดเล็กมีฝา', 'ตาชั่งละเอียด 0.1 กรัม', 'กระบอกฉีดหรือ dropper', 'กระดาษกรอง'],
    kit_en: ['Small lidded bottles', '0.1 g scale', 'Syringe or droppers', 'Paper filters'],
    keeps_th: 'tincture แรงเก็บได้เป็นปีในขวดมืด bitters ผสมแล้วอยู่ได้หลายเดือนถึงปีเพราะแอลกอฮอล์สูง',
    keeps_en: 'Strong tinctures keep for a year in a dark bottle; blended bitters keep months to a year on the alcohol.',
    notes_th: [
      'ใช้เหล้าแรงเกินไปกับรากและเปลือก ได้ tannin ฝาด',
      'ไม่ชั่งน้ำหนัก บันทึกแค่ "กำมือ" ทำให้ทำซ้ำไม่ได้',
      'ผสมเป็น bitters ตั้งแต่ยังไม่ได้ชิมแต่ละตัว',
      'ใส่ bitters มากเกินจนกลบรสหลักของเครื่องดื่ม'
    ],
    notes_en: [
      'Spirit too strong on roots and barks, which pulls harsh tannin.',
      'Not weighing, so the recipe cannot be repeated.',
      'Blending bitters before tasting each tincture on its own.',
      'Using so much that it buries the drink it was meant to lift.'
    ]
  },
  {
    id: 'fatwash',
    th: 'Fat washing',
    en: 'Fat washing',
    tag_th: 'เนื้อสัมผัส',
    tag_en: 'Texture',
    lead_th: 'ละลายไขมันในเหล้าแล้วแช่เย็นจนไขมันแข็งตัว จับเอาความมันและกลิ่นไว้ เหล้าจะนุ่มขึ้นและได้กลิ่นเนย เบคอน หรือถั่ว',
    lead_en: 'Dissolve fat into spirit, then chill it until the fat sets and lifts out, leaving the roundness and the aroma behind.',
    what_th: "การละลายไขมันในเหล้าแล้วแช่เย็นให้ไขมันแข็งตัวและแยกออก เหลือกลิ่นและความนุ่มไว้",
    what_en: "Dissolving fat into spirit, then chilling it so the fat sets and lifts out, leaving aroma and roundness.",
    why_th: "ใช้เมื่ออยากให้เครื่องดื่มดูแพงขึ้นด้วยกลิ่นเนยหรือถั่ว โดยไม่ต้องซื้อวัตถุดิบแพง คุ้มกับ signature หนึ่งหรือสองตัว",
    why_en: "Use it to make a drink feel more expensive with a butter or nut aroma, without buying costly stock. It pays off on one or two signatures.",
    pros_th: ["ได้ผลชัดกับแขกด้วยต้นทุนต่ำ", "ทำครั้งเดียวใช้ได้หลายสัปดาห์", "ต่อยอดเป็น batch ได้"],
    pros_en: ["A clear result for the guest at low cost", "One batch lasts weeks", "Batches well into a pre-mix"],
    cons_th: ["ต้องมีที่ในช่องแช่แข็ง 1-2 วัน", "ถ้ากรองไม่ดีจะขุ่น", "อายุสั้นกว่าเหล้าเปล่า"],
    cons_en: ["Needs freezer space for a day or two", "Cloudy if you filter badly", "Shorter life than the plain spirit"],
    steps_th: [
      'เทเหล้าลงโถ เติมไขมันที่ละลายแล้ว คนให้เข้ากัน',
      'ทิ้งไว้ 1-2 ชั่วโมงที่อุณหภูมิห้อง หรือ 24 ชั่วโมงในตู้เย็น เพื่อให้กลิ่นออก',
      'แช่ช่องแข็ง 1-2 ชั่วโมงจนไขมันแข็งเป็นแผ่น',
      'เจาะรูหรือตักไขมันออก กรองผ่านกระดาษกรอง 1-2 รอบจนใส'
    ],
    steps_en: [
      'Pour the spirit into a jar, add the melted fat and stir.',
      'Leave 1-2 hours at room temperature, or 24 hours in the fridge, for the flavour to transfer.',
      'Freeze 1-2 hours until the fat sets into a solid layer.',
      'Break or lift the fat off and filter through a paper filter once or twice until clear.'
    ],
    ratios_th: [
      'ไขมัน 20-30 กรัมต่อเหล้า 100 มล. เป็นช่วงที่ใช้จริง',
      'เนยต้อง clarified ก่อน เพราะน้ำในเนยจะทำให้ขุ่นและเสียไว',
      'เวลาขึ้นกับไขมัน: เบคอนและเนยให้กลิ่นเร็ว น้ำมันมะกอกและงาช้ากว่า',
      'ถ้าต้องการกลิ่นเบา ให้ใช้ไขมัน 10 กรัมต่อ 100 มล.'
    ],
    ratios_en: [
      '20-30 g fat per 100 ml spirit is the working range.',
      'Clarify butter first: the water in it clouds the spirit and shortens its life.',
      'Time depends on the fat: bacon and butter give up flavour fast, olive and sesame oil more slowly.',
      'For a lighter touch, 10 g per 100 ml.'
    ],
    kit_th: ['โถแก้วมีฝา', 'ตาชั่ง', 'ช่องแช่แข็ง', 'กระดาษกรองและกรวย'],
    kit_en: ['Lidded jar', 'Scale', 'Freezer space', 'Paper filters and a funnel'],
    keeps_th: 'เก็บได้หลายเดือนในตู้เย็นหรือช่องแข็ง เพราะไขมันถูกแยกออกไปแล้ว ถ้ายังขุ่นอยู่ให้กรองซ้ำ',
    keeps_en: 'Months in the fridge or freezer once the fat is out. If it is still cloudy, filter it again.',
    notes_th: [
      'ไม่แช่เย็นนานพอ ไขมันจึงไม่แข็งตัวเต็มที่และแยกออกไม่หมด',
      'ใช้เนยที่ไม่ clarified ทำให้น้ำปนและขุ่น',
      'กรองรอบเดียวแล้วยังมีเศษไขมันลอยอยู่',
      'ใช้ไขมันมากเกินจนเหล้ามันเกินไปและขุ่นถาวร'
    ],
    notes_en: [
      'Not chilling long enough, so the fat never fully sets and does not all come out.',
      'Using unclarified butter, which leaves water in the spirit.',
      'One pass through the filter while fat is still suspended.',
      'Too much fat, which leaves the spirit greasy and permanently cloudy.'
    ]
  },
  {
    id: 'milkwash',
    th: 'Milk washing (การตกตะกอนให้ใส)',
    en: 'Milk washing (clarification)',
    tag_th: 'เนื้อสัมผัส',
    tag_en: 'Texture',
    lead_th: 'กรดในเครื่องดื่มทำให้โปรตีนนมจับตัวเป็นก้อน แล้วก้อนนั้นดูดเอาสารฝาดและสีออกไป เหลือของเหลวใสและนุ่มขึ้น',
    lead_en: 'Acid curdles the milk protein, and the curds carry off tannin and colour, leaving a clear, rounder liquid.',
    what_th: "การทำให้กรดจับตัวนม แล้วกรองเอาเฉพาะของเหลวใสที่ได้",
    what_en: "Curdling milk with acid, then filtering off only the clear liquid.",
    why_th: "ใช้เมื่ออยากได้เครื่องดื่มที่ใสแต่เนื้อนุ่ม และเมื่ออยากทำ batch ที่มีน้ำผลไม้ให้อยู่ได้นานขึ้น คุ้มถ้ามีเครื่องดื่มเดียวที่ขายดีพอ",
    why_en: "Use it for a clear drink with a soft body, and to make a batched citrus drink that holds. Worth it for one drink that sells well.",
    pros_th: ["เนื้อสัมผัสนุ่มและใส", "ลดความฝาดของเหล้า", "batch แล้วเสิร์ฟเร็ว"],
    pros_en: ["Soft texture and clarity", "Takes the edge off harsh spirit", "Batches and serves fast"],
    cons_th: ["ช้าและกินวัตถุดิบ (ได้คืนน้อยกว่าที่ผสม)", "ต้องมีที่ตู้เย็นและกรองหลายรอบ", "อยู่ได้ 1-2 สัปดาห์ และขุ่นง่ายถ้าบีบก้อน"],
    cons_en: ["Slow, and it costs yield (you get back less than you put in)", "Needs fridge space and several passes", "One to two weeks of life, and it clouds if you press the curds"],
    steps_th: [
      'ผสมเครื่องดื่มทั้งหมดรวมกรดให้เข้ากันก่อน',
      'เทนมลงในส่วนผสมช้า ๆ คนเบา ๆ ให้ทั่ว ปล่อยให้จับตัว 15-30 นาที',
      'กรองผ่านผ้าขาวบางหรือ cheesecloth ปล่อยให้ไหลเอง ห้ามบีบ',
      'กรองซ้ำผ่านกระดาษกรองจนใส ไม่ต้องกด'
    ],
    steps_en: [
      'Mix the drink, acid included, first.',
      'Pour the milk in slowly, stir gently, and let it curdle for 15-30 minutes.',
      'Strain through muslin or cheesecloth and let it drip on its own; do not press it.',
      'Pass it again through a paper filter until clear, still without pressing.'
    ],
    ratios_th: [
      'นมราว 1 ส่วนต่อส่วนผสม 4 ส่วน (นมราว 20-25% ของปริมาตร) เป็นจุดเริ่มต้น',
      'ต้องมีกรดจริง ๆ ราว 20-30 มล. ต่อลิตรจึงจะจับตัวได้ ถ้ากรดไม่พอจะขุ่น',
      'ถ้าเครื่องดื่มมีน้ำตาลสูง การจับตัวจะช้าลง',
      'จำนวนรอบกรองขึ้นกับความใสที่ต้องการ 2-4 รอบถือว่าปกติ'
    ],
    ratios_en: [
      'About 1 part milk to 4 parts drink (20-25% of the volume) as a start.',
      'It needs real acid, roughly 20-30 ml per litre, to curdle; too little and it stays cloudy.',
      'High sugar slows the curdling.',
      'The number of passes depends on the clarity you want; 2-4 is normal.'
    ],
    kit_th: ['โถใหญ่', 'ผ้าขาวบาง', 'กระชอน', 'กระดาษกรอง', 'ตู้เย็น'],
    kit_en: ['Large jar', 'Muslin', 'Strainer', 'Paper filters', 'Fridge'],
    keeps_th: 'เก็บตู้เย็นได้ราว 1-2 สัปดาห์ เพราะนมและน้ำผลไม้ยังเป็นของสด',
    keeps_en: 'About 1-2 weeks in the fridge: the milk and juice are still fresh ingredients.',
    notes_th: [
      'กรดไม่พอ ตะกอนจับตัวไม่หมดและของเหลวขุ่น',
      'บีบก้อนนมเพื่อเร่ง กลับได้ความขุ่นและรสฝาดคืนมา',
      'ข้ามการกรองด้วยกระดาษ ทำให้ยังมีเศษเล็ก ๆ ลอย',
      'ทิ้งไว้นานเกินไปก่อนกรอง จนกลิ่นนมเปลี่ยน'
    ],
    notes_en: [
      'Too little acid, so the curds never fully form and the liquid stays cloudy.',
      'Squeezing the curds to speed it up, which puts the cloudiness and tannin back.',
      'Skipping the paper filter, leaving fine particles behind.',
      'Leaving it too long before straining, until the milk turns.'
    ]
  },
  {
    id: 'clearice',
    th: 'Clear ice (น้ำแข็งใส)',
    en: 'Clear ice',
    tag_th: 'อุปกรณ์',
    tag_en: 'Kit',
    lead_th: 'น้ำแข็งขุ่นเพราะฟองอากาศถูกดันเข้าข้างในขณะที่น้ำแข็งตัวจากทุกด้านพร้อมกัน ถ้าให้แข็งจากด้านบนด้านเดียว ฟองอากาศจะถูกดันลงล่างและตัดทิ้งได้',
    lead_en: 'Ice goes cloudy because air is pushed inward as it freezes from all sides at once. Freeze it from the top down and the air is pushed to the bottom where you can cut it away.',
    what_th: "น้ำแข็งที่แช่แข็งจากด้านบนลงมา ฟองอากาศจึงถูกดันลงไปรวมที่ก้นและตัดทิ้งได้",
    what_en: "Ice frozen from the top down, so the air is pushed to the bottom and cut away.",
    why_th: "ใช้เมื่ออยากให้น้ำแข็งละลายช้าและแก้วดูดี คุ้มถ้ามีที่ช่องแช่แข็ง เพราะต้นทุนต่อก้อนถูกมาก",
    why_en: "Use it when you want slow dilution and a good-looking glass. Worth it if you have freezer space, because the cost per cube is tiny.",
    pros_th: ["ต้นทุนต่อก้อนต่ำ", "ละลายช้า เครื่องดื่มไม่เจือจางเร็ว", "แขกเห็นความต่างทันที"],
    pros_en: ["Cheap per cube", "Melts slowly, so the drink holds", "Guests notice immediately"],
    cons_th: ["ใช้เวลา 24-48 ชั่วโมง", "กินที่ช่องแช่แข็ง", "ตัดต้องใช้แรงและแตกง่าย"],
    cons_en: ["24-48 hours of freezing", "Takes freezer space", "Cutting takes effort and breaks easily"],
    steps_th: [
      'ใส่น้ำในกล่องหรือถังที่หุ้มฉนวน ปล่อยให้แข็งช้า ๆ ในช่องแช่แข็ง 24-48 ชั่วโมง',
      'เอาก้อนออกมา พักให้ผิวละลายเล็กน้อย',
      'ตัดหรือเคาะเอาเฉพาะส่วนล่างที่ขุ่นออก',
      'ตัดเป็นก้อนตามต้องการ เก็บในถุงหรือกล่องในช่องแช่แข็ง'
    ],
    steps_en: [
      'Fill an insulated box or cooler and let it freeze slowly in the freezer for 24-48 hours.',
      'Take the block out and let the surface temper slightly.',
      'Cut or tap away the cloudy bottom section.',
      'Cut into cubes and store them in a bag or box in the freezer.'
    ],
    ratios_th: [
      'เวลา: 24-48 ชั่วโมงขึ้นกับขนาดกล่องและความเย็นของตู้',
      'น้ำกรองหรือน้ำต้มสุกให้ผลใสกว่า แต่วิธีการสำคัญกว่าคุณภาพน้ำ',
      'ก้อนใหญ่ละลายช้ากว่าและเจือจางช้ากว่า ใช้ 5x5 ซม. ขึ้นไปสำหรับ rocks',
      'ถ้าไม่มีกล่องหุ้มฉนวน ใช้ถ้วยโฟมหรือกระติกน้ำแข็งก็ได้ผลใกล้กัน'
    ],
    ratios_en: [
      'Time: 24-48 hours depending on the box size and how cold the freezer runs.',
      'Filtered or boiled water is clearer, but the method matters more than the water.',
      'A bigger cube melts and dilutes more slowly; 5x5 cm and up for a rocks pour.',
      'No insulated box? A foam cup or a small cooler works nearly as well.'
    ],
    kit_th: ['กล่องหุ้มฉนวนหรือ cooler', 'มีดตัดน้ำแข็งหรือเลื่อยเล็ก', 'ถุงหรือกล่องเก็บ', 'ถาดรอง'],
    kit_en: ['Insulated box or small cooler', 'Ice saw or a small knife', 'Storage bags or boxes', 'A tray to work over'],
    keeps_th: 'เก็บในช่องแช่แข็งได้เป็นสัปดาห์ในถุงที่ปิดสนิท เพื่อไม่ให้ดูดกลิ่นอาหาร',
    keeps_en: 'Weeks in the freezer in a sealed bag, so it does not pick up food smells.',
    notes_th: [
      'แช่เร็วเกินไป (กล่องบางหรือตู้เย็นจัด) ทำให้น้ำแข็งขุ่น',
      'ตัดขณะน้ำแข็งยังเย็นจัด ทำให้แตก',
      'เก็บในถุงเปิด ทำให้ผิวแห้งและดูดกลิ่น',
      'ใช้น้ำประปาที่มีแร่ธาตุสูงโดยไม่กรอง'
    ],
    notes_en: [
      'Freezing too fast (thin box, very cold freezer), which clouds the block.',
      'Cutting while the ice is at full freezer temperature, so it cracks.',
      'Storing in an open bag, so it dries out and takes on smells.',
      'Using hard tap water without filtering it.'
    ]
  },
  {
    id: 'carbonation',
    th: 'Carbonation (อัดแก๊ส)',
    en: 'Carbonation',
    tag_th: 'อุปกรณ์',
    tag_en: 'Kit',
    lead_th: 'การอัดแก๊สได้ผลดีเมื่อของเหลวเย็นจัดและมีที่ว่างเหนือของเหลวน้อย แก๊สละลายในของเหลวเย็นได้มากกว่าเสมอ',
    lead_en: 'Carbonation works when the liquid is very cold and there is little headspace: gas always dissolves better in a cold liquid.',
    what_th: "การอัดแก๊ส CO2 ลงในของเหลวให้มีฟอง",
    what_en: "Dissolving CO2 into a liquid so it carries bubbles.",
    why_th: "ใช้เมื่ออยากมีโซดาหรือไฮบอลของร้านเองที่ฟองสม่ำเสมอ คุ้มถ้าขายไฮบอลทุกวันหรือมีเครื่องดื่มอัดแก๊สเป็น signature",
    why_en: "Use it for house soda or a highball with consistent fizz. Worth it if you sell highballs daily or have a carbonated signature.",
    pros_th: ["คุมฟองได้เอง", "ทำโซดารสของร้านได้", "ต้นทุนต่อแก้วต่ำเมื่อมีอุปกรณ์แล้ว"],
    pros_en: ["You control the fizz", "House-flavoured soda", "Cheap per serve once the kit is bought"],
    cons_th: ["อุปกรณ์มีราคา", "ต้องแช่เย็นจัด 12-24 ชั่วโมง", "ขวดแรงดันต้องระวังความปลอดภัย"],
    cons_en: ["The kit costs money", "Needs hard chilling for 12-24 hours", "Pressurised bottles are a safety matter"],
    steps_th: [
      'แช่ของเหลวในตู้เย็นจนเย็นจัด (2-4 องศา) อย่างน้อย 2 ชั่วโมง',
      'เติมให้เต็มขวด เหลือที่ว่างแค่คอขวด',
      'อัดแก๊สตามแรงดันที่ตั้งไว้ แล้วแช่ต่ออย่างน้อย 12-24 ชั่วโมง',
      'ค่อย ๆ ปล่อยแรงดันก่อนเปิด อย่าเขย่า'
    ],
    steps_en: [
      'Chill the liquid hard (2-4°C) for at least 2 hours.',
      'Fill the bottle so only the neck is headspace.',
      'Charge to your set pressure and leave it a further 12-24 hours.',
      'Vent the pressure slowly before opening, and never shake it.'
    ],
    ratios_th: [
      'แรงดัน 40-50 psi ที่ 2-4 องศา ทิ้งไว้ 24 ชั่วโมง ให้ฟองแน่นสำหรับไฮบอล',
      '30-40 psi ทิ้งไว้ 12 ชั่วโมง ให้ฟองเบากว่า เหมาะกับเครื่องดื่มที่ไม่อยากให้ซ่าเกิน',
      'soda siphon ใช้ 1-2 charge ตามขนาดขวด',
      'ระดับแก๊สที่ต้องการขึ้นกับสไตล์เครื่องดื่ม ไม่มีตัวเลขเดียวสำหรับทุกอย่าง'
    ],
    ratios_en: [
      '40-50 psi at 2-4°C for 24 hours gives tight bubbles for a highball.',
      '30-40 psi for 12 hours is lighter, for drinks that should not fizz hard.',
      'A soda siphon takes 1-2 charges depending on the bottle size.',
      'The right level depends on the drink style; there is no single number.'
    ],
    kit_th: ['ขวดอัดแก๊สหรือ soda siphon', 'ถัง CO2 และ regulator', 'ตู้เย็น', 'ผ้าสำหรับจับขวด'],
    kit_en: ['Carbonation bottle or soda siphon', 'CO2 tank and regulator', 'Fridge', 'A cloth for handling cold bottles'],
    keeps_th: 'เครื่องดื่มอัดแก๊สอยู่ได้ 2-3 วันในตู้เย็นถ้าปิดฝาแน่น ฟองจะค่อย ๆ ลดลงทุกครั้งที่เปิด',
    keeps_en: 'Two to three days in a sealed bottle in the fridge; every opening costs carbonation.',
    notes_th: [
      'อัดแก๊สตอนของเหลวอุ่น แก๊สละลายได้น้อยและฟองหยาบ',
      'เติมขวดจนเต็มเกินไปจนไม่มีที่ให้แก๊ส',
      'เขย่าหรือเปิดเร็วหลังอัด ทำให้พุ่ง',
      'ลืมว่ามีน้ำตาลหรือเนื้อผลไม้อยู่ จะเกิดฟองล้นตอนปล่อยแรงดัน'
    ],
    notes_en: [
      'Carbonating warm liquid: less gas dissolves and the bubbles are coarse.',
      'Overfilling so there is no room for gas.',
      'Shaking or opening too soon after charging, so it foams over.',
      'Forgetting that sugar or fruit solids make it foam hard when you vent it.'
    ]
  },
  {
    id: 'garnish',
    th: 'Garnish prep (อบแห้ง, twist, ขอบแก้ว)',
    en: 'Garnish prep (dehydration, twists, rims)',
    tag_th: 'การเสิร์ฟ',
    tag_en: 'Service',
    lead_th: 'การตกแต่งที่ดีต้องกินได้ หอม และเตรียมไว้ล่วงหน้าให้พร้อมใช้ในกะ ไม่ใช่ทำตอนแขกยืนรอ',
    lead_en: 'A good garnish is edible, aromatic and prepped before service, not cut while a guest waits.',
    what_th: "การเตรียมของตกแต่งไว้ล่วงหน้า ทั้งอบแห้ง ปอก twist และทำขอบแก้ว",
    what_en: "Preparing garnish ahead: dehydrating, cutting twists and preparing rims.",
    why_th: "ใช้ทุกวัน เพราะเป็นสิ่งที่ทำให้เสิร์ฟเร็วและแก้วดูพร้อม คุ้มเสมอถ้าเตรียมตอนเช้าก่อนเปิดร้าน",
    why_en: "Every day: it is what makes service fast and the glass look finished. Always worth thirty minutes before opening.",
    pros_th: ["เสิร์ฟเร็วขึ้นมาก", "ลดของเสียเพราะเตรียมตามจำนวน", "แก้วดูดีขึ้นทันที"],
    pros_en: ["Much faster service", "Less waste when you prep to a count", "The glass looks finished"],
    cons_th: ["ของสดต้องทำใหม่ทุกกะ", "ของอบแห้งดูดความชื้นถ้าเก็บไม่ดี", "ใช้เวลาช่วงเช้าทุกวัน"],
    cons_en: ["Fresh items must be redone every shift", "Dried goods take on moisture if stored badly", "Costs morning time every day"],
    steps_th: [
      'อบแห้ง: ฝานบาง 2-3 มม. อบที่ 60-65 องศา 2-4 ชั่วโมง หรือใช้เครื่อง dehydrator จนกรอบ',
      'Twist: ปอกผิวเป็นแผ่นกว้าง บีบน้ำมันลงบนผิวเครื่องดื่มแล้ววางขอบแก้ว',
      'ขอบแก้ว: ใช้มะนาวหรือน้ำเชื่อมแตะขอบบาง ๆ แล้วจุ่มเกลือหรือน้ำตาล เฉพาะขอบนอก',
      'เก็บแยกถุง ปิดสนิท กันความชื้น'
    ],
    steps_en: [
      'Dehydrate: slice 2-3 mm thin and dry at 60-65°C for 2-4 hours, or in a dehydrator, until crisp.',
      'Twist: cut a wide strip of peel, express the oil over the drink and set it on the rim.',
      'Rim: wet the rim lightly with lime or syrup and dip it in salt or sugar, on the outside edge only.',
      'Store each type in its own sealed bag, away from moisture.'
    ],
    ratios_th: [
      'อบแห้งที่ 60-65 องศา ไม่เกินนั้น เพราะน้ำตาลจะไหม้และสีเปลี่ยนก่อนแห้ง',
      'ขอบแก้ว: เกลือกับน้ำตาล 1:1 สำหรับ rims ที่ต้องการทั้งสองอย่าง',
      'ความหนาผิวที่ปอก 2-3 มม. พอให้มีน้ำมัน แต่ไม่ติดเปลือกขาว',
      'เวลาเก็บ: ผลไม้อบแห้ง 2-4 สัปดาห์ในถุงปิดสนิท, ผิวสดใช้ภายในกะ'
    ],
    ratios_en: [
      'Dry at 60-65°C and no higher: above that the sugar burns and the colour turns before it dries.',
      'Rims: salt and sugar 1:1 when you want both.',
      'Peel 2-3 mm thick: enough for the oil, without the pith.',
      'Keeping: dried fruit 2-4 weeks in a sealed bag; fresh peel within the shift.'
    ],
    kit_th: ['มีดบางหรือ mandoline', 'เครื่อง dehydrator หรือเตาอบ', 'ถุงซิป', 'ถาดเกลือและน้ำตาล'],
    kit_en: ['Sharp knife or mandoline', 'Dehydrator or oven', 'Zip bags', 'Salt and sugar trays'],
    keeps_th: 'ของอบแห้งอยู่ได้หลายสัปดาห์ในถุงปิดสนิท ผิวสดและ twist ต้องทำใหม่ทุกกะ',
    keeps_en: 'Dried garnishes keep weeks sealed; fresh peel and twists need making each shift.',
    notes_th: [
      'ฝานหนาเกินไป แห้งไม่ทั่วและขม',
      'อบร้อนเกิน ทำให้น้ำตาลไหม้และสีคล้ำ',
      'แตะขอบแก้วทั้งวงหรือเปียกเกินไป ทำให้แก้วเลอะและมือแขกเปื้อน',
      'ปอกผิวติดเปลือกขาว twist จึงขม'
    ],
    notes_en: [
      'Slicing too thick, so it dries unevenly and turns bitter.',
      'Drying too hot, which burns the sugar and darkens the colour.',
      'Wetting the whole rim or over-wetting it, so the glass is messy and the guest sticky.',
      'Cutting twists with pith, which makes them bitter.'
    ]
  },
  {
    id: 'batching',
    th: 'Batching (ผสมล่วงหน้า)',
    en: 'Batching',
    tag_th: 'การทำงาน',
    tag_en: 'Service',
    lead_th: 'การ batch คือผสมส่วนที่ผสมได้ล่วงหน้าไว้เป็นขวดเดียว เหลือแค่เติมน้ำแข็งและตกแต่งหน้างาน ต้องคิดน้ำที่ละลายจากน้ำแข็งไว้ด้วยเสมอ',
    lead_en: 'Batching is mixing the parts that can be mixed ahead into one bottle, leaving only ice and garnish for service. Always account for the water the ice will add.',
    what_th: "การผสมเครื่องดื่มล่วงหน้าเป็นขวดเดียว เหลือแค่เติมน้ำแข็งและตกแต่งตอนเสิร์ฟ",
    what_en: "Mixing a drink ahead into one bottle, leaving only ice and garnish for service.",
    why_th: "ใช้เมื่อทำคนเดียวและมีช่วงที่แขกมาพร้อมกัน คุ้มที่สุดสำหรับบาร์คนเดียว เพราะลดทั้งเวลาและความผิดพลาดตอนกดดัน",
    why_en: "Use it when you work alone and guests arrive together. It is the biggest win for a one-person bar: less time and fewer mistakes under pressure.",
    pros_th: ["เสิร์ฟเร็วและสม่ำเสมอ", "ลดความผิดพลาดตอนคนเยอะ", "เตรียมตอนบาร์ว่างได้"],
    pros_en: ["Fast and consistent service", "Fewer mistakes when it is busy", "You prep it while the bar is quiet"],
    cons_th: ["กินที่ตู้เย็น", "น้ำผลไม้สดจำกัดอายุไว้ 2-3 วัน", "ปรับรสตามแขกทีละแก้วไม่ได้"],
    cons_en: ["Takes fridge space", "Fresh juice caps it at two to three days", "You cannot tweak a single glass to the guest"],
    steps_th: [
      'คูณสูตรด้วยจำนวนที่ต้องการ ชั่งทุกอย่างเป็นกรัมหรือมิลลิลิตร',
      'เติมน้ำสะอาดในปริมาณที่น้ำแข็งจะให้ (ดูล่าง) แล้วคนให้เข้ากัน',
      'แช่ตู้เย็นอย่างน้อย 4 ชั่วโมงก่อนเสิร์ฟ เพื่อไม่ให้ละลายน้ำแข็งมากเกิน',
      'ติดฉลากชื่อ วันที่ และปริมาณต่อแก้ว'
    ],
    steps_en: [
      'Multiply the recipe by the number of serves and weigh everything in grams or millilitres.',
      'Add the water the ice would have contributed (below) and stir it in.',
      'Chill at least 4 hours before service so it does not melt the ice on the way to the glass.',
      'Label the bottle with the drink, the date and the measure per serve.'
    ],
    ratios_th: [
      'น้ำที่เติมล่วงหน้า: ราว 20-25% ของปริมาตรสำหรับสูตรที่เขย่า และ 15-20% สำหรับสูตรที่กวน เป็นค่าที่ใช้กันในบาร์',
      'น้ำผลไม้สด: ใส่เฉพาะ batch ที่จะใช้ภายใน 2-3 วัน ถ้านานกว่านั้นให้คั้นหน้างาน',
      'โซดาและของอัดแก๊ส: เติมทีหลังเสมอ อย่า batch รวมไว้',
      'อัตราส่วนขึ้นกับขนาดน้ำแข็งและเวลาเสิร์ฟ ถ้าเสิร์ฟช้าให้ลดน้ำที่เติมลง'
    ],
    ratios_en: [
      'Pre-added water: about 20-25% of the volume for a shaken drink, 15-20% for a stirred one. These are the working bar figures.',
      'Fresh juice: only batch it if it will be used within 2-3 days; beyond that, press to order.',
      'Soda and anything carbonated: add at service, never in the batch.',
      'The right figure depends on your ice and your service speed: slower service, less pre-added water.'
    ],
    kit_th: ['ขวดแก้วหรือถังมีฝา', 'ตาชั่ง', 'ที่รัดขวด', 'ฉลากและปากกา'],
    kit_en: ['Lidded bottles or a jug', 'Scale', 'Funnel', 'Labels and a marker'],
    keeps_th: 'สูตรที่ไม่มีน้ำผลไม้สดอยู่ได้ 1-2 สัปดาห์ในตู้เย็น สูตรที่มีน้ำผลไม้สดให้ถือว่า 2-3 วัน',
    keeps_en: 'One to two weeks in the fridge without fresh juice; two to three days with it.',
    notes_th: [
      'ลืมเติมน้ำล่วงหน้า แล้วเครื่องดื่มเจือจางไม่เท่ากันทุกแก้ว',
      'batch น้ำผลไม้สดไว้นานจนออกซิไดซ์และรสเปลี่ยน',
      'ผสมโซดาลงใน batch ทำให้ฟองหาย',
      'ไม่ติดฉลาก ทำให้ไม่รู้ว่าขวดไหนคืออะไรและทำเมื่อไร'
    ],
    notes_en: [
      'Forgetting the pre-added water, so every glass dilutes differently.',
      'Batching fresh juice so far ahead that it oxidises and the taste turns.',
      'Putting soda in the batch, which loses the fizz.',
      'No label, so nobody knows what is in the bottle or when it was made.'
    ]
  }
];
