/* ============================================================
   DRINKLAB — INVENT: build a new drink from what you put in
   Not a filter over the library: a spec is computed from the
   ingredients, the taste direction, the strength band and the
   glass, with proportions, method, ABV and the balance stated.
   ============================================================ */

/* role | abv% | sugar g/100ml | acid (1 = lime juice) | Thai | keys */
const ILX_RAW = `
acid|0|2.5|1|มะนาว|lime,lime juice,น้ำมะนาว,มะนาว
acid|0|2.5|1|เลมอน|lemon,lemon juice,น้ำเลมอน
acid|0|7|0.6|เกรปฟรุต|grapefruit,เกรปฟรุต
acid|0|8|0.5|ส้มโอ|pomelo,ส้มโอ
acid|0|5|0.9|มะนาวควาย|calamansi,มะนาวควาย
acid|0|3|0.9|ยูซุ|yuzu,ยูซุ
acid|0|2|0.8|มะกรูด|kaffir lime,kaffir,มะกรูด
acid|0|20|0.5|มะขาม|tamarind,น้ำมะขาม,มะขาม
acid|0|3|1.2|น้ำส้มสายชู|vinegar,shrub,น้ำส้มสายชู
acid|0|11|0.5|เสาวรส|passion fruit,passionfruit,เสาวรส,น้ำเสาวรส
juice|0|10|0.28|สับปะรด|pineapple,สับปะรด
juice|0|12|0.4|แครนเบอร์รี|cranberry,แครนเบอร์รี
juice|0|9|0.25|ส้ม|orange juice,orange,ส้ม
juice|0|9|0.3|ส้มแมนดาริน|mandarin,tangerine,ส้มแมนดาริน
juice|0|9|0.3|ส้มเลือดหมู|blood orange,ส้มเลือดหมู
juice|0|14|0.07|มะม่วง|mango,มะม่วง
juice|0|15|0.05|ลิ้นจี่|lychee,ลิ้นจี่
juice|0|9|0.15|ฝรั่ง|guava,ฝรั่ง
juice|0|15|0.05|กล้วย|banana,กล้วย
juice|0|10|0.3|แอปเปิล|apple,แอปเปิล
juice|0|15|0.2|องุ่น|grape,องุ่น
juice|0|6|0.05|แตงโม|watermelon,แตงโม
acid|0|2|0.02|แตงกวา|cucumber,แตงกวา
juice|0|3|0.02|น้ำมะพร้าว|coconut water,น้ำมะพร้าว
juice|0|3|0.1|มะเขือเทศ|tomato,มะเขือเทศ
juice|0|5|0.05|แครอท|carrot,แครอท
juice|0|7|0.05|บีทรูท|beetroot,beet,บีทรูท
juice|0|7|0.4|สตรอว์เบอร์รี|strawberry,สตรอว์เบอร์รี
acid|0|5|0.5|ราสเบอร์รี|raspberry,ราสเบอร์รี
juice|0|10|0.3|บลูเบอร์รี|blueberry,บลูเบอร์รี
juice|0|5|0.4|แบล็กเบอร์รี|blackberry,แบล็กเบอร์รี
juice|0|9|0.2|พีช|peach,พีช
juice|0|9|0.3|แอปริคอต|apricot,แอปริคอต
juice|0|10|0.2|แพร์|pear,แพร์
juice|0|9|0.1|แก้วมังกร|dragon fruit,dragonfruit,แก้วมังกร
juice|0|15|0.05|ลำไย|longan,ลำไย
juice|0|12|0.3|กระท้อน|santol,กระท้อน
juice|0|7|0.05|ชมพู่|rose apple,ชมพู่
sweet|0|50|0|น้ำเชื่อม|simple syrup,simple,น้ำเชื่อม
sweet|0|67|0|น้ำเชื่อมเข้มข้น|rich syrup,rich,n​้ำเชื่อมเข้มข้น
sweet|0|50|0|น้ำเชื่อมดีเมอารา|demerara syrup,demerara,น้ำเชื่อมดีเมอารา
sweet|0|80|0|น้ำผึ้ง|honey,น้ำผึ้ง
sweet|0|40|0|น้ำเชื่อมน้ำผึ้ง|honey syrup,น้ำเชื่อมน้ำผึ้ง
sweet|0|65|0|อากาเว|agave,อากาเว
sweet|0|65|0|เมเปิล|maple,เมเปิล
sweet|0|45|0|น้ำตาลปี๊บ|palm sugar,น้ำตาลปี๊บ
sweet|0|50|0|น้ำตาลอ้อย|brown sugar,cane sugar,น้ำตาลอ้อย
sweet|0|55|0.4|เกรนาดีน|grenadine,เกรนาดีน
sweet|0|45|0|ออร์เจียต|orgeat,ออร์เจียต
sweet|11|40|0.1|ฟาเลอร์นัม|falernum,ฟาเลอร์นัม
sweet|0|45|0|น้ำเชื่อมมะพร้าว|coconut syrup,น้ำเชื่อมมะพร้าว
sweet|0|50|0|น้ำเชื่อมใบเตย|pandan syrup,น้ำเชื่อมใบเตย
sweet|0|50|0|น้ำเชื่อมวานิลลา|vanilla syrup,น้ำเชื่อมวานิลลา
sweet|0|55|0|น้ำเชื่อมคาราเมล|caramel syrup,caramel,น้ำเชื่อมคาราเมล
sweet|0|60|0|ลูกเกด|raisin,ลูกเกด
sweet|0|45|0|น้ำเชื่อมขิง|ginger syrup,น้ำเชื่อมขิง
sweet|0|50|0.3|น้ำเชื่อมเสาวรส|passion fruit syrup,น้ำเชื่อมเสาวรส
sweet|0|50|0.3|น้ำเชื่อมราสเบอร์รี|raspberry syrup,น้ำเชื่อมราสเบอร์รี
sweet|0|50|0|น้ำเชื่อมอบเชย|cinnamon syrup,น้ำเชื่อมอบเชย
sweet|0|55|0|นมข้นหวาน|condensed milk,นมข้นหวาน,นมข้น
sweet|0|25|0|ครีมมะพร้าว|cream of coconut,ครีมมะพร้าว
sweet|0|65|0|น้ำเชื่อมวานิลลา Monin|Monin Vanilla,monin vanilla,vanilla syrup,vanilla|own|วานิลลากลิ่นครีม หวานกลม 65% เข้ากับรัมขาวและเบอร์เบิน|Creamy vanilla, round and sweet at 65% sugar; sits well with white rum and bourbon
sweet|0|65|0|น้ำเชื่อมออร์เจียต Monin|Monin Orgeat,monin orgeat,orgeat syrup|own|อัลมอนด์คั่วกับน้ำตาล หวานมัน มีกลิ่นดอกไม้บาง ๆ เข้ากับรัมและจิน|Toasted almond and sugar, a faint floral edge; suits rum and gin
sweet|0|60|0|น้ำเชื่อมคุกกี้ช็อกโกแลต Monin|Monin Chocolate Cookies,monin chocolate cookies,chocolate cookie|own|ช็อกโกแลตกับบิสกิต หวานมัน กลิ่นผสม ไม่ใช่โกโก้ล้วน|Chocolate and biscuit, sweet and buttery; a compound flavour, not plain cocoa
sweet|0|58|0|น้ำเชื่อมชีสเค้ก Monin|Monin Cheesecake,monin cheesecake,cheesecake syrup|own|ครีมชีสกับบิสกิต หวานมัน มีเปรี้ยวเล็ก ๆ ปลายลิ้น|Cream cheese and biscuit, rich and sweet with a faint tang
sweet|0|60|0|น้ำเชื่อมทอฟฟี่ Monin|Monin Toffee,monin toffee,toffee syrup|own|คาราเมลเนยกับเกลืออ่อน หวานเข้ม|Buttery caramel with a light salt edge, deeply sweet
sweet|0|55|0|น้ำเชื่อมสโมกโอ๊ควู้ด Monin|Monin Smoke Oak Wood,monin smoke oak wood,smoked oak|own|ควันไม้โอ๊กแห้ง ๆ ไม่หวานมาก ใส่แต่น้อย ๆ|Dry oak smoke, not very sweet; use it in small amounts
sweet|0|65|0|น้ำเชื่อมฟรอสต์มินต์ Monin|Monin Frosted Mint,monin frosted mint,frosted mint|own|มิ้นต์เย็นสดชื่น หวานโปร่ง เข้ากับรัมขาวและจิน|Cool fresh mint, light sweetness; good with white rum and gin
sweet|0|60|0|น้ำเชื่อมป๊อปคอร์น Monin|Monin Popcorn,monin popcorn,popcorn syrup|own|ข้าวโพดคั่วเนย หวานมัน กลิ่นแรงและชัด ใช้แต่น้อย|Buttered popcorn, sweet and savoury, a bold flavour; use sparingly
sweet|0|60|0|น้ำเชื่อมบัตเตอร์สก็อตช์ Monin|Monin Butterscotch,monin butterscotch,butterscotch syrup|own|เนยกับน้ำตาลไหม้ หวานหนัก เข้ากับรัมบ่มไม้|Butter and burnt sugar, heavy sweetness; works with aged rum
sweet|0|62|0|น้ำเชื่อมคาราเมล Monin|Monin Caramel,monin caramel,caramel syrup|own|คาราเมลน้ำตาลไหม้ หวานตรง ๆ เข้ากับรัมและวิสกี้|Straight burnt-sugar caramel; suits rum and whisky
sweet|0|58|0|น้ำเชื่อมแอปเปิลพาย Monin|Monin Apple Pie,monin apple pie,apple pie syrup|own|แอปเปิลอบกับอบเชยและบิสกิต กลิ่นผสม หวานกลาง|Baked apple with cinnamon and pastry, a compound flavour, medium sweet
sweet|0|65|0|น้ำเชื่อมบับเบิลกัม Monin|Monin Bubble Gum,monin bubble gum,bubblegum syrup|own|กลิ่นบับเบิลกัมสังเคราะห์ หวานจัด ใช้แต่น้อย|Synthetic bubble gum, very sweet; use sparingly
sweet|0|60|0|น้ำเชื่อมมะพร้าว Monin|Monin Coconut,monin coconut,coconut syrup|own|มะพร้าวหวานแบบครีม ไม่ใช่มะพร้าวสด เข้ากับรัม|Creamy sweet coconut rather than fresh; made for rum
sweet|0|58|0|น้ำเชื่อมไวต์ช็อกโกแลต Monin|Monin White Chocolate,monin white chocolate,white chocolate syrup|own|ไวต์ช็อกโกแลตเนยและวานิลลา หวานมัน เข้ากับรัมและคอนยัค|White chocolate: butter and vanilla, sweet and rich; suits rum and cognac
sweet|0|60|0|น้ำเชื่อมฟาเลอร์นัม Monin|Monin Falernum,monin falernum,falernum syrup|own|กานพลู ขิง และมะนาวบนความหวาน แบบฟาเลอร์นัมไซรัป|Clove, ginger and lime over sweetness, syrup-style falernum
sweet|0|65|0|น้ำเชื่อมเมเปิล Monin|Monin Maple,monin maple,maple syrup|own|เมเปิลไม้ ๆ หวานลึก เข้ากับวิสกี้และรัมบ่มไม้|Woody maple, deep sweetness; good with whisky and aged rum
sweet|0|58|0|น้ำเชื่อมทิรามิสุ Monin|Monin Tiramisu,monin tiramisu,tiramisu syrup|own|กาแฟ โกโก้ และมาสคาร์โปเน กลิ่นผสม หวานมัน|Coffee, cocoa and mascarpone; a compound flavour, sweet and rich
sweet|0|58|0|น้ำเชื่อมครีมบรูเล Monin|Monin Creme Brulee,monin creme brulee,creme brulee syrup|own|ครีมวานิลลากับน้ำตาลไหม้ หวานมัน เข้ากับรัมและคอนยัค|Vanilla custard under burnt sugar; suits rum and cognac
sweet|0|58|0|น้ำเชื่อมมะคาเดเมีย Monin|Monin Macadamia,monin macadamia,macadamia syrup|own|แมคคาเดเมียคั่ว หวานมันอ่อน ๆ|Toasted macadamia, gently sweet and nutty
sweet|0|65|0|น้ำเชื่อมพีช Giffard|Giffard Peach,giffard peach,peach syrup|own|พีชสุกหอม หวานฉ่ำ เข้ากับรัมขาวและสปาร์กลิงไวน์|Ripe peach, juicy and sweet; suits white rum and sparkling wine
sweet|0|65|0|น้ำเชื่อมออร์เจียต Giffard|Giffard Orgeat,giffard orgeat|own|อัลมอนด์หวาน เข้มกว่าออร์เจียตทั่วไปเล็กน้อย|Sweet almond, a touch richer than a standard orgeat
sweet|0|60|0|น้ำเชื่อมแฟรมบัวส์ Giffard|Giffard Framboise,giffard framboise,framboise syrup|own|ราสเบอร์รีเข้ม หวานอมเปรี้ยว|Concentrated raspberry, sweet with a tart edge
sweet|0|60|0|น้ำเชื่อมสับปะรด ติงฟง|Ding Fong Pineapple,ding fong pineapple,ding fong|own|สับปะรดหวานอมเปรี้ยว ใกล้สับปะรดกระป๋องมากกว่าสับปะรดสด|Sweet-sour pineapple, closer to canned than fresh
sweet|0|55|0|น้ำเชื่อมมะขาม|cordial tamarind,tamarind cordial,tamarind syrup|own|มะขามเปียก เปรี้ยวหวานเข้ม เข้ากับรัมและเตกีลา|Tamarind: deep sweet-sour; works with rum and tequila
sweet|0|55|0|น้ำเชื่อมแครนเบอร์รี|cordial cranberry,cranberry cordial,cranberry syrup|own|แครนเบอร์รีเปรี้ยวแดง หวานตามมา|Tart red cranberry with sweetness behind it
sweet|0|55|0|น้ำเชื่อมมะม่วง|cordial mango,mango cordial,mango syrup|own|มะม่วงสุกหวาน หอมอ่อน ๆ|Ripe mango, sweet with a soft aroma
sweet|0|55|0|น้ำเชื่อมราสเบอร์รี|cordial raspberry,raspberry cordial,raspberry syrup|own|ราสเบอร์รีสด เปรี้ยวอมหวาน|Fresh raspberry, tart with sweetness behind it
sweet|0|100|0|น้ำตาล|sugar,cane syrup,น้ำตาล
mod|40|25|0|กงโตว์|cointreau,กงโตว์
mod|30|30|0|ทริปเปิลเซก|triple sec,ทริปเปิลเซก
mod|20|30|0|กูราโซ|curacao,curaçao,กูราโซ,blue curacao
mod|32|30|0|มาราสคีโน|maraschino,มาราสคีโน
mod|55|25|0|ชาร์ทรูส|chartreuse,ชาร์ทรูส
mod|40|30|0|เบเนดิกทีน|benedictine,เบเนดิกทีน
mod|40|30|0|แดรมบอย|drambuie,แดรมบอย
mod|28|35|0|อามาเรตโต|amaretto,อามาเรตโต
mod|20|35|0|ลิเคียวคอฟฟี่|coffee liqueur,kahlua,kahlúa,กาแฟลิเคียว,ลิเคียวคอฟฟี่
mod|25|30|0|ครีมเดอคาคาว|creme de cacao,crème de cacao,ครีมเดอคาคาว
mod|25|30|0|ครีมเดอรองต์|creme de menthe,ครีมเดอรองต์
mod|16|40|0|ครีมเดอคาซิส|creme de cassis,ครีมเดอคาซิส
mod|20|30|0|ครีมเดอไวโอเลต|creme de violette,ครีมเดอไวโอเลต
mod|18|25|0|พีชชแนปส์|peach schnapps,พีชชแนปส์
mod|18|25|0|แอปเปิลชแนปส์|apple schnapps,แอปเปิลชแนปส์
mod|20|25|0|เอลเดอร์ฟลาวเวอร์|elderflower,st germain,st-germain,เอลเดอร์ฟลาวเวอร์
mod|25|20|0.15|คัมปารี|campari,คัมปารี
mod|11|25|0.1|อเพอรอล|aperol,อเพอรอล
mod|15|10|0|ซูส|suze,ซูส
mod|17|10|0|ชีนาร์|cynar,ชีนาร์
mod|40|5|0|เฟอร์เนต|fernet,เฟอร์เนต
mod|25|15|0|อามาโร|amaro,อามาโร
mod|25|20|0|พิมส์|pimm's,พิมส์
mod|16|12|0|เวอร์มุตหวาน|sweet vermouth,vermouth,เวอร์มุตหวาน,เวอร์มุต
mod|15|3|0|เวอร์มุตแห้ง|dry vermouth,เวอร์มุตแห้ง
mod|15|10|0|เวอร์มุตเบียงโก|bianco vermouth,เวอร์มุตเบียงโก
mod|17|12|0|ลิลเลต์|lillet,ลิลเลต์
mod|15|3|0|เชอร์รี|sherry,เชอร์รี
mod|20|10|0|พอร์ต|port,พอร์ต
mod|15|3|0|สาเก|sake,สาเก
mod|20|2|0|โซจู|soju,โซจู
mod|11|2|0.15|โปรเซคโค|prosecco,โปรเซคโค
mod|11|2|0.15|สปาร์กลิงไวน์|sparkling wine,champagne,สปาร์กลิงไวน์
mod|5|3|0|เบียร์|beer,เบียร์
mod|5|6|0.2|ไซเดอร์|cider,ไซเดอร์
mod|68|0|0|แอ็บซินธ์|absinthe,แอ็บซินธ์
fizz|0|0|0|โซดา|soda,soda water,sparkling water,น้ำโซดา,โซดา
fizz|0|0|0|น้ำร้อน|hot water,น้ำร้อน,น้ำอุ่น|own|น้ำร้อนเจือจางและทำให้อุ่น ใช้ในเครื่องดื่มร้อน|Hot water dilutes and warms; it is what makes a drink hot
fizz|0|10|0.15|สไปรท์|sprite,สไปรท์,น้ำสไปรท์
fizz|0|9|0.1|จินเจอร์เบียร์|ginger beer,จินเจอร์เบียร์
fizz|0|9|0.05|จินเจอร์เอล|ginger ale,จินเจอร์เอล
fizz|0|10.6|0.1|โคล่า|cola,coke,โคล่า
fizz|0|9|0.3|เลมอนเนด|lemonade,เลมอนเนด
fizz|0|8.5|0.2|โทนิก|tonic,tonic water,โทนิก
bitter|45|0|0.2|บิตเทอร์ส|bitters,บิตเทอร์ส
bitter|45|0|0.2|แองกอสตูรา|angostura,แองกอสตูรา
bitter|40|0|0.2|ออเรนจ์บิตเทอร์ส|orange bitters,ออเรนจ์บิตเทอร์ส
bitter|35|0|0.2|เปย์โชด์|peychaud,เปย์โชด์
bitter|40|0|0.1|ช็อกโกแลตบิตเทอร์ส|chocolate bitters,ช็อกโกแลตบิตเทอร์ส
aroma|0|0|0.05|กาแฟ|coffee,espresso,cold brew,กาแฟ,เอสเปรสโซ,โคลด์บรู
aroma|0|0|0.05|ชา|tea,ชา
aroma|0|7|0.05|ชาไทย|thai tea,ชาไทย
aroma|0|0|0|มัทฉะ|matcha,มัทฉะ
aroma|0|10|0.05|โกโก้|cocoa,cacao,โกโก้
aroma|0|30|0|ช็อกโกแลต|chocolate,ช็อกโกแลต
aroma|0|0|0|สะระแหน่|mint,สะระแหน่
aroma|0|0|0|โหระพา|thai basil,basil,โหระพา
aroma|0|0|0|ผักชี|coriander,cilantro,ผักชี
aroma|0|0|0|ตะไคร้|lemongrass,ตะไคร้
aroma|0|5|0|ขิง|ginger,ขิง
aroma|0|3|0|ข่า|galangal,ข่า
aroma|0|3|0|ขมิ้น|turmeric,ขมิ้น
mod|0|2|0.4|พริกหมัก|fermented chilli,fermented chili,พริกหมัก,พริกดอง
aroma|0|3|0|พริก|chilli,chili,พริก
aroma|0|0|0|พริกไทย|pepper,พริกไทย
aroma|0|2|0|อบเชย|cinnamon,อบเชย
aroma|0|0|0|กานพลู|clove,กานพลู
aroma|0|0|0|กระวาน|cardamom,กระวาน
aroma|0|3|0|จันทน์เทศ|nutmeg,จันทน์เทศ
aroma|0|0|0|โป๊ยกั้ก|star anise,โป๊ยกั้ก
aroma|0|0|0|ออลสไปซ์|allspice,ออลสไปซ์
aroma|0|10|0|วานิลลา|vanilla,วานิลลา
aroma|0|3|0|ใบเตย|pandan,ใบเตย
aroma|0|0|0|อัญชัญ|butterfly pea,อัญชัญ
aroma|0|0|0|เกลือ|salt,saline,เกลือ
aroma|0|6|0|มะพร้าว|coconut,มะพร้าว
dairy|0|5|0|นม|milk,นม
dairy|0|4|0|ครีม|cream,ครีม
dairy|0|5|0.3|โยเกิร์ต|yogurt,yoghurt,โยเกิร์ต
egg|0|0|0|ไข่ขาว|egg white,ไข่ขาว
base|40|0|0|รัม|rum,รัม
base|40|0|0|รัมขาว|white rum,light rum,รัมขาว
base|40|0|0|รัมบ่ม|aged rum,dark rum,รัมบ่ม,รัมดำ
base|63|0|0|รัมโอเวอร์พรูฟ|overproof rum,overproof,รัมโอเวอร์พรูฟ
base|40|0|0|วอดก้า|vodka,วอดก้า
base|42|0|0|จิน|gin,จิน
base|40|0|0|วิสกี้|whisky,whiskey,scotch,วิสกี้
base|45|0|0|เบอร์เบิน|bourbon,เบอร์เบิน
base|45|0|0|ไรย์|rye,ไรย์
base|40|0|0|เตกีลา|tequila,เตกีลา
base|45|0|0|เมซกัล|mezcal,เมซกัล
base|40|0|0|คอนยัค|cognac,คอนยัค
base|40|0|0|บรั่นดี|brandy,บรั่นดี
base|40|0|0|พิสโก|pisco,พิสโก
base|40|0|0|กาชาซา|cachaca,cachaça,กาชาซา
base|40|0|0|กราปปา|grappa,กราปปา
base|25|0|0|โชจู|shochu,โชจู
`;
const ILX = ILX_RAW.trim().split('\n').map(line => {
  const f = line.split('|');
  return {
    r: f[0], abv: Number(f[1]) || 0, sugar: Number(f[2]) || 0, acid: Number(f[3]) || 0,
    th: f[4], keys: f[5].split(',').concat([f[4]]),
    own: f[6] === 'own', noteTh: f[7] || '', noteEn: f[8] || ''
  };
});
/* A fruit juice is not a souring agent: the vocabulary filed 26 of them as "acid", which
   broke the fruity direction. They are reclassified, and grouped here once so a build picks
   from a short profile list instead of walking every juice in every shape (v451). */
const ILX_JUICE_POOL = (() => {
  const js = ILX.filter(e => e.r === 'juice');
  const sharp = js.filter(e => (e.acid || 0) >= 0.35);
  const sweet = js.filter(e => (e.sugar || 0) >= 12 && (e.acid || 0) < 0.35);
  const mid = js.filter(e => (e.acid || 0) < 0.35 && (e.sugar || 0) < 12);
  const take = (a, n) => a.slice(0, n);
  return { sharp: take(sharp, 4), sweet: take(sweet, 4), mid: take(mid, 4), all: js };
})();
const ILX_KEYS = [];
ILX.forEach(e => e.keys.forEach(k => ILX_KEYS.push({ k: normIng(k), e })));
ILX_KEYS.sort((a, b) => b.k.length - a.k.length);

function ilxFind(txt) {
  const t = normIng(txt);
  if (!t) return [];
  const out = [];
  ILX_KEYS.forEach(({ k, e }) => {
    if (k.length < 3 && !/[ก-๙]/.test(k)) return;
    if (t.indexOf(k) < 0) return;
    if (out.some(o => o.e === e)) return;
    /* a longer match wins outright: "พริกหมัก" is not also plain "พริก", whatever the role */
    if (out.some(o => o.k.length >= k.length && o.k.indexOf(k) >= 0)) return;
    for (let i = out.length - 1; i >= 0; i--) if (k.length > out[i].k.length && k.indexOf(out[i].k) >= 0) out.splice(i, 1);
    out.push({ k, e });
  });
  /* the other direction: he typed the short name of a syrup the app lists by its full name
     ("ป๊อปคอร์น" for "น้ำเชื่อมป๊อปคอร์น Monin"). One clear answer is taken, several are not. */
  if (t.length >= 4) {
    const rev = [];
    ILX_KEYS.forEach(({ k, e }) => { if (k.indexOf(t) >= 0 && !rev.some(o => o.e === e)) rev.push({ k, e }); });
    /* a full-name match beats a short fragment: "ครีมบรูเล" is the crème brûlée syrup, not cream */
    if (rev.length === 1 && (!out.length || rev[0].k.length > (out[0].k || '').length)) {
      out.length = 0;
      out.push(rev[0]);
    }
  }
  return out;
}

/* ---------------- styles ---------------- */
/* band = the ABV range this shape lands in for a normal 40% base.
   slots = template millilitres before tuning; a user ingredient with the
   matching role replaces the slot's default and keeps its own name. */
const INV_STYLES = {
  sour: {
    band: [16, 21], dil: 1.22, method: 'shake', glasses: ['Coupe', 'Rocks'], base: [45, 65],
    slots: { acid: 22, sweet: 16, mod: 0, juice: 0, fizz: 0, aroma: 0, bitter: 2 },
    why: 'มีน้ำผลไม้กับน้ำเชื่อม ต้องเขย่ากับน้ำแข็งเพื่อให้เย็นเร็วและเจือจางพอดี'
  },
  collins: {
    band: [7, 12], dil: 1.06, method: 'build', glasses: ['Collins', 'Highball'], base: [30, 55],
    slots: { acid: 20, sweet: 15, mod: 0, juice: 0, fizz: 70, aroma: 0, bitter: 0 },
    why: 'เป็นลองดริงก์ เติมโซดาให้เต็มแก้วแล้วปล่อยให้เย็นช้า ๆ ไม่ต้องเขย่า'
  },
  highball: {
    band: [9, 15], dil: 1.12, method: 'build', glasses: ['Highball', 'Collins'], base: [30, 55],
    slots: { acid: 0, sweet: 5, mod: 10, juice: 0, fizz: 90, aroma: 0, bitter: 0 },
    why: 'ฐานเหล้าหนึ่งส่วนต่อโซดาสองส่วน น้ำแข็งเต็มแก้วแล้วคนเบา ๆ ครั้งเดียว'
  },
  rocks: {
    band: [26, 34], dil: 1.18, method: 'stir', glasses: ['Rocks', 'Copita', 'Coupe'], base: [40, 75],
    slots: { acid: 0, sweet: 7.5, mod: 10, juice: 0, fizz: 0, aroma: 0, bitter: 2 },
    why: 'สไตล์สปิริตฟอร์เวิร์ดที่มีของเหลวน้อย คนกับน้ำแข็งให้เจือจางราว 18% แล้วกรองลงแก้ว'
  },
  /* the three spirit-forward shapes below carry no juice and no syrup at all: spirit, a
     fortified wine, a liqueur or amaro, and bitters. They are stirred, never shaken. */
  sf_rocks: {
    band: [26, 31], dil: 1.2, method: 'stir', glasses: ['Rocks'], base: [50, 60], sf: true,
    wine: 15, liq: 10, liq2: 0, bitter: 2, spirit2: 5, bitter2: 1,
    wineDef: { th: 'เวอร์มุตแห้ง', en: 'dry vermouth', sugar: 3, abv: 15 },
    liqDef: { th: 'ชาร์ทรูส', en: 'yellow Chartreuse', sugar: 25, abv: 55 },
    spirit2Def: { th: 'เมซคัล', en: 'mezcal', sugar: 0, abv: 45 },
    bitter2Def: { th: 'ออเรนจ์บิตเทอร์ส', en: 'orange bitters' },
    slots: { acid: 0, sweet: 0, mod: 15, juice: 0, fizz: 0, aroma: 0, bitter: 2 },
    why: 'สไตล์สปิริตฟอร์เวิร์ดล้วน ๆ ไม่มีน้ำผลไม้และไม่มีน้ำเชื่อม คนกับน้ำแข็งแล้วเสิร์ฟบนน้ำแข็งก้อนใหญ่'
  },
  sf_up: {
    band: [25, 31], dil: 1.18, method: 'stir', glasses: ['Coupe', 'Copita'], base: [50, 60], sf: true,
    wine: 15, liq: 8, liq2: 5, bitter: 2, bitter2: 1,
    wineDef: { th: 'เชอร์รีไฟโน', en: 'fino sherry', sugar: 1, abv: 15 },
    liqDef: { th: 'มาราสกีโน', en: 'maraschino', sugar: 30, abv: 32 },
    liq2Def: { th: 'ชีนาร์', en: 'Cynar', sugar: 20, abv: 17 },
    bitter2Def: { th: 'ออเรนจ์บิตเทอร์ส', en: 'orange bitters' },
    slots: { acid: 0, sweet: 0, mod: 15, juice: 0, fizz: 0, aroma: 0, bitter: 2 },
    why: 'เหล้ากับไวน์เสริมดีกรีและลิเคียวเล็กน้อย คนให้เย็นแล้วกรองลงแก้วแช่เย็น ไม่ใส่น้ำแข็ง'
  },
  sf_bitter: {
    band: [24, 30], dil: 1.15, method: 'stir', glasses: ['Rocks', 'Coupe'], base: [45, 55], sf: true,
    wine: 20, liq: 10, liq2: 5, bitter: 2, bitter2: 1,
    wineDef: { th: 'เวอร์มุตหวาน', en: 'sweet vermouth', sugar: 16, abv: 16 },
    liqDef: { th: 'อามาโร', en: 'amaro', sugar: 25, abv: 15 },
    liq2Def: { th: 'เบเนดิกทีน', en: 'Bénédictine', sugar: 40, abv: 40 },
    bitter2Def: { th: 'ออเรนจ์บิตเทอร์ส', en: 'orange bitters' },
    slots: { acid: 0, sweet: 0, mod: 20, juice: 0, fizz: 0, aroma: 0, bitter: 2 },
    why: 'เหล้ากับเวอร์มุตหวาน อมาโร และลิเคียวอีกตัว ปิดด้วยบิทเทอร์ คนแล้วกรองลงแก้ว'
  },
  /* a rye or a whisky does not become a martini: its own three spirit-forward shapes are a
     Manhattan, a Boulevardier and a smoky whisky on a rock, and they differ in what is in the
     glass, not only in which vermouth went in. */
  sf_manhattan: {
    band: [25, 30], dil: 1.18, method: 'stir', glasses: ['Coupe', 'Copita'], base: [50, 55], sf: true, fam: 'whisky',
    wine: 20, liq: 0, liq2: 0, bitter: 2, bitter2: 0,
    wineDef: { th: 'เวอร์มุตหวาน', en: 'sweet vermouth', sugar: 16, abv: 16 },
    slots: { acid: 0, sweet: 0, mod: 20, juice: 0, fizz: 0, aroma: 0, bitter: 2 },
    why: 'วิสกี้ เวอร์มุตหวาน และบิทเทอร์เท่านั้น โครงแมนฮัตตัน คนแล้วกรองลงแก้วแช่เย็น ไม่ใส่น้ำแข็ง'
  },
  sf_boulevardier: {
    band: [24, 29], dil: 1.16, method: 'stir', glasses: ['Rocks'], base: [45, 50], sf: true, fam: 'whisky',
    wine: 15, liq: 20, liq2: 0, bitter: 2, bitter2: 1,
    wineDef: { th: 'เวอร์มุตหวาน', en: 'sweet vermouth', sugar: 16, abv: 16 },
    liqDef: { th: 'คัมปารี', en: 'Campari', sugar: 20, abv: 25 },
    bitter2Def: { th: 'ออเรนจ์บิตเทอร์ส', en: 'orange bitters' },
    slots: { acid: 0, sweet: 0, mod: 15, juice: 0, fizz: 0, aroma: 0, bitter: 2 },
    why: 'วิสกี้ เวอร์มุตหวาน และอมาโรขม โครงบูลวาร์ดิเยร์ เสิร์ฟบนน้ำแข็งก้อนใหญ่'
  },
  sf_rye_rock: {
    band: [28, 34], dil: 1.2, method: 'stir', glasses: ['Rocks'], base: [55, 60], sf: true, fam: 'whisky',
    wine: 0, liq: 5, liq2: 0, bitter: 2, bitter2: 1, spirit2: 10,
    liqDef: { th: 'อามาโร', en: 'amaro', sugar: 25, abv: 15 },
    spirit2Def: { th: 'เมซคัล', en: 'mezcal', sugar: 0, abv: 45 },
    bitter2Def: { th: 'ออเรนจ์บิตเทอร์ส', en: 'orange bitters' },
    slots: { acid: 0, sweet: 0, mod: 5, juice: 0, fizz: 0, aroma: 0, bitter: 2 },
    why: 'วิสกี้กับเมซคัลและอามาโรเล็กน้อย ไม่มีไวน์ปรุง คนแล้วเสิร์ฟบนน้ำแข็งก้อนใหญ่'
  },
  tiki: {
    band: [11, 16], dil: 1.25, method: 'shake', glasses: ['Hurricane', 'Tiki mug', 'Collins'], base: [40, 65],
    slots: { acid: 20, sweet: 15, mod: 15, juice: 45, fizz: 0, aroma: 0, bitter: 0 },
    why: 'ติกิคือน้ำผลไม้มากกับน้ำแข็งป่น เขย่าให้เข้ากันแล้วเททั้งน้ำแข็ง'
  },
  spritz: {
    band: [8, 13], dil: 1.1, method: 'build', glasses: ['Rocks', 'Highball', 'Collins'], base: [0, 40],
    slots: { acid: 0, sweet: 0, mod: 30, juice: 0, fizz: 60, aroma: 0, bitter: 0 },
    why: 'สปริตซ์อาศัยความขมของลิเคียวกับฟองโซดา ไม่ต้องใช้น้ำเชื่อม'
  },
  /* the four shapes the composed set needs; they are only used by the composer, so the
     library picker keeps behaving exactly as it did */
  fizz: {
    band: [8, 13], dil: 1.08, method: 'shake', glasses: ['Collins', 'Highball'], base: [40, 55],
    slots: { acid: 20, sweet: 15, mod: 0, juice: 0, fizz: 60, aroma: 0, bitter: 0 }, composeOnly: true,
    why: 'ฟิซซ์คือซาวร์ที่เติมโซดาแรงดันสูงตอนเสิร์ฟ เขย่าส่วนที่เหลือแล้วเติมโซดาให้เต็มแก้ว'
  },
  smash: {
    band: [18, 24], dil: 1.2, method: 'shake', glasses: ['Rocks'], base: [50, 65],
    slots: { acid: 15, sweet: 12, mod: 0, juice: 0, fizz: 0, aroma: 1, bitter: 0 }, composeOnly: true,
    why: 'สแมชคือซาวร์ที่โขลกสมุนไพรหรือสไปซ์กับน้ำเชื่อมในแก้ว แล้วเขย่ากับเหล้าและมะนาว'
  },
  rickey: {
    band: [10, 15], dil: 1.05, method: 'build', glasses: ['Highball', 'Collins'], base: [45, 55],
    slots: { acid: 20, sweet: 0, mod: 0, juice: 0, fizz: 60, aroma: 0, bitter: 0 }, noSweet: true, composeOnly: true,
    why: 'ริคกี้คือเหล้ากับมะนาวและโซดา ไม่ใส่น้ำเชื่อม จึงแห้งและสั้นกว่ารสอื่น'
  },
  julep: {
    band: [22, 30], dil: 1.15, method: 'build', glasses: ['Julep cup', 'Rocks'], base: [60, 70],
    slots: { acid: 0, sweet: 10, mod: 0, juice: 0, fizz: 0, aroma: 1, bitter: 0 }, composeOnly: true,
    why: 'จูเลปคือเหล้ากับน้ำเชื่อมและสมุนไพรบนน้ำแข็งบด คนให้เย็นจัด ไม่เจือจางเร็ว'
  },
  /* shapes the composer uses when the set carries no soda and no bitters: the seven subsets
     the rule names, each with its own strength band, so nine drinks exist for every set */
  /* a spirit-forward glass built from the base plus one small helper that carries the taste
     he picked: the bar rule allows up to 10 ml of a helper, never a substitute for the base
     or the acid. The card says what went in and why. */
  sf_float: {
    band: [26, 42], dil: 1.20, method: 'stir', glasses: ['Rocks'], base: [55, 65],
    slots: { acid: 0, sweet: 0, mod: 0, juice: 0, fizz: 0, aroma: 0, bitter: 0 },
    float: true,
    why: 'สปิริตฟอร์เวิร์ดล้วน: เหล้าฐานกับตัวช่วยกลิ่นไม่กี่มิลลิลิตร คนกับน้ำแข็งก้อนใหญ่'
  },
  v_sour_up: {
    band: [16, 21], dil: 1.22, method: 'shake', glasses: ['Coupe'], base: [45, 65],
    slots: { acid: 22, sweet: 16, mod: 0, juice: 0, fizz: 0, aroma: 0, bitter: 0 }, composeOnly: true,
    why: 'ซาวร์ขึ้นแก้ว เขย่ากับน้ำแข็งแล้วกรอง ไม่ใส่น้ำแข็งในแก้ว'
  },
  v_sour_egg: {
    band: [14, 20], dil: 1.22, method: 'shake', glasses: ['Coupe', 'Rocks'], base: [45, 60],
    slots: { acid: 20, sweet: 13, mod: 0, juice: 0, fizz: 0, aroma: 0, bitter: 0 }, eggWhite: true, composeOnly: true,
    why: 'ซาวร์ใส่ไข่ขาว เขย่าแห้งก่อนแล้วเขย่าซ้ำกับน้ำแข็ง เนื้อจึงนุ่มและมีฟองหนา'
  },
  v_sour_rocks: {
    band: [14, 20], dil: 1.24, method: 'shake', glasses: ['Rocks'], base: [45, 60],
    slots: { acid: 20, sweet: 14, mod: 0, juice: 0, fizz: 0, aroma: 0, bitter: 0 }, composeOnly: true,
    why: 'ซาวร์เสิร์ฟบนน้ำแข็งก้อนใหญ่ เจือจางช้ากว่าและดื่มได้นานกว่า'
  },
  v_sour_spice: {
    band: [15, 21], dil: 1.22, method: 'shake', glasses: ['Coupe', 'Rocks'], base: [45, 60],
    slots: { acid: 20, sweet: 14, mod: 0, juice: 0, fizz: 0, aroma: 1, bitter: 0 }, composeOnly: true,
    why: 'ซาวร์ที่ใส่สมุนไพรหรือสไปซ์ลงไปเขย่าด้วย กลิ่นจึงมาจากของจริง ไม่ใช่จากไซรัป'
  },
  v_juice_sour: {
    band: [13, 19], dil: 1.25, method: 'shake', glasses: ['Coupe', 'Rocks'], base: [45, 60],
    slots: { acid: 15, sweet: 12, mod: 0, juice: 30, fizz: 0, aroma: 0, bitter: 0 }, composeOnly: true,
    why: 'เหล้า มะนาว น้ำผลไม้ และน้ำเชื่อม เขย่าให้เย็น เป็นโครงเดียวกับซาวร์ที่ยาวขึ้น'
  },
  v_tiki_juice: {
    band: [11, 16], dil: 1.25, method: 'shake', glasses: ['Hurricane', 'Collins'], base: [40, 55],
    slots: { acid: 20, sweet: 15, mod: 0, juice: 45, fizz: 0, aroma: 0, bitter: 0 }, composeOnly: true,
    why: 'น้ำผลไม้เป็นตัวนำ ใส่เหล้าน้อยลงเพื่อให้ดีกรีอยู่ในช่วงที่ดื่มได้'
  },
  v_spice_lime: {
    band: [16, 24], dil: 1.2, method: 'shake', glasses: ['Coupe', 'Rocks'], base: [50, 65],
    slots: { acid: 15, sweet: 0, mod: 0, juice: 0, fizz: 0, aroma: 1, bitter: 0 }, noSweet: true, composeOnly: true,
    why: 'มะนาวกับสไปซ์ ไม่มีน้ำเชื่อม จึงแห้งและคม'
  },
  v_spice_syrup: {
    band: [20, 28], dil: 1.18, method: 'stir', glasses: ['Rocks'], base: [55, 70],
    slots: { acid: 0, sweet: 10, mod: 0, juice: 0, fizz: 0, aroma: 1, bitter: 0 }, composeOnly: true,
    why: 'เหล้า สไปซ์ และน้ำเชื่อม คนบนน้ำแข็ง เป็นแก้วสั้นที่ไม่มีกรด'
  },
  v_spice_only: {
    band: [30, 40], dil: 1.16, method: 'stir', glasses: ['Rocks'], base: [60, 75],
    slots: { acid: 0, sweet: 0, mod: 0, juice: 0, fizz: 0, aroma: 1, bitter: 0 }, noSweet: true, composeOnly: true,
    why: 'เหล้ากับสไปซ์เท่านั้น สั้นและแรงที่สุดในชุด'
  },
  v_juice_only: {
    band: [9, 15], dil: 1.15, method: 'build', glasses: ['Highball', 'Collins'], base: [45, 60],
    slots: { acid: 0, sweet: 0, mod: 0, juice: 60, fizz: 0, aroma: 0, bitter: 0 }, noSweet: true, composeOnly: true,
    why: 'เหล้ากับน้ำผลไม้ ไม่มีกรดและน้ำเชื่อม เป็นแก้วยาวที่เบาที่สุด'
  },
  mule: {
    band: [8, 12], dil: 1.08, method: 'build', glasses: ['Copper mug', 'Highball'], base: [40, 55],
    slots: { acid: 15, sweet: 0, mod: 0, juice: 0, fizz: 90, aroma: 0, bitter: 0 },
    why: 'จินเจอร์เบียร์ให้น้ำตาลและความเผ็ดเอง จึงไม่ต้องเติมน้ำเชื่อม'
  },
  /* the hot one: spirit, lemon, honey and hot water in a heat-proof glass (v462) */
  toddy: {
    band: [9, 14], dil: 1.05, method: 'build', glasses: ['Toddy'], base: [40, 60], hot: true,
    slots: { acid: 15, sweet: 20, mod: 0, juice: 0, fizz: 90, aroma: 0, bitter: 0 },
    why: 'ท็อดดี้คือเหล้า น้ำผึ้ง มะนาว และน้ำร้อน เติมน้ำร้อนเป็นอย่างสุดท้ายเพื่อไม่ให้กลิ่นเหล้าหาย'
  }
};
const GLASS_CAP = { 'Coupe': 130, 'Copita': 100, 'Rocks': 200, 'Highball': 280, 'Collins': 330, 'Hurricane': 380, 'Tiki mug': 340, 'Copper mug': 280, 'Toddy': 200 };
const STYLE_TH = { sour: 'ซาวร์ เขย่า', collins: 'คอลลินส์ ยาว', highball: 'ไฮบอล', rocks: 'ร็อกส์ คน', sf_rocks: 'สปิริตฟอร์เวิร์ด ร็อกส์', sf_up: 'สปิริตฟอร์เวิร์ด อัพ', sf_bitter: 'สปิริตฟอร์เวิร์ด ขม', sf_manhattan: 'สปิริตฟอร์เวิร์ด แมนฮัตตัน', sf_boulevardier: 'สปิริตฟอร์เวิร์ด บูลวาร์ดิเยร์', sf_rye_rock: 'สปิริตฟอร์เวิร์ด รมควัน', tiki: 'ติกิ ปั่น', spritz: 'สปริตซ์', mule: 'มู้ล', fizz: 'ฟิซซ์', smash: 'สแมช', rickey: 'ริคกี้', julep: 'จูเลป', toddy: 'ท็อดดี้ ร้อน',
  v_sour_up: 'ซาวร์ ขึ้นแก้ว', v_sour_egg: 'ซาวร์ ไข่ขาว', v_sour_rocks: 'ซาวร์ บนน้ำแข็ง', v_sour_spice: 'ซาวร์ ใส่สไปซ์', v_juice_sour: 'ซาวร์ น้ำผลไม้',
  v_tiki_juice: 'ติกิ น้ำผลไม้', v_spice_lime: 'มะนาวกับสไปซ์', v_spice_syrup: 'สไปซ์กับน้ำเชื่อม', v_spice_only: 'เหล้ากับสไปซ์', v_juice_only: 'เหล้ากับน้ำผลไม้' };
const STYLE_EN = { sour: 'Sour', collins: 'Collins', highball: 'Highball', rocks: 'Rocks', sf_rocks: 'Spirit-forward, rocks', sf_up: 'Spirit-forward, up', sf_bitter: 'Spirit-forward, bitter', sf_manhattan: 'Spirit-forward, Manhattan', sf_boulevardier: 'Spirit-forward, Boulevardier', sf_rye_rock: 'Spirit-forward, smoky rocks', tiki: 'Tiki Punch', spritz: 'Spritz', mule: 'Mule', fizz: 'Fizz', smash: 'Smash', rickey: 'Rickey', julep: 'Julep', toddy: 'Toddy',
  v_sour_up: 'Sour, up', v_sour_egg: 'Egg white sour', v_sour_rocks: 'Sour on the rocks', v_sour_spice: 'Sour with spice', v_juice_sour: 'Juice sour',
  v_tiki_juice: 'Tiki juice', v_spice_lime: 'Lime and spice', v_spice_syrup: 'Spice and syrup', v_spice_only: 'Spirit and spice', v_juice_only: 'Spirit and juice' };

/* ---------------- read the user's ingredients ---------------- */
function invParse(raws) {
  const comps = [];
  const notes = [];
  (raws || []).forEach(raw => {
    const hits = ilxFind(raw);
    if (!hits.length) {
      const t = normIng(raw);
      let r = 'accent', abv = 0, sugar = 10, acid = 0.1;
      if (/syrup|ไซรัป|เชื่อม|cordial|คอร์เดียล|puree|เพียวเร/.test(t)) { r = 'sweet'; sugar = 50; acid = 0; }
      else if (/liqueur|ลิเคียว|schnapps|amaretto|triple sec/.test(t)) { r = 'mod'; abv = 25; sugar = 25; acid = 0; }
      else if (/juice/.test(t)) { r = 'acid'; sugar = 9; acid = 0.3; }
      comps.push({ raw, th: raw, en: raw, r, abv, sugar, acid, guessed: true });
      notes.push({ k: 'unknown', raw, r });
      return;
    }
    hits.forEach(({ e }) => {
      if (comps.some(c => c.e === e)) return;
      comps.push({ raw, th: e.th, en: e.keys[0] || e.th, r: e.r, abv: e.abv, sugar: e.sugar, acid: e.acid, e });
    });
  });
  return { comps, notes };
}
/* ---------------- five labelled slots ---------------- */
const SLOT_KEYS = ['base', 'sec', 'juice', 'syrup', 'puree', 'bitter'];
const SLOT_DEFS = [
  { k: 'base', th: 'เหล้าหลัก', en: 'Primary spirit', ph: 'เช่น Havana 3, จิน, รัม', phEn: 'e.g. Havana 3, gin, rum' },
  { k: 'sec', th: 'เหล้ารอง', en: 'Secondary spirit or liqueur', ph: 'เช่น คัมปารี, กูราโซ, วิสกี้', phEn: 'e.g. Campari, curaçao, whisky' },
  { k: 'juice', th: 'น้ำผลไม้หรือสมุนไพร', en: 'Juice or herb', ph: 'เช่น มะนาว, เสาวรส, สะระแหน่', phEn: 'e.g. lime, passion fruit, mint' },
  { k: 'syrup', th: 'น้ำเชื่อม', en: 'Syrup', ph: 'เช่น น้ำเชื่อม, ออร์เจียต, น้ำผึ้ง', phEn: 'e.g. simple syrup, orgeat, honey' },
  { k: 'puree', th: 'เพียวเร่', en: 'Puree', ph: 'เช่น เพียวเร่เสาวรส, เพียวเร่มะม่วง', phEn: 'e.g. passion fruit puree, mango puree' },
  { k: 'bitter', th: 'บิทเทอร์', en: 'Bitters', ph: 'เช่น แองกอสตูรา, ออเรนจ์บิทเทอร์ส', phEn: 'e.g. Angostura, orange bitters' }
];
function invSlotsActive() {
  const s = S.mixer.slots || {};
  return SLOT_KEYS.some(k => String(s[k] || '').trim()) || invOtherList().length > 0;
}
function invOtherList() {
  const s = S.mixer.slots || {};
  return (s.other || []).map(x => String(x || '').trim()).filter(Boolean);
}
function invInputList() {
  if (invSlotsActive()) {
    const s = S.mixer.slots || {};
    return SLOT_KEYS.map(k => String(s[k] || '').trim()).filter(Boolean).concat(invOtherList());
  }
  return (S.mixer.ings || []).slice();
}
/* a filled slot is a constraint: the slot decides the role, and the entry only
   supplies the numbers (ABV, sugar, acid) */
function invParseSlots() {
  const comps = [], notes = [];
  const s = S.mixer.slots || {};
  SLOT_KEYS.forEach(k => {
    const raw = String(s[k] || '').trim();
    if (!raw) return;
    const hits = ilxFind(raw);
    const e = hits.length ? hits[0].e : null;
    const th = e ? e.th : raw;
    /* the field decides the kind: a syrup typed into the liqueur field is not used */
    const allowed = invSlotKindRoles(k);
    if (e && allowed && allowed.indexOf(e.r) < 0) {
      notes.push({ k: 'wrongkind', raw, slot: k, got: e.r });
      return;
    }
    /* every syrup the app knows can build a drink; the user's stock list is a reminder of what
       the bar holds, not a reason to throw a real syrup away. Only a syrup the app does not
       know at all is refused, and then it says so. */
    if (k === 'syrup' && !e) {
      notes.push({ k: 'notinstock', raw, slot: k });
      return;
    }
    if (comps.some(c => c.th === th)) return;
    const en = e ? (e.keys[0] || e.th) : raw;
    let c = { raw, th, en, r: 'juice', abv: 0, sugar: 9, acid: 0.3, slot: k };
    if (e) c = { raw, th, en, r: e.r, abv: e.abv, sugar: e.sugar, acid: e.acid, e, slot: k };
    /* the field decides the kind: a fruit juice typed into the juice field is the juice,
       even though the lexicon files every fruit under acid */
    /* keep what he actually typed: the lexicon may shorten วิสกี้พีต to วิสกี้, and the
       modifier is what tells the app which bottle he means */
    if (raw) c.typedRaw = raw;
    if (k === 'base') { c.r = 'base'; c.abv = e ? (e.abv || 40) : 40; }
    else if (k === 'sec') { c.r = 'mod'; c.abv = e ? (e.abv || 0) : 20; c.sugar = e ? e.sugar : 25; c.acid = e ? e.acid : 0; }
    else if (k === 'syrup') { c.r = 'sweet'; c.abv = e ? e.abv : 0; c.sugar = e ? e.sugar : 50; c.acid = e ? e.acid : 0; }
    else if (k === 'puree') { c.r = 'juice'; c.abv = e ? e.abv : 0; c.sugar = (e ? e.sugar : 12) + 5; c.acid = e ? e.acid : 0.15; c.puree = true; c.th = e ? e.th + ' (เพียวเร่)' : raw; }
    /* a fruit juice typed into the juice field is the juice of the drink, even though the
       lexicon files every fruit under acid; the field decides the kind */
    else if (k === 'juice' && e) c.r = e.r === 'aroma' ? 'aroma' : 'juice';
    if (!e) notes.push({ k: 'unknown', raw, r: c.r, slot: k });
    comps.push(c);
  });
  /* the Other list: no fixed role, so the lexicon decides it */
  const extra = invParse(invOtherList());
  extra.comps.forEach(c => {
    if (comps.some(x => x.th === c.th)) return;
    c.slot = 'other';
    comps.push(c);
  });
  extra.notes.forEach(n => notes.push(n));
  return { comps, notes };
}
function invSlotOptions(k) {
  const out = [];
  const addE = e => { out.push(e.th); if (e.keys[0] && e.keys[0] !== e.th) out.push(e.keys[0]); };
  if (k === 'base') {
    (S.mix || []).forEach(b => out.push(b.name));
    ILX.filter(e => e.r === 'base').forEach(addE);
  } else if (k === 'sec') {
    ILX.filter(e => e.r === 'mod' || e.r === 'base').forEach(addE);
  } else if (k === 'syrup') {
    ILX.filter(e => e.r === 'sweet').forEach(addE);
  } else {
    ILX.filter(e => e.r === 'acid' || e.r === 'juice' || e.r === 'aroma').forEach(addE);
  }
  return out.filter((x, i, a) => a.indexOf(x) === i).slice(0, 400);
}
/* The library list behind each slot's typeahead. Every slot is filtered to its own kind,
   so the primary spirit field never offers syrups. Matching runs over the Thai name and
   every English name we hold, on substrings, so "beer" and "เบีย" both land. */
function invSlotKindRoles(k) {
  if (k === 'base') return ['base'];
  if (k === 'sec') return ['mod', 'base'];
  if (k === 'syrup') return ['sweet'];
  if (k === 'juice') return ['acid', 'juice', 'aroma'];
  if (k === 'puree') return ['juice', 'acid', 'aroma'];
  if (k === 'bitter') return ['bitter'];
  return null;                       /* other: everything */
}
function invSlotItems(k) {
  const out = [];
  const seen = {};
  const push = (v, label, keys, own, note) => {
    if (!v || seen[v]) return;
    seen[v] = 1;
    out.push({ v: v, label: label, keys: keys.filter(Boolean), own: !!own, note: note || '' });
  };
  const roles = invSlotKindRoles(k);
  if (!roles || roles.indexOf('base') >= 0) {
    (S.mix || []).forEach(b => push(b.name, b.name, [b.name]));
  }
  ILX.filter(e => !roles || roles.indexOf(e.r) >= 0)
    /* his own syrup list is the base for the syrup field: nothing outside it is offered */
    .filter(e => k !== 'syrup' || e.own || /^น้ำเชื่อม$/.test(e.th))
    .forEach(e => {
    const en = (e.keys && e.keys[0]) || e.th;
    push(e.th, isTH() ? e.th : en, [e.th, en].concat(e.keys || []), e.own, isTH() ? e.noteTh : e.noteEn);
  });
  return out;
}
function taNorm(x) { return String(x || '').toLowerCase().replace(/[\s\u200b]/g, ''); }
function invTypeahead(term, k, limit) {
  const q = taNorm(term);
  const items = invSlotItems(k);
  const hits = [];
  items.forEach(it => {
    if (!q) { hits.push(it); return; }
    const hay = it.keys.map(taNorm);
    if (hay.some(h => h.indexOf(q) >= 0)) {
      /* names that start with what he typed come first */
      it.rank = hay.some(h => h.indexOf(q) === 0) ? 0 : 1;
      hits.push(it);
    }
  });
  hits.sort((a, b) => (a.rank || 0) - (b.rank || 0));
  return hits.slice(0, limit || 8);
}

function invSlotHTML() {
  const s = S.mixer.slots || {};
  const rows = SLOT_DEFS.map(d => {
    const val = String(s[d.k] || '');
    return `<div class="slot">
      <label class="slot-lab" for="slot-${d.k}">${esc(g2(d.th, d.en))}</label>
      <div class="slot-in">
        <input id="slot-${d.k}" data-slot="${d.k}" type="text" value="${esc(val)}" autocomplete="off" autocapitalize="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" placeholder="${esc(g2(d.ph, d.phEn || d.ph))}">
        ${val ? `<button type="button" class="slot-x" data-clearslot="${d.k}" aria-label="${esc(g2('ลบ', 'Clear'))}">×</button>` : ''}
      </div>
    </div>`;
  }).join('');
  const others = invOtherList();
  const otherChips = others.map((x, i) => {
    const h = ilxFind(x)[0];
    const label = h ? g2(h.e.th, h.e.keys[0] || h.e.th) : x;
    return `<button type="button" class="opt on ingchip" data-rmother="${i}" aria-label="remove ${esc(label)}">${esc(label)}<span class="x">×</span></button>`;
  }).join('');
  const otherOpts = ILX.map(e => {
    const out = [e.th];
    if (e.keys[0] && e.keys[0] !== e.th) out.push(e.keys[0]);
    return out;
  }).reduce((a, b) => a.concat(b), []).filter((x, i, a) => a.indexOf(x) === i);
  const syrupNote = `<div class="hint" style="margin-top:6px">${esc(g2(
    `ช่องน้ำเชื่อมเสนอเฉพาะ ${ownSyrups().length} รายการที่อยู่ในคลังของแอป ซึ่งยังไม่ได้ยืนยันกับสต็อกจริงของคุณ — พิมพ์เฉพาะที่มีจริง ถ้าไม่มีให้เว้นว่าง`,
    `The syrup field offers only the ${ownSyrups().length} syrups in the app's list, which is not yet confirmed against your real stock. Type only what you actually have; leave it empty if you have none`))}</div>`;
  return `<div class="slots">${rows}</div>${syrupNote}
    <div class="pick-label">${esc(g2('อื่น ๆ', 'Other'))}</div>
    <div class="ingadd">
      <input id="othering" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" placeholder="${esc(g2('พิมพ์อะไรก็ได้ แล้วกดเพิ่ม', 'Type anything, then add'))}">
      <button type="button" id="otheradd">${esc(g2('เพิ่ม', 'Add'))}</button>
    </div>

    ${otherChips ? `<div class="opts ingchips">${otherChips}</div>` : ''}
    <div class="hint">${esc(g2('ใส่ได้ไม่จำกัด และของที่ใส่ไว้ทุกช่องจะถูกใช้ในสูตร', 'As many as you like; everything you add is used in the spec'))}</div>`;
}
function invSpiritWord(comps) {
  const b = comps.filter(c => c.r === 'base');
  return b.length ? b[0] : null;
}
/* pick a bottle from the library: best average score on the chosen directions,
   with a bonus when the bottle's own recorded pairings include what he typed */
function invPickBase(dirs, comps, seed, used, band) {
  const have = comps.map(c => normIng(c.th)).join(' ') + ' ' + comps.map(c => normIng(c.raw)).join(' ');
  const scored = (S.mix || []).map(b => {
    const s = b.intensity_scores || {};
    let sc = 0, n = 0;
    (dirs && dirs.length ? dirs : ['fruity']).forEach(d => {
      const k = d === 'spirit' ? 'alcohol_heat' : d;
      sc += Number(s[k] || 0) / 5; n++;
    });
    sc = n ? sc / n : 0.5;
    let pairBonus = 0;
    const pr = b.pairings || {};
    ['established', 'practice'].forEach(sec2 => {
      const o = pr[sec2] || {};
      Object.keys(o).forEach(k => (o[k] || []).forEach(x => {
        const nx = normIng(x);
        if (nx.length >= 3 && have.indexOf(nx) >= 0) pairBonus = Math.max(pairBonus, sec2 === 'established' ? 0.25 : 0.12);
      }));
    });
    const avoid = (pr.avoid || []).join(' ').toLowerCase();
    let penalty = 0;
    const premium = /\b(xo|xxo|23|21|18|15|12|25|centenario|exclusiva|vintage)\b/i.test(b.name);
    if (premium) penalty += comps.some(c => c.r === 'acid' || c.r === 'juice') ? 0.3 : 0.15;
    const bt = band && !band.any ? (band.lo + band.hi) / 2 : 17;
    const bab = brandAbv(b);
    penalty += Math.min(0.45, Math.abs(bab - (bt + 12)) / 90);
    if (bab < 28 && bt > 14) penalty += 0.5;
    comps.forEach(c => { if (avoid.indexOf(normIng(c.th).slice(0, 2)) >= 0 && normIng(c.th).length >= 3) penalty += 0.35; });
    return { b, sc: sc + pairBonus - penalty, pairBonus };
  }).filter(x => !used || used.indexOf(x.b.id) < 0);
  scored.sort((x, y) => y.sc - x.sc || x.b.name.localeCompare(y.b.name));
  if (!scored.length) return null;
  const i = Math.min(scored.length - 1, (seed || 0) % Math.min(4, scored.length));
  return scored[i];
}
function invAbvOf(b) { return b ? brandAbv(b) : 40; }
const BOTTLE_STOP = ['rum', 'rhum', 'white', 'dark', 'black', 'gold', 'spiced', 'aged', 'overproof', 'silver', 'original', 'classic', 'reserve', 'blend', 'estate', 'year', 'years', 'old', 'the', 'and', 'signature', 'tradition', 'traditional', 'premium', 'extra'];
function invNamedBottle() {
  const txt = ' ' + invInputList().map(normIng).join(' ') + ' ';
  /* an exact name wins outright: "Hayman's Old Tom Gin" and "Hayman's Sloe Gin" share two
     words, and word overlap alone handed the wrong bottle to the build */
  const typed = invInputList().map(normIng).filter(Boolean);
  /* the shelf is the user's own list; the catalogue is every bottle the app knows. A bottle
     typed by name must still get its real strength, even when it is not on his shelf */
  const shelf = (S.mix && S.mix.length) ? S.mix.concat(S.bar || []) : (S.bar || []);
  const exact = shelf.filter(b => {
    const bn = normIng(b.name);
    /* a bottle name matches as whole words: the popcorn syrup must not hand the build a
       corn whiskey as its base (v473) */
    return bn && typed.some(t => t === bn || (' ' + t + ' ').indexOf(' ' + bn + ' ') >= 0);
  }).sort((a, b) => normIng(b.name).length - normIng(a.name).length)[0];
  if (exact) return exact;
  let best = null;
  shelf.forEach(b => {
    const nm = normIng(b.name);
    const words = nm.split(' ').filter(w => w.length >= 4 && BOTTLE_STOP.indexOf(w) < 0);
    if (!words.length) return;
    let hits = 0;
    /* whole words only: corn is inside popcorn, and that is not the same bottle (v473) */
    words.forEach(w => { if (txt.indexOf(' ' + w + ' ') >= 0) hits++; });
    if (!hits) return;
    /* the bottle whose own name matches the most words wins, not just the first */
    const score = hits * 100 - nm.length / 100;
    if (!best || score > best.score) best = { b, score };
  });
  return best ? best.b : null;
}

/* ---------------- assemble one drink ---------------- */
function invPickStyles(band, glasses, dirs, comps) {
  const keys = Object.keys(INV_STYLES).filter(k => !INV_STYLES[k].composeOnly);
  /* the base decides which spirit-forward shapes make sense: rye gets Manhattan, Boulevardier and
     a smoky rock; gin keeps its own three. Without this a rye set is the gin set with a new label. */
  const baseComp = comps.filter(c => c.r === 'base')[0];
  const baseTxt = normIng(((baseComp && (baseComp.raw || '')) + ' ' + (baseComp ? baseComp.th || '' : '')));
  const whiskyBase = /rye|whisk|bourbon|scotch|ไรย์|วิสกี้|เบอร์เบิน|สก็อต/.test(baseTxt);
  const hasAcid = comps.some(c => c.r === 'acid');
  const hasJuice = comps.some(c => c.r === 'juice') || comps.some(c => c.r === 'acid' && /passion|pineapple|orange|cranberry|mango|guava|tomato|tamarind|สับปะรด|เสาวรส|ส้ม|มะขาม/.test(c.raw + c.th));
  const hasBitter = comps.some(c => c.r === 'bitter') || comps.some(c => /campari|aperol|คัมปารี|อเพอรอล|bitter/.test(c.raw));
  const hasMod = comps.some(c => c.r === 'mod') || (dirs && dirs.indexOf('bitter') >= 0);
  /* the bottle decides which shapes a bartender would reach for: gin goes to a Martini and a
     Negroni, rum to a tiki glass, sake to a highball. Without this every bottle returned the
     same three shapes and two bottles of different kinds made the same drink (v447). */
  /* a shelf name rarely says what it is ("Dassai 45 Junmai Daiginjo", "Johnnie Walker Red
     Label"), so the index answers: the bottle's own category decides the shapes */
  let bcat = '';
  try {
    const q = String((baseComp && (baseComp.raw || baseComp.th)) || '');
    const bb = (typeof rxBottleFor === 'function' ? rxBottleFor(q) : null)
      || (S.bar || []).filter(x => normIng(x.name) === normIng(q))[0]
      || null;
    bcat = (bb && bb.cat) || '';
  } catch (e) { bcat = ''; }
  const CATFAM = { gin: 'gin', rum: 'rum', tequila: 'agave', mezcal: 'agave', whisky: 'whisky', whiskey: 'whisky', bourbon: 'whisky', rye: 'whisky', cognac: 'brandy', brandy: 'brandy', armagnac: 'brandy', vodka: 'vodka', sake: 'sake', soju: 'soju', shochu: 'soju', grappa: 'grappa', 'eau-de-vie': 'grappa', liqueur: 'liqueur', vermouth: 'vermouth', bitters: 'bitters' };
  const famKey = CATFAM[bcat] || (/gin|จิน/.test(baseTxt) ? 'gin'
    : /rum|รัม/.test(baseTxt) ? 'rum'
    : /tequila|mezcal|เตกีลา|เมซกัล/.test(baseTxt) ? 'agave'
    : /cognac|brandy|บรั่นดี|คอนยัค|อาร์มักนยัค/.test(baseTxt) ? 'brandy'
    : /vodka|วอดก้า/.test(baseTxt) ? 'vodka'
    : /sake|สาเก/.test(baseTxt) ? 'sake'
    : /soju|โซจู|shochu|โชจู/.test(baseTxt) ? 'soju'
    : /grappa|กรัปปา|eau-de-vie|ปัวร์|เคียร์ช/.test(baseTxt) ? 'grappa'
    : whiskyBase ? 'whisky' : '');
  const FAV = {
    gin: { sf_up: 2.2, sf_bitter: 1.8, collins: 1.2, sour: 1.2, highball: 0.6, tiki: -2.2, julep: -1.6 },
    rum: { tiki: 2.6, collins: 1.2, julep: 1.6, sour: 1.0, sf_manhattan: -2.2, sf_up: -1.2 },
    agave: { sf_rocks: 1.6, sour: 1.6, tiki: 1.0, highball: 0.8, mule: -1.0 },
    brandy: { sf_up: 1.6, tiki: 1.0, sour: 1.0, rocks: 0.8, mule: -1.2 },
    vodka: { collins: 1.6, mule: 2.2, sf_up: 1.6, highball: 0.8, tiki: -1.6 },
    sake: { highball: 2.4, rocks: 1.6, sf_up: -1.6, sf_manhattan: -1.6, tiki: -1.2 },
    soju: { highball: 2.2, rocks: 1.6, collins: 1.0, sf_manhattan: -1.6, sf_boulevardier: -1.2 },
    grappa: { sf_up: 1.4, sour: 1.2, rocks: 1.0, tiki: -1.2 },
    whisky: { sf_rocks: 2.2, sf_manhattan: 1.8, sf_boulevardier: 1.4, tiki: -2.0 }
  };
  const fav = FAV[famKey] || {};
  return keys.map(k => {
    const st = INV_STYLES[k];
    let s = 0;
    if (glasses && glasses.length) s += st.glasses.some(g => glasses.indexOf(g) >= 0) ? 3 : -1.5;
    const overlap = !band.any || (band.lo <= st.band[1] && band.hi >= st.band[0]);
    if (!band.any) s += 1;
    else if (band.lo <= st.band[0] && band.hi >= st.band[1]) s += 4;
    else if (overlap) s += 1.5;
    else s -= 6;                       /* a shape that cannot reach the strength is not an answer */
    if (hasAcid && k === 'rocks') s -= 2;
    if (hasAcid) s += (st.slots.acid > 0 ? 0.8 : 0);
    if (dirs && dirs.indexOf('sour') >= 0) s += (st.slots.acid > 0 ? 2.2 : -3);
    if (hasJuice) s += (st.slots.juice > 0 || k === 'tiki' ? 0.6 : 0);
    if (hasBitter) s += (k === 'spritz' || st.slots.bitter > 0 ? 0.6 : 0);
    if (k === 'spritz' && !hasMod) s -= 2.5;
    if (dirs && dirs.indexOf('spirit') >= 0) s += (k === 'rocks' ? 1.2 : st.sf ? 2.2 : (k === 'collins' || k === 'sour' || k === 'tiki') ? -1.4 : 0);
    if (dirs && dirs.indexOf('fruity') >= 0) s += (k === 'tiki' || k === 'collins' ? 0.7 : 0);
    if (st.fam === 'whisky') s += whiskyBase ? 3.2 : -5;
    else if (st.sf && whiskyBase) s -= 1.5;
    if (fav[k]) s += fav[k];
    return { k, s };
  }).sort((a, b) => b.s - a.s).map(x => x.k);
}
function invSweetComp(comps) { return comps.filter(c => c.r === 'sweet' || c.r === 'dairy')[0] || null; }
function invSweetFromBase(b, comps) {
  if (!b) return null;
  const have = comps.map(c => normIng(c.raw)).join(' ');
  const pr = b.pairings || {};
  for (const sec2 of ['established', 'practice']) {
    const list = ((pr[sec2] || {}).sweet_syrups || []);
    const ordered = list.slice().sort((a, b) => (/simple|rich|demerara|น้ำเชื่อม/i.test(b) ? 1 : 0) - (/simple|rich|demerara|น้ำเชื่อม/i.test(a) ? 1 : 0));
    for (const x of ordered) {
      if (have.indexOf(normIng(x)) >= 0) return null;
      const hit = ilxFind(x).filter(h => h.e.r === 'sweet')[0];
      if (hit) return { th: hit.e.th, r: 'sweet', abv: hit.e.abv, sugar: hit.e.sugar, acid: hit.e.acid, e: hit.e, fromPair: sec2, pairName: x };
    }
  }
  return null;
}
function invRound(ml) {
  if (ml <= 0) return 0;
  if (ml < 5) return Math.round(ml * 2) / 2;
  if (ml < 20) return Math.round(ml / 2.5) * 2.5;
  return Math.round(ml / 5) * 5;
}

function invBuildSF(styleKey, base, comps, dirs, band, glassWanted, seed) {
  /* spirit + fortified wine + liqueur/amaro + bitters, nothing else. His reference specs are
     the floor: 50-55 ml of spirit, 10-20 ml of wine, 5-15 ml of liqueur, 2 dashes. */
  const st = INV_STYLES[styleKey];
  const spiritWord = invSpiritWord(comps);
  const GENERIC_SPIRIT = /^(gin|rum|whisky|whiskey|vodka|tequila|mezcal|cognac|brandy|soju|sake|grappa|arak|จิน|รัม|วิสกี้|วอดก้า|เตกีลา|เมซกัล|คอนยัค|บรั่นดี|โซจู|สาเก|กรัปปา|อารัก)$/i;
  const typedRaw = spiritWord ? String(spiritWord.raw || '').trim() : '';
  const baseName = base ? base.name : (typedRaw || 'จิน');
  const baseAbv = base ? invAbvOf(base) : (spiritWord ? (spiritWord.abv || 40) : 40);
  const typedThai = /[\u0E00-\u0E7F]/.test(typedRaw);
  const baseEn = base ? base.name
    : typedThai ? (enOf(typedRaw) || typedRaw)
      : (typedRaw && !GENERIC_SPIRIT.test(typedRaw) ? typedRaw : (spiritWord ? (spiritWord.en || 'gin') : 'gin'));

  const mods = comps.filter(c => c.r === 'mod');
  const wineRe = /vermouth|sherry|port|lillet|sake|เวอร์มุต|เชอร์รี|พอร์ต|ลิลเลต์|สาเก/i;
  const wineComp = mods.filter(m => wineRe.test(m.raw + ' ' + m.th))[0] || null;
  const liqComps = mods.filter(m => m !== wineComp);
  const bitters = comps.filter(c => c.r === 'bitter');

  const wineDefault = st.wineDef || { th: 'เวอร์มุตแห้ง', en: 'dry vermouth', sugar: 3, abv: 15 };
  const wine = wineComp
    ? { th: wineComp.th, en: wineComp.en || wineComp.th, sugar: wineComp.sugar, abv: wineComp.abv || 15 }
    : Object.assign({}, wineDefault);
  const liqDefault = st.liqDef || { th: 'ชาร์ทรูส', en: 'yellow Chartreuse', sugar: 25, abv: 55 };
  const liq = liqComps[0]
    ? { th: liqComps[0].th, en: liqComps[0].en || liqComps[0].th, sugar: liqComps[0].sugar, abv: liqComps[0].abv || 20 }
    : Object.assign({}, liqDefault);
  const liq2 = liqComps[1]
    ? { th: liqComps[1].th, en: liqComps[1].en || liqComps[1].th, sugar: liqComps[1].sugar, abv: liqComps[1].abv || 20 }
    : (st.liq2 ? Object.assign({}, st.liq2Def || { th: 'เบเนดิกทีน', en: 'Bénédictine', sugar: 40, abv: 40 }) : null);
  const bit = bitters[0]
    ? { th: bitters[0].th, en: bitters[0].en || 'bitters' }
    : { th: 'แองกอสตูรา', en: 'Angostura bitters' };

  const bandTarget = band.any ? (st.band[0] + st.band[1]) / 2 : Math.min(band.hi, Math.max(band.lo, (st.band[0] + st.band[1]) / 2));
  const target = Math.min(st.band[1], Math.max(st.band[0], bandTarget));

  const parts = [];
  const wantSmoke = (dirs || []).indexOf('smoky') >= 0;
  parts.push({ th: baseName, en: baseEn, ml: (st.base[0] + st.base[1]) / 2, role: 'base', abv: baseAbv });
 
  if (st.wine > 0) parts.push({ th: wine.th, en: wine.en, ml: st.wine, role: 'mod', abv: wine.abv, sugar: wine.sugar, acid: 0.1 });
  if (st.liq > 0) parts.push({ th: liq.th, en: liq.en, ml: st.liq, role: 'mod', abv: liq.abv, sugar: liq.sugar, acid: 0 });
  if (liq2 && st.liq2 > 0) parts.push({ th: liq2.th, en: liq2.en, ml: st.liq2, role: 'mod', abv: liq2.abv, sugar: liq2.sugar, acid: 0 });
  /* a five millilitre accent of a second spirit is what makes his first reference read the way
     it does: the base carries the drink, the accent sits behind it */
  /* when smoky is one of the directions, every card in the set has to carry smoke: one smoky
     card out of three is not a smoky build, it is a set with a mistake in it */
  if (st.spirit2 || wantSmoke) {
    const sp2 = st.spirit2Def || { th: 'เมซคัล', en: 'mezcal', sugar: 0, abv: 45 };
    const userSp2 = comps.filter(c => c.r === 'base')[1];
    const acc = userSp2 ? { th: userSp2.th, en: userSp2.en || enOf(userSp2.th) || userSp2.th, abv: userSp2.abv || 40 } : sp2;
    parts.push({ th: acc.th, en: acc.en, ml: st.spirit2 || 5, role: 'accent2', abv: acc.abv, sugar: 0, acid: 0 });
   
  }
  parts.push({ th: bit.th, en: bit.en, ml: st.bitter || 2, role: 'bitter', dash: true, sugar: 0, acid: 0, abv: 0 });
  if (st.bitter2) {
    const b2 = st.bitter2Def || { th: 'ออเรนจ์บิตเทอร์ส', en: 'orange bitters' };
    parts.push({ th: b2.th, en: b2.en, ml: st.bitter2, role: 'bitter', dash: true, sugar: 0, acid: 0, abv: 0 });
  }

  return { styleKey, base, baseName, baseEn, baseAbv, parts, target, glassWanted, seed,
    sweetSource: 'none', sweetName: '', sf: true, smoky: wantSmoke,
    droppedJuice: comps.filter(c => c.r === 'acid' || c.r === 'juice').length > 0,
    droppedSweet: comps.filter(c => c.r === 'sweet').length > 0 };
}

function invBuild(styleKey, base, comps, dirs, band, glassWanted, seed) {
  const st = INV_STYLES[styleKey];
  if (st.sf) return invBuildSF(styleKey, base, comps, dirs, band, glassWanted, seed);
  const byRole = r => comps.filter(c => c.r === r);
  const parts = [];
  const add = (th, ml, role, meta) => { if (ml > 0.4) parts.push(Object.assign({ th, en: th, ml, role }, meta || {})); };

  /* base spirit */
  const spiritWord = invSpiritWord(comps);
  /* the card is named after the bottle, so the base line must be that bottle too:
     a title reading "Bumbu The Original" over "40 ml gin" is the same drink named twice */
  const GENERIC_SPIRIT = /^(gin|rum|whisky|whiskey|vodka|tequila|mezcal|cognac|brandy|soju|sake|grappa|arak|จิน|รัม|วิสกี้|วอดก้า|เตกีลา|เมซกัล|คอนยัค|บรั่นดี|โซจู|สาเก|กรัปปา|อารัก)$/i;
  const typedRaw = spiritWord ? String(spiritWord.raw || '').trim() : '';
  const baseName = base ? base.name : (typedRaw || 'รัม');
  const baseAbv = base ? invAbvOf(base) : (spiritWord ? (spiritWord.abv || 40) : 40);
  /* a typed bottle name is a proper name: it reads the same in both languages. Only a generic
     spirit word gets translated, and only then does the ingredient lexicon get a say. */
  const typedThai = /[\u0E00-\u0E7F]/.test(typedRaw);
  const baseEn = base ? base.name
    : typedThai ? (enOf(typedRaw) || typedRaw)
      : (typedRaw && !GENERIC_SPIRIT.test(typedRaw) ? typedRaw : (spiritWord ? (spiritWord.en || 'rum') : 'rum'));
  let baseMl = (st.base[0] + st.base[1]) / 2;

  /* acid: a fruit juice on its own is not acid enough for a sour, so lime or
     lemon comes in beside it — that is what a bartender would do */
  const acids = byRole('acid');
  const juices = byRole('juice');
  let acidMl = st.slots.acid, acidName = '', acidMeta = null;
  const acidSrc = acids.concat(juices.filter(j => /passion|pineapple|tamarind|เสาวรส|สับปะรด|มะขาม|cranberry|แครนเบอร์รี/.test(j.raw + j.th)));
  let supportName = '', supportMl = 0;
  if (acidSrc.length) {
    acidName = acidSrc[0].th;
    acidMl = st.slots.acid || 20;
    acidMeta = { sugar: acidSrc[0].sugar, acid: acidSrc[0].acid, abv: acidSrc[0].abv || 0, en: acidSrc[0].en || acidSrc[0].th };
    if ((acidSrc[0].acid || 0) < 0.65) {
      supportMl = 15;
      supportName = acids.some(a => /เลมอน|lemon/.test(a.th)) ? 'เลมอน' : 'มะนาว';
    }
  }
  let acidAuto = false;
  /* "Sour" is a promise about the glass: if the style has no acid slot but the drink was
     asked for sour, lime still goes in, so the label never claims an acid that is not there */
  const wantSour = !!(dirs && dirs.indexOf('sour') >= 0);
  if (!acidSrc.length && ((st.slots.acid || 0) > 0 || wantSour)) {
    acidName = 'มะนาว';
    acidMl = st.slots.acid || 20;
    acidMeta = { sugar: 2.5, acid: 1, abv: 0, en: 'lime juice' };
    acidAuto = true;
  }
  const juiceExtra = juices.filter(j => j !== acidSrc[0]);

  /* sweet */
  const userSweet = invSweetComp(comps);
  const pairSweet = userSweet ? null : invSweetFromBase(base, comps);
  let sweetComp = userSweet || pairSweet || { th: 'น้ำเชื่อม', en: 'simple syrup', r: 'sweet', sugar: 50, acid: 0, abv: 0 };
  const sweetSource = userSweet ? 'user' : pairSweet ? 'pair' : 'default';
  let sweetMl = st.slots.sweet || 15;
  const sweetMeta = { sugar: sweetComp.sugar, acid: sweetComp.acid || 0, abv: sweetComp.abv || 0, en: sweetComp.en || sweetComp.th };

  /* modifier */
  const mods = byRole('mod');
  let modMl = st.slots.mod, modName = '', modMeta = null;
  if (mods.length) { modName = mods[0].th; modMl = st.slots.mod || 20; modMeta = { sugar: mods[0].sugar, acid: mods[0].acid, abv: mods[0].abv || 0, en: mods[0].en || mods[0].th }; }
  else if (dirs && dirs.indexOf('bitter') >= 0 && !byRole('bitter').length) {
    modName = 'คัมปารี'; modMl = Math.max(st.slots.mod || 0, 20); modMeta = { sugar: 20, acid: 0.15, abv: 25, auto: true, en: 'Campari' };
  }
  /* a stirred spirit-forward shape needs its second bottle: gin alone in a martini glass is
     not a drink, and a negroni without the bitter is just a sweet vermouth */
  if (!modName && styleKey === 'martini') {
    modName = 'เวอร์มุตแห้ง'; modMl = st.slots.mod || 20;
    modMeta = { sugar: 4, acid: 0.1, abv: 15, auto: true, en: 'dry vermouth' };
  }
  if (!modName && styleKey === 'negroni') {
    modName = 'คัมปารี'; modMl = st.slots.mod || 30;
    modMeta = { sugar: 20, acid: 0.15, abv: 25, auto: true, en: 'Campari' };
    if (sweetSource === 'default') {
      sweetComp = { th: 'เวอร์มุตหวาน', en: 'sweet vermouth', r: 'sweet', sugar: 15, acid: 0.1, abv: 16 };
      sweetSource = 'auto';
    }
  }

  /* aroma / accent */
  const aromas = byRole('aroma').concat(byRole('accent')).concat(byRole('egg'));
  let aromaMl = st.slots.aroma;
  if (aromas.length) aromaMl = st.slots.aroma || 10;

  /* bitter */
  const bitters = byRole('bitter');
  let bitterDash = st.slots.bitter;
  if (bitters.length) bitterDash = Math.max(2, bitterDash || 2);

  /* fizz */
  const fizzes = byRole('fizz');
  let fizzMl = st.slots.fizz, fizzName = '';
  if (fizzes.length) { fizzName = fizzes[0].th; fizzMl = st.slots.fizz || 60; }
  const fizzMeta = fizzes.length ? { sugar: fizzes[0].sugar, acid: fizzes[0].acid, en: fizzes[0].en || fizzes[0].th } : { sugar: 0, acid: 0, en: 'soda water' };

  /* target: middle of the band the user picked */
  /* the style has the last word on strength: a Collins cannot be 27% without losing its soda,
     so the band the user picked only steers the choice of style, it does not bend the shape */
  const bandTarget = band.any ? (st.band[0] + st.band[1]) / 2 : Math.min(band.hi, Math.max(band.lo, (st.band[0] + st.band[1]) / 2));
  const target = Math.min(st.band[1], Math.max(st.band[0], bandTarget));

  add(baseName, baseMl, 'base', { abv: baseAbv, en: baseEn });
  /* the direction helper: at most 10 ml, only for a taste he asked for, and the card says so */
  if (st.float) {
    const FLOAT = {
      smoky: { th: 'เมซกัล', en: 'mezcal', ml: 5, abv: 45, why: 'เพื่อให้ได้กลิ่นควันตามที่เลือก', whyEn: 'for the smoke you picked' },
      spicy: { th: 'พริก', en: 'fresh chilli', ml: 3, abv: 0, why: 'เพื่อให้ได้ความเผ็ดตามที่เลือก', whyEn: 'for the heat you picked' },
      bitter: { th: 'บิตเทอร์ส', en: 'bitters', ml: 2, abv: 45, why: 'เพื่อให้ได้ความขมตามที่เลือก', whyEn: 'for the bitterness you picked' },
      sweet: { th: 'น้ำเชื่อม', en: 'simple syrup', ml: 5, abv: 0, why: 'เพื่อให้ได้ความหวานตามที่เลือก', whyEn: 'for the sweetness you picked' },
      sour: { th: 'มะนาว', en: 'lime juice', ml: 5, abv: 0, why: 'เพื่อให้ได้ความเปรี้ยวตามที่เลือก', whyEn: 'for the sourness you picked' }
    };
    const pick = (dirs || []).map(d => FLOAT[d]).filter(Boolean)[0];
    if (!pick) return null;
    add(pick.th, pick.ml, pick.th === 'มะนาว' ? 'acid' : (pick.th === 'น้ำเชื่อม' ? 'sweet' : 'mod'),
      { abv: pick.abv, en: pick.en, helper: true, helperWhy: pick.why, helperWhyEn: pick.whyEn });
  }
  if (acidName) { add(acidName, invRound(acidMl), 'acid', acidMeta); if (acidAuto) parts[parts.length - 1].auto = true; }
  if (supportMl) add(supportName, invRound(supportMl), 'acid', { sugar: 2.5, acid: 1, abv: 0, en: supportName === 'เลมอน' ? 'lemon juice' : 'lime juice' });
  juiceExtra.forEach(j => {
    /* when the juice he named is the same fruit as the acid, the acid row IS that juice:
       one pour at the juice's volume, not an acid row plus a juice row of the same thing */
    if (acidName && normIng(j.th) === normIng(acidName)) {
      const row = parts.slice().reverse().filter(p => p.role === 'acid' && normIng(p.th) === normIng(acidName))[0];
      if (row) { row.ml = invRound(30); row.auto = false; row.role = 'acid'; return; }
    }
    add(j.th, 30, 'juice', { sugar: j.sugar, acid: j.acid, abv: j.abv || 0, en: j.puree ? (j.en + ' puree') : (j.en || j.th) });
  });
  if (sweetMl > 0 && (styleKey !== 'mule' || sweetSource === 'user')) add(sweetComp.th, invRound(sweetMl), 'sweet', sweetMeta);
  if (modName) add(modName, invRound(modMl), 'mod', modMeta);
  if (aromaMl > 0) aromas.slice(0, 2).forEach(a => add(a.th, invRound(aromaMl / Math.min(2, aromas.length)), a.r === 'accent' ? 'accent' : 'aroma', { sugar: a.sugar, acid: a.acid, abv: a.abv || 0, en: a.en || a.th }));
  if (fizzMl > 0) add(fizzName || 'โซดา', invRound(fizzMl), 'fizz', fizzMeta);
  if (bitterDash > 0) parts.push({ th: bitters.length ? bitters[0].th : 'แองกอสตูรา', en: bitters.length ? (bitters[0].en || 'bitters') : 'Angostura bitters', ml: bitterDash, role: 'bitter', dash: true, sugar: 0, acid: 0, abv: 0 });

  return { styleKey, base, baseName, baseAbv, parts, target, glassWanted, seed, sweetSource, sweetName: sweetComp.th };
}

/* ---------------- balance ---------------- */
function invBalance(d, dirs) {
  let sugar = 0, acidEq = 0, eth = 0, vol = 0;
  d.parts.forEach(p => {
    if (p.dash) return;
    if (p.role === 'base') eth += p.ml * d.baseAbv / 100;
    else { sugar += p.ml * (p.sugar || 0) / 100; acidEq += p.ml * (p.acid || 0); eth += p.ml * (p.abv || 0) / 100; }
    vol += p.ml;
  });
  const st = INV_STYLES[d.styleKey];
  const total = vol * st.dil;
  const abv = total > 0 ? eth / total * 100 : 0;
  const wantSweet = dirs && dirs.indexOf('sweet') >= 0;
  const wantSour = dirs && dirs.indexOf('sour') >= 0;
  const wantBitter = dirs && dirs.indexOf('bitter') >= 0;
  let ratio = wantSweet ? 0.45 : wantSour ? 0.26 : 0.34;
  if (wantSweet && wantSour) ratio = 0.36;
  return { sugar, acidEq, eth, vol, total, abv, ratio, wantSweet, wantSour, wantBitter };
}
function invTuneSweet(d, dirs) {
  /* sugar grams per unit of lime-strength acid. A Daiquiri sits at 0.30, a
     sweet-leaning sour at 0.45. Pull the sweet component to that line. */
  const st = INV_STYLES[d.styleKey];
  const sweetPart = d.parts.filter(p => p.role === 'sweet')[0];
  /* he asked for sweet: the glass itself has to read sweet on the app's own line
     (6 g of sugar per 100 ml), whatever shape the glass has and whether or not it
     carries acid to balance against (v470) */
  if (sweetPart && (dirs || []).indexOf('sweet') >= 0) {
    /* solved in one step, not by trial: the sweet part is the only thing that moves */
    const T = 8;
    const density0 = (sweetPart.sugar || 50) / 100;
    for (let i = 0; i < 2; i++) {
      const b = invBalance(d, dirs);
      const per100 = b.total ? (b.sugar / b.total) * 100 : 0;
      if (per100 >= T) break;
      const a = Math.max(1, b.total - sweetPart.ml);
      const otherSugar = Math.max(0, b.sugar - sweetPart.ml * density0);
      const ml = (T * a - 100 * otherSugar) / (100 * density0 - T);
      sweetPart.ml = invRound(Math.max(sweetPart.ml, Math.min(30, ml)));
    }
  }
  if (!sweetPart || st.slots.acid === 0) return null;
  const bal = invBalance(d, dirs);
  if (bal.acidEq < 3) return null;
  const density = (sweetPart.sugar || 50) / 100;
  const otherSugar = d.parts.filter(p => p !== sweetPart && !p.dash && p.role !== 'base')
    .reduce((a, p) => a + p.ml * (p.sugar || 0) / 100, 0);
  const need = bal.ratio * bal.acidEq - otherSugar;
  const ml = Math.max(5, Math.min(30, need / density));
  const rounded = invRound(ml);
  const before = sweetPart.ml;
  sweetPart.ml = rounded;
  return { before, after: rounded };
}
function invResolve(d) {
  /* solve the base pour (and the soda, if the clamp bites) so the finished
     drink lands on the target ABV for the chosen band */
  const st = INV_STYLES[d.styleKey];
  const t = d.target / 100;
  const basePart = d.parts.filter(p => p.role === 'base')[0];
  if (!basePart) return;
  const fizzPart = d.parts.filter(p => p.role === 'fizz')[0];
  const others = d.parts.filter(p => p !== basePart && p !== fizzPart && !p.dash);
  const ethMods = others.reduce((a, p) => a + p.ml * (p.abv || 0) / 100, 0);
  const fixed = others.reduce((a, p) => a + p.ml, 0);
  const solveVs = F => {
    const den = d.baseAbv / 100 - t * st.dil;
    if (den <= 0.02) return st.base[1];
    return (t * st.dil * (fixed + F) - ethMods) / den;
  };
  const abvOf = (vs, F) => {
    const tot = (vs + fixed + F) * st.dil;
    return tot > 0 ? (vs * d.baseAbv / 100 + ethMods) / tot * 100 : 0;
  };
  const curF = fizzPart ? fizzPart.ml : 0;
  const cands = fizzPart ? [] : [0];
  /* a long drink keeps its soda: the solver may tune it, not delete it */
  const fizzFloor = fizzPart ? Math.max(30, Math.round((st.slots.fizz || 0) * 0.75)) : 0;
  if (fizzPart) for (let f = fizzFloor; f <= 150; f += 5) cands.push(f);
  let best = null;
  cands.forEach(F => {
    const raw = solveVs(F);
    const vs = Math.max(st.base[0], Math.min(st.base[1], raw));
    const err = Math.abs(abvOf(vs, F) - d.target);
    const move = Math.abs(F - curF);
    const score = err * 10 + move * 0.02;
    if (!best || score < best.score) best = { vs, F, score };
  });
  basePart.ml = invRound(best.vs) || 0;
  if (fizzPart) fizzPart.ml = invRound(best.F);
  d.baseMl = basePart.ml;
}
function invFitGlass(d) {
  const st = INV_STYLES[d.styleKey];
  const glass = d.glass;
  const cap = GLASS_CAP[glass] || 0;
  if (!cap) return false;
  let bal = invBalance(d, []);
  if (bal.total <= cap) return false;
  const k = cap / bal.total;
  d.parts.forEach(p => { if (!p.dash) p.ml = invRound(p.ml * k); });
  return true;
}

/* ---------------- name, method, garnish, reasoning ---------------- */
const INV_TITLE = { coffee: 'Coffee', 'กาแฟ': 'Coffee', passion: 'Passion', 'เสาวรส': 'Passion', pineapple: 'Pineapple', 'สับปะรด': 'Pineapple', mango: 'Mango', 'มะม่วง': 'Mango', lychee: 'Lychee', 'ลิ้นจี่': 'Lychee', mint: 'Mint', 'สะระแหน่': 'Mint', ginger: 'Ginger', 'ขิง': 'Ginger', tamarind: 'Tamarind', 'มะขาม': 'Tamarind', cranberry: 'Cranberry', 'แครนเบอร์รี': 'Cranberry', coconut: 'Coconut', 'มะพร้าว': 'Coconut', lemongrass: 'Lemongrass', 'ตะไคร้': 'Lemongrass', chilli: 'Chilli', 'พริก': 'Chilli', basil: 'Basil', 'โหระพา': 'Basil', pandan: 'Pandan', 'ใบเตย': 'Pandan', orange: 'Orange', 'ส้ม': 'Orange', grapefruit: 'Grapefruit', 'เกรปฟรุต': 'Grapefruit', lime: 'Lime', 'มะนาว': 'Lime', kaffir: 'Kaffir', 'มะกรูด': 'Kaffir', strawberry: 'Strawberry', 'สตรอว์เบอร์รี': 'Strawberry', raspberry: 'Raspberry', 'ราสเบอร์รี': 'Raspberry', tea: 'Tea', 'ชา': 'Tea', vanilla: 'Vanilla', 'วานิลลา': 'Vanilla', cinnamon: 'Cinnamon', 'อบเชย': 'Cinnamon', honey: 'Honey', 'น้ำผึ้ง': 'Honey' };
function invTitleWord(s) {
  const t = String(s || '').trim();
  if (INV_TITLE[t]) return INV_TITLE[t];
  const hit = Object.keys(INV_TITLE).filter(k => t.toLowerCase().indexOf(k) >= 0)[0];
  if (hit) return INV_TITLE[hit];
  return t.split(/\s+/).filter(w => !/^[&+]/.test(w)).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}
/* Generated text is built once and kept on the result object, so it has to be built in
   both languages here; the card and the copy button then pick one with isTH(). */
function bothLangs(fn) {
  const cur = S.lang;
  S.lang = 'th'; const th = fn();
  S.lang = 'en'; const en = fn();
  S.lang = cur;
  return { th: th, en: en };
}
function invPick(pair) {
  if (pair == null) return '';
  if (typeof pair === 'object' && !Array.isArray(pair) && 'th' in pair && 'en' in pair) return isTH() ? pair.th : pair.en;
  return pair;
}
/* the English name of an ingredient we only hold in Thai */
function enOf(th) {
  /* the first key in the lexicon is often the Thai name, and handing that back as the English
     name is how a Thai word ended up in the title of an English card. Take a Latin key when the
     entry has one; if it has none, return nothing rather than passing Thai off as English. */
  try {
    const h = (typeof ilxFind === 'function') ? ilxFind(th)[0] : null;
    if (h && h.e && h.e.keys && h.e.keys.length) {
      const lat = h.e.keys.filter(k => !/[\u0E00-\u0E7F]/.test(k));
      if (lat.length) return lat.sort((a, b) => a.length - b.length)[0];
    }
  } catch (e) { }
  return /[\u0E00-\u0E7F]/.test(String(th || '')) ? '' : th;
}
function ingLabel(p) {
  if (isTH()) return p.th;
  if (p.en && p.en !== p.th) return p.en;
  const t = String(p.th || '');
  /* a name with no Thai characters is already Latin (a bottle, a brand): translating it
     through the ingredient lexicon is how "Bumbu The Original" came out as "gin" */
  if (!/[\u0E00-\u0E7F]/.test(t)) return t;
  return enOf(t);
}

/* a Thai title that starts with a Latin word (the base he typed) must not start lower-case:
   "gin เวอร์มุตแห้ง" reads unfinished next to "Gin Dry Vermouth" */
function invThTitle(t) {
  const s = String(t || '');
  return /^[a-z]/.test(s) ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}
function invName(d, dirs) {
  if (d.sf) {
    /* the part that carries the drink names it: a Manhattan and a Boulevardier over the same
       vermouth were printing the same title */
    const modsBySize = d.parts.filter(p => p.role === 'mod').sort((a, b) => b.ml - a.ml);
    const wine = modsBySize[0] || d.parts.filter(p => p.role === 'accent2')[0];
    const baseWord = d.base
      ? d.base.name.split(' ').filter(w => !/^[&+]/.test(w)).slice(0, 2).join(' ')
      : String(d.baseName || '').trim();
    /* the English title takes the English base word: "ไรย์ Sweet Vermouth" on an English card is
       the same mistake as printing Thai prose in English mode */
    const baseEnWord = d.base ? baseWord : (d.baseEn || enOf(baseWord) || baseWord);
    const en = invTitleWord(baseEnWord) + (wine ? ' ' + invTitleWord(wine.en || enOf(wine.th) || wine.th) : '');
    const th = (baseWord || '') + (wine ? ' ' + wine.th : '');
    return { en: en.trim(), th: invThTitle(th.trim()) };
  }
  if (d.styleKey === 'sf_float') {
    /* the title is the drink, not the bottle on the shelf: a card titled "Absolut Vodka" is a
       bottle, not a menu line. The bottle stays on the line under the title (v437). */
    const SPIRIT_TH = { vodka: 'วอดก้า', gin: 'จิน', rum: 'รัม', whisky: 'วิสกี้', whiskey: 'วิสกี้', bourbon: 'เบอร์เบิน', rye: 'ไรย์', tequila: 'เตกีลา', mezcal: 'เมซกัล', brandy: 'บรั่นดี', cognac: 'คอนยัค', pisco: 'ปิสโก', soju: 'โซจู', sake: 'สาเก' };
    const bp = d.parts.filter(p => p.role === 'base')[0];
    const bname = String((bp && bp.en) || d.baseName || (bp && bp.th) || '');
    let last = bname.split(/\s+/).filter(Boolean).pop() || '';
    /* the base may arrive named in Thai ("วอดก้า"): the English title needs the English word */
    if (/[\u0e00-\u0e7f]/.test(last)) last = Object.keys(SPIRIT_TH).filter(k => SPIRIT_TH[k] === last)[0] || '';
    const spTh = SPIRIT_TH[last.toLowerCase()] || '';
    /* the English title must not borrow the Thai title map: invTitleWord('Vodka') returns
       'วอดก้า' in Thai mode, which put Thai letters on an EN card (v440) */
    const cap = w => String(w || '').split(/\s+/).filter(Boolean).map(x => x.charAt(0).toUpperCase() + x.slice(1)).join(' ');
    const spEn = last ? cap(last) : '';
    const sweetPart = d.parts.filter(p => p.role === 'sweet')[0];
    const sweetRaw = String(d.sweetName || (sweetPart && sweetPart.th) || '');
    const sweetEnRaw = String(d.sweetEn || (sweetPart && sweetPart.en) || '');
    const sweetTh = sweetRaw.replace(/^น้ำเชื่อม/, '').replace(/\s*Monin\s*$/i, '').trim();
    const sweetEn = sweetEnRaw.replace(/^Monin\s+/i, '').replace(/\s+[Ss]yrup$/, '').trim();
    const modPart = d.parts.filter(p => p.role === 'mod')[0];
    const tagTh = sweetTh || (modPart ? String(modPart.th || '') : '');
    const tagEn = sweetEn || (modPart ? String(modPart.en || modPart.th || '') : '');
    const en = [spEn, cap(tagEn), 'Old Fashioned'].filter(Boolean).join(' ').trim();
    const th = [spTh || String((bp && bp.th) || ''), tagTh, 'โอลด์แฟชั่น'].filter(Boolean).join(' ').trim();
    return { en: en, th: invThTitle(th) };
  }
  const named = d.parts.filter(p => !p.auto);
  const aroma = named.filter(p => p.role === 'aroma' || p.role === 'accent')[0];
  /* the title has to name the fruit that is actually in the glass: the lime is the acid every
     sour carries, so it only names the drink when there is no other fruit in it */
  const fruit = named.filter(p => p.role === 'juice')[0]
    || named.filter(p => (p.role === 'acid') && !/^มะนาว$|^lime$/i.test(String(p.th || p.en || '')))[0]
    || named.filter(p => p.role === 'acid')[0];
  const mod = named.filter(p => p.role === 'mod')[0];
  const pickEn = [], pickTh = [];
  if (aroma) { pickEn.push(invTitleWord(aroma.en || aroma.th)); pickTh.push(aroma.th); }
  if (fruit && pickEn.length < 2) { pickEn.push(invTitleWord(fruit.en || fruit.th)); pickTh.push(fruit.th); }
  if (!pickEn.length && mod) { pickEn.push(invTitleWord(mod.en || mod.th)); pickTh.push(mod.th); }
  if (!pickEn.length) {
    /* the name must follow what the bartender actually typed: a gin recipe titled "Rum Sour"
       is wrong. Fall back to the typed base, and only then to a neutral word. */
    const typed = String(d.baseName || '').trim();
    const nm = d.base
      ? d.base.name.split(' ').filter(w => !/^[&+]/.test(w)).slice(0, 2).join(' ')
      : (typed ? typed.slice(0, 28) : '');
    if (nm) { pickEn.push(invTitleWord(nm)); pickTh.push(nm); }
  }
  const en = pickEn.slice(0, 2).join(' ') + ' ' + STYLE_EN[d.styleKey];
  const th = pickTh.slice(0, 2).join(' ') + ' ' + (STYLE_TH[d.styleKey] || '').split(' ')[0];
  return { en, th: invThTitle(th.trim()) };
}
function invMethodText(d) {
  const st = INV_STYLES[d.styleKey];
  const acidMl = d.parts.filter(p => p.role === 'acid' || p.role === 'juice').reduce((a, p) => a + p.ml, 0);
  /* a glass that holds a sparkling drink is built, never shaken: the soda would go flat (v460) */
  const glassFizz = d.parts.some(p => p.role === 'fizz' && p.ml > 0);
  if (st.method === 'stir' && acidMl >= 8 && !glassFizz) return g2('มีน้ำมะนาวและน้ำผลไม้ในสูตรนี้ จึงเขย่าแรงกับน้ำแข็ง 12 วินาทีแทนการคน แล้วกรองลงแก้วที่มีน้ำแข็งก้อนใหญ่',
    'This one carries citrus and juice, so shake it hard for 12 s instead of stirring, then strain over a big rock');
  if (st.method === 'shake') {
    const cream = d.parts.some(p => /นม|ครีม|ไข่ขาว/.test(p.th));
    return cream
      ? g2('เขย่าแห้ง (ไม่ใส่น้ำแข็ง) 10 วินาทีก่อน แล้วเติมน้ำแข็งเขย่าอีก 12 วินาที กรองสองชั้น',
        'Dry shake for 10 s, then shake with ice for 12 s, double strain')
      : g2('เขย่าแรงกับน้ำแข็ง 12 วินาที กรองสองชั้นลงแก้วที่แช่เย็น',
        'Shake hard with ice for 12 s, double strain into a chilled glass');
  }
  if (st.method === 'stir') {
    if (st.sf && d.glass === 'Rocks') return g2('คนกับน้ำแข็ง 20 วินาที กรองลงแก้วที่มีน้ำแข็งก้อนใหญ่',
      'Stir with ice for 20 s, then strain over one large cube');
    return g2('คนกับน้ำแข็ง 20 วินาที กรองลงแก้วที่แช่เย็น', 'Stir with ice for 20 s, strain into a chilled glass');
  }
  /* a hot drink is built with hot water, never with ice or soda */
  if (st.hot || d.parts.some(p => /น้ำร้อน|hot water/i.test(p.th || ''))) {
    return g2('อุ่นแก้วด้วยน้ำร้อนก่อน เทเหล้าและน้ำผึ้งลงไป คนให้ละลาย เติมน้ำร้อนครั้งสุดท้าย แล้วบีบมะนาว',
      'Warm the glass first, pour in the spirit and honey, stir to dissolve, top with hot water last and squeeze the lemon in');
  }
  /* a built drink only talks about soda when soda is actually in the list */
  const hasFizz = d.parts.some(p => p.role === 'fizz' && p.ml > 0);
  if (!hasFizz) return g2('เติมน้ำแข็งเต็มแก้ว ตวงของเหลวเทลงไป คนเบา ๆ 1 ครั้ง',
    'Fill the glass with ice, pour in the measured liquids and stir once');
  return g2('เติมน้ำแข็งเต็มแก้ว ตวงของเหลวเทลงไป เติมโซดาช้า ๆ คนเบา ๆ 1 ครั้ง',
    'Fill the glass with ice, pour the liquids in, top with soda slowly and stir once');
}
function invGarnish(d) {
  const has = re => d.parts.some(p => re.test(p.th));
  if (d.sf) {
    if (d.styleKey === 'sf_up') return g2('ผิวมะนาวบีบน้ำมันลงหน้าแก้วแล้วทิ้งเปลือก เพื่อให้กลิ่นเชอร์รีและมาราสกีโนชัด',
      'a lemon peel expressed over the top and discarded, so the sherry and maraschino stay clean');
    if (d.styleKey === 'sf_bitter') return g2('ผิวส้มบีบน้ำมันลงหน้าแก้วแล้วหย่อนลงไป พร้อมเชอร์รีเชื่อมหนึ่งลูก',
      'an orange peel expressed and dropped in, with one brandied cherry');
    if (d.styleKey === 'sf_manhattan') return g2('เชอร์รีเชื่อมหนึ่งลูกหย่อนลงก้นแก้ว ไม่ต้องบีบผิว',
      'one brandied cherry dropped to the bottom, no peel');
    if (d.styleKey === 'sf_boulevardier') return g2('ผิวส้มบีบน้ำมันลงหน้าแก้วแล้ววางพาดปากแก้ว',
      'an orange peel expressed over the top and laid across the rim');
    if (d.styleKey === 'sf_rye_rock') return g2('ผิวมะนาวบีบน้ำมันลงหน้าแก้วแล้วทิ้งเปลือก ไม่ใส่ผลไม้',
      'a lemon peel expressed over the top and discarded, no fruit');
    return g2('ผิวส้มหรือเกรปฟรุตบีบน้ำมันลงหน้าแก้วแล้ววางพาดปากแก้ว ไม่ใส่ผลไม้',
      'an orange or grapefruit peel expressed and laid across the rim, no fruit');
  }
  if (has(/กาแฟ|coffee/)) return g2('เมล็ดกาแฟ 3 เมล็ดลอยหน้า', 'three coffee beans floated on top');
  if (has(/สะระแหน่|mint/)) return g2('ยอดสะระแหน่หนึ่งยอด ตบฝ่ามือก่อนปัก', 'one mint sprig, slapped and tucked in');
  if (has(/เสาวรส|passion/)) return g2('เสาวรสผ่าครึ่งวางบนปากแก้ว', 'half a passion fruit on the rim');
  if (has(/สับปะรด|pineapple/)) return g2('ใบสับปะรดหนึ่งใบเสียบข้างแก้ว', 'one pineapple frond in the side of the glass');
  if (has(/มะนาว|lime/)) return g2('มะนาวฝานหรือผิวมะนาวบีบน้ำมันลงหน้าแก้ว', 'a lime wheel, or a lime peel expressed over the top');
  if (has(/ส้ม|orange/)) return g2('ผิวส้มบีบน้ำมันลงหน้าแก้ว', 'an orange peel expressed over the top');
  if (has(/พริก|chilli/)) return g2('พริกหนึ่งแว่นวางบนน้ำแข็ง', 'one chilli slice on the ice');
  if (has(/มะกรูด|kaffir|ตะไคร้|lemongrass/)) return g2('ใบมะกรูดฉีกหนึ่งใบหรือตะไคร้ทุบ', 'a torn kaffir lime leaf or a bruised lemongrass stick');
  /* nothing in the glass earns a garnish: a lime peel on a drink with no lime is decoration
     the bartender cannot explain (v457) */
  return '';
}
function invSteps(d) {
  const st = INV_STYLES[d.styleKey];
  if (st.method === 'shake') return isTH()
    ? ['แช่แก้วไว้ในตู้เย็นหรือเติมน้ำแข็งรอ', 'ตวงทุกอย่างลงเชคเกอร์ตามลำดับ', 'เติมน้ำแข็งให้เต็ม 3/4 ของเชคเกอร์', 'เขย่าแรง 12 วินาที', 'กรองสองชั้นลงแก้ว', 'ตกแต่งแล้วเสิร์ฟทันที']
    : ['Chill the glass or fill it with ice', 'Measure everything into the shaker in order', 'Fill the shaker three quarters with ice', 'Shake hard for 12 s', 'Double strain into the glass', 'Garnish and serve at once'];
  if (st.method === 'stir') {
    const overRock = st.sf && d.glass === 'Rocks';
    return isTH()
      ? ['แช่แก้วให้เย็น', 'ตวงทุกอย่างลงแก้วผสม', 'เติมน้ำแข็ง คน 20 วินาที', overRock ? 'กรองลงแก้วที่มีน้ำแข็งก้อนใหญ่' : 'กรองลงแก้วที่แช่เย็น', 'ตกแต่ง']
      : ['Chill the glass', 'Measure everything into a mixing glass', 'Add ice and stir for 20 s', overRock ? 'Strain over one large cube' : 'Strain into the chilled glass', 'Garnish'];
  }
  const fizzOn = d.parts.some(p => p.role === 'fizz' && p.ml > 0);
  if (!fizzOn) return isTH()
    ? ['เติมน้ำแข็งเต็มแก้ว', 'ตวงของเหลวเทลงไป', 'คนเบา ๆ 1 ครั้งให้เข้ากัน', 'ตกแต่งแล้วเสิร์ฟ']
    : ['Fill the glass with ice', 'Pour in the measured liquids', 'Stir once to bring it together', 'Garnish and serve'];
  return isTH()
    ? ['เติมน้ำแข็งเต็มแก้ว', 'ตวงของเหลวเทลงไป', 'เติมโซดาช้า ๆ จนเกือบเต็ม', 'คนเบา ๆ 1 ครั้งให้เข้ากัน', 'ตกแต่งแล้วเสิร์ฟ']
    : ['Fill the glass with ice', 'Pour in the measured liquids', 'Top with soda slowly, almost to the rim', 'Stir once to bring it together', 'Garnish and serve'];
}
function invWhyList(d, bal, dirs, comps) {
  const out = [];
  const b = d.base;
  if (b) {
    const s = b.intensity_scores || {};
    const dirWord = (dirs && dirs.length ? dirs : ['fruity']).filter(x => x !== 'spirit').slice(0, 2);
    const bits = dirWord.map(x => `${u('intensity.' + x)} ${Math.round(Number(s[x] || 0))}/5`);
    const bitsEn = dirWord.map(x => `${u('intensity.' + x)} ${Math.round(Number(s[x] || 0))}/5`);
    out.push(g2(`${b.name}${bits.length ? ' ได้' + bits.join(' · ') : ''}${d.pairNote ? ' · ' + invPick(d.pairNote) : ''}`,
      `${b.name}${bitsEn.length ? ' scores ' + bitsEn.join(' · ') : ''}${d.pairNote ? ' · ' + invPick(d.pairNote) : ''}`));
  } else if (d.baseName) {
    out.push(g2(`ฐานคือ ${d.baseName} ${d.baseAbv}% ตามที่พิมพ์ไว้`, `the base is ${enOf(d.baseName)} at ${d.baseAbv}%, as typed`));
  }
  if (bal.acidEq >= 3) {
    const rr = bal.sugar / bal.acidEq;
    const sweet = rr > 0.42, sour = rr < 0.28;
    out.push(g2(
      `น้ำตาล ${bal.sugar.toFixed(0)} กรัม ต่อกรดระดับมะนาว ${bal.acidEq.toFixed(0)} มล. = ${rr.toFixed(2)} กรัม/มล. → ${sweet ? 'หวานนำ' : sour ? 'เปรี้ยวนำ' : 'สมดุลแบบซาวร์'}${bal.wantSweet && sweet ? ' ตามที่เลือกให้หวาน' : bal.wantSour && sour ? ' ตามที่เลือกให้เปรี้ยว' : ''}`,
      `${bal.sugar.toFixed(0)} g sugar to ${bal.acidEq.toFixed(0)} ml lime-level acid = ${rr.toFixed(2)} g/ml -> ${sweet ? 'sweet-leaning' : sour ? 'sour-leaning' : 'sour-balanced'}${bal.wantSweet && sweet ? ', as you asked for sweet' : bal.wantSour && sour ? ', as you asked for sour' : ''}`));
  } else {
    out.push(g2(`สูตรนี้ไม่ใช้มะนาวหรือน้ำส้มสายชู ความสมดุลจึงมาจากความขมและน้ำตาลแค่แตะปาก`,
      `No lime or vinegar here, so the balance comes from bitterness and only a touch of sugar`));
  }
  out.push(g2(INV_STYLES[d.styleKey].why, STYLE_WHY_EN[d.styleKey] || INV_STYLES[d.styleKey].why));
  out.push(g2(`เสิร์ฟในแก้ว${glassTH(d.glass) || d.glass} เพราะ${d.glassWhy}`,
    `Served in a ${String(d.glass).toLowerCase()} because ${d.glassWhyEn || ''}`));
  return out;
}

/* ---------------- one drink, end to end ---------------- */
const ROLE_TH = { base: 'ฐาน', acid: 'กรด', sweet: 'หวาน', mod: 'ลิเคียว', wine: 'ไวน์ปรุง', spirit2: 'เหล้ารอง', aroma: 'กลิ่น', accent: 'กลิ่น', accent2: 'กลิ่นเสริม', fizz: 'โซดา', bitter: 'ขม', juice: 'น้ำผลไม้', dairy: 'เนื้อ', egg: 'เนื้อ' };
const ROLE_EN = { base: 'base', acid: 'acid', sweet: 'sweet', mod: 'liqueur', wine: 'fortified wine', spirit2: 'second spirit', aroma: 'aroma', accent: 'accent', accent2: 'accent', fizz: 'soda', bitter: 'bitter', juice: 'juice', dairy: 'cream', egg: 'egg' };
const GLASS_WHY = {
  'Coupe': 'เป็นซาวร์ที่ไม่มีน้ำแข็งในแก้ว ดื่มเร็วและไม่เจือจางเพิ่ม',
  'Rocks': 'มีน้ำแข็งก้อนใหญ่ในแก้ว เย็นต่อเนื่องและเจือจางช้า',
  'Highball': 'ต้องมีน้ำแข็งเต็มแก้วและโซดาเพื่อให้เย็นเร็ว',
  'Collins': 'ยาวกว่าไฮบอล รับน้ำแข็งและโซดาได้มากกว่า',
  'Hurricane': 'เป็นติกิที่ต้องมีน้ำแข็งป่นเต็มแก้ว',
  'Tiki mug': 'เก็บความเย็นได้นานและเป็นภาชนะของติกิ',
  'Copper mug': 'ทองแดงนำความเย็นจัดและเป็นภาชนะของมู้ล',
  'Copita': 'แก้วเล็กปากกว้างสำหรับเหล้าเปล่า ๆ ไม่มีน้ำแข็ง',
  'Toddy': 'เป็นเครื่องดื่มร้อน ต้องใช้แก้วทนความร้อน'
};
const STYLE_WHY_EN = {
  sour: 'Fruit and syrup mean it has to be shaken, so it chills fast and dilutes evenly',
  collins: 'A long drink: soda fills the glass and it cools slowly, no shaking needed',
  highball: 'One part spirit to two of soda, ice right up the glass, one gentle stir',
  rocks: 'Spirit-forward with little else in the glass: stir for about 18% dilution, then strain',
  sf_rocks: 'No juice and no syrup: spirit, a fortified wine, a liqueur and bitters, stirred over a big rock',
  sf_up: 'Spirit, fortified wine and a little liqueur, stirred and strained with no ice in the glass',
  sf_bitter: 'Spirit, sweet vermouth, an amaro and a liqueur, stirred and strained',
  tiki: 'Tiki means plenty of juice and crushed ice: shake it together and pour it all in',
  spritz: 'A spritz leans on the bitterness of the liqueur and the soda bubbles, so no syrup',
  mule: 'Ginger beer brings the sugar and the heat itself, so no syrup goes in'
};
const GLASS_WHY_EN = {
  'Coupe': 'a sour with no ice in the glass, drunk before it warms',
  'Rocks': 'a big rock keeps it cold and dilutes it slowly',
  'Highball': 'it needs ice to the top and soda to chill fast',
  'Collins': 'taller than a highball, so it takes more ice and soda',
  'Hurricane': 'a tiki drink needs crushed ice to the brim',
  'Tiki mug': 'it holds the cold and it is the right vessel for tiki',
  'Copper mug': 'copper takes the cold hard and it is the mule vessel',
  'Copita': 'a small wide glass for spirit, no ice',
  'Toddy': 'a hot drink needs a heatproof glass'
};
function invGlassFor(styleKey, glasses) {
  const st = INV_STYLES[styleKey];
  if (glasses && glasses.length) {
    const hit = st.glasses.filter(g => glasses.indexOf(g) >= 0)[0];
    if (hit) return hit;
    return glasses[0];
  }
  return st.glasses[0];
}
/* One ingredient, one row. The composer can reach the same bottle from two directions (lime
   as the acid and lime as the juice, a syrup that is also the sweet), and a card that lists
   มะนาว three times reads as three ingredients. The rounds are added up into a single row
   instead, and the row keeps the first role it was given. */
function invMergeParts(d) {
  if (!d || !d.parts) return d;
  const out = [];
  const idx = {};
  /* one bottle fills one row: the base poured again under its category word ("สาเก" beside a
     Dassai base) is the same bottle, so the amounts are folded together (v452) */
  const bkey = p => {
    try {
      const bb = (typeof rxBottleFor === 'function') ? (rxBottleFor(String(p.th || '')) || rxBottleForCategoryWord(String(p.th || ''))) : null;
      if (bb && bb.name) return 'b:' + bb.name;
    } catch (e) { }
    return '';
  };
  const catOf = q => {
    if (typeof rxBottleFor !== 'function') return '';
    const bb = rxBottleFor(String(q || '')) || rxBottleForCategoryWord(String(q || ''))
      || (S.bar || []).filter(x => normIng(x.name) === normIng(String(q || '')))[0] || null;
    return bb && bb.cat ? bb.cat : '';
  };
  const keyOf = q => {
    const bk = bkey(q);
    if (bk) return bk;
    const c = catOf(q);
    return c ? ('cat:' + c) : '';
  };
  const baseKey = d.parts[0] ? keyOf(d.parts[0].th) : '';
  d.parts.forEach(p => {
    const k = normIng(p.th);
    if (baseKey && p !== d.parts[0] && out.length) {
      const bk = keyOf(p.th);
      if (bk && bk === baseKey) {
        const first = out[0];
        first.ml = Math.round((first.ml + p.ml) * 10) / 10;
        return;
      }
    }
    if (idx[k] === undefined) { idx[k] = out.length; out.push(Object.assign({}, p)); return; }
    const q = out[idx[k]];
    q.ml = Math.round((q.ml + p.ml) * 10) / 10;
    if (!q.sugar && p.sugar) q.sugar = p.sugar;
    if (!q.acid && p.acid) q.acid = p.acid;
    if (!q.abv && p.abv) q.abv = p.abv;
  });
  d.parts = out;
  return d;
}
function invMake(i, styleKey, base, comps, dirs, band, glasses, seed) {
  const d = invBuild(styleKey, base, comps, dirs, band, glasses, seed);
  d.glass = invGlassFor(styleKey, glasses);
  const stirInCoupe = /^(rocks)$/.test(styleKey) && /Coupe|Copita/.test(d.glass);
  d.glassWhy = stirInCoupe ? 'เสิร์ฟไม่ใส่น้ำแข็งในแก้วที่แช่เย็น คนให้เจือจางพอดีแล้วกรอง' : (GLASS_WHY[d.glass] || 'เข้ากับสไตล์นี้');
  d.glassWhyEn = stirInCoupe ? 'it is served without ice in a chilled glass, stirred to the right dilution and strained' : (GLASS_WHY_EN[d.glass] || 'it suits this shape');
  if (d.sf) {
    /* the glass reason has to speak about this drink, not about a sour */
    const overRock = d.glass === 'Rocks';
    d.glassWhy = overRock
      ? 'น้ำแข็งก้อนใหญ่ทำให้เย็นและเจือจางช้า ดีกรีจึงค่อย ๆ เปิด'
      : 'เสิร์ฟไม่ใส่น้ำแข็งในแก้วแช่เย็น ดีกรีและกลิ่นจึงอยู่ครบจนถึงแก้วสุดท้าย';
    d.glassWhyEn = overRock
      ? 'a big rock keeps it cold and dilutes it slowly, so the strength opens as you drink'
      : 'served with no ice in a chilled glass, so the strength and the aroma stay intact to the last sip';
  }
  if (INV_STYLES[styleKey] && INV_STYLES[styleKey].noSweet) {
    /* a rickey is dry by definition: it may not gain syrup to balance it */
    d.parts = d.parts.filter(p => p.role !== 'sweet');
    d.sweetSource = 'none';
  } else {
    invTuneSweet(d, dirs);
  }
  invResolve(d);
  invMergeParts(d);
  const shrunk = invFitGlass(d);
  const bal = invBalance(d, dirs);
  d.bal = bal;
  d.shrunk = shrunk;
  const nm = invName(d, dirs);
  d.name = nm.en; d.nameTh = nm.th;
  d.method = bothLangs(() => invMethodText(d));
  d.styleLabel = (styleKey === 'rocks' && /เขย่า/.test(d.method.th)) ? 'ร็อกส์ เขย่า' : (STYLE_TH[styleKey] || '');
  d.styleLabelEn = (styleKey === 'rocks' && /เขย่า/.test(d.method.th)) ? 'Rocks, shaken' : (STYLE_EN[styleKey] || '');
  const sweetPart0 = d.parts.filter(p => p.role === 'sweet')[0];
  d.sweetEn = sweetPart0 ? (sweetPart0.en || sweetPart0.th) : d.sweetName;
  d.garnish = bothLangs(() => invGarnish(d));
  /* a helper is never silent: the card says what went in, how much, and why */
  const helper = (d.parts || []).filter(p => p.helper)[0];
  if (helper) {
    d.notes = d.notes || { th: [], en: [] };
    d.notes.th.push(`เติม${helper.th} ${helper.ml} มล. ${helper.helperWhy || ''}`.trim());
    d.notes.en.push(`adds ${helper.ml} ml of ${helper.en || helper.th} ${helper.helperWhyEn || ''}`.trim());
  }
  d.steps = bothLangs(() => invSteps(d));
  d.tasteLine = bothLangs(() => invTastingLine(d));
  d.why = bothLangs(() => invWhyList(d, bal, dirs, comps));
  d.index = i;
  return (typeof invNameGuard === 'function') ? invNameGuard(d) : d;
}
/* ---------- compose a set into distinct drinks, one per family ----------
   The parent's rule: one bottle + lime + a fruit juice + a spice + a syrup has to answer with
   nine drinks, and they have to differ in structure, not in name. Each family carries its own
   strength band and slot volumes, so the proportions come from the sugar and acid numbers of
   the ingredients, never from a random pick. Every part must be inside the set the user gave. */
/* Syrup and juice have to belong together. The rule is deliberately conservative: a pairing
   is refused when the two carry the same fruit, when a dessert syrup meets a vegetable or a
   sharp citrus, and otherwise allowed. A refusal is never replaced with another ingredient. */
const PAIR_DESSERT = /คุกกี้|cookie|ชีสเค้ก|cheesecake|ป๊อปคอร์น|popcorn|บัตเตอร์สก็อตช์|butterscotch|ทิรามิสุ|tiramisu|บรูเล|br[uû]l[eé]e|ไวต์ช็อกโกแลต|white chocolate|บับเบิลกัม|bubble ?gum|แอปเปิลพาย|apple pie|ฟรอสต์มินต์|frost ?mint|ช็อกโกแลต|chocolate|กาแฟ|coffee|ทอฟฟี่|toffee|สโมกโอ๊ค|smoked oak/;
const PAIR_SHARP = /มะนาว|เลมอน|lime|lemon|เกรปฟรุต|grapefruit|ส้มโอ|pomelo|ยูซุ|yuzu|มะกรูด|kaffir|มะขาม|tamarind|แครนเบอร์รี|cranberry|ราสเบอร์รี|raspberry|บลูเบอร์รี|blueberry|แบล็กเบอร์รี|blackberry|น้ำส้มสายชู|vinegar/;
const PAIR_VEG = /แตงกวา|cucumber|มะเขือเทศ|tomato|แครอท|carrot|บีทรูท|beet|ผักชี|coriander|ขึ้นฉ่าย|celery/;
const PAIR_DESSERT_FRIEND = /สับปะรด|pineapple|กล้วย|banana|มะพร้าว|coconut|กาแฟ|coffee|ช็อกโกแลต|chocolate|ส้ม|orange|วานิลลา|vanilla/;
function invPairOK(juiceTh, syrupTh) {
  const j = String(juiceTh || ''), y = String(syrupTh || '');
  if (!j || !y) return true;
  /* the same fruit twice is a duplicate, not a pairing */
  const jn = j.replace(/^น้ำ/, ''), yn = y.replace(/^น้ำเชื่อม/, '').replace(/^ไซรัป/, '');
  if (jn && yn && (jn.indexOf(yn) >= 0 || yn.indexOf(jn) >= 0)) return false;
  if (PAIR_DESSERT.test(y)) {
    if (PAIR_VEG.test(j) || PAIR_SHARP.test(j)) return false;
    return PAIR_DESSERT_FRIEND.test(j);
  }
  if (PAIR_VEG.test(j) && /อบเชย|cinnamon|กานพลู|clove/.test(y)) return false;
  return true;
}



/* Compose from the shape, not from the shelf: when he picks tastes and a strength but no
   ingredients, the shape decides what the glass has to contain, then the app fills it from
   the short profile pools. The card has to pass the same rules as any other (v451). */
let RX_SHAPE_MEMO = {};
let RX_SHAPE_CONST = null;
function rxComposeShape(want, fam, baseObj, dirs, band, glasses, extraComps, rot) {
  if (typeof invMake !== 'function' || typeof ilxFind !== 'function') return [];
  const memoKey = [fam, baseObj && baseObj.name, baseObj && baseObj.bottle ? 1 : 0, (dirs || []).join('+'), (band && (band.lo + '-' + band.hi)) || '', (glasses || []).join('+'), JSON.stringify((extraComps || []).map(c => c && (c.th + ':' + c.r)))].join('|');
  const memoHit = RX_SHAPE_MEMO[memoKey];
  if (memoHit && memoHit.length >= want) return memoHit.slice(0, want);
  const memoPut = arr => { if (arr.length) RX_SHAPE_MEMO[memoKey] = arr; return arr; };
  const D = dirs || [];
  const has = d => D.indexOf(d) >= 0;
  /* the lookup tables are built once: ilxFind walks the whole vocabulary, and the composer is
     called for every bare build in the check (v454) */
  if (!RX_SHAPE_CONST) {
    const mk0 = (name, role) => {
      const h = ilxFind(name).filter(x => x.e.r === role)[0];
      if (!h) return null;
      return { th: h.e.th, raw: name, r: role, abv: h.e.abv || 0, sugar: h.e.sugar || 0, acid: h.e.acid || 0, e: h.e };
    };
    const JN = { rum: 'สับปะรด', gin: 'ส้ม', whisky: 'ส้ม', vodka: 'สับปะรด', agave: 'เกรปฟรุต', brandy: 'ส้ม', sake: 'ส้ม', soju: 'ส้ม', grappa: 'องุ่น' };
    const ju = {};
    Object.keys(JN).forEach(f => { ju[f] = mk0(JN[f], 'juice'); });
    const fallback = ILX_JUICE_POOL.mid[0] ? { th: ILX_JUICE_POOL.mid[0].th, raw: ILX_JUICE_POOL.mid[0].th, r: 'juice', abv: 0, sugar: ILX_JUICE_POOL.mid[0].sugar || 0, acid: ILX_JUICE_POOL.mid[0].acid || 0 } : null;
    RX_SHAPE_CONST = { ACID: mk0('มะนาว', 'acid') || mk0('เลมอน', 'acid'), JUICE_BY_FAM: ju, JUICE_FB: fallback, SWEET: mk0('น้ำเชื่อม', 'sweet'), HEAT: mk0('พริก', 'aroma') || mk0('ขิง', 'aroma') };
  }
  const ACID = RX_SHAPE_CONST.ACID;
  const JUICE = RX_SHAPE_CONST.JUICE_BY_FAM[fam] || RX_SHAPE_CONST.JUICE_FB;
  const J2E = (ILX_JUICE_POOL.sharp.concat(ILX_JUICE_POOL.mid)).filter(e => !JUICE || normIng(e.th) !== normIng(JUICE.th))[0];
  const JUICE2 = J2E ? { th: J2E.th, raw: J2E.th, r: 'juice', abv: 0, sugar: J2E.sugar || 0, acid: J2E.acid || 0 } : null;
  const SWEET = RX_SHAPE_CONST.SWEET;
  const HEAT = RX_SHAPE_CONST.HEAT;
  const base = (extraComps || []).filter(c => c && c.r === 'base')[0];
  /* a second spirit he named belongs in the glass too: it pours as a measured partner */
  /* a second spirit he typed is a second spirit in the glass, not a liqueur, and it is poured
     from a real bottle of its own kind (v466) */
  const given = (extraComps || []).filter(c => c && c.r !== 'base')
    .concat((extraComps || []).filter(c => c && c.r === 'base' && c !== base).map(c => Object.assign({}, c, { r: 'spirit2' })));
  /* the row is poured from a real bottle of its own kind, and the name check reads that row */
  const resolveGiven = c => {
    try {
      const bb = (typeof rxBottleForWord === 'function') ? rxBottleForWord(c.th || c.raw) : null;
      if (bb && bb.bottle) return Object.assign({}, c, { th: bb.bottle.name, en: bb.bottle.name, abv: Number(bb.bottle.abv) || c.abv || 40 });
    } catch (e) { }
    return c;
  };
  const givenRows = given.map(resolveGiven);
  const compsFor = (b, withAcid, withJuice, withHeat) => {
    const out = b ? [b] : [];
    givenRows.forEach(c => { if (out.indexOf(c) < 0) out.push(c); });
    const haveRole = r => out.some(c => c.r === r);
    if (withAcid && ACID && !haveRole('acid') && !haveRole('juice')) out.push(ACID);
    if (withJuice && JUICE && !haveRole('juice')) out.push(withJuice === 2 && JUICE2 ? JUICE2 : JUICE);
    if (withHeat && HEAT && !haveRole('aroma')) out.push(HEAT);
    if (SWEET && !haveRole('sweet')) out.push(SWEET);
    return out;
  };
  let order = has('spirit') ? ['sf_float', 'rocks', 'highball', 'collins']
    : has('fruity') ? ['tiki', 'v_tiki_juice', 'sour', 'highball']
      : has('sour') ? ['sour', 'v_sour_up', 'collins', 'highball']
        : has('bitter') ? ['spritz', 'highball', 'rocks', 'collins']
          : ['rocks', 'highball', 'collins', 'tiki'];
  if (rot) { const r0 = rot % order.length; order = order.slice(r0).concat(order.slice(0, r0)); }
  const sugarPer100 = c => { const t = c.bal || {}; const total = t.total || 0; return total ? ((t.sugar || 0) / total) * 100 : 0; };
  const okCard = c => {
    if (typeof RX_OKDBG !== 'undefined' && RX_OKDBG) console.log('OKDBG', c && c.name, c && JSON.stringify((c.parts||[]).map(p=>p.th+':'+p.ml)), c && sugarPer100(c), c && c.bal && Number(c.bal.abv.toFixed(1)));
    if (!c || !c.parts || c.parts.filter(p => p.ml > 0).length < 2) return false;
    if (!band.any && c.bal && (c.bal.abv < band.lo - 0.3 || c.bal.abv > band.hi + 0.3)) return false;
    if (D.some(d => !rxHasDirection({ fam: fam, sf: !!c.sf, dil: c.dil }, c.parts, d, []))) return false;
    if (has('sweet') && sugarPer100(c) < 6) return false;
    if ((c.bal.acidEq || 0) > 12 && sugarPer100(c) < 3) return false;
    if (has('spicy') && !c.parts.some(p => /ขิง|พริก|ginger|chilli|chili|pepper/i.test(String(p.th || '') + ' ' + String(p.en || '')))) return false;
    /* every spirit he named has to be in the glass: a second base he typed may not vanish */
    const needNames = givenRows.map(c => normIng(c.th));
    const have = normIng((c.parts || []).map(p => p.th + ' ' + (p.en || '')).join(' '));
    if (needNames.some(n => n && have.indexOf(n) < 0)) return false;
    return true;
  };
  /* a generic spirit word ("วอดก้า") is not one bottle: the index holds several, and each one
     can carry its own glass, so the build pulls from the shelf instead of answering once */
  const CATS = { vodka: ['vodka'], gin: ['gin'], rum: ['rum', 'thai-spirits'], whisky: ['whisky'], agave: ['tequila', 'mezcal'], brandy: ['cognac', 'eau-de-vie'], sake: ['sake'], soju: ['soju', 'shochu'], grappa: ['grappa'] };
  let bases = [baseObj];
  if (baseObj && !baseObj.bottle && !(extraComps || []).some(c => c && c.r === 'base' && c.bottle) && S.bar && S.bar.length) {
    const cats = CATS[fam] || [];
    const shelf = S.bar.filter(b => cats.indexOf(b.cat) >= 0).slice(0, 4).map(b => ({ name: b.name, abv: (typeof b.abv === 'number' ? b.abv : invAbvOf(b)), bottle: true }));
    if (shelf.length) bases = shelf;
  }
  const out = [];
  const seen = new Set();
  let seed = 5, tries = 0;
  const variants = [[true, has('fruity'), has('spicy')], [true, 2, has('spicy')], [true, false, has('spicy')]];
  for (const b of bases) {
    for (const k of order) {
      for (const v of variants) {
        /* two attempts answered a bare build, but a build with a second spirit and a taste chip
           needs room to find a glass that holds everything he typed (v470) */
        if (out.length >= want || tries >= Math.max(6, 2 * want)) return memoPut(out);
        tries++;
        let c = null;
        try { c = invMake(0, k, b, compsFor(base || b, v[0], v[1], v[2]), D, band, glasses, seed++); } catch (e) { c = null; }
        if (!okCard(c)) continue;
        try {
          (c.parts || []).forEach(pp => {
            if (!pp || !pp.th) return;
            const bb = (typeof rxBottleFor === 'function') ? rxBottleFor(String(pp.th)) : null;
            if (bb && bb.name && normIng(bb.name) !== normIng(pp.th)) { pp.th = bb.name; if (bb.abv) pp.abv = bb.abv; }
          });
        } catch (e) { }
        const sig = c.name + '|' + c.parts.map(p => p.th + p.ml).join(',');
        if (seen.has(sig)) continue;
        seen.add(sig);
        out.push(c);
      }
    }
  }
  return memoPut(out);
}

/* One bottle, one glass after another: the shelf itself is the source of a long list.
   Every card here pours the bottle the bartender named, and the next card differs from the
   one before it in shape, in its main non-spirit ingredient, in how it is sweetened, or in
   what lengthens it (v455). */
let RX_SPREAD_MEMO = {};
/* a card handed out twice must be two cards: the page mutates what it is given (notes, near,
   the title guard), and a shared object turns that into a card that repeats itself (v460) */
function rxCloneCard(c) {
  if (!c) return c;
  const o = Object.assign({}, c);
  o.parts = (c.parts || []).map(p => Object.assign({}, p));
  if (c.bal) o.bal = Object.assign({}, c.bal);
  if (c.notes) o.notes = { th: (c.notes.th || []).slice(), en: (c.notes.en || []).slice() };
  return o;
}
function rxShelfSpread(want, fam, baseObj, dirs, band, glasses, extraComps, cap) {
  if (typeof invMake !== 'function' || !baseObj || !baseObj.name) return [];
  const mkKey = [fam, baseObj.name, (dirs || []).join('+'), (band && (band.lo + '-' + band.hi)) || '', (glasses || []).join('+'), (extraComps || []).map(c => c && c.th).join('+'), cap || 0].join('|');
  const cached = RX_SPREAD_MEMO[mkKey];
  if (cached) return cached.slice(0, Math.max(1, want)).map(rxCloneCard);
  const D = dirs || [];
  const target = Math.min(cap && cap > 0 ? cap : 80, Math.max(1, want));
  const SWEETS = ['น้ำเชื่อม', 'น้ำผึ้ง', 'เกรนาดีน', 'น้ำเชื่อมดีเมอารา', 'น้ำเชื่อมเสาวรส', 'น้ำเชื่อมมะพร้าว', 'น้ำเชื่อมวานิลลา', 'น้ำเชื่อมราสเบอร์รี', 'น้ำเชื่อมมะขาม'];
  const CUTS = ['โซดา', 'โทนิก', 'จินเจอร์เบียร์', 'สไปรท์'];
  const HOT = ['น้ำร้อน'];
  const pick = (name, role) => {
    const h = ilxFind(name).filter(x => x.e.r === role)[0];
    if (!h) return null;
    return { th: h.e.th, raw: name, r: role, abv: h.e.abv || 0, sugar: h.e.sugar || 0, acid: h.e.acid || 0, e: h.e };
  };
  const sweetObjs = SWEETS.map(n => pick(n, 'sweet')).filter(Boolean);
  const cutObjs = CUTS.map(n => pick(n, 'fizz')).filter(Boolean);
  const acids = ['มะนาว', 'เลมอน', 'มะนาวควาย', 'มะกรูด', 'ยูซุ'].map(n => pick(n, 'acid')).filter(Boolean);
  const juices = ILX_JUICE_POOL.sharp.concat(ILX_JUICE_POOL.mid, ILX_JUICE_POOL.sweet)
    .map(e => ({ th: e.th, raw: e.th, r: 'juice', abv: 0, sugar: e.sugar || 0, acid: e.acid || 0 }))
    .slice(0, 20);
  const shapes = ['rocks', 'sour', 'highball', 'collins', 'fizz', 'mule', 'rickey', 'smash',
    'julep', 'tiki', 'spritz', 'toddy', 'v_sour_up', 'v_sour_rocks', 'v_tiki_juice', 'v_juice_sour', 'sf_float',
    'v_sour_egg', 'v_sour_spice', 'v_spice_lime', 'v_spice_syrup', 'v_spice_only', 'v_juice_only', 'sf_up'];
  const out = [], seen = {}, usedNames = {}, perShape = {};
  /* the rows he typed are this spread's given rows (v469): the second-spirit re-tag below
     reads them, and it may not reach for a name that only exists in another function */
  const givenRows = (extraComps || []).filter(Boolean);
  let tries = 0;
  const baseName = normIng(baseObj.name);
  const keep = c => {
    if (!c || !c.parts || c.parts.filter(p => p.ml > 0).length < 2) return false;
    const glass = normIng((c.parts || []).map(p => p.th + ' ' + (p.en || '')).join(' '));
    if (glass.indexOf(baseName) < 0) return false;
    if (!band.any && c.bal && (c.bal.abv < band.lo - 0.3 || c.bal.abv > band.hi + 0.3)) return false;
    if (D.some(d => !rxHasDirection({ fam: fam, sf: !!c.sf, dil: c.dil }, c.parts, d, []))) return false;
    return true;
  };
  for (const shape of shapes) {
    if (out.length >= target) break;
    const st = INV_STYLES[shape];
    if (!st) continue;
    let shapeTries = 0;
    for (const juice of (st.slots && st.slots.juice > 0 ? juices : [null])) {
      if (out.length >= target) break;
      for (const sweet of sweetObjs) {
        if (out.length >= target) break;
        for (const cut of (st.slots && st.slots.fizz > 0 ? (st.hot ? HOT.map(n => pick(n, 'fizz')).filter(Boolean) : cutObjs) : [null])) {
          if (out.length >= target || shapeTries >= 40) break;
          shapeTries++;
          if (tries >= Math.max(24, 26 * target)) break;
          /* three ways to fill the same shape: the plain glass, a second sweetener, and a
             second fruit. Each is a different drink, not a rename (v461) */
          const sweet2 = sweetObjs.filter(x => x !== sweet)[(tries + 2) % Math.max(1, sweetObjs.length - 1)];
          const juice2 = (st.slots && st.slots.juice > 0 && juices.length > 1) ? juices.filter(x => x !== juice)[(tries + 3) % (juices.length - 1)] : null;
          const variants2 = [null];
          let c = null;
          for (const vv of variants2) {
            if (out.length >= target) break;
            if (tries >= Math.max(24, 20 * target)) break;
            const comps = [Object.assign({}, baseObj, { r: 'base' })];
            (extraComps || []).forEach(x => { if (x && x.r !== 'base') comps.push(x); });
            if (juice) comps.push(juice);
            if (st.slots && st.slots.acid > 0 && acids.length) comps.push(acids[(tries + 1) % acids.length]);
            comps.push(sweet);
            if (vv === sweet2 && sweet2) comps.push(sweet2);
            if (vv === juice2 && juice2) comps.push(juice2);
            if (cut) comps.push(cut);
            tries++;
            try { c = invMake(tries, shape, baseObj, comps, D, band, glasses, 7 + tries); } catch (e) { c = null; }
            if (keep(c)) break;
          }
          if (!keep(c)) continue;
          try {
            (c.parts || []).forEach(pp => {
              if (!pp || !pp.th) return;
              const bb = (typeof rxBottleFor === 'function') ? rxBottleFor(String(pp.th)) : null;
              if (bb && bb.name && normIng(bb.name) !== normIng(pp.th)) { pp.th = bb.name; if (bb.abv) pp.abv = bb.abv; }
            });
          } catch (e) { }
          /* the glass is what makes a card different: same ingredients poured into a
             different shape is a rename, not a second drink (v455) */
          /* the row is the second spirit he typed, whatever slot the glass gave it (v467) */
          (c.parts || []).forEach(p => { if (givenRows.some(g => normIng(g.th) === normIng(p.th))) p.role = 'spirit2'; });
          const sig = c.parts.map(p => p.th + p.ml).sort().join(',');
          if (seen[sig]) continue;
          /* two cards with the same menu name are one card with a different splash: the list
             is meant to read as different drinks, so a name is used once (v455) */
          if (usedNames[c.name]) continue;
          if ((perShape[shape] || 0) >= 10) continue;
          seen[sig] = 1;
          usedNames[c.name] = 1;
          perShape[shape] = (perShape[shape] || 0) + 1;
          c.spreadShape = shape;
          out.push(c);
        }
      }
    }
  }
  RX_SPREAD_MEMO[mkKey] = out.map(rxCloneCard);
  return out.map(rxCloneCard);
}

function invComposeSet(want, base, comps, dirs, glasses, usedSig) {
  const fams = ['v_sour_up', 'v_sour_egg', 'v_sour_rocks', 'v_sour_spice', 'v_juice_sour', 'v_tiki_juice', 'v_spice_lime', 'v_spice_syrup', 'v_spice_only', 'v_juice_only', 'sour', 'smash', 'julep', 'rocks', 'tiki', 'collins', 'fizz', 'highball', 'mule', 'rickey'];
  const isLime = c => /^มะนาว$|^lime$/i.test(String((c && (c.th || c.raw)) || ''));
  const limes = comps.filter(c => c && isLime(c));
  const juices = comps.filter(c => c && (c.r === 'juice' || (c.r === 'acid' && !isLime(c))));
  const spices = comps.filter(c => c && (c.r === 'aroma' || c.r === 'other'));
  const fizzes = comps.filter(c => c && c.r === 'fizz');
  const seen = Object.assign({}, usedSig || {});
  const out = [];
  /* nine is the floor for the smallest set, never a ceiling: every drink the set can make is
     returned, and the page pages the display instead of trimming the list */
  const limit = Infinity;
  for (const k of fams) {
    const st = INV_STYLES[k];
    if (!st || st.sf) continue;
    const sl = st.slots || {};
    if (sl.fizz > 0 && !fizzes.length) continue;
    if (sl.acid > 0 && !limes.length && !juices.length) continue;
    if (sl.juice > 0 && !juices.length) continue;
    if (sl.aroma > 0 && !spices.length) continue;
    /* bounded on purpose: the profile pools hold a handful of juices each, so the shape is
       not explored against every fruit in the vocabulary (v451) */
    const profileJuices = (() => {
      const picked = [];
      const add = arr => arr.forEach(e => { const hit = juices.filter(c => normIng(c.th) === normIng(e.th))[0]; if (hit && picked.indexOf(hit) < 0) picked.push(hit); });
      if (dirs && (dirs.indexOf('sour') >= 0)) add(ILX_JUICE_POOL.sharp);
      if (dirs && (dirs.indexOf('sweet') >= 0)) add(ILX_JUICE_POOL.sweet);
      add(ILX_JUICE_POOL.mid);
      add(juices);
      return picked.slice(0, 4);
    })();
    const juiceList = profileJuices.length ? profileJuices : [null];
    const spiceList = spices.length ? spices : [null];
    for (const j of juiceList) {
      for (const sp of spiceList) {
        if (out.length >= limit) return out;
        const use = comps.filter(c => c && (c.r === 'base' || c.r === 'sweet' || isLime(c)))
          .concat(j ? [j] : [])
          .concat(sp ? [sp] : [])
          .concat(sl.fizz > 0 ? fizzes : []);
        const band = { lo: st.band[0], hi: st.band[1], any: false };
        let d = null;
        try { d = invMake(out.length, k, base, use, dirs, band, glasses, out.length); } catch (e) { d = null; }
        if (!d || !d.parts || !d.parts.length) continue;
        /* the card has to use the juice and the spice it was built for, or it is the same
           drink as the previous one with a different label */
        const hasPart = p => d.parts.some(x => normIng(x.th) === normIng(p.th));
        if (j && !hasPart(j)) continue;
        if (sp && !hasPart(sp)) continue;
        if (typeof rxPartAllowed === 'function' && d.parts.some((p, i) => i > 0 && !rxPartAllowed(p))) continue;
        const abv = (d.bal && d.bal.abv) || 0;
        /* the card has to sit in the family's band. A bottle that is much stronger or weaker
           than the usual one is fixed by pouring less or more of it, never by adding an
           ingredient that is not in the set. */
        const off = abv < st.band[0] - 1.2 ? -1 : (abv > st.band[1] + 1.2 ? 1 : 0);
        if (off) {
          const target = (st.band[0] + st.band[1]) / 2;
          const curMl = d.baseMl || (st.base && st.base[0]) || 50;
          const wantMl = Math.max(15, Math.min(150, Math.round(curMl * (target / Math.max(1, abv)) / 5) * 5));
          const st2 = Object.assign({}, st, { base: [wantMl, wantMl] });
          INV_STYLES.__scaled = st2;
          /* the scaled build keeps the family's own name and label, not the internal key */
          STYLE_TH.__scaled = STYLE_TH[k];
          STYLE_EN.__scaled = STYLE_EN[k];
          let d2 = null;
          try { d2 = invMake(out.length, '__scaled', base, use, dirs, band, glasses, out.length); } catch (e) { d2 = null; }
          delete INV_STYLES.__scaled;
          delete STYLE_TH.__scaled;
          delete STYLE_EN.__scaled;
          if (d2) { d2.styleKey = k; d2.family = k; }
          if (d2 && d2.parts && d2.parts.length) {
            const abv2 = (d2.bal && d2.bal.abv) || 0;
            if (abv2 >= st.band[0] - 1.2 && abv2 <= st.band[1] + 1.2) d = d2;
          }
          const abvNow = (d.bal && d.bal.abv) || 0;
          if (abvNow < st.band[0] - 1.2 || abvNow > st.band[1] + 1.2) continue;
        }
        /* a sour with a lot of acid and nothing sweet in it is not balanced */
        if (d.bal && d.bal.acidEq > 25 && d.bal.sugar < 4) continue;
        /* and a syrup is only paired with a juice it belongs with */
        if (j && !invPairOK(j.th, (comps.filter(c => c && c.r === 'sweet')[0] || {}).th)) continue;
        if (st.eggWhite) {
          /* the bar keeps egg white behind the counter: it is texture, not something he picked */
          d.parts.splice(1, 0, { th: 'ไข่ขาว', en: 'egg white', ml: 15, role: 'egg', abv: 0, sugar: 0, acid: 0 });
          if (d.bal) {
            d.bal.total = (d.bal.total || 0) + 15;
            d.bal.vol = (d.bal.vol || 0) + 15;
            d.bal.abv = d.bal.eth ? d.bal.eth / d.bal.total * 100 : d.bal.abv;
          }
          d.notes = d.notes || { th: [], en: [] };
          d.notes.th.unshift('แอปเติมไข่ขาวให้ 15 มล. เพื่อให้เนื้อนุ่มและมีฟองหนา เป็นของที่บาร์มีอยู่แล้ว ไม่ต้องซื้อเพิ่ม');
          d.notes.en.unshift('The app added 15 ml of egg white for body and a thick foam; it is a bar staple, not an ingredient you picked');
          d.name = String(d.name || '').replace(/Egg white sour/i, 'Egg White Sour');
          d.nameTh = String(d.nameTh || '').replace(/ไข่ขาว/, 'ไข่ขาว');
          d.family = 'v_sour_egg';
        }
        const sig = d.name + '|' + d.parts.map(p => p.th + p.ml).join(',');
        if (seen[sig]) continue;
        seen[sig] = 1;
        d.invented = true;
        d.family = k;
        out.push(d);
      }
    }
  }
  return out;
}
function invNoteText(d, band, comps) {
  const out = [];
  if (band.any) out.push(g2('ยังไม่ได้เลือกความแรง สูตรนี้จึงตั้งไว้กลาง ๆ', 'No strength was picked, so this sits in the middle'));
  else if (d.bal.abv < band.lo - 1) out.push(g2(`ABV ที่ได้ ${d.bal.abv.toFixed(1)}% ต่ำกว่าช่วงที่เลือกเล็กน้อย เพราะปริมาณเหล้าที่ใส่ยังไม่พอจะดันขึ้นไปถึงช่วงนั้น`,
    `At ${d.bal.abv.toFixed(1)}% this lands just under the band you picked, because there is not enough spirit in it to reach that far`));
  else if (d.bal.abv > band.hi + 1) out.push(g2(`ABV ที่ได้ ${d.bal.abv.toFixed(1)}% สูงกว่าช่วงที่เลือกเล็กน้อย เพราะสูตรนี้มีของเหลวไม่หวานมาก`,
    `At ${d.bal.abv.toFixed(1)}% this lands just over the band you picked, because the drink carries little non-alcoholic liquid`));
  if (d.shrunk) out.push(g2(`ปริมาณถูกลดให้พอดีแก้ว${glassTH(d.glass) || d.glass} (${(GLASS_CAP[d.glass] || 0)} มล.) สัดส่วนและ ABV ยังเท่าเดิม`,
    `Scaled down to fit the ${String(d.glass).toLowerCase()} (${GLASS_CAP[d.glass] || 0} ml); the ratios and ABV are unchanged`));
  if (d.sweetSource === 'pair') out.push(g2(`ไม่ได้ใส่น้ำเชื่อมมา จึงใช้${d.sweetName} ซึ่งเป็นคู่จับคู่ที่บันทึกไว้ของขวดนี้`,
    `No syrup was given, so it uses ${d.sweetEn || d.sweetName}, a recorded pairing for this bottle`));
  if (d.sweetSource === 'default') out.push(g2(`ไม่ได้ใส่น้ำเชื่อมมา จึงใช้${d.sweetName} 1:1 มาตรฐาน`,
    'No syrup was given, so it uses standard 1:1 simple syrup'));
  if (d.sweetSource === 'auto') out.push(g2(`สูตรนี้ใช้${d.sweetName} เป็นส่วนหวานตามโครงของสไตล์ ไม่ใช่น้ำเชื่อม`,
    `This shape takes ${d.sweetEn || d.sweetName} as its sweet part instead of syrup`));
  if (d.sf && (d.droppedJuice || d.droppedSweet)) out.push(g2('สไตล์สปิริตฟอร์เวิร์ดไม่ใช้น้ำผลไม้และไม่ใช่น้ำเชื่อม สูตรนี้จึงตัดส่วนนั้นออก เหลือเหล้า ไวน์เสริมดีกรี ลิเคียว และบิทเทอร์',
    'A spirit-forward build carries no juice and no syrup, so those were left out: spirit, fortified wine, liqueur and bitters only'));
  if (d.baseGeneric) out.push(g2(`ฐานใช้ ${d.baseName} ${d.baseAbv}% ตามที่พิมพ์ ไม่ได้เลือกขวดจากคลัง`,
    `The base is ${d.baseName} at ${d.baseAbv}%, as you typed it; no bottle was picked from the library`));
  if (d.parts.some(p => /กาแฟ/.test(p.th))) out.push(g2('กาแฟในสูตรนี้ถือว่าเป็นเอสเปรสโซหรือโคลด์บรู ไม่ใช่ลิเคียว ถ้าใช้ลิเคียวคอฟฟี่ให้ลดน้ำเชื่อมลงครึ่งหนึ่ง',
    'The coffee here is taken as espresso or cold brew, not coffee liqueur; if you use the liqueur, halve the syrup'));
  return out;
}
function invTastingLine(d) {
  if (d.sf) {
    /* three different shapes need three different sentences: the same template with the
       ingredient names swapped reads as one drink printed three times */
    const g = r => d.parts.filter(p => p.role === r)[0];
    const mods = d.parts.filter(p => p.role === 'mod');
    const acc = d.parts.filter(p => p.role === 'accent2')[0];
    const nm = p => (p ? (isTH() ? p.th : ingLabel(p)) : '');
    const base = g('base'), wine = mods[0], liq = mods[1], liq2 = mods[2];
    if (d.styleKey === 'sf_up') {
      return g2(`${nm(base)} นำหน้า ${nm(wine)} ทำให้แห้งและเค็มกว่ามารตินี${liq ? ' ' + nm(liq) : ''}${liq2 ? ' กับ ' + nm(liq2) : ''}ปิดขอบให้กลม เสิร์ฟเย็นและไม่เจือจางจากน้ำแข็ง`,
        `${nm(base)} leads, ${nm(wine)} makes it drier and saltier than a martini, ${nm(liq) || 'the liqueur'}${liq2 ? ' and ' + nm(liq2) : ''} round the edges, and it is served cold with no ice to keep it tight`);
    }
    if (d.styleKey === 'sf_manhattan') {
      return g2(`${nm(base)} นำ ${nm(wine)} ตามมาทำให้กลมและหวานเบา ๆ บิทเทอร์ตัดปลายให้แห้ง เสิร์ฟเย็นจัดและไม่ใส่น้ำแข็ง`,
        `${nm(base)} leads and ${nm(wine)} rounds it, the bitters keep the finish dry, and it is served cold with no ice`);
    }
    if (d.styleKey === 'sf_boulevardier') {
      return g2(`${nm(base)} เป็นแกน ${nm(liq)} ให้ความขมติดปลายลิ้น ${nm(wine)} เป็นตัวกลางเชื่อมสองฝั่ง บนน้ำแข็งก้อนใหญ่จะค่อย ๆ เปิด`,
        `${nm(base)} is the spine, ${nm(liq)} brings the bitter edge, ${nm(wine)} joins the two, and on a big rock it opens as it dilutes`);
    }
    if (d.styleKey === 'sf_rye_rock') {
      /* this shape has one liqueur, not two: the note has to name the one that is actually there */
      const one = mods[0];
      return g2(`${nm(base)} กับ ${acc ? nm(acc) : 'เมซคัล'} อยู่ด้วยกันเป็นแกน ${one ? nm(one) + ' แตะความขมไว้ข้างหลัง ' : ''}บิทเทอร์สองตัวปิดท้าย ไม่มีไวน์ปรุงให้เจือจางรส`,
        `${nm(base)} and ${acc ? nm(acc) : 'mezcal'} carry it together, ${one ? nm(one) + ' sits behind as a bitter note, ' : ''}and the two bitters close it, with no wine to soften the middle`);
    }
    if (d.styleKey === 'sf_bitter') {
      return g2(`${nm(base)} เป็นแกน ${nm(wine)} ให้เนื้อ ${nm(liq)}${liq2 ? ' กับ ' + nm(liq2) : ''} ซ้อนความขมบนความหวาน บนน้ำแข็งก้อนใหญ่จะเปิดขึ้นเมื่อเจือจาง`,
        `${nm(base)} is the spine, ${nm(wine)} gives the body, ${nm(liq)}${liq2 ? ' and ' + nm(liq2) : ''} layer bitter over sweet, and on a big rock it opens as it dilutes`);
    }
    return g2(`${nm(base)} เป็นแกนหลัก ${acc ? nm(acc) + ' แทรกกลิ่นควันบาง ๆ อยู่ข้างหลัง ' : ''}${nm(wine)} ขยายกลางแก้ว ${nm(liq)} ให้ความหวานสมุนไพรตอนจบ และบิทเทอร์สองตัวทำให้ปลายแห้ง`,
      `${nm(base)} carries it${acc ? ', ' + nm(acc) + ' sits behind it as a smoky accent' : ''}, ${nm(wine)} widens the middle, ${nm(liq)} brings the herbal sweetness at the back, and the two bitters keep the finish dry`);
  }
  /* one short line saying what each main part does in the glass, the way his reference spec reads.
     It returns a STRING in the current language: bothLangs() calls it once per language. */
  const get = r => d.parts.filter(p => p.role === r)[0];
  const b = get('base'), s = get('sweet'), a = get('acid'), bi = get('bitter'), m = get('mod') || get('fizz');
  const nm = p => (isTH() ? p.th : ingLabel(p));
  const segs = [];
  if (b) segs.push(g2(`${nm(b)} เป็นแกนหลักของแก้ว`, `${nm(b)} is the backbone`));
  if (s) segs.push(g2(`${nm(s)} เพิ่มเนื้อและความหวาน`, `${nm(s)} adds body and sweetness`));
  if (a) segs.push(g2(`${nm(a)} ตัดความหวานให้สมดุล`, `${nm(a)} cuts the sweetness`));
  if (bi) segs.push(g2(`${nm(bi)} ปิดท้ายด้วยความขม`, `${nm(bi)} closes with a bitter edge`));
  if (!a && m) segs.push(g2(`${nm(m)} ทำให้ดื่มง่ายขึ้น`, `${nm(m)} keeps it easy to drink`));
  return segs.join(g2(' · ', ', ')) + '.';
}
/* the short line above the cards counts the cards under it, and the reason inside it counts
   the same cards: a card dropped after the line was written must not leave a bigger number
   behind (v471) */
function rxFixShortCount(n) {
  try {
    if (!S.invShort || !n || n === S.mixer.count) return;
    const want0 = S.mixer.count;
    const th0 = String(S.invShort.th || ''), en0 = String(S.invShort.en || '');
    S.invShort = {
      th: th0.replace(/(ได้\s*)\d+/, '$1' + n)
        .replace(/(แสดง\s*)\d+(\s*ใบ\s*จาก\s*)\d+/, '$1' + Math.min(5, n) + '$2' + n)
        .replace(/(ทั้งหมด\s*)\d+(\s*ใบ)/, '$1' + n + '$2')
        .replace(/(ขาดอีก\s*)\d+(\s*สูตร)/, '$1' + Math.max(0, want0 - n) + '$2'),
      en: en0.replace(/(got\s*)\d+/, '$1' + n)
        .replace(/(showing\s*)\d+(\s*of\s*)\d+/, '$1' + Math.min(5, n) + '$2' + n)
        .replace(/(^|\s)(\d+)(\s+recipes? meet every condition)/, '$1' + n + '$3')
        .replace(/(\()(\d+)(\s+more needed\))/, '($1' + Math.max(0, want0 - n) + '$3')
    };
  } catch (e) { }
}
const INV_PAGE = 5;   /* cards shown in one set */
/* the pool ran out: ask the generator for more cards, keep the ones this session has not shown
   yet, and never print a name twice (v472) */
function invGrowPool() {
  const prev = (S.invResults || []).slice();
  const sigOf = c => (c.name || '') + '|' + (c.parts || []).map(p => p.th + p.ml).join(',');
  const seen = {}, names = {};
  const titleOf = c => String((c && (c.nameTh || c.name)) || '').trim();
  prev.forEach(c => { seen[sigOf(c)] = 1; const t0 = titleOf(c); if (t0) names[t0] = 1; });
  const oldCount = S.mixer.count;
  /* invAll() starts a new build and puts the page back on the first set; a grow is not a new
     build, so the page he is reading stays where it is (v476) */
  const keepShown = Number(S.invShown) || INV_PAGE;
  /* invAll() also clears the pool-done flag; a grow has to carry it (v480) */
  const poolDone0 = !!S.invPoolDone;
  let add = [];
  for (let step = 0; step < 4 && !add.length; step++) {
    S.invWant = Math.min(90, (S.invWant || oldCount) + INV_PAGE);
    S.mixer.count = S.invWant;
    let all = [];
    try { all = invAll() || []; } catch (e) { all = []; }
    S.invShown = keepShown; S.invPoolDone = poolDone0;
    const addT = {};
    add = [];
    all.forEach(c => {
      const t1 = titleOf(c);
      if (seen[sigOf(c)] || (t1 && names[t1]) || (t1 && addT[t1])) return;
      if (t1) addT[t1] = 1;
      add.push(c);
    });
    add.forEach(c => { seen[sigOf(c)] = 1; const t2 = titleOf(c); if (t2) names[t2] = 1; });
  }
  /* this seed's shelf is used up: turn to the next seed and keep the sets coming, so the button
     never becomes a dead end (v476) */
  if (!add.length) {
    S.mixer.seed = (Number(S.mixer.seed) || 0) + 1;
    S.mixer.count = Math.min(90, (S.invWant || oldCount) + INV_PAGE);
    S.invWant = S.mixer.count;
    let all2 = [];
    try { all2 = invAll() || []; } catch (e) { all2 = []; }
    S.invShown = keepShown; S.invPoolDone = poolDone0;
    const addT2 = {};
    add = [];
    all2.forEach(c => {
      const t3 = titleOf(c);
      if (seen[sigOf(c)] || (t3 && names[t3]) || (t3 && addT2[t3])) return;
      if (t3) addT2[t3] = 1;
      add.push(c);
    });
    add.forEach(c => { seen[sigOf(c)] = 1; const t4 = titleOf(c); if (t4) names[t4] = 1; });
  }
  S.mixer.count = oldCount;
  if (add.length) S.invResults = prev.concat(add);
  else S.invPoolDone = true;
  S.invShown = keepShown;
  if (add.length) S.invPoolDone = poolDone0;
  return add.length;
}
/* nothing came back and there is nothing to click: the page offers the spirits, which is a real
   way out, instead of a card that misses everything he asked for (v474) */
function invOfferSpiritsIfEmpty(list) {
  try {
    if ((list || []).length) return;
    if (S.invDirOffer || S.invBandOffer || (S.invSpiritPick || []).length) return;
    S.invSpiritPick = ['จิน', 'รัม', 'วิสกี้', 'เตกีลา', 'เมซกัล', 'คอนยัค', 'วอดก้า'];
  } catch (e) { }
}
function invAll() {
  /* the Mixer searches a library of published recipes first: a spec assembled out of empty
     slots is how a 5 ml amaro and a rye-on-the-rocks ended up called cocktails */
  if (typeof invFromLibrary === 'function') {
    const r = invFromLibrary() || [];
    /* one place that sees every card: a title may not claim a spirit the glass does not hold */
    if (typeof invNameGuard === 'function') r.forEach(c => { try { invNameGuard(c); } catch (e) { } });
    /* a glass with soda in it is built, whatever path wrote the method line (v460) */
    r.forEach(c => {
      try {
        const hasFizz0 = (c.parts || []).some(p => p.role === 'fizz' && p.ml > 0);
        const mt = String((c.method && (c.method.th || c.method.en)) || '');
        if (hasFizz0 && /เขย่า|shake/i.test(mt)) {
          c.method = { th: 'เติมน้ำแข็งเต็มแก้ว ตวงของเหลวเทลงไป เติมโซดาช้า ๆ คนเบา ๆ 1 ครั้ง', en: 'Fill the glass with ice, pour the liquids in, top with soda slowly and stir once' };
        }
      } catch (e) { }
    });
    /* one glass, one card: two paths may reach the same drink, and the page may not print it
       twice (v460) */
    const seenCard0 = {}, uniq = [];
    r.forEach(c => {
      const sg = (c.name || '') + '|' + (c.parts || []).map(p => p.th + p.ml).join(',');
      if (seenCard0[sg]) return;
      seenCard0[sg] = 1;
      uniq.push(c);
    });
    /* a card may not claim a taste it does not have: the sweetness the card prints has to reach
       the picked "sweet" (the app's own line is 6 g/100 ml), so a 5.9 g glass does not go on a
       sweet page (v475) */
    /* one name, one card: two glasses with the same name read as the same drink printed twice,
       and the page may not do that however far he pages (v477) */
    let keep0 = [];
    try {
      const seenName0 = {};
      uniq.forEach(c => {
        /* the title on the card is nameTh + name, not name alone (v477) */
        const n0 = String((c && (c.nameTh || c.name)) || '').trim();
        if (n0 && seenName0[n0]) return;
        if (n0) seenName0[n0] = 1;
        keep0.push(c);
      });
    } catch (e) { keep0 = uniq; }
    try {
      const dirsK = (S.mixer && S.mixer.dirs) || [];
      if (dirsK.indexOf('sweet') >= 0) {
        keep0 = uniq.filter(c => {
          if (!c || c.near) return true;
          const b = c.bal;
          if (!b || !(b.total > 0)) return true;
          return (b.sugar / b.total * 100) >= 6;
        });
      }
    } catch (e) { keep0 = uniq; }
    rxFixShortCount(keep0.length);
    invOfferSpiritsIfEmpty(keep0);
    return keep0;
  }
  const dirs = (S.mixer.dirs || []).slice();
  const band = strBand(S.mixer.strs);
  const glasses = (S.mixer.glass || []).slice();
  const raws = invInputList();
  const n = S.mixer.count;
  const parsed = invSlotsActive() ? invParseSlots() : invParse(raws);
  const comps = parsed.comps;
  const styles = invPickStyles(band, glasses, dirs, comps);
  const seed = S.mixer.seed || 0;
  const used = [];
  const out = [];
  const spiritWord = invSpiritWord(comps);
  const named = invNamedBottle();
  if (named) {
    const brand = normIng(named.name).split(' ').filter(w => w.length >= 4)[0];
    for (let i = comps.length - 1; i >= 0; i--) if (normIng(comps[i].raw).indexOf(brand) >= 0) comps.splice(i, 1);
  }
  /* pick n shapes that differ in structure, not just in glass: a sour, a collins and a rocks
     built from the same three bottles read as one drink printed three times */
  const sig = k => {
    const st = INV_STYLES[k];
    if (st.sf) return 'sf' + st.wine + '-' + st.liq + '-' + (st.liq2 || 0) + '-' + st.glasses[0];
    return [st.slots.acid > 0, st.slots.fizz > 0, st.slots.mod > 0, st.slots.juice > 0, st.glasses[0]].join('');
  };
  const chosen = [];
  styles.forEach(k => { if (chosen.length < n && chosen.map(sig).indexOf(sig(k)) < 0) chosen.push(k); });
  styles.forEach(k => { if (chosen.length < n && chosen.indexOf(k) < 0) chosen.push(k); });
  for (let i = 0; i < n; i++) {
    const styleKey = chosen[i] || styles[i % Math.min(styles.length, Math.max(n, 3))];
    let base = null, generic = false;
    if (named) base = named;
    else if (spiritWord) generic = true;
    else {
      const pick = invPickBase(dirs, comps, seed + i, used, band);
      base = pick ? pick.b : null;
      if (base) used.push(base.id);
    }
    const d = invMake(i, styleKey, base, comps, dirs, band, glasses, seed + i);
    if (generic) { d.baseGeneric = true; }
    if (!spiritWord && base) {
      const pr = base.pairings || {};
      const have = comps.map(c => normIng(c.raw)).join(' ');
      let pn = '';
      ['established', 'practice'].forEach(sec2 => {
        const o = pr[sec2] || {};
        Object.keys(o).forEach(k => (o[k] || []).forEach(x => {
          const nx = normIng(x);
          if (nx.length >= 3 && have.indexOf(nx) >= 0) pn = pn || { th: `คู่จับคู่ที่บันทึกไว้มี ${x}`, en: `the recorded pairings list ${x}` };
        }));
      });
      d.pairNote = pn;
    }

    const rawNames = comps.map(c => normIng(c.raw));
    d.notes = bothLangs(() => invNoteText(d, band, comps).concat(
      parsed.notes.filter(x => x.k === 'unknown' && rawNames.indexOf(normIng(x.raw)) >= 0)
        .map(x => x.r === 'sweet' ? g2(`ไม่รู้จัก "${x.raw}" แต่ชื่อบอกว่าเป็นไซรัป จึงใช้เป็นตัวหวาน (ถือว่าน้ำตาล 50%)`,
          `"${x.raw}" is not in the lexicon, but the name says syrup, so it sweetens (counted as 50% sugar)`)
          : x.r === 'mod' ? g2(`ไม่รู้จัก "${x.raw}" แต่ชื่อบอกว่าเป็นลิเคียว จึงใช้เป็นตัวกลาง (ถือว่ามีน้ำตาล 25%)`,
            `"${x.raw}" is not in the lexicon, but the name says liqueur, so it sits in the middle (counted as 25% sugar)`)
          : x.r === 'acid' ? g2(`ไม่รู้จัก "${x.raw}" แต่ชื่อบอกว่าเป็นน้ำผลไม้ จึงใช้เป็นตัวเปรี้ยว`,
            `"${x.raw}" is not in the lexicon, but the name says juice, so it supplies the acid`)
          : g2(`ไม่รู้จัก "${x.raw}" จึงใส่เป็นตัวเสริมกลิ่น และถือว่าเป็นไซรัปหรือน้ำผลไม้ ถ้าเป็นอย่างอื่นบอกได้`,
            `"${x.raw}" is not in the lexicon, so it goes in as an accent and is counted as a syrup or juice; say so if it is something else`))
    ));
    out.push(d);
  }
  S.invResults = out;
  S.invComps = comps;
  rxFixShortCount(out.length);
  invOfferSpiritsIfEmpty(out);
  return out;
}
function invText(d) {
  const L = [];
  L.push(isTH() ? d.nameTh + ' / ' + d.name : d.name + ' / ' + d.nameTh);
  L.push(isTH()
    ? `สไตล์ ${d.styleLabel || STYLE_TH[d.styleKey] || ''} · แก้ว${glassTH(d.glass) || d.glass} · ~${d.bal.abv.toFixed(0)}% ABV · ${Math.round(d.bal.total)} มล.`
    : `${d.styleLabelEn || STYLE_EN[d.styleKey] || ''} · ${d.glass} · ~${d.bal.abv.toFixed(0)}% ABV · ${Math.round(d.bal.total)} ml`);
  d.parts.forEach(p => L.push(isTH()
    ? `· ${p.th} ${p.dash ? p.ml + ' แดช' : p.ml + ' มล.'} (${ROLE_TH[p.role] || ''})`
    /* the copied text must read in one language: ingLabel() resolves an English name through the
       lexicon instead of falling back to the Thai one ("น้ำเชื่อมคาราเมล 15 ml (sweet)") */
    : `· ${ingLabel(p)} ${p.dash ? p.ml + ' dash' : p.ml + ' ml'} (${ROLE_EN[p.role] || ''})`));
  if (d.adapted) L.push(g2('ที่มา: ', 'Adapted from: ') + (isTH() ? d.adapted.th : d.adapted.en));
  if (d.jobs) invPick(d.jobs).forEach(x => L.push('· ' + x));
  L.push(g2('วิธี: ', 'Method: ') + invPick(d.method));
  L.push(g2('ตกแต่ง: ', 'Garnish: ') + invPick(d.garnish));
  if (d.tasteLine) L.push(g2('รสในแก้ว: ', 'In the glass: ') + (isTH() ? d.tasteLine.th : d.tasteLine.en));
  L.push(isTH()
    ? `สมดุล: น้ำตาล ${d.bal.sugar.toFixed(0)} ก. · กรด ${d.bal.acidEq.toFixed(0)} มล. · ${(d.bal.sugar / Math.max(1, d.bal.acidEq)).toFixed(2)} ก./มล.`
    : `Balance: ${d.bal.sugar.toFixed(0)} g sugar · ${d.bal.acidEq.toFixed(0)} ml acid · ${(d.bal.sugar / Math.max(1, d.bal.acidEq)).toFixed(2)} g/ml`);
  return L.join('\n');
}
function invSweetWord(b) {
  const per100 = b.total > 0 ? b.sugar / b.total * 100 : 0;
  if (per100 < 2) return g2('แทบไม่มี', 'barely any');
  if (per100 < 6) return g2('หวานน้อย', 'lightly sweet');
  if (per100 < 11) return g2('หวานกลาง', 'medium sweet');
  return g2('หวานมาก', 'sweet');
}
function invAcidWord(b) {
  const per100 = b.total > 0 ? b.acidEq / b.total * 100 : 0;
  if (per100 < 1) return g2('ไม่มี', 'none');
  if (per100 < 3) return g2('เปรี้ยวน้อย', 'a little');
  if (per100 < 6) return g2('เปรี้ยวกลาง', 'medium');
  return g2('เปรี้ยวมาก', 'sharp');
}
function invCard(d, i) {
  const mlTxt = p => p.dash ? p.ml + g2(' แดช', ' dash') : p.ml + ' ' + g2('มล.', 'ml');
  /* a drink this app assembled is never called a classic, and a published recipe says so */
  const originBadge = d.invented
    ? `<div class="mixnote" style="margin:0 0 6px"><span class="chip gold">${esc(g2('สูตรที่แอปคิด', 'Composed by the app'))}</span> <span class="chip">${esc(g2(STYLE_TH[d.family] || '', STYLE_EN[d.family] || ''))}</span></div>`
    : (d.classic ? `<div class="mixnote" style="margin:0 0 6px"><span class="chip">${esc(g2('คลาสสิกที่ตรงเงื่อนไข', 'Classic that fits'))}</span></div>` : '');
  /* the role column names what the thing is, not the slot it came from: orgeat and syrup are
     sweeteners, not liqueurs, whatever part of the glass they fill */
  const roleOf = p => {
    if (p.typed) return g2('ตามที่พิมพ์', 'as typed');
    const nm = (p.th || '') + ' ' + (p.en || '');
    /* bitters and liqueurs first: "orange bitters" is not orange juice, and Cherry Heering is
       not a vermouth, whatever fruit the name carries */
    if (/บิทเทอร์|bitters|แองกอสตูรา|angostura|เปย์โชด์|เพย์โชด์|peychaud/i.test(nm)) return g2('บิทเทอร์', 'bitters');
    if (/ลิเคียว|liqueur|เฮอริ่ง|heering|คูราโซ|cura[cç]ao|มาราสคีโน|maraschino|ชาร์ทรูส|chartreuse|คัมปารี|campari|อามาโร|amaro|แอ็บซินธ์|absinthe|กงโตว์|cointreau|เบเนดิกทีน|b[eé]n[eé]dictine|เฟอร์เนต|fernet|ชีนาร์|cynar|อาเปโรล|aperol|ดรัมบี|drambuie/i.test(nm)) return g2('ลิเคียว', 'liqueur');
    if (/ไวน์|wine|เวอร์มุต|vermouth|เชอร์รี|sherry|ลิลเลต์|lillet/i.test(nm)) return g2('ไวน์ปรุง', 'fortified wine');
    /* fresh produce and spice are neither a liqueur nor a syrup */
    if (/พริกหมัก|fermented chill?i/i.test(nm)) return g2('พริกหมัก', 'fermented chilli');
    if (/พริก|ขิงสด|chilli|chili|jalape|habanero|chipotle|fresh ginger/i.test(nm)) return g2('เครื่องเทศ', 'spice');
    if (/ออร์เจียต|orgeat|ไซรัป|syrup|น้ำเชื่อม|grenadine|เกรนาดีน|ฮันนี่|honey|น้ำผึ้ง|น้ำตาล|sugar|เดเมอรารา|demerara/i.test(nm)) return g2('น้ำเชื่อม', 'syrup');
    if (/มะนาว|เลมอน|lime|lemon|เกรปฟรุต|grapefruit|ส้ม|orange|ยูซุ|yuzu|น้ำผลไม้|juice/i.test(nm)) return g2('น้ำผลไม้', 'juice');
    /* a finished drink is one ingredient, never a flavour plus soda */
    if (/ginger beer|ginger ale/i.test(nm)) return 'ginger beer';
    if (/โซดา|soda|โทนิก|tonic|แชมเปญ|champagne|prosecco|โปรเซกโก|โคล่า|cola|เลมอนเนด|lemonade/i.test(nm)) return g2('โซดา', 'mixer');
    /* hot water is not soda, whatever slot it fills (v463) */
    if (/น้ำร้อน|hot water/i.test(String(p.th || '') + ' ' + String(p.en || ''))) return g2('น้ำร้อน', 'hot water');
    return g2(ROLE_TH[p.role] || '', ROLE_EN[p.role] || '');
  };
  const rows = d.parts.map(p => `<tr><td class="ml">${esc(mlTxt(p))}</td><td class="ing">${esc(ingLabel(p))}</td><td class="role">${esc(roleOf(p))}</td></tr>`).join('');
  const why = invPick(d.why).map(x => `<li>${esc(x)}</li>`).join('');
  const notesArr = invPick(d.notes) || [];
  const notes = notesArr.length ? `<div class="mixnote">${notesArr.map(esc).join('<br>')}</div>` : '';
  const steps = invPick(d.steps).map(x => `<li>${esc(x)}</li>`).join('');
  const b = d.bal;
  const b0 = (d.parts && d.parts[0]) || {};
  const byName = b0.th || (d.base && d.base.name) || d.baseName || '';
  const byAbv = b0.abv || d.baseAbv;
  const byLink = d.base && d.base.name === byName;
  return `<div class="result inv">
    <div class="rank"><span>#${i + 1} · ${esc(g2(d.styleLabel || STYLE_TH[d.styleKey], d.styleLabelEn || STYLE_EN[d.styleKey]))}</span><span class="abvtag">~${b.abv.toFixed(1)}% ABV</span></div>
    <h3>${biText(d.nameTh, d.name)}</h3>
    <div class="by">${byLink ? `<a href="#/brand/${esc(d.base.id)}" style="color:var(--gold-2)">${esc(byName)}</a> · ${byAbv}%` : esc(byName) + (byAbv ? ' · ' + byAbv + '%' : '')}</div>
    <table class="spec"><tbody>${rows}</tbody></table>
    <div class="line"><b>${esc(g2('วิธี', 'Method'))}</b>${esc(invPick(d.method))}</div>
    <div class="line"><b>${esc(g2('แก้ว', 'Glass'))}</b>${esc(g2(glassTH(d.glass) || d.glass, d.glass))}</div>
    <div class="line"><b>${esc(g2('ตกแต่ง', 'Garnish'))}</b>${esc(invPick(d.garnish))}</div>
    ${d.need ? `<div class="line"><b>${esc(g2('ต้องเตรียม', 'You need to have'))}</b>${esc(isTH() ? d.need.th : d.need.en)}</div>` : ''}
    ${d.adapted ? `<div class="line"><b>${esc(g2('ที่มา', 'Adapted from'))}</b>${esc(isTH() ? d.adapted.th : d.adapted.en)}</div>` : ''}
    ${d.tasteLine ? `<div class="line"><b>${esc(g2('รสในแก้ว', 'In the glass'))}</b>${esc(isTH() ? d.tasteLine.th : d.tasteLine.en)}</div>` : ''}
    <div class="balance">
      <div><span>ABV</span><b>${b.abv.toFixed(1)}%</b></div>
      <div><span>${esc(g2('ความหวาน', 'Sweetness'))}</span><b>${esc(invSweetWord(b))}</b></div>
      <div><span>${esc(g2('ความเปรี้ยว', 'Acid'))}</span><b>${esc(invAcidWord(b))}</b></div>
      <div><span>${esc(g2('สัดส่วน', 'Ratio'))}</span><b>${b.acidEq >= 1 ? (b.sugar / b.acidEq).toFixed(2) : '—'}</b></div>
      <div><span>${esc(g2('ปริมาณ', 'Volume'))}</span><b>${Math.round(b.total)} ${esc(g2('มล.', 'ml'))}</b></div>
    </div>
    <div class="mixnote" style="margin:6px 0 0">${esc(g2(
      `ตัวเลขน้ำตาล ${b.sugar.toFixed(0)} ก. และกรด ${b.acidEq.toFixed(0)} มล. เป็นค่าอ้างอิงของชนิดวัตถุดิบ ไม่ใช่ค่าวัดจากขวดในบาร์`,
      `The sugar (${b.sugar.toFixed(0)} g) and acid (${b.acidEq.toFixed(0)} ml) figures are reference values for the ingredient type, not a measurement of the bottle behind the bar`))}</div>
    ${d.jobs ? `<div class="why"><b>${esc(g2('หน้าที่ของแต่ละตัว', 'What each part does'))}:</b><ul>${invPick(d.jobs).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
    <div class="why"><b>${esc(g2('ทำไมสูตรนี้', 'Why this works'))}:</b><ul>${why}</ul></div>
    <div class="subsec-label">${esc(g2('ขั้นตอน', 'Steps'))}</div>
    <ol class="steps">${steps}</ol>
    ${notes}
    <button type="button" class="chip gold copybtn" data-copy="${i}">${esc(u('inv.copy'))}</button>
  </div>`;
}
/* anything the bartender has already put in: a taste, a spirit, an ingredient. The empty
   state has to tell "you have not chosen anything yet" apart from "you chose, nothing fits" */
function invHasInput() {
  const m = S.mixer || {};
  if ((m.dirs || []).length || (m.ings || []).length || (m.glass || []).length) return true;
  const s = m.slots || {};
  return Object.keys(s).some(k => {
    const v = s[k];
    return Array.isArray(v) ? v.filter(Boolean).length > 0 : String(v == null ? '' : v).trim() !== '';
  });
}
function invResultsHTML() {
  let list = S.invResults || [];
  /* the panel can be drawn before anything ran: run it now rather than telling a bartender
     who has already filled the form to go and fill the form */
  if (!list.length && !S.invGap && invHasInput() && typeof invAll === 'function') {
    try { const r = invAll(); if (r && r.length) { list = r; S.invResults = r; } } catch (e) { }
  }
  /* one title, one card: however the pool was put together, the page may never print the same
     drink twice — the title is nameTh + name (v477) */
  if (list.length > 1) {
    try {
      const seenT0 = {}, listT0 = [];
      list.forEach(c => {
        const t0 = String((c && (c.nameTh || c.name)) || '').trim();
        if (t0 && seenT0[t0]) return;
        if (t0) seenT0[t0] = 1;
        listT0.push(c);
      });
      list = listT0;
      /* the pool itself is cleaned too: the "next set" arithmetic counts what is really there,
         so the end-of-pool note can fire (v481) */
      S.invResults = list;
    } catch (e) { }
  }
  const short = (S.invShort && list.length) ? `<div class="mixnote" style="margin:0 0 12px">${esc(isTH() ? S.invShort.th : S.invShort.en)}</div>` : '';
  /* the bottle is too weak for the sour shapes: say the number and offer the way out */
  const sodaOffer = S.invSodaOffer
    ? `<div class="mixnote" style="margin:0 0 12px">${esc(g2(
      `ขวดนี้ดีกรีต่ำ ทำได้ ${S.invSodaOffer.now} สูตรในชุดนี้ ถ้าเพิ่มโซดาจะได้ ${S.invSodaOffer.withSoda}`,
      `This bottle is low in alcohol: ${S.invSodaOffer.now} drinks from this set, and ${S.invSodaOffer.withSoda} if you add soda`))}
      <div style="margin-top:8px"><button type="button" class="chip gold" data-addother="โซดา">${esc(g2('เพิ่มโซดา', 'Add soda'))}</button></div></div>`
    : '';
  /* the strength suggestion belongs to the result set, not to the empty page: it shows
     whenever the build could not be answered exactly, nearest cards included */
  const bandNote = S.invBandNote
    ? `<div class="mixnote" style="margin:0 0 12px">${esc(isTH() ? S.invBandNote.th : S.invBandNote.en)}</div>`
    : '';
  const offerChip = S.invBandOffer
    ? `<div style="margin:0 0 12px"><button type="button" class="chip gold" data-setband="${esc(S.invBandOffer.band)}">${esc(S.invBandOffer.name
      ? g2('ลอง ' + S.invBandOffer.label + ' → ' + S.invBandOffer.name, 'Try ' + S.invBandOffer.label + ' → ' + S.invBandOffer.name)
      : g2('ลองระดับ' + ({ Light: 'เบา', Medium: 'กลาง', Strong: 'แรง' }[S.invBandOffer.label] || S.invBandOffer.label), 'Try ' + S.invBandOffer.label))}</button></div>`
    : '';
  if (!list.length) {
    const acidNeed = S.invAcidNeed;
    const gap = acidNeed
      ? g2(`สูตรที่ตรงกับที่เลือกต้องใช้${acidNeed.need} แต่ช่องกรดมี${acidNeed.has} — แอปไม่สลับวัตถุดิบให้ กดเพิ่ม${acidNeed.need}แล้วสร้างใหม่`,
        `The recipe that fits needs ${acidNeed.needEn || acidNeed.need}, and the acid slot holds ${acidNeed.has}. Nothing is swapped: add ${acidNeed.needEn || acidNeed.need} and rebuild`)
      : S.invGap ? invPick(S.invGap) : (invHasInput() ? g2(
      'ไม่มีสูตรในคลังที่ผ่านทุกเงื่อนไขที่เลือกพร้อมกัน ลองเอาสักข้อออก หรือเปลี่ยนเหล้าฐาน',
      'No recipe in the library meets every condition you picked at once. Take one condition out, or change the base spirit') : '');
    /* an unreadable spirit word must not be a dead end: give him buttons, keep the rest */
    const picks = (S.invSpiritPick || []).map(sp =>
      `<button type="button" class="chip" data-pickspirit="${esc(sp)}">${esc(sp)}</button>`).join(' ');
    const offer = S.invBandOffer
      ? `<div style="margin-top:12px"><button type="button" class="chip gold" data-setband="${esc(S.invBandOffer.band)}">${esc(g2('ลอง ' + S.invBandOffer.label + ' → ' + S.invBandOffer.name, 'Try ' + S.invBandOffer.label + ' → ' + S.invBandOffer.name))}</button></div>`
      : '';
    const box = picks ? `<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px">${picks}</div>` : '';
    const dirOffer = S.invDirOffer
      ? `<div style="margin-top:12px"><button type="button" class="chip gold"${S.invDirOffer.clearAll ? ' data-clearall="1"' : ((S.invDirOffer.setDirs !== undefined && S.invDirOffer.setDirs !== null) ? ` data-setdirs="${esc(S.invDirOffer.setDirs)}"` : ` data-cleardir="${esc(S.invDirOffer.dir)}"${S.invDirOffer.dir2 ? ` data-cleardir2="${esc(S.invDirOffer.dir2)}"` : ''}`)}>${esc(S.invDirOffer.clearAll ? g2('ลอง' + S.invDirOffer.labelTh + ' → ' + S.invDirOffer.name, 'Try ' + S.invDirOffer.labelEn + ' → ' + S.invDirOffer.name) : (S.invDirOffer.setDirs !== undefined && S.invDirOffer.setDirs !== null ? (S.invDirOffer.setDirs === '' ? g2('ลอง' + S.invDirOffer.labelTh, 'Try it with ' + S.invDirOffer.labelEn) : g2('ลองเลือกแค่รส' + S.invDirOffer.labelTh, 'Try just ' + S.invDirOffer.labelEn))   : g2('ลองเอารส' + S.invDirOffer.labelTh + 'ออก', 'Try it without ' + S.invDirOffer.labelEn)))}</button></div>`
      : '';
    const addOffer = (S.invAddOffer || []);
    const addBox = addOffer.length
      ? `<div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px">${addOffer.map(x => `<button type="button" class="chip gold" data-addother="${esc(x.th)}">${esc(g2('เพิ่ม' + x.th, 'Add ' + (x.en || x.th)))}</button>`).join('')}</div>`
      : '';
    const acidBox = acidNeed
      ? `<div style="margin-top:12px"><button type="button" class="chip gold" data-addother="${esc(acidNeed.need)}">${esc(g2('เพิ่ม' + acidNeed.need + ' แล้วสร้างใหม่', 'Add ' + (acidNeed.needEn || acidNeed.need) + ' and rebuild'))}</button></div>`
      : '';
    return `<div class="empty">${esc(gap || u('inv.empty'))}${acidBox}${addBox}${box}${offer}${dirOffer}</div>`;
  }
  /* five cards a set, and a button for the next five: the list is the pool, the page is what
     he is looking at right now (v472) */
  const page = Math.max(INV_PAGE, Number(S.invShown) || INV_PAGE);
  const shownList = list.length > page ? list.slice(0, page) : list;
  const moreLeft = list.length - shownList.length;
  const moreLabel = moreLeft > 0
    ? g2('ขออีกชุด (' + shownList.length + ' จาก ' + list.length + ')', 'Another set (' + shownList.length + ' of ' + list.length + ')')
    : g2('ขออีกชุด', 'Another set');
  /* the button may not become a dead end: when every drink that fits is already on the page,
     say so with the number instead of a button that builds nothing (v476) */
  const more = (S.invPoolDone && moreLeft === 0)
    ? `<div style="margin:14px 0 0;opacity:.8">${esc(g2('ชุดที่ตรงกับที่เลือกมี ' + list.length + ' ใบ ครบแล้ว — เอาสักเงื่อนไขออกหรือเปลี่ยนเหล้าฐาน แล้วกดสร้างใหม่', 'All ' + list.length + ' drinks that fit are on the page. Take a condition out or change the base, then build again'))}</div>`
    : `<div style="margin:14px 0 0"><button type="button" class="chip gold" data-more="${shownList.length + INV_PAGE}">${esc(moreLabel)}</button></div>`;
  return short + sodaOffer + bandNote + offerChip + shownList.map(invCard).join('') + more;
}

/* ---------------- suggestions drawn from the bottle's own pairings ---------------- */
function invSugSlot(name) {
  const e = (ilxFind(name)[0] || {}).e;
  if (!e) return 'juice';
  if (e.r === 'sweet') return 'syrup';
  if (e.r === 'mod') return 'sec';
  if (e.r === 'base') return 'base';
  return 'juice';
}
function invSuggest() {
  const dirs = (S.mixer.dirs || []).slice();
  const comps = (invSlotsActive() ? invParseSlots() : invParse(S.mixer.ings || [])).comps;
  const pick = invPickBase(dirs, comps, 0, null, strBand(S.mixer.strs));
  const out = [];
  const push = x => { const n = String(x).trim(); if (n && out.indexOf(n) < 0 && out.length < 10) out.push(n); };
  if (pick && pick.b.pairings) {
    const pr = pick.b.pairings;
    ['established', 'practice'].forEach(s => {
      const o = pr[s] || {};
      ['fruit', 'botanicals_herbs', 'sweet_syrups', 'spices', 'bitters'].forEach(k => (o[k] || []).forEach(push));
    });
  }
  ['มะนาว', 'น้ำเชื่อม', 'สะระแหน่', 'เสาวรส', 'กาแฟ', 'ขิง', 'มะกรูด', 'โซดา'].forEach(push);
  const have = invInputList().map(normIng);
  return out.filter(x => have.indexOf(normIng(x)) < 0)
    .map(x => {
      const h = ilxFind(x)[0];
      if (!h) return isTH() ? null : { th: x, en: x };
      return { th: h.e.th, en: h.e.keys[0] || h.e.th };
    })
    .filter(Boolean)
    .filter((x, i, a) => a.findIndex(y => y.th === x.th) === i)
    .slice(0, 8);
}
