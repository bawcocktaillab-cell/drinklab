/* DrinkLab Thai vocabulary
   The rum dataset carries a Thai overlay (data/th/*.json); gin, whisky, tequila and the
   rest are stored in one language only, so their short labels (style family, country,
   comparison columns) reach the UI in English. This module supplies Thai for those
   labels so the TH/EN toggle governs every visible string: bottle names, brand names
   and units stay Latin in Thai mode, nothing else does. */

const TH_COUNTRY = {
  'Argentina': 'อาร์เจนตินา', 'Australia': 'ออสเตรเลีย', 'Barbados': 'บาร์เบโดส',
  'Bermuda': 'เบอร์มิวดา', 'Brazil': 'บราซิล', 'British Virgin Islands': 'หมู่เกาะบริติชเวอร์จิน',
  'Canada': 'แคนาดา', 'China': 'จีน', 'Cuba': 'คิวบา', 'Dominican Republic': 'สาธารณรัฐโดมินิกัน',
  'Finland': 'ฟินแลนด์', 'France': 'ฝรั่งเศส', 'Germany': 'เยอรมนี',
  'Guadeloupe (France)': 'กวาเดอลูป (ฝรั่งเศส)', 'Guatemala': 'กัวเตมาลา', 'Guyana': 'กายอานา',
  'Guyana (blend)': 'กายอานา (เบลนด์)', 'Haiti': 'เฮติ', 'Hong Kong': 'ฮ่องกง', 'India': 'อินเดีย',
  'Indonesia': 'อินโดนีเซีย', 'Ireland': 'ไอร์แลนด์', 'Italy': 'อิตาลี', 'Jamaica': 'จาเมกา',
  'Japan': 'ญี่ปุ่น', 'Martinique (France)': 'มาร์ตินีก (ฝรั่งเศส)', 'Mexico': 'เม็กซิโก',
  'Netherlands': 'เนเธอร์แลนด์', 'New Zealand': 'นิวซีแลนด์', 'Nicaragua': 'นิการากัว',
  'Panama': 'ปานามา', 'Philippines': 'ฟิลิปปินส์', 'Puerto Rico': 'เปอร์โตริโก',
  'Scotland': 'สกอตแลนด์', 'Singapore': 'สิงคโปร์', 'South Africa': 'แอฟริกาใต้', 'Spain': 'สเปน',
  'South Korea': 'เกาหลีใต้', 'Korea': 'เกาหลี', 'Republic of Korea': 'เกาหลีใต้', 'North Korea': 'เกาหลีเหนือ',
  'Sri Lanka': 'ศรีลังกา', 'Sweden': 'สวีเดน', 'Thailand': 'ไทย',
  'Trinidad and Tobago': 'ตรินิแดดและโตเบโก', 'Trinidad (bottled in France)': 'ตรินิแดด (บรรจุขวดในฝรั่งเศส)',
  'USA': 'สหรัฐอเมริกา', 'United States': 'สหรัฐอเมริกา', 'United Kingdom': 'สหราชอาณาจักร',
  'Venezuela': 'เวเนซุเอลา',
  'Barbados and Jamaica (bottled in France)': 'บาร์เบโดสและจาเมกา (บรรจุขวดในฝรั่งเศส)',
  'Barbados, Jamaica and Guyana (blended in France)': 'บาร์เบโดส จาเมกา และกายอานา (เบลนด์ในฝรั่งเศส)',
  'Caribbean blend, bottled by Diageo (US Virgin Islands distillery)': 'คาริบเบียนเบลนด์ (บรรจุโดย Diageo โรงกลั่นหมู่เกาะเวอร์จินสหรัฐ)',
  'Produced for Pernod Ricard (label lists Canada for some bottlings)': 'ผลิตให้เปอร์โนด์ ริคาร์ (ฉลากบางรุ่นระบุแคนาดา)',
  'Barbados (rum); United States (brand)': 'บาร์เบโดส (รัม); สหรัฐอเมริกา (แบรนด์)',
  'Trinidad and Tobago (distilled); United States (brand)': 'ตรินิแดดและโตเบโก (กลั่น); สหรัฐอเมริกา (แบรนด์)',
  'United Kingdom (blend of Caribbean rums)': 'สหราชอาณาจักร (เบลนด์รัมคาริบเบียน)',
  'United Kingdom (brand); Caribbean rum': 'สหราชอาณาจักร (แบรนด์); รัมคาริบเบียน',
  'Denmark': 'เดนมาร์ก',
  'Switzerland': 'สวิตเซอร์แลนด์',
  'Georgia': 'จอร์เจีย',
  'Ukraine': 'ยูเครน',
  'Poland': 'โปแลนด์',
  'Russia': 'รัสเซีย',
  'Latvia': 'ลัตเวีย',
  'Iceland': 'ไอซ์แลนด์',
  'Kazakhstan': 'คาซัคสถาน',
  'Kazakhstan / European Union': 'คาซัคสถาน / สหภาพยุโรป',
  'United Kingdom (Scotland)': 'สหราชอาณาจักร (สกอตแลนด์)',
  'France (made for the European brand)': 'ฝรั่งเศส (ผลิตสำหรับแบรนด์ยุโรป)',
  'Russia (distilled in Latvia for export)': 'รัสเซีย (กลั่นในลัตเวียเพื่อส่งออก)',
  'Poland (United Kingdom brand)': 'โปแลนด์ (แบรนด์สหราชอาณาจักร)',
  'Georgia (origin), distilled in France': 'จอร์เจีย (กำเนิด) กลั่นในฝรั่งเศส'
};

/* style families: the wording the dataset uses, in Thai */
const TH_STYLE = {
  /* rum */
  'Aged Cuban rum': 'รัมคิวบาบ่มไม้', 'Aged Demeraran rum': 'รัมเดเมอราราบ่มไม้',
  'Aged Dominican rum': 'รัมโดมินิกันบ่มไม้', 'Aged Guatemalan rum': 'รัมกัวเตมาลาบ่มไม้',
  'Aged Jamaican blended rum': 'รัมจาเมกาเบลนด์บ่มไม้', 'Aged Nicaraguan rum': 'รัมนีการากัวบ่มไม้',
  'Aged Panamanian rum': 'รัมปานามาบ่มไม้', 'Aged Puerto Rican rum': 'รัมเปอร์โตริโกบ่มไม้',
  'Aged Thai sipping rum': 'รัมไทยบ่มไม้สำหรับดื่มเปล่า', 'Aged Trinidadian rum': 'รัมตรินิแดดบ่มไม้',
  'Aged Venezuelan rum': 'รัมเวเนซุเอลาบ่มไม้', 'Aged sipping rum': 'รัมบ่มไม้สำหรับดื่มเปล่า',
  'Barbados blended rum': 'รัมบาร์เบโดสแบบเบลนด์', 'Barbados estate rum': 'รัมบาร์เบโดสจากไร่',
  'Bermuda black rum': 'รัมดำเบอร์มิวดา', 'Cane-juice white rum': 'รัมขาวน้ำอ้อย',
  'Coconut rum liqueur': 'รัมมะพร้าว (เหล้าหวาน)', 'Demerara rum': 'รัมเดเมอรารา',
  'Double-aged dark rum blend': 'รัมดำเบลนด์บ่มสองถัง', 'Haitian cane-juice rum': 'รัมเฮติน้ำอ้อย',
  'Jamaican blended rum': 'รัมจาเมกาเบลนด์', 'Jamaican dark rum': 'รัมดำจาเมกา',
  'Jamaican high-ester pot still': 'หม้อกลั่นจาเมกาเอสเทอร์สูง',
  'Jamaican pot still': 'หม้อกลั่นจาเมกา', 'Jamaican white overproof': 'รัมขาวจาเมกาโอเวอร์พรูฟ',
  'Navy rum': 'เนวีรัม', 'Overproof blended navy rum': 'เนวีรัมเบลนด์โอเวอร์พรูฟ',
  'Overproof dark rum': 'รัมดำโอเวอร์พรูฟ', 'Overproof white rum': 'รัมขาวโอเวอร์พรูฟ',
  'Philippine rum': 'รัมฟิลิปปินส์', 'Rhum agricole blanc': 'รัมอากริโกลขาว',
  'Rhum agricole vieux': 'รัมอากริโกลบ่มไม้', 'Spiced rum': 'รัมสไปซ์',
  'Spiced / flavoured rum': 'รัมสไปซ์/แต่งกลิ่น',
  'Thai aged rum': 'รัมไทยบ่มไม้', 'Thai agricole rum': 'รัมไทยอากริโกล',
  'Thai cane-juice rum': 'รัมไทยน้ำอ้อย', 'Thai community white spirit': 'เหล้าขาวพื้นบ้านไทย',
  'Thai craft': 'คราฟต์ไทย', 'Thai flavoured rum / Thai spirit': 'รัมแต่งกลิ่นไทย/เหล้าไทย',
  'Thai rice spirit': 'เหล้าข้าวไทย', 'White rum': 'รัมขาว',
  'White/light aged rum': 'รัมขาว/เบาบ่มไม้', 'other': 'อื่น ๆ',
  /* gin */
  'Contemporary': 'ร่วมสมัย', 'London Dry': 'ลอนดอนดราย', 'Navy Strength': 'เนวีสเตร็งธ์',
  'Navy strength': 'เนวีสเตร็งธ์', 'Old Tom': 'โอลด์ทอม', 'Plymouth': 'พลิมัท',
  'Sloe Gin': 'สโลวจิน', 'Genever': 'เยเนเวอร์', 'New western': 'นิวเวสเทิร์น',
  'Flavoured gin': 'จินแต่งกลิ่น', 'Flavoured': 'แต่งกลิ่น',
  /* whisky */
  'Blended Irish whiskey': 'ไอริชวิสกี้เบลนด์', 'Blended Scotch': 'สก็อตช์เบลนด์',
  'Blended malt': 'มอลต์เบลนด์', 'Blended malt Scotch': 'สก็อตช์มอลต์เบลนด์',
  'Bourbon': 'เบอร์เบิน', 'Wheated bourbon': 'เบอร์เบินข้าวสาลี',
  'Campbeltown single malt': 'ซิงเกิลมอลต์แคมป์เบลทาวน์',
  'Highland single malt': 'ซิงเกิลมอลต์ไฮแลนด์', 'Island single malt': 'ซิงเกิลมอลต์หมู่เกาะ',
  'Islay single malt': 'ซิงเกิลมอลต์ไอล์', 'Lowland single malt': 'ซิงเกิลมอลต์โลว์แลนด์',
  'Speyside single malt': 'ซิงเกิลมอลต์สเปย์ไซด์', 'Single malt': 'ซิงเกิลมอลต์',
  'Single pot still Irish whiskey': 'ไอริชหม้อกลั่นเดี่ยว',
  'Peated single malt Irish whiskey': 'ไอริชซิงเกิลมอลต์พีต',
  'Japanese single malt': 'วิสกี้ญี่ปุ่นซิงเกิลมอลต์',
  'Japanese single malt whisky': 'วิสกี้ญี่ปุ่นซิงเกิลมอลต์',
  'Japanese blended malt whisky': 'วิสกี้ญี่ปุ่นมอลต์เบลนด์',
  'Japanese blended whisky': 'วิสกี้ญี่ปุ่นเบลนด์',
  'Japanese blended whisky at high strength': 'วิสกี้ญี่ปุ่นเบลนด์ความแรงสูง',
  'Japanese grain whisky': 'วิสกี้ญี่ปุ่นเกรน',
  'Japanese single grain whisky': 'วิสกี้ญี่ปุ่นซิงเกิลเกรน',
  'Kentucky straight bourbon whiskey': 'เคนทักกีสเตรทเบอร์เบิน',
  'Kentucky straight bourbon whiskey, bottled in bond': 'เคนทักกีสเตรทเบอร์เบิน (บรรจุแบบบอนด์)',
  'Straight corn whiskey, bottled in bond': 'สเตรทคอร์นวิสกี้ (บรรจุแบบบอนด์)',
  'Straight rye': 'สเตรทไรย์', 'Straight rye whiskey': 'สเตรทไรย์วิสกี้',
  'Rye whiskey': 'ไรย์วิสกี้', 'Tennessee whiskey': 'เทนเนสซีวิสกี้',
  'Flavoured whiskey': 'วิสกี้แต่งกลิ่น',
  /* other spirits */
  'Cachaça': 'กาชาซา', 'blanco': 'บลังโก', 'reposado': 'เรโปซาโด',
  'mixto · blanco': 'มิกซ์โต · บลังโก', 'mixto · reposado': 'มิกซ์โต · เรโปซาโด',
  'VS': 'VS', 'VSOP': 'VSOP', 'XO': 'XO'
};

/* descriptors inside a style family's bracket, and inside comparison cells */
const TH_DESC = {
  '10-year': '10 ปี', '12 year': '12 ปี', '12 years': '12 ปี', '12-year': '12 ปี',
  '14-16 years': '14-16 ปี', '18 years': '18 ปี', '3-5 years': '3-5 ปี', '5 years': '5 ปี',
  '6 years': '6 ปี', '8 years': '8 ปี', '100 proof': '100 พรูฟ', '95% rye': 'ไรย์ 95%',
  'AOC Martinique': 'AOC มาร์ตินีก', 'American': 'อเมริกัน', 'Asian market': 'ตลาดเอเชีย',
  'Brazilian cane spirit': 'เหล้าอ้อยบราซิล', 'Campbeltown': 'แคมป์เบลทาวน์',
  'French': 'ฝรั่งเศส', 'French craft': 'คราฟต์ฝรั่งเศส', 'French oak finish': 'ปิดท้ายด้วยโอ๊กฝรั่งเศส',
  'French oak staves': 'ขี้โอ๊กฝรั่งเศส', 'Guadeloupe': 'กวาเดอลูป', 'Highland': 'ไฮแลนด์',
  'Indian': 'อินเดีย', 'Irish': 'ไอริช', 'Island': 'หมู่เกาะ', 'Islay': 'ไอล์',
  'Japanese': 'ญี่ปุ่น', 'Kentucky style': 'สไตล์เคนทักกี', 'Lowland': 'โลว์แลนด์',
  'Mediterranean': 'เมดิเตอร์เรเนียน', 'New Asian': 'เอเชียใหม่', 'South American': 'อเมริกาใต้',
  'Spanish style': 'สไตล์สเปน', 'Speyside': 'สเปย์ไซด์', 'Speyside-led': 'นำด้วยสเปย์ไซด์',
  'Thai craft': 'คราฟต์ไทย', "'Thai whisky'": 'วิสกี้ไทย', 'age stated': 'ระบุอายุ',
  'aged': 'บ่มแล้ว', 'aged blend': 'เบลนด์บ่มไม้', 'agricole style': 'สไตล์อากริโกล',
  'barrel proof': 'ความแรงถัง', 'blend': 'เบลนด์', 'blend of ages': 'เบลนด์หลายอายุ',
  'blend of two ryes': 'เบลนด์ไรย์สองชนิด', 'blended for cocktails': 'เบลนด์สำหรับค็อกเทล',
  'bonded': 'บอนด์', 'botanical-heavy': 'พฤกษ์เยอะ', 'cane juice': 'น้ำอ้อย',
  'cask strength': 'ความแรงถัง', 'cask-finished': 'บ่มต่อในถัง', 'char-finished': 'ปิดท้ายด้วยถังเผา',
  'citrus': 'ซิตรัส', 'citrus-led': 'นำด้วยซิตรัส', 'clean': 'สะอาด', 'coastal': 'ชายฝั่ง',
  'deluxe': 'ระดับดีลักซ์', 'double barrelled': 'บ่มสองถัง', 'double mellowed': 'กลั่นกรองสองครั้ง',
  'double wood': 'ไม้สองถัง', 'drier style': 'สไตล์แห้งกว่า', 'dry': 'แห้ง',
  'dry style': 'สไตล์แห้ง', 'dry-leaning': 'ค่อนไปทางแห้ง', 'export-led': 'ทำเพื่อส่งออก',
  'filtered': 'กรองใส', 'flavoured': 'แต่งกลิ่น', 'floral': 'ดอกไม้',
  'floral-herbal': 'ดอกไม้และสมุนไพร', 'forest': 'ป่า', 'fruity': 'ผลไม้', 'grassy': 'หญ้า',
  'heathery': 'ฮีเทอร์', 'heavily peated': 'พีตหนัก', 'herbal': 'สมุนไพร',
  'high proof': 'ความแรงสูง', 'high rye': 'ไรย์สูง', 'high-rye': 'ไรย์สูง', 'honeyed': 'น้ำผึ้ง',
  'koji': 'โคจิ', 'light': 'เบา', 'light peat': 'พีตเบา', 'lightly peated': 'พีตเบา',
  'lightly smoky': 'ควันเบา', 'liqueur': 'เหล้าหวาน', 'low proof': 'ความแรงต่ำ',
  'low-rye': 'ไรย์ต่ำ', 'luxury': 'หรู', 'malt distilled in a Coffey still': 'มอลต์กลั่นในหม้อกลั่นคอฟฟีย์',
  'malt-forward': 'นำด้วยมอลต์', 'malt-heavy': 'มอลต์หนัก', 'malt-led': 'นำด้วยมอลต์',
  'medium peat': 'พีตปานกลาง', 'mixing grade': 'เกรดผสมค็อกเทล', 'mixto': 'มิกซ์โต',
  'multi-island blend': 'เบลนด์หลายเกาะ', 'navy strength': 'เนวีสเตร็งธ์',
  'nipa palm sugar': 'น้ำตาลจากช่อจาก', 'no additives': 'ไม่เติมแต่ง', 'oak-led': 'นำด้วยโอ๊ก',
  'oily': 'เนื้อน้ำมัน', 'organic': 'ออร์แกนิก', 'overproof': 'โอเวอร์พรูฟ',
  'overproof blend': 'เบลนด์โอเวอร์พรูฟ', 'peppery': 'พริกไทย', 'pink gin': 'พิงก์จิน',
  'port cask finished': 'ปิดท้ายด้วยถังพอร์ต', 'port finished': 'ปิดท้ายด้วยถังพอร์ต',
  'pot still': 'หม้อกลั่น', 'premium': 'พรีเมียม', 'ruby gin': 'รูบี้จิน', 'rye base': 'เบสไรย์',
  'rye-recipe': 'สูตรไรย์', 'sherried': 'เชอร์รี', 'sherry': 'เชอร์รี',
  'sherry finished': 'ปิดท้ายด้วยถังเชอร์รี', 'sherry matured': 'บ่มถังเชอร์รี',
  'sherry-led': 'นำด้วยเชอร์รี', 'single barrel': 'ถังเดียว', 'sipping': 'ดื่มเปล่า',
  'small batch': 'ล็อตเล็ก', 'small cask': 'ถังเล็ก', 'smoky': 'ควัน', 'soft': 'นุ่ม',
  'solera': 'โซเลรา', 'sourced': 'ซื้อจากแหล่งอื่น', 'standard': 'มาตรฐาน', 'sweet': 'หวาน',
  'sweet style': 'สไตล์หวาน', 'triple distilled': 'กลั่นสามครั้ง', 'ultra-premium': 'พรีเมียมพิเศษ',
  'unaged': 'ไม่บ่ม', 'unpeated': 'ไม่พีต', 'value': 'ราคาคุ้ม', 'vapour-infused': 'สกัดไอ',
  'volume': 'สายปริมาณ', 'waxy': 'ขี้ผึ้ง'
};

/* comparison table cells that are not style families */
const TH_CMP = {
  'Cuban / Spanish': 'คิวบา/สเปน', 'Jamaican': 'จาเมกา', 'Bajan / British navy': 'บาร์เบโดส/เนวีอังกฤษ',
  'Demeraran': 'เดเมอรารา', 'Agricole / cane juice': 'อากริโกล/น้ำอ้อย',
  'Spiced / modern': 'สไปซ์/โมเดิร์น', 'Three-country blend': 'เบลนด์สามประเทศ',
  'Bajan blend + Jamaican pot': 'เบลนด์บาร์เบโดส+หม้อกลั่นจาเมกา',
  'Molasses': 'กากน้ำตาล', 'Virgin cane honey (not molasses)': 'น้ำตาลอ้อยบริสุทธิ์ (ไม่ใช่กากน้ำตาล)',
  'Solera, NAS': 'โซเลรา, ไม่ระบุอายุ', 'NAS + char finish': 'ไม่ระบุอายุ + ปิดท้ายด้วยถังเผา',
  'Double aged, NAS': 'บ่มสองครั้ง, ไม่ระบุอายุ',
  'Molasses spirit (rum-style)': 'เหล้ากากน้ำตาล (สไตล์รัม)',
  'Barbados and Jamaica': 'บาร์เบโดสและจาเมกา', 'Trinidad': 'ตรินิแดด',
  'Martinique': 'มาร์ตินีก', 'Guadeloupe': 'กวาเดอลูป',
  'Barbados ; United States': 'บาร์เบโดส; สหรัฐอเมริกา',
  'Trinidad and Tobago ; United States': 'ตรินิแดดและโตเบโก; สหรัฐอเมริกา',
  'United Kingdom ; Caribbean rum': 'สหราชอาณาจักร; รัมคาริบเบียน',
  'United Kingdom (brand)': 'สหราชอาณาจักร (แบรนด์)',
  'Trinidad and Tobago (distilled)': 'ตรินิแดดและโตเบโก (กลั่น)',
  '40% outside North America': '40% (นอกรัฐฯ อเมริกาเหนือ)',
  'Sugar cane juice (agricole style)': 'น้ำอ้อยสด (สไตล์อากริโกล)',
  'Fresh sugar cane juice': 'น้ำอ้อยสด', 'Demerara sugar molasses': 'กากน้ำตาลดีเมอรารา',
  'Column': 'คอลัมน์', 'Pot': 'หม้อกลั่น', 'Pot only': 'หม้อกลั่นล้วน',
  'Pot + column': 'หม้อกลั่น+คอลัมน์', 'Pot + twin column': 'หม้อกลั่น+คอลัมน์คู่',
  'Blend': 'เบลนด์', 'Column x5': 'คอลัมน์ 5 ตัว', 'Creole column': 'คอลัมน์ครีโอล',
  'Trinidad column': 'คอลัมน์ตรินิแดด', 'Wooden Enmore + Port Mourant': 'หม้อไม้ Enmore + Port Mourant',
  'Diamond': 'ไดมอนด์', 'NAS': 'ไม่ระบุอายุ', 'Unaged': 'ไม่บ่ม',
  'Sipping': 'ดื่มเปล่า', 'Sipping, stirred': 'ดื่มเปล่า, คน',
  'Dessert sipping': 'ดื่มเปล่าหลังอาหาร', 'Sipping, after dinner': 'ดื่มเปล่าหลังอาหาร',
  'Sipping, Espresso Rum': 'ดื่มเปล่า, เอสเปรสโซรัม',
  'Sipping, Rum Manhattan': 'ดื่มเปล่า, รัมแมนฮัตตัน',
  'Sipping, Rum Old Fashioned': 'ดื่มเปล่า, รัมโอลด์แฟชั่น',
  'Sipping, Corn n Oil': 'ดื่มเปล่า, คอร์นแอนด์ออยล์',
  'Sipping, Ti Punch': 'ดื่มเปล่า, ติ พันช์',
  'Rum and soda': 'รัมกับโซดา', 'Tiki, splits': 'ทีกี, สปลิต',
  'Tiki, Daiquiri split': 'ทีกี, ไดกิริสปลิต', 'Tiki, floats': 'ทีกี, โฟลต',
  'Grog, punch': 'กร็อก, พันช์', 'Highballs, rum punch': 'ไฮบอล, รัมพันช์',
  'Painkiller, grog': 'เพนคิลเลอร์, กร็อก', 'Stirred drinks, highballs': 'เครื่องดื่มคน, ไฮบอล',
  'Zombie, Navy Grog': 'ซอมบี, เนวีกร็อก', 'Zombie, floats': 'ซอมบี, โฟลต',
  'Punch, floats': 'พันช์, โฟลต', 'Ti Punch, Daiquiri': 'ติ พันช์, ไดกิริ',
  'Ti Punch, highballs': 'ติ พันช์, ไฮบอล', 'Corn n Oil, Mai Tai': 'คอร์นแอนด์ออยล์, ไม้ไท',
  'Jamaican pot still (overproof blend)': 'หม้อกลั่นจาเมกา (เบลนด์โอเวอร์พรูฟ)',
  'sweeter': 'หวานกว่า', 'leaner': 'เบากว่า', 'softer': 'นุ่มกว่า', 'stronger': 'แรงกว่า',
  'cheaper': 'ถูกกว่า', 'oakier': 'โอ๊กมากกว่า', 'rounder': 'กลมกว่า', 'fruitier': 'ผลไม้มากกว่า',
  'older': 'แก่กว่า', 'lighter': 'เบากว่า', 'drier': 'แห้งกว่า', 'spicier': 'เผ็ดร้อนกว่า',
  'heavier': 'หนักกว่า', 'less sherry': 'เชอร์รีน้อยกว่า', 'less vanilla': 'วานิลลาน้อยกว่า',
  'approachable': 'เข้าถึงง่าย', 'molasses-led': 'นำด้วยกากน้ำตาล'
};

const TH_CATNAME = {
  'RUM': 'รัม', 'GIN': 'จิน', 'WHISKY': 'วิสกี้', 'VODKA': 'วอดก้า', 'TEQUILA': 'เตกีลา',
  'MEZCAL': 'เมสกัล', 'COGNAC': 'คอนยัค', 'SAKE': 'สาเก', 'SHOCHU': 'โชจู', 'SOJU': 'โซจู',
  'VERMOUTH': 'เวอร์มุธ', 'GRAPPA': 'กรัปปา', 'EAU-DE-VIE': 'โอเดอวี',
  'THAI SPIRITS': 'เหล้าไทย', 'SPIRITS': 'เหล้า'
};

Object.assign(TH_DESC, {
  'charcoal filtered': 'กรองถ่าน', 'charcoal': 'ถ่าน', 'filtered': 'กรอง', 'unfiltered': 'ไม่กรอง',
  'tropical ageing': 'บ่มในเขตร้อน', 'ex-bourbon': 'ถังเบอร์เบินเก่า', 'american oak': 'โอ๊กอเมริกัน',
  'white oak': 'โอ๊กขาว', 'pot still': 'หม้อกลั่น', 'column still': 'คอลัมน์กลั่น', 'solera': 'โซเลรา',
  'column': 'คอลัมน์', 'blend': 'เบลนด์', 'single cask': 'ถังเดียว', 'cask strength': 'ความแรงถัง',
  'double aged': 'บ่มสองครั้ง', 'lightly peated': 'พีตเบา', 'heavily peated': 'พีตหนัก'
});
const THAI_RE = /[\u0e00-\u0e7f]/;

/* bottle names that carry a Thai gloss in brackets: drop the gloss in English mode */
function nameOnly(name) {
  const s = String(name == null ? '' : name);
  if (isTH()) return s;
  return s.replace(/\s*\([^)]*[\u0e00-\u0e7f][^)]*\)/g, '').trim() || s;
}
/* short data values that exist only in Thai */
const TH_REVERSE = { 'ไม่ยืนยัน': 'not stated', 'ไม่ระบุ': 'not stated' };
function enData(v) {
  const s = String(v == null ? '' : v).trim();
  return TH_REVERSE[s] || s;
}

/* category names in the page eyebrow */
function catTH(name) {
  const s = String(name == null ? '' : name).trim();
  if (!isTH()) return s.toUpperCase();
  return TH_CATNAME[s.toUpperCase()] || s;
}

/* One English label in, Thai out ('' when the string is unknown, so the caller can
   keep the English fallback rather than show a half-translated mix). */
function thOf(en) {
  if (en == null) return '';
  const s = String(en).trim();
  if (!s || THAI_RE.test(s)) return '';
  if (TH_STYLE[s]) return TH_STYLE[s];
  if (TH_CMP[s]) return TH_CMP[s];
  if (TH_COUNTRY[s]) return TH_COUNTRY[s];
  if (TH_CATNAME[s]) return TH_CATNAME[s];
  if (typeof SPEC_TH !== 'undefined' && SPEC_TH[s]) return SPEC_TH[s];

  let m;
  /* age lines on the expression list: "Minimum 8 years", "12-24 months, charcoal filtered" (v269) */
  if ((m = s.match(/^Minimum (\d+) years?$/i))) return 'ขั้นต่ำ ' + m[1] + ' ปี';
  if ((m = s.match(/^([\d]+)\s*-\s*([\d]+)\s*months?,\s*(.+)$/i))) {
    const rest = thOf(m[3]) || TH_DESC[m[3].trim().toLowerCase()] || '';
    return rest ? m[1] + '-' + m[2] + ' เดือน, ' + rest : '';
  }
  if ((m = s.match(/^([\d]+)\s*-\s*([\d]+)\s*months?$/i))) return m[1] + '-' + m[2] + ' เดือน';
  if ((m = s.match(/^Min (\d+) years?$/))) return 'ขั้นต่ำ ' + m[1] + ' ปี';
  if ((m = s.match(/^Up to (\d+) years?$/))) return 'ไม่เกิน ' + m[1] + ' ปี';
  if ((m = s.match(/^(\d+)\s*-\s*(\d+) years?$/))) return m[1] + '-' + m[2] + ' ปี';
  if ((m = s.match(/^(\d+) years?$/))) return m[1] + ' ปี';
  if ((m = s.match(/^(\d+) months?$/))) return m[1] + ' เดือน';
  if ((m = s.match(/^(\d+) months?\s*-\s*(\d+) years?$/))) return m[1] + ' เดือน - ' + m[2] + ' ปี';
  if ((m = s.match(/^(\d+)YO \+ unaged$/))) return 'อายุ ' + m[1] + ' ปี + ไม่บ่ม';

  /* "Style family (descriptor, descriptor)" */
  if ((m = s.match(/^(.+?)\s*\((.+)\)$/))) {
    const head = TH_STYLE[m[1].trim()] || TH_CMP[m[1].trim()] || '';
    const parts = m[2].split(',').map(x => TH_DESC[x.trim()] || TH_CMP[x.trim()] || '').filter(Boolean);
    if (head && parts.length) return head + ' (' + parts.join(', ') + ')';
    if (head) return head;
  }
  /* "Brand name (sweeter)" — keep the bottle name, translate the note */
  if ((m = s.match(/^([A-Za-z0-9&.'\u00c0-\u024f ]+?)\s*\((.+)\)$/))) {
    const note = TH_CMP[m[2].trim()] || TH_DESC[m[2].trim()] || '';
    if (note) return m[1].trim() + ' (' + note + ')';
  }
  return '';
}


/* tequila style families and category labels (v231) */
const TH_STYLE_X = {
  'Añejo (14 months)': 'อาเญโฆ (14 เดือน)', 'Añejo (24 to 25 months)': 'อาเญโฆ (24-25 เดือน)',
  'Añejo (at least 12 months)': 'อาเญโฆ (อย่างน้อย 12 เดือน)', 'Blanco (mixto)': 'บลังโก (มิกซ์โต)',
  'Blanco (unaged)': 'บลังโก (ไม่บ่ม)', 'Cristalino (anejo filtered clear)': 'คริสตาลิโน (อาเญโฆกรองใส)',
  'Cristalino (blanco blended with reposado and anejo, filtered clear)': 'คริสตาลิโน (บลังโกเบลนด์เรโปซาโดและอาเญโฆ กรองใส)',
  'Blanco': 'บลังโก', 'Reposado': 'เรโปซาโด', 'Añejo': 'อาเญโฆ', 'Anejo': 'อาเญโฆ',
  'Extra Añejo': 'เอ็กซ์ตราอาเญโฆ', 'Cristalino': 'คริสตาลิโน', 'Joven': 'โฮเบน'
};
if (typeof TH_STYLE === 'object') Object.assign(TH_STYLE, TH_STYLE_X);
if (typeof TH_CATNAME === 'object') Object.assign(TH_CATNAME, TH_STYLE_X);

const SPEC_TH = {
"Distillery database / brand site": "ฐานข้อมูลโรงกลั่น / เว็บไซต์แบรนด์",
"the house's official site": "เว็บไซต์ทางการของบ้าน",
"Official site / mezcal database": "เว็บไซต์ทางการ / ฐานข้อมูลเมซกัล",
"The real distillery, town and cooking method": "โรงกลั่นจริง เมือง และวิธีอบอากาเว",
"100% de agave or mixto": "อากาเว 100% หรือมิกซ์โต",
"The NOM number and the town on the bottle": "เลข NOM และเมืองบนขวด",
"The age class: blanco, reposado, anejo or extra anejo": "ระดับการบ่ม: บลังโก เรโปซาโด อาเญโฆ หรือเอ็กซ์ตราอาเญโฆ",
"A clear agave note and a clean finish": "กลิ่นอากาเวชัดและจบสะอาด",
"The opposite: a sweet, flat spirit that hides its agave": "ตรงกันข้าม: สุรารสหวานแบนที่กลบกลิ่นอากาเว",
"diffuser": "เครื่องดิฟฟิวเซอร์",
"100% de agave": "อากาเว 100%",
"100% blue weber agave": "อากาเวบลูเวเบอร์ 100%",
"100% agave": "อากาเว 100%",
"Mixto (at least 51% agave)": "มิกซ์โต (อากาเวอย่างน้อย 51%)",
"100% malted barley": "บาร์เลย์มอลต์ 100%",
"100% malted barley (two distilleries)": "บาร์เลย์มอลต์ 100% (สองโรงกลั่น)",
"100% malted barley, peated": "บาร์เลย์มอลต์ 100% รมควันพีต",
"100% malted barley, lightly peated": "บาร์เลย์มอลต์ 100% รมควันพีตเบา",
"100% malted barley, from more than one country": "บาร์เลย์มอลต์ 100% จากมากกว่าหนึ่งประเทศ",
"Not stated": "ไม่ระบุ",
"No colouring permitted": "ไม่อนุญาตให้เติมสี",
"New charred American oak": "ถังอเมริกันโอ๊กใหม่เผา",
"No age statement": "ไม่ระบุอายุ",
"Plain caramel permitted under the 2021 standard": "อนุญาตคาราเมลธรรมดาตามมาตรฐานปี 2021",
"Straight bourbon whiskey": "สเตรทเบอร์เบินวิสกี้",
"Japanese single malt whisky": "วิสกี้ซิงเกิลมอลต์ญี่ปุ่น",
"Plain caramel permitted; not stated whether used": "อนุญาตคาราเมลธรรมดา แต่ไม่ระบุว่าใช้หรือไม่",
"Blended Irish whiskey": "ไอริชวิสกี้แบบเบลนด์",
"Kentucky straight bourbon whiskey": "เคนทักกีสเตรทเบอร์เบินวิสกี้",
"Wooden casks (type as stated)": "ถังไม้ (ชนิดตามที่ระบุ)",
"Japanese blended whisky": "วิสกี้ญี่ปุ่นแบบเบลนด์",
"Not published": "ไม่เปิดเผย",
"Straight rye whiskey": "สเตรทไรย์วิสกี้",
"Tennessee whiskey": "เทนเนสซีวิสกี้",
"No age statement; at least 4 years": "ไม่ระบุอายุ แต่อย่างน้อย 4 ปี",
"Non-chill filtered": "ไม่กรองด้วยความเย็น",
"Single pot still Irish whiskey": "ไอริชวิสกี้ซิงเกิลพอตสติล",
"Undisclosed": "ไม่เปิดเผย",
"Blend of straight rye whiskeys": "เบลนด์ของสเตรทไรย์วิสกี้",
"Charcoal filtered before barrelling (Lincoln County process)": "กรองผ่านถ่านก่อนบรรจุถัง (กระบวนการลินคอลน์เคาน์ตี)",
"Corn, rye and malted barley (not published)": "ข้าวโพด ไรย์ และมอลต์บาร์เลย์ (ไม่เปิดเผยสัดส่วน)",
"Japanese single grain whisky": "วิสกี้ซิงเกิลเกรนญี่ปุ่น",
"Kentucky straight bourbon whiskey, bottled in bond": "เคนทักกีสเตรทเบอร์เบินวิสกี้ บรรจุแบบบอนด์",
"Malted and unmalted barley": "บาร์เลย์มอลต์และบาร์เลย์ไม่มอลต์",
"Malted barley plus grain": "บาร์เลย์มอลต์ผสมเกรน",
"No age statement; at least 2 years as a straight bourbon": "ไม่ระบุอายุ แต่อย่างน้อย 2 ปีในฐานะสเตรทเบอร์เบิน",
"Pot still: malted and unmalted barley. Grain: corn and barley.": "หม้อกลั่น: บาร์เลย์มอลต์และไม่มอลต์ เกรน: ข้าวโพดและบาร์เลย์",
"A blend of 2-year and 16-year rye": "เบลนด์ของไรย์อายุ 2 ปีและ 16 ปี",
"A blend of two mashbills: 75% corn, 20% rye, 5% malted barley and 60% corn, 35% rye, 5% malted barley": "เบลนด์ของสองมาชบิล: ข้าวโพด 75% ไรย์ 20% มอลต์บาร์เลย์ 5% และข้าวโพด 60% ไรย์ 35% มอลต์บาร์เลย์ 5%",
"About 80% malted barley, plus grain whiskey": "มอลต์บาร์เลย์ราว 80% ผสมเกรนวิสกี้",
"At least 4 years (bottled in bond)": "อย่างน้อย 4 ปี (บรรจุแบบบอนด์)",
"At least 4 years (some in the blend up to 7)": "อย่างน้อย 4 ปี (บางส่วนในเบลนด์ถึง 7 ปี)",
"At least 80% corn; Difford's gives 80% corn, 8% rye and 12% malted barley, Breaking Bourbon gives 90% corn with rye and malt making up the rest": "อย่างน้อย 80% ข้าวโพด; Difford's ระบุ 80% ข้าวโพด 8% ไรย์ และ 12% มอลต์บาร์เลย์ ส่วน Breaking Bourbon ระบุ 90% ข้าวโพด ที่เหลือเป็นไรย์และมอลต์",
"Bourbon whiskey": "เบอร์เบินวิสกี้",
"Cask strength in most bottlings": "รุ่นที่บรรจุส่วนใหญ่เป็นระดับความแรงถัง (cask strength)",
"Cereal grains, malted grains always used": "ธัญพืช และใช้ธัญพืชมอลต์เสมอ",
"Charcoal mellowed before ageing": "ผ่านถ่านให้กลม่อนก่อนบ่ม",
"Charcoal mellowed twice": "ผ่านถ่านให้กลม่อนสองครั้ง",
"Chilled and charcoal mellowed": "ผ่านความเย็นแล้วผ่านถ่านให้กลม่อน",
"Corn with wheat instead of rye; the exact bill is not published (the producer cites a high corn content)": "ข้าวโพดผสมข้าวสาลีแทนไรย์ ไม่เปิดเผยสูตรแน่นอน (ผู้ผลิตระบุว่ามีข้าวโพดสูง)",
"Corn, rye and malted barley (Kentucky and Indiana corn); exact percentages not disclosed": "ข้าวโพด ไรย์ และมอลต์บาร์เลย์ (ข้าวโพดจากเคนทักกีและอินดีแอนา) ไม่เปิดเผยสัดส่วน",
"Corn, rye and malted barley (percentages not published)": "ข้าวโพด ไรย์ และมอลต์บาร์เลย์ (ไม่เปิดเผยสัดส่วน)",
"Heavily charred ex-bourbon barrels, plus a little virgin oak": "ถังเอ็กซ์เบอร์เบินเผาหนัก ผสมถังโอ๊กใหม่เล็กน้อย",
"Japanese blended malt whisky": "วิสกี้ญี่ปุ่นแบบเบลนด์มอลต์",
"Japanese blended malt whisky (not 2021-standard compliant)": "วิสกี้ญี่ปุ่นแบบเบลนด์มอลต์ (ไม่ตรงมาตรฐานปี 2021)",
"Japanese grain whisky (malt distilled in a Coffey still)": "เกรนวิสกี้ญี่ปุ่น (มอลต์กลั่นในหม้อกลั่นคอฟฟีย์)",
"Malted and unmalted barley (at least 30% of each)": "บาร์เลย์มอลต์และไม่มอลต์ (อย่างละอย่างน้อย 30%)",
"Malted and unmalted barley (pot still), malt, and grain": "บาร์เลย์มอลต์และไม่มอลต์ (หม้อกลั่น) มอลต์ และเกรน",
"Malted and unmalted barley (pot still), plus grain": "บาร์เลย์มอลต์และไม่มอลต์ (หม้อกลั่น) ผสมเกรน",
"Malted barley (malt) plus cereal grain": "บาร์เลย์มอลต์ (มอลต์) ผสมธัญพืช",
"Malted barley (malt); corn and barley (grain)": "บาร์เลย์มอลต์ (มอลต์) ข้าวโพดและบาร์เลย์ (เกรน)",
"Malted barley for the malt component; grain whiskey for the balance": "บาร์เลย์มอลต์สำหรับส่วนมอลต์ เกรนวิสกี้สำหรับส่วนที่เหลือ",
"Malted barley plus cereal grain": "บาร์เลย์มอลต์ผสมธัญพืช",
"Mostly American oak; varies by bottling": "ส่วนใหญ่โอ๊กอเมริกัน แตกต่างตามรุ่นที่บรรจุ",
"Natural colour": "สีธรรมชาติ",
"New charred American oak, after the Lincoln County Process": "ถังอเมริกันโอ๊กใหม่เผา หลังผ่านกระบวนการลินคอลน์เคาน์ตี",
"New charred American oak, after two charcoal passes": "ถังอเมริกันโอ๊กใหม่เผา หลังผ่านถ่านสองรอบ",
"New charred American oak, then port wine barrels": "ถังอเมริกันโอ๊กใหม่เผา แล้วบ่มต่อในถังพอร์ตไวน์",
"New charred American oak, then ten seared French oak staves": "ถังอเมริกันโอ๊กใหม่เผา แล้วเสริมไม้โอ๊กฝรั่งเศสเผา 10 แผ่น",
"New charred American oak, twice: a second virgin barrel for the finish": "ถังอเมริกันโอ๊กใหม่เผา สองครั้ง: ถังใหม่เอี่ยมใบที่สองสำหรับการบ่ม finish",
"New white oak, No. 4 char": "ไวต์โอ๊กใหม่ เผาระดับ 4",
"No age statement (7-8 years)": "ไม่ระบุอายุ (ราว 7-8 ปี)",
"No age statement (average around 12 years)": "ไม่ระบุอายุ (เฉลี่ยราว 12 ปี)",
"No age statement (bonded means at least 4 years)": "ไม่ระบุอายุ (แบบบอนด์หมายถึงอย่างน้อย 4 ปี)",
"No age statement (minimum three years)": "ไม่ระบุอายุ (ขั้นต่ำสามปี)",
"No age statement (up to about 7 years)": "ไม่ระบุอายุ (สูงสุดราว 7 ปี)",
"No age statement in most bottlings": "รุ่นที่บรรจุส่วนใหญ่ไม่ระบุอายุ",
"No age statement; 6 to 8 years in the blend": "ไม่ระบุอายุ เบลนด์อายุ 6-8 ปี",
"No age statement; a blend of 6, 8 and 12-year bourbons": "ไม่ระบุอายุ เบลนด์เบอร์เบินอายุ 6, 8 และ 12 ปี",
"No age statement; approximately 6 years": "ไม่ระบุอายุ ประมาณ 6 ปี",
"No age statement; said to be around 7 years": "ไม่ระบุอายุ มีผู้กล่าวว่าราว 7 ปี",
"No age statement; the 12-year statement was removed in 2016": "ไม่ระบุอายุ ข้อความ 12 ปีถูกถอดออกในปี 2016",
"No age statement; the producer says at least 8 years, and the source reports 8-10": "ไม่ระบุอายุ ผู้ผลิตระบุอย่างน้อย 8 ปี แหล่งอ้างอิงระบุ 8-10 ปี",
"No age statement; the source says the standard bottling is typically 7-9 years": "ไม่ระบุอายุ แหล่งอ้างอิงระบุรุ่นมาตรฐานมักอยู่ที่ 7-9 ปี",
"No caramel colouring": "ไม่เติมคาราเมลสี",
"No colouring permitted in straight bourbon": "สเตรทเบอร์เบินไม่อนุญาตให้เติมสี",
"No; American oak ex-bourbon": "ไม่ ถังโอ๊กอเมริกันเอ็กซ์เบอร์เบิน",
"No; bourbon barrels, sherry and wine casks": "ไม่ ถังเบอร์เบิน ถังเชอร์รี และถังไวน์",
"No; bourbon barrels, sherry butts and Malaga casks": "ไม่ ถังเบอร์เบิน เชอร์รีบัตต์ และถังมาลากา",
"No; bourbon, sherry and mizunara casks": "ไม่ ถังเบอร์เบิน เชอร์รี และมิซูนาระ",
"No; ex-bourbon and ex-sherry casks": "ไม่ ถังเอ็กซ์เบอร์เบินและเอ็กซ์เชอร์รี",
"No; ex-bourbon and sherry casks": "ไม่ ถังเอ็กซ์เบอร์เบินและถังเชอร์รี",
"No; ex-bourbon and sherry-seasoned casks": "ไม่ ถังเอ็กซ์เบอร์เบินและถังปรุงเชอร์รี",
"No; ex-bourbon casks": "ไม่ ถังเอ็กซ์เบอร์เบิน",
"No; ex-sherry butts": "ไม่ ถังเชอร์รีบัตต์",
"No; first-fill ex-bourbon and oloroso sherry butts": "ไม่ ถังเอ็กซ์เบอร์เบินเติมแรกและเชอร์รีบัตต์โอโลโรโซ",
"No; first-fill ex-bourbon, then ex-rum casks": "ไม่ ถังเอ็กซ์เบอร์เบินเติมแรก แล้วบ่มต่อในถังเอ็กซ์รัม",
"No; oloroso sherry and ex-bourbon casks": "ไม่ ถังเชอร์รีโอโลโรโซและเอ็กซ์เบอร์เบิน",
"No; once-used bourbon barrels (used oak is required for the type)": "ไม่ ถังเบอร์เบินใช้แล้วหนึ่งครั้ง (ประเภทนี้ต้องใช้ไม้ใช้แล้ว)",
"No; refill, ex-bourbon and ex-sherry": "ไม่ ถังรีฟิล เอ็กซ์เบอร์เบิน และเอ็กซ์เชอร์รี",
"None permitted for the type": "ประเภทนี้ไม่อนุญาต",
"Not published for this expression": "รุ่นนี้ไม่เปิดเผย",
"Not published in the cited review; Dickel uses a corn, rye and malted barley mash": "บทวิจารณ์ที่อ้างไม่เปิดเผย Dickel ใช้มาชข้าวโพด ไรย์ และมอลต์บาร์เลย์",
"Not published; some sherry casks": "ไม่เปิดเผย มีถังเชอร์รีบางส่วน",
"Partly new oak": "ไม้โอ๊กใหม่บางส่วน",
"Partly new oak, plus sherry and ex-bourbon": "ไม้โอ๊กใหม่บางส่วน ผสมถังเชอร์รีและเอ็กซ์เบอร์เบิน",
"Peated single malt Irish whiskey": "ไอริชวิสกี้ซิงเกิลมอลต์รมควันพีต",
"Rye with corn and malted barley (percentages not published)": "ไรย์ผสมข้าวโพดและมอลต์บาร์เลย์ (ไม่เปิดเผยสัดส่วน)",
"Straight bourbon whiskey finished in port wine barrels": "สเตรทเบอร์เบินวิสกี้ บ่ม finish ในถังพอร์ตไวน์",
"Straight corn whiskey, bottled in bond": "สเตรทคอร์นวิสกี้ บรรจุแบบบอนด์",
"Straight rye whiskey, bottled in bond": "สเตรทไรย์วิสกี้ บรรจุแบบบอนด์",
"Tennessee whiskey, bottled in bond": "เทนเนสซีวิสกี้ บรรจุแบบบอนด์",
"Undisclosed; Buffalo Trace mashbill #1, thought to be 10% rye or less": "ไม่เปิดเผย มาชบิล #1 ของบัฟฟาโลเทรซ เชื่อว่าไรย์ 10% หรือน้อยกว่า",
"Undisclosed; Buffalo Trace mashbill #2, the higher-rye recipe": "ไม่เปิดเผย มาชบิล #2 ของบัฟฟาโลเทรซ สูตรไรย์สูงกว่า",
"Volcanic stone filtered": "กรองผ่านหินภูเขาไฟ",
"Wheated; undisclosed, from Buffalo Trace's wheat mashbill": "ใช้ข้าวสาลี ไม่เปิดเผย จากมาชข้าวสาลีของบัฟฟาโลเทรซ"
};
