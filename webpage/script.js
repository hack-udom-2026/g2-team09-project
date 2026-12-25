const PHOTO_BASE = "https://commons.wikimedia.org/wiki/Special:FilePath/";

const TRIPS = [
  {
    art: "rapids",
    photo: "Sarika_Waterfall_-_Khao_Yai_National_Park.jpg",
    name: "ล่องแก่งแม่น้ำกิ่วคอร์",
    province: "นครนายก",
    price: 800,
    days: "1 วัน",
    tag: "ผจญภัย",
    desc: "ซ่าสุดใจกับน้ำไหลแรงระดับ 3-4 กลางผืนป่าเขาใหญ่ เหมาะกับมือใหม่ที่อยากลอง",
    detail: "ออกตัวจากจุดเริ่มแก่งแล้วไหลตามลำน้ำผ่านผืนป่าเขาใหญ่ มีโค้ชประจำเรือคอยช่วยเหลือตลอดทาง เหมาะทั้งกลุ่มเพื่อนและครอบครัว น้ำเดือดสุดช่วง ก.ค.-ต.ค.",
    highlights: ["ระดับความยาก 3-4 เหมาะมือใหม่", "มีโค้ชนำเรือและเสื้อชูชีพ", "เล่นได้ช่วงฤดูฝน ก.ค.-ต.ค.", "มีร้านอาหารริมแก่งหลังเล่นน้ำ"],
    place: "ล่องแก่งนครนายก",
    transport: "รถโดยสาร หมอชิต-นครนายก ประมาณ 90-120 ฿ แล้วต่อรถท้องถิ่น (ประมาณการ)",
    season: "ก.ค.-ต.ค.",
    seasonNote: "ฤดูฝนน้ำเดือดสุด ล่องแก่งสนุกที่สุด (เล่นได้เฉพาะช่วงนี้)",
    contact: {
      phone: "086-092-6529",
      note: "ศูนย์บริการนักท่องเที่ยว อช.เขาใหญ่ · ด่านเนินหอม 090-782-1929",
      source: "กรมอุทยานแห่งชาติ (portal.dnp.go.th)"
    }
  },
  {
    art: "island",
    photo: "Ko_tasai_-_panoramio.jpg",
    promo: 15,
    name: "เกาะตาชัยไร้รอยเท้า",
    province: "พังงา",
    price: 3500,
    days: "2 วัน 1 คืน",
    tag: "ธรรมชาติ",
    desc: "เดินป่าทะเลอ่าวไทย ดำน้ำตื้นชมปะการัง และหาดทรายที่เงียบสงบที่สุดของอันดามัน",
    detail: "นั่งเรือเร็วจากท่าเรือประมาณชั่วโมงครึ่ง ถึงเกาะที่ชาวบ้านเรียกว่า 'มัลดีฟส์ของไทย' น้ำใสเห็นปะการังจากผิวน้ำ เดินป่าสั้น ๆ ขึ้นจุดชมวิวมองเห็นเกาะรูปร่างแปลกตา",
    highlights: ["หาดทรายขาวละเอียด น้ำใสระดับมัลดีฟส์", "ดำน้ำตื้นชมปะการังสมอง", "เดินป่าขึ้นจุดชมวิวของเกาะ", "อาหารกลางวัน + ขนมบนเรือรวมแล้ว"],
    place: "เกาะตาชัย",
    transport: "รถโดยสารไปคุระบุรี ประมาณ 750-900 ฿ แล้วจองเรือเร็วของทัวร์ (ประมาณการ)",
    season: "พ.ย.-เม.ย.",
    seasonNote: "ทะเลอันดามันน้ำใส อุทยานฯ เปิด 15 ต.ค.-15 พ.ค. ของทุกปี",
    contact: {
      phone: "0-7645-3272",
      note: "อช.หมู่เกาะสิมิลัน (เกาะตาชัยอยู่ในเขตอุทยานฯ) · สาย 2: 0-7645-3273",
      source: "กรมอุทยานแห่งชาติ (portal.dnp.go.th)"
    }
  },
  {
    art: "temple",
    photo: "Sukhothai_Historical_Park_Wat_Mahathat_01.jpg",
    name: "เมืองเก่าสุโขทัยตามรอยพ่อขุน",
    province: "สุโขทัย",
    price: 1500,
    days: "2 วัน 1 คืน",
    tag: "วัฒนธรรม",
    desc: "ปั่นจักรยานชมเกาะกลางทุ่งที่เคยเป็นราชธานีแห่งแรกของไทย ยามค่ำคืนมีแสงไฟสวยงาม",
    detail: "เช่าจักรยานปั่นชมเกาะกลาง อาบแสงเช้าที่วัดมหาธาตุ เจดีย์ทรงดอกบัวตกหล่ออายุกว่า 700 ปี แล้วปั่นต่อไปวัดช้างล้อม พลบค่ำรอดูแสงไฟส่องเจดีย์ยามค่ำ",
    highlights: ["วัดมหาธาตุ เจดีย์ดอกบัวตกหล่อโบราณ", "วัดช้างล้อม เจดีย์ฐานช้างล้อมรอบ", "ปั่นจักรยานเกาะกลางทั้งวัน", "แสงไฟส่องโบราณสถานยามค่ำ"],
    place: "อุทยานประวัติศาสตร์สุโขทัย",
    transport: "รถโดยสาร หมอชิต-สุโขทัย ประมาณ 300-350 ฿ (ประมาณการ)",
    season: "พ.ย.-ก.พ.",
    seasonNote: "อากาศเย็นสบาย ปั่นจักรยานเพลิน ๆ และมีงานแสงไฟสวย ๆ ช่วง พ.ย."
  },
  {
    art: "peak",
    photo: "First_light_of_2016_at_Phu_Kradueng_National_Park.jpg",
    promo: 20,
    name: "ภูกระดึงตื่นรับ sunrise",
    province: "เลย",
    price: 2800,
    days: "3 วัน 2 คืน",
    tag: "ผจญภัย",
    desc: "ไต่บันไดหินหลายพันขั้นขึ้นยอดหลวง นอนดูดาวเต็มฟ้า ตื่นมาเห็นทะเลหมอกที่ผานกเค้า",
    detail: "ไต่บันไดหินประมาณห้ากิโลขึ้นทุ่งหญ้ายอดภู ตั้งแคมป์กลางดอกเข็มสีม่วง ตื่นตีสี่เดินไปผานกเค้ารอดูแสงแรกลอยเหนือทะเลหมอก ก่อนลงเขาแวะน้ำตกธารสวรรค์",
    highlights: ["เดินขึ้น 5 กม. มีพอร์เตอร์หาบของให้บริการ", "แคมป์ + เต็นท์บนยอดภู", "ผานกเค้า จุดชมแสงแรกยอดนิยม", "น้ำตกธารสวรรค์ระหว่างทางลง"],
    place: "อุทยานแห่งชาติภูกระดึง",
    transport: "รถโดยสาร หมอชิต 2-เลย 258-590 ฿ + รถสองแถวจากผานกเค้า 20 ฿/คน (อัตราจากกรมอุทยานฯ)",
    season: "ต.ค.-ก.พ.",
    seasonNote: "อากาศหนาว ทะเลหมอกหนาสุด แสงแรกที่ผานกเค้าสวยที่สุด",
    contact: {
      phone: "0-4281-0833",
      note: "อช.ภูกระดึง (สอบถาม) · จองบ้านพัก 0-4281-0834",
      source: "กรมอุทยานแห่งชาติ (portal.dnp.go.th)"
    }
  },
  {
    art: "cliff",
    photo: "Pa_Hin_Ngam_1.jpg",
    name: "ป่าหิมพานต์ วนอุทยานน้ำตก",
    province: "ชัยภูมิ",
    price: 1200,
    days: "2 วัน 1 คืน",
    tag: "ธรรมชาติ",
    desc: "เดินป่าท้าทายผ่านหน้าผาหินแปลก พิชิตเส้นทางที่นักเดินป่าบอกว่าต้องลองสักครั้ง",
    detail: "เดินเท้าจากที่ทำการอุทยานเข้าป่าหินงาม ผ่านลานหินรูปทรงแปลกตา ฤดูฝนจะได้เห็นทุ่งดอกกระเจียวสีชมพูเต็มลานหิน ปลายทางคือน้ำตกไหลลงหน้าผาหินทราย",
    highlights: ["ลานหินงามรูปทรงแปลกตา", "ทุ่งดอกกระเจียว มิ.ย.-ส.ค.", "น้ำตกเทพพนาไหลลงหน้าผา", "เส้นทางเดิน 3 กม. เหมาะทั้งครอบครัว"],
    place: "อุทยานแห่งชาติป่าหินงาม",
    transport: "รถโดยสารไปชัยภูมิ ประมาณ 250-300 ฿ แล้วต่อรถท้องถิ่น (ประมาณการ)",
    season: "มิ.ย.-ส.ค.",
    seasonNote: "ดอกกระเจียวสีชมพูบานเต็มลานหินในช่วงฤดูฝน",
    contact: {
      phone: "044-056-141",
      note: "อช.ป่าหินงาม · สาย 2: 08-2131-3377",
      source: "กรมอุทยานแห่งชาติ (portal.dnp.go.th)"
    }
  },
  {
    art: "market",
    photo: "Amphawa_Floating_Market_(I).jpg",
    promo: 10,
    name: "ตลาดน้ำอัมพวา + ชมไฟเรือ",
    province: "สมุทรสงคราม",
    price: 600,
    days: "1 วัน",
    tag: "วัฒนธรรม",
    desc: "กินของอร่อยริมคลอง ชมบ้านไทยสมัยเก่า และดูหิ่งห้อยไฟตอนค่ำที่ริมแม่กลอง",
    detail: "บ่ายสองถึงตลาดน้ำกินของกินจากเรือล่องขายริมคลอง เย็นนั่งเรือหางยาวล่องดูหิ่งห้อยไฟเรืองเต็มต้นไม้ริมน้ำ ก่อนกลับแวะบ้านไทยประเทศไทยบ้านสไตล์ย้อนยุค",
    highlights: ["เรือขายของกินริมคลองอัมพวา", "นั่งเรือชมหิ่งห้อยไฟยามค่ำ", "บ้านไทยประเทศไทย บ้านกลางน้ำย้อนยุค", "เที่ยวได้ทั้งครอบครัวภายในวันเดียว"],
    place: "ตลาดน้ำอัมพวา",
    transport: "รถโดยสาร หมอชิด-สมุทรสงคราม ประมาณ 70-90 ฿ (ประมาณการ)",
    season: "พ.ค.-ส.ค.",
    seasonNote: "หิ่งห้อยไฟเยอะสุดช่วงต้นฤดูฝน (ตลาดเปิดศุกร์-อาทิตย์)"
  },
  {
    art: "elephant",
    photo: "Mahout_Elephant_Nature_Park.JPG",
    name: "เลี้ยงช้างเช้า ทุ่งนาเย็น",
    province: "เชียงใหม่",
    price: 4500,
    days: "3 วัน 2 คืน",
    tag: "ผ่อนคลาย",
    desc: "ทำอาหารให้ช้าง อาบน้ำให้ช้างกับค่างคัดที่ไม่ใช้ของแหลม ค่ำคืนนอนโดมชมทุ่งนา",
    detail: "เช้าทำอาหารเลี้ยงช้างและเดินปล่อยให้ช้างกินหญ้าริมลำธาร บ่ายร่วมอาบน้ำให้ช้างแบบไม่ใช้ของแหลม ค่ำคืนนอนโดมกลางทุ่งนาดูดาว รายได้ส่วนหนึ่งเข้ากองทุนดูแลช้าง",
    highlights: ["ให้อาหาร + อาบน้ำช้างแบบไม่ใช้ของแหลม", "โดมพักกลางทุ่งนาดูดาว", "ไม่มีการขี่ช้าง", "รับส่งจากตัวเมืองเชียงใหม่"],
    place: "Elephant Nature Park เชียงใหม่",
    transport: "เที่ยวบินกรุงเทพ-เชียงใหม่ (ราคาตามวัน) หรือรถโดยสาร ประมาณ 500-600 ฿ (ประมาณการ)",
    season: "พ.ย.-ก.พ.",
    seasonNote: "อากาศเย็นสบาย เดินเล่นกับช้างทั้งวันไม่เมื่อย ทุ่งนาสีทอง",
    contact: {
      site: "https://elephantnaturepark.org",
      note: "เว็บไซต์ทางการ Elephant Nature Park (จอง/สอบถาม/รับส่งจากตัวเมือง)"
    }
  },
  {
    art: "beach",
    photo: "Koh_Chang_(White_Sand_Beach)_-_panoramio.jpg",
    promo: 25,
    name: "หาดทรายรี เกาะช้างฝั่งทะเล",
    province: "ตราด",
    price: 5200,
    days: "3 วัน 2 คืน",
    tag: "ผ่อนคลาย",
    desc: "ปล่อยตัวตามชายหาดยาว 3 กิโล กินอาหารทะเลสดใหม่ นอนดูดาวบนเปลนอกบ้าน",
    detail: "ขึ้นเรือเฟอร์รี่ถึงเกาะช้างตอนสาย พักที่หาดทรายยาวสามกิโลเมตร เช่ามอเตอร์ไซค์เวียนเกาะชมน้ำตกและจุดชมวิว กินอาหารทะเลสดจากเรือ และนอนแฮมม็อกริมหาดยามเย็น",
    highlights: ["หาดทรายยาว 3 กม. น้ำสงบตอนเย็น", "เวียนเกาะชมน้ำตกและจุดชมวิว", "อาหารทะเลสดใหม่ริมหาด", "นั่งแฮมม็อกดูพระอาทิตย์ตก"],
    place: "หาดทรายขาว เกาะช้าง",
    transport: "รถโดยสารไปตราด ประมาณ 250-320 ฿ + เรือเฟอร์รี่ขึ้นเกาะ ประมาณ 80-120 ฿ (ประมาณการ)",
    season: "พ.ย.-เม.ย.",
    seasonNote: "ทะเลฝั่งตะวันออกใส ฝนน้อย นอนแฮมม็อกสบายทั้งวัน",
    contact: {
      phone: "0-3951-0928",
      note: "อช.หมู่เกาะช้าง · สาย 2: 082-625-0300",
      source: "กรมอุทยานแห่งชาติ (portal.dnp.go.th)"
    }
  },
  {
    art: "lanterns",
    photo: "YI_PENG_LANTERN_FESTIVAL_THAILAND.jpg",
    name: "ลอยกระทงสายไฟสีเงิน",
    province: "เชียงใหม่",
    price: 2200,
    days: "2 วัน 1 คืน",
    tag: "วัฒนธรรม",
    desc: "ปล่อยโคมลอยพร้อมกันหมื่นดวง ตามความเชื่อโบราณ ที่โลกทั้งใบรู้ว่าสวยแค่ไหน",
    detail: "ร่วมพิธีจุดเทียนถวายเป็นพระกลางลาน จากนั้นทุกคนจุดโคมพร้อมกันแล้วปล่อยพร้อมกันเป็นหมื่นดวง ฟ้ากลางคืนกลายเป็นทะเลดาวสีส้มลอยขึ้นไปเต็มหลังคาโลก",
    highlights: ["ปล่อยโคมลอยพร้อมกันหมื่นดวง", "พิธีจุดเทียนถวายเป็นพระ", "ถ่ายรูปยามค่ำสวยที่สุดของเชียงใหม่", "ช่วงเดือน พ.ย. ของทุกปี"],
    place: "งานยี่เป็ง เชียงใหม่",
    transport: "เที่ยวบินกรุงเทพ-เชียงใหม่ (ราคาตามวัน) หรือรถโดยสาร ประมาณ 500-600 ฿ (ประมาณการ)",
    season: "พ.ย.",
    seasonNote: "งานยี่เป็งจัดเดือน 12 ตามปฏิทินล้านนา (ประมาณ พ.ย. ของทุกปี — เช็กวันจริงก่อนไป)"
  },
  {
    art: "cave",
    photo: "Bamboo_rafts_in_the_Tham_Lot_cave.JPG",
    name: "ถ้ำลอดชมแสงจากปลายฟ้า",
    province: "กาญจนบุรี",
    price: 950,
    days: "1 วัน",
    tag: "ผจญภัย",
    desc: "นั่งแพล่องถ้ำมืดสนิทพร้อมหน้ากากไฟ แล้วเห็นลำแสงส่องผ่านโพรงเพดานถ้ำ",
    detail: "นั่งแพไม้ล่องตามธารน้ำใต้ภูเขาหินปูน ทางเดินมืดสนิทพร้อมไฟฉายติดหัว ผ่านโพรงที่เพดานถ้ำพังทลายให้แสงส่องลงมาเป็นเสาตอนบ่าย เห็นหินงอกหินย้อยเต็มเพดานตลอดทาง",
    highlights: ["นั่งแพล่องธารน้ำใต้ภูเขา", "ลำแสงส่องผ่านโพรงเพดานถ้ำ", "หินงอกหินย้อยรูปทรงแปลก", "เดินทางจากกรุงเทพได้ในวันเดียว"],
    place: "ถ้ำธารลอด",
    transport: "รถโดยสารไปกาญจนบุรี ประมาณ 110-140 ฿ หรือรถไฟสายกาญจนบุรี (ประมาณการ)",
    season: "ต.ค.-เม.ย.",
    seasonNote: "น้ำในถ้ำไม่เชี่ยง ลำแสงส่องโพรงเพดานสวยสุดช่วงบ่าย 14:00-15:00",
    contact: {
      phone: "0-3468-6024",
      note: "อช.ไทรโยค (พื้นที่ถ้ำ/แม่น้ำแคว) · สาย 2: 089-028-1958",
      source: "กรมอุทยานแห่งชาติ (portal.dnp.go.th)"
    }
  },
  {
    art: "roses",
    photo: "Red_rose_field_(Unsplash).jpg",
    promo: 15,
    name: "ไร่กุหลาบสกลนคร",
    province: "สกลนคร",
    price: 1800,
    days: "2 วัน 1 คืน",
    tag: "ผ่อนคลาย",
    desc: "สวมชุดสายฝ้ายเดินเก็บภาพท่ามกลางทุ่งกุหลาบหมื่นต้น ชมพระอาทิตย์ตกริมหนองหาร",
    detail: "เช้าตรู่เดินเก็บภาพท่ามกลางไร่กุหลาบหมื่นต้นที่บานสะพรั่ง ลองเช่าชุดสายฝ้ายถ่ายรูปกลางแปลง บ่ายแวะริมหนองหารชมพระอาทิตย์ตก ก่อนกลับซื้อกุหลาบสดราคาส่ง",
    highlights: ["ไร่กุหลาบหมื่นต้นบานสะพรั่ง", "เช่าชุดสายฝ้ายถ่ายรูปกลางแปลง", "พระอาทิตย์ตกริมหนองหาร", "กุหลาบตัดใหม่ราคาส่ง"],
    place: "ไร่กุหลาบสกลนคร",
    transport: "รถโดยสารไปสกลนคร ประมาณ 400-500 ฿ (ประมาณการ)",
    season: "พ.ย.-ก.พ.",
    seasonNote: "กุหลาบบานสวย อากาศเย็นกำลังดี ถ่ายรูปสวยทุกแสง"
  },
  {
    art: "mist",
    photo: "Morning_sea_of_mist_at_Si_Nan19.jpg",
    name: "ทะเลหมอกหนองกี่ หลบหนาว",
    province: "กาญจนบุรี",
    price: 1300,
    days: "2 วัน 1 คืน",
    tag: "ธรรมชาติ",
    desc: "ตั้งเต็นท์บนยอดเขา ตื่นตอนตีห้าเพื่อเห็นหมอกขาวทอดตัวยาวเป็นแนวสายน้ำ",
    detail: "ค่ำก่อนขึ้นเขาตั้งเต็นท์ริมผา รอบกองไฟกินหมูกระทะกัน ตื่นตีห้าเดินไปจุดชมวิวรอแสงแรก หมอกขาวทอดตัวเป็นสายน้ำเต็มหุบเขาเหมือนทะเลไม่มีคลื่น",
    highlights: ["ตั้งเต็นท์ริมผาชมทะเลหมอก", "กองไฟ + หมูกระทะยามค่ำ", "แสงแรกยามเช้าเต็มหุบเขา", "อากาศเย็นสบายเกือบตลอดปี"],
    place: "ทะเลหมอกกาญจนบุรี",
    transport: "รถโดยสารไปกาญจนบุรี ประมาณ 110-140 ฿ แล้วต่อรถเช่า/ทัวร์ท้องถิ่นขึ้นจุดชมวิว (ประมาณการ)",
    season: "พ.ย.-ม.ค.",
    seasonNote: "หมอกหนาสุดช่วงหน้าหนาว ตื่นตี 4-5 โมงรอแสงแรกคุ้มสุด",
    contact: {
      phone: "0-3468-6024",
      note: "อช.ไทรโยค (พื้นที่เขตกาญจนบุรี) · สาย 2: 089-028-1958",
      source: "กรมอุทยานแห่งชาติ (portal.dnp.go.th)"
    }
  },
  {
    art: "plankton",
    photo: "Blue_Tears_in_the_Matsu_Islands.jpg",
    promo: 30,
    name: "ดำน้ำดึกชมแพลงก์ตอนเรืองแสง",
    province: "กระบี่",
    price: 6500,
    days: "3 วัน 2 คืน",
    tag: "ผจญภัย",
    desc: "ดำน้ำกลางคืนชมแพลงก์ตอนเรืองแสงสีฟ้าเหมือนดวงดาวใต้ทะเล ประสบการณ์ที่หาที่ไหนไม่ได้",
    detail: "พลบค่ำลงเรือคายัคไปหน้าอ่าว สวมหน้ากากดำน้ำตื้นกลางคืน ตอนขยับมือหรือเหวี่ยงน้ำ แพลงก์ตอนจะเรืองแสงสีฟ้าเป็นละอองดาวใต้ทะเล ไกด์พาไปจุดที่หนาแน่นที่สุด",
    highlights: ["ดำน้ำกลางคืนชมแพลงก์ตอนเรืองแสง", "นั่งเรือคายัคยามพลบค่ำ", "ไกด์ชำนาญจุดแพลงก์ตอนหนาแน่น", "เห็นเต่าทะเลและปลาในแสงฟ้า"],
    place: "แพลงก์ตอนเรืองแสงกระบี่",
    transport: "เที่ยวบินไปกระบี่ (ราคาตามวัน) หรือรถโดยสาร ประมาณ 700-900 ฿ (ประมาณการ)",
    season: "ธ.ค.-มี.ค.",
    seasonNote: "เลือกคืนข้างแรมไม่มีดวงจันทร์ แพลงก์ตอนเรืองแสงชัดสุด ฟ้าก็เต็มดาว"
  },
  {
    art: "railway",
    photo: "Kanchanaburi,_Kwai_River_and_River_Kwai_bridge,_Thailand.jpg",
    promo: 10,
    name: "รถไฟสายมรณะ คุมภาคเหนือ",
    province: "กาญจนบุรี",
    price: 700,
    days: "1 วัน",
    tag: "วัฒนธรรม",
    desc: "นั่งรถไฟผ่านสะพานข้ามแควใหญ่ แวะถ้ำกระแซ ตามรอยประวัติศาสตร์ที่โลกจำได้",
    detail: "นั่งรถไฟจากสถานีกาญจนบุรีข้ามสะพานเหล็กเหนือแควใหญ่ยามเช้า แล่นเลียบหน้าผาถึงถ้ำกระแซ ลงเดินชมวัดริมแม่น้ำแล้วกลับด้วยรถไฟเที่ยวบ่าย ไกด์เล่าเรื่องประวัติศาสตร์ตลอดทาง",
    highlights: ["นั่งรถไฟข้ามสะพานข้ามแควใหญ่", "วิวหน้าผาวัดถ้ำกระแซ", "ไกด์เล่าประวัติศาสตร์สายมรณะ", "เที่ยวจบภายในวันเดียว"],
    place: "สะพานข้ามแม่น้ำแควใหญ่",
    transport: "รถไฟจากสถานีกาญจนบุรี ประมาณ 100 ฿ หรือรถโดยสาร ประมาณ 110-140 ฿ (ประมาณการ)",
    season: "พ.ย.-ก.พ.",
    seasonNote: "อากาศเย็น นั่งรถไฟเปิดหน้าต่างลมพัดสบาย ไม่โดนฝน"
  },
  {
    art: "town",
    photo: "Songkhla_12.jpg",
    name: "ตามรอยอาหารปักษ์ใต้ 3 วัน",
    province: "สงขลา – ปัตตานี",
    price: 3900,
    days: "3 วัน 2 คืน",
    tag: "วัฒนธรรม",
    desc: "กินหอยแมลงภู่ทอด เยี่ยมบ้านกลางน้ำโคกกลาง และเดินย่านเมืองเก่าที่มีกำแพงวัดจีนโบราณ",
    detail: "เช้ากินกาแฟโบราณย่านเมืองเก่าสงขลา บ่างขับข้ามสะพานไปปัตตานีกินไก่ทอดสมุนไพรกับขนมจีนน้ำยาปักษ์ใต้ เย็นเดินถ่ายรูปบ้านช่างหมอกและกำแพงวัดจีนสีสันสวย",
    highlights: ["กาแฟโบราณ + ขนมหวานเมืองเก่าสงขลา", "ไก่ทอดสมุนไพรปัตตานี", "บ้านช่างหมอกและกำแพงวัดจีน", "ไกด์ท้องถิ่นพากินร้านที่คนบ้านกิน"],
    place: "ย่านเมืองเก่าสงขลา",
    transport: "เที่ยวบินไปหาดใหญ่แล้วต่อรถต่อไปสงขลา หรือรถโดยสาร ประมาณ 900-1,100 ฿ (ประมาณการ)",
    season: "ก.พ.-เม.ย.",
    seasonNote: "เลี่ยงช่วงฝนชายฝั่งตะวันออก พ.ย.-ม.ค. ช่วงนี้อากาศกำลังดี"
  }
];

let artUid = 0;

function linGrad(stops) {
  const id = "ag" + (artUid++);
  return {
    url: "url(#" + id + ")",
    def: '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      stops.map(function (s) {
        return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"/>';
      }).join("") + "</linearGradient>"
  };
}

function radGrad(color, opacity) {
  const id = "ag" + (artUid++);
  return {
    url: "url(#" + id + ")",
    def: '<radialGradient id="' + id + '">' +
      '<stop offset="0" stop-color="' + color + '" stop-opacity="' + (opacity === undefined ? 0.85 : opacity) + '"/>' +
      '<stop offset="1" stop-color="' + color + '" stop-opacity="0"/></radialGradient>'
  };
}

function sunDisc(cx, cy, r, core, haloUrl) {
  return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r * 3 + '" fill="' + haloUrl + '"/>' +
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + core + '"/>';
}

function cloudPuff(cx, cy, s, fill, op) {
  return '<g fill="' + fill + '" opacity="' + op + '">' +
    '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + 34 * s + '" ry="' + 12 * s + '"/>' +
    '<ellipse cx="' + (cx - 22 * s) + '" cy="' + (cy + 4 * s) + '" rx="' + 22 * s + '" ry="' + 9 * s + '"/>' +
    '<ellipse cx="' + (cx + 24 * s) + '" cy="' + (cy + 3 * s) + '" rx="' + 26 * s + '" ry="' + 10 * s + '"/></g>';
}

function birdArc(x, y, s, color) {
  return '<path d="M' + (x - 18 * s) + " " + y + " Q" + (x - 9 * s) + " " + (y - 8 * s) + " " + x + " " + y +
    " Q" + (x + 9 * s) + " " + (y - 8 * s) + " " + (x + 18 * s) + " " + y +
    '" fill="none" stroke="' + color + '" stroke-width="' + 2 * s + '" stroke-linecap="round"/>';
}

function waveLine(x, y, w, color, op) {
  return '<path d="M' + x + " " + y + " q" + w / 4 + " -5 " + w / 2 + " 0 t" + w / 2 + ' 0" fill="none" stroke="' + color + '" stroke-width="2.5" stroke-linecap="round" opacity="' + op + '"/>';
}

function boatHull(x, y, s, color) {
  return '<g fill="' + color + '">' +
    '<path d="M' + (x - 26 * s) + " " + y + " q" + 26 * s + " " + 13 * s + " " + 52 * s + ' 0 Z"/>' +
    '<rect x="' + (x - 4 * s) + '" y="' + (y - 12 * s) + '" width="' + 8 * s + '" height="' + 12 * s + '"/></g>';
}

function lanternGlow(x, y, s, glowUrl) {
  return '<circle cx="' + x + '" cy="' + y + '" r="' + 16 * s + '" fill="' + glowUrl + '"/>' +
    '<rect x="' + (x - 5 * s) + '" y="' + (y - 7 * s) + '" width="' + 10 * s + '" height="' + 14 * s + '" rx="' + 5 * s + '" fill="#fbbf24"/>' +
    '<rect x="' + (x - 2 * s) + '" y="' + (y + 7 * s) + '" width="' + 4 * s + '" height="' + 3 * s + '" fill="#f97316"/>';
}

const STAR_POS = [
  [24, 26], [58, 48], [92, 18], [128, 42], [166, 24], [206, 54],
  [246, 30], [288, 44], [330, 20], [368, 50], [110, 70], [352, 72]
];

function starField(n) {
  return STAR_POS.slice(0, n).map(function (p) {
    return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.6" fill="#fff" opacity="0.9"/>';
  }).join("");
}

function wrapSvg(label, defs, body) {
  return '<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '">' +
    "<defs>" + defs + "</defs>" + body + "</svg>";
}

const ART = {
  rapids: function (trip) {
    const sky = linGrad([[0, "#38bdf8"], [1, "#bae6fd"]]);
    const water = linGrad([[0, "#0ea5e9"], [1, "#0c4a6e"]]);
    const halo = radGrad("#fef9c3");
    let b = '<rect width="400" height="220" fill="' + sky.url + '"/>';
    b += sunDisc(58, 44, 15, "#fffbeb", halo.url);
    b += cloudPuff(290, 42, 1, "#fff", 0.9) + cloudPuff(120, 64, 0.7, "#fff", 0.8);
    b += '<path d="M0 112 Q50 88 104 108 T210 102 T310 112 T400 100 L400 130 L0 130 Z" fill="#166534"/>';
    b += '<rect y="126" width="400" height="94" fill="' + water.url + '"/>';
    b += waveLine(40, 150, 44, "#fff", 0.75) + waveLine(130, 166, 54, "#fff", 0.7) + waveLine(70, 186, 50, "#fff", 0.6);
    b += waveLine(250, 158, 60, "#fff", 0.75) + waveLine(300, 182, 50, "#fff", 0.6) + waveLine(180, 200, 64, "#fff", 0.5);
    b += '<ellipse cx="110" cy="178" rx="10" ry="6" fill="#334155"/><ellipse cx="310" cy="196" rx="12" ry="7" fill="#1e293b"/>';
    b += '<path d="M172 170 q28 14 56 0 l-8 10 q-20 8 -40 0 Z" fill="#7c2d12"/>';
    b += '<circle cx="190" cy="158" r="5" fill="#f97316"/><circle cx="212" cy="156" r="5" fill="#f97316"/>';
    b += '<path d="M184 160 L172 148 M218 158 L232 146" stroke="#7c2d12" stroke-width="3" stroke-linecap="round"/>';
    b += '<path d="M0 220 L0 148 Q34 128 70 150 Q52 186 30 220 Z" fill="#14532d"/>';
    b += '<path d="M400 220 L400 144 Q368 124 334 148 Q352 184 372 220 Z" fill="#14532d"/>';
    b += '<rect x="22" y="104" width="6" height="44" fill="#78350f"/>';
    b += '<ellipse cx="25" cy="96" rx="26" ry="16" fill="#166534"/><ellipse cx="45" cy="108" rx="18" ry="12" fill="#166534"/>';
    return wrapSvg(trip.name, sky.def + water.def + halo.def, b);
  },

  island: function (trip) {
    const sky = linGrad([[0, "#f59e0b"], [1, "#fde68a"]]);
    const water = linGrad([[0, "#0284c7"], [1, "#075985"]]);
    const halo = radGrad("#fde68a");
    let b = '<rect width="400" height="220" fill="' + sky.url + '"/>';
    b += sunDisc(150, 108, 16, "#fff7ed", halo.url);
    b += cloudPuff(300, 50, 0.8, "#fff7ed", 0.7) + cloudPuff(90, 64, 0.6, "#fff7ed", 0.6);
    b += '<rect y="140" width="400" height="80" fill="' + water.url + '"/>';
    b += '<rect x="142" y="140" width="16" height="70" fill="#fde68a" opacity="0.45"/>';
    b += waveLine(60, 158, 50, "#fde68a", 0.5) + waveLine(230, 172, 60, "#fde68a", 0.45) + waveLine(90, 196, 56, "#fde68a", 0.4);
    b += '<path d="M30 140 Q70 104 112 140 Z" fill="#134e4a"/>';
    b += '<path d="M255 140 Q310 84 375 140 Z" fill="#115e59"/>';
    b += '<path d="M310 96 q4 -20 -3 -34" stroke="#0f3f3f" stroke-width="4" fill="none"/>';
    b += '<g stroke="#0f3f3f" stroke-width="3.5" fill="none" stroke-linecap="round">' +
      '<path d="M308 62 q-14 -6 -26 -2"/><path d="M308 62 q-12 -10 -24 -12"/>' +
      '<path d="M308 62 q14 -6 26 -2"/><path d="M308 62 q12 -10 24 -12"/>' +
      '<path d="M308 62 q0 -12 4 -18"/></g>';
    b += boatHull(120, 152, 0.85, "#1e293b");
    b += birdArc(250, 60, 0.9, "#1e293b") + birdArc(285, 72, 0.7, "#1e293b");
    return wrapSvg(trip.name, sky.def + water.def + halo.def, b);
  },

  temple: function (trip) {
    const sky = linGrad([[0, "#fda4af"], [1, "#fed7aa"]]);
    const water = linGrad([[0, "#b45309"], [1, "#431407"]]);
    const halo = radGrad("#fecdd3");
    let b = '<rect width="400" height="220" fill="' + sky.url + '"/>';
    b += sunDisc(200, 112, 17, "#fff1d6", halo.url);
    b += birdArc(120, 60, 0.9, "#7c2d12") + birdArc(160, 48, 0.7, "#7c2d12") + birdArc(250, 64, 0.8, "#7c2d12");
    b += '<rect y="146" width="400" height="6" fill="#78350f"/>';
    b += '<g fill="#431407">' +
      '<rect x="176" y="118" width="48" height="30"/><rect x="184" y="98" width="32" height="22"/>' +
      '<path d="M200 58 L212 100 L188 100 Z"/><circle cx="200" cy="56" r="4"/>' +
      '<rect x="120" y="132" width="18" height="16"/><path d="M129 108 L138 134 L120 134 Z"/>' +
      '<rect x="262" y="132" width="18" height="16"/><path d="M271 108 L280 134 L262 134 Z"/></g>';
    b += '<rect y="152" width="400" height="68" fill="' + water.url + '"/>';
    b += '<rect x="192" y="152" width="16" height="60" fill="#fde68a" opacity="0.4"/>';
    b += '<rect x="188" y="152" width="24" height="44" fill="#92400e" opacity="0.45"/>';
    b += waveLine(60, 176, 50, "#fde68a", 0.4) + waveLine(300, 190, 56, "#fde68a", 0.35) + waveLine(120, 206, 48, "#fde68a", 0.3);
    return wrapSvg(trip.name, sky.def + water.def + halo.def, b);
  },

  peak: function (trip) {
    const sky = linGrad([[0, "#a78bfa"], [1, "#fbcfe8"]]);
    const halo = radGrad("#f5d0fe");
    let b = '<rect width="400" height="220" fill="' + sky.url + '"/>';
    b += sunDisc(300, 64, 14, "#fff7ed", halo.url);
    b += '<path d="M0 128 L54 92 L108 126 L166 84 L226 124 L288 96 L336 126 L400 104 L400 220 L0 220 Z" fill="#6d28d9"/>';
    b += '<path d="M0 134 Q50 124 104 134 T208 130 T312 136 L400 132 L400 220 L0 220 Z" fill="#fff" opacity="0.95"/>';
    b += '<ellipse cx="80" cy="142" rx="60" ry="10" fill="#fff" opacity="0.8"/>' +
      '<ellipse cx="240" cy="140" rx="70" ry="12" fill="#fff" opacity="0.8"/>' +
      '<ellipse cx="340" cy="146" rx="50" ry="9" fill="#fff" opacity="0.8"/>';
    b += '<path d="M40 220 L150 100 L205 152 L272 88 L380 220 Z" fill="#1e1b4b"/>';
    b += '<path d="M150 100 l-7 16 h14 Z M272 88 l-7 16 h14 Z M205 152 l-6 12 h12 Z" fill="#0d0b2a"/>';
    b += birdArc(320, 44, 0.8, "#fff");
    return wrapSvg(trip.name, sky.def + halo.def, b);
  },

  cliff: function (trip) {
    const sky = linGrad([[0, "#a7f3d0"], [1, "#fefce8"]]);
    const halo = radGrad("#d1fae5");
    let b = '<rect width="400" height="220" fill="' + sky.url + '"/>';
    b += sunDisc(60, 46, 12, "#fffbeb", halo.url);
    b += '<path d="M0 96 L44 62 L84 92 L136 56 L188 94 L240 64 L296 96 L348 58 L400 90 L400 220 L0 220 Z" fill="#166534"/>';
    b += '<ellipse cx="90" cy="104" rx="70" ry="12" fill="#fff" opacity="0.55"/>' +
      '<ellipse cx="280" cy="108" rx="80" ry="14" fill="#fff" opacity="0.55"/>';
    b += '<path d="M0 132 L64 98 L146 130 L226 100 L308 132 L400 106 L400 220 L0 220 Z" fill="#14532d"/>';
    b += '<rect x="216" y="104" width="12" height="56" fill="#fff" opacity="0.85"/>';
    b += '<ellipse cx="222" cy="164" rx="30" ry="8" fill="#38bdf8" opacity="0.6"/>';
    b += '<ellipse cx="222" cy="166" rx="16" ry="5" fill="#fff" opacity="0.7"/>';
    b += '<path d="M0 220 L0 176 Q30 156 64 178 Q96 200 60 220 Z" fill="#052e16"/>';
    b += '<path d="M400 220 L400 172 Q372 150 336 176 Q306 200 344 220 Z" fill="#052e16"/>';
    b += '<ellipse cx="30" cy="166" rx="34" ry="18" fill="#052e16"/><ellipse cx="356" cy="164" rx="38" ry="20" fill="#052e16"/>';
    b += birdArc(320, 52, 0.8, "#134e4a") + birdArc(280, 64, 0.6, "#134e4a");
    return wrapSvg(trip.name, sky.def + halo.def, b);
  },

  market: function (trip) {
    const sky = linGrad([[0, "#4c1d95"], [1, "#fb923c"]]);
    const water = linGrad([[0, "#312e81"], [1, "#1e1b4b"]]);
    const glow = radGrad("#fb923c");
    let b = '<rect width="400" height="220" fill="' + sky.url + '"/>';
    b += starField(5);
    b += '<circle cx="336" cy="38" r="11" fill="#fef3c7" opacity="0.95"/><circle cx="341" cy="34" r="10" fill="#4c1d95"/>';
    b += '<rect y="142" width="400" height="78" fill="' + water.url + '"/>';
    [46, 96, 196, 246, 326].forEach(function (x) {
      b += '<rect x="' + x + '" y="150" width="4" height="30" fill="#fb923c" opacity="0.5"/>';
    });
    b += '<g fill="#1e1b4b"><rect x="6" y="98" width="80" height="40"/><path d="M0 100 L46 72 L92 100 Z"/>' +
      '<rect x="16" y="138" width="5" height="14"/><rect x="46" y="138" width="5" height="14"/><rect x="76" y="138" width="5" height="14"/></g>';
    b += '<g fill="#fbbf24" opacity="0.9"><rect x="18" y="108" width="12" height="10"/><rect x="44" y="108" width="12" height="10"/><rect x="70" y="108" width="12" height="10"/></g>';
    b += '<g fill="#1e1b4b"><rect x="318" y="92" width="76" height="46"/><path d="M312 94 L356 64 L400 94 Z"/>' +
      '<rect x="326" y="138" width="5" height="14"/><rect x="356" y="138" width="5" height="14"/><rect x="386" y="138" width="5" height="14"/></g>';
    b += '<g fill="#fbbf24" opacity="0.9"><rect x="332" y="102" width="12" height="10"/><rect x="360" y="102" width="12" height="10"/><rect x="332" y="118" width="12" height="10"/><rect x="360" y="118" width="12" height="10"/></g>';
    b += boatHull(200, 162, 1, "#0f0d2e");
    b += lanternGlow(196, 146, 0.9, glow.url);
    b += [[268, 118], [292, 130], [258, 102], [310, 116]].map(function (p) {
      return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="#fde047" opacity="0.4"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.6" fill="#fde047"/>';
    }).join("");
    return wrapSvg(trip.name, sky.def + water.def + glow.def, b);
  },

  elephant: function (trip) {
    const sky = linGrad([[0, "#fcd34d"], [1, "#fffbeb"]]);
    const halo = radGrad("#fde68a");
    let b = '<rect width="400" height="220" fill="' + sky.url + '"/>';
    b += sunDisc(330, 54, 18, "#fff7ed", halo.url);
    b += birdArc(90, 60, 1, "#78350f") + birdArc(130, 72, 0.8, "#78350f");
    b += '<path d="M0 132 Q140 106 300 130 T400 120 L400 220 L0 220 Z" fill="#a3e635"/>';
    b += '<path d="M0 156 Q120 132 260 154 T400 148 L400 220 L0 220 Z" fill="#65a30d"/>';
    b += '<path d="M0 182 Q200 168 400 186 L400 220 L0 220 Z" fill="#4d7c0f"/>';
    b += '<g fill="#292524">' +
      '<ellipse cx="178" cy="150" rx="44" ry="24"/><circle cx="128" cy="142" r="17"/>' +
      '<ellipse cx="140" cy="136" rx="9" ry="13"/>' +
      '<rect x="146" y="160" width="10" height="24" rx="4"/><rect x="166" y="166" width="10" height="24" rx="4"/>' +
      '<rect x="192" y="166" width="10" height="24" rx="4"/><rect x="212" y="160" width="10" height="24" rx="4"/></g>';
    b += '<path d="M114 148 q-12 16 -2 30" stroke="#292524" stroke-width="9" fill="none" stroke-linecap="round"/>';
    b += '<path d="M220 140 q18 4 14 22" stroke="#292524" stroke-width="4" fill="none" stroke-linecap="round"/>';
    b += '<path d="M285 190 a30 30 0 0 1 60 0 Z" fill="#fef3c7"/>';
    b += '<path d="M307 190 Q315 162 323 190 Z" fill="#78350f"/>';
    b += '<path d="M293 190 a26 22 0 0 1 20 -20 M337 190 a26 22 0 0 0 -20 -20" stroke="#d97706" stroke-width="2" fill="none"/>';
    return wrapSvg(trip.name, sky.def + halo.def, b);
  },

  beach: function (trip) {
    const sky = linGrad([[0, "#38bdf8"], [1, "#e0f2fe"]]);
    const water = linGrad([[0, "#0ea5e9"], [1, "#0369a1"]]);
    const halo = radGrad("#bae6fd");
    let b = '<rect width="400" height="220" fill="' + sky.url + '"/>';
    b += sunDisc(330, 48, 16, "#fffbeb", halo.url);
    b += cloudPuff(120, 40, 0.9, "#fff", 0.9) + cloudPuff(260, 58, 0.7, "#fff", 0.8);
    b += '<rect y="120" width="400" height="52" fill="' + water.url + '"/>';
    b += waveLine(30, 132, 50, "#fff", 0.5) + waveLine(180, 140, 60, "#fff", 0.4) + waveLine(300, 130, 44, "#fff", 0.5);
    b += '<path d="M0 172 Q200 152 400 178 L400 220 L0 220 Z" fill="#fde68a"/>';
    b += '<path d="M56 176 q-6 -50 6 -84" stroke="#7c2d12" stroke-width="6" fill="none" stroke-linecap="round"/>';
    b += '<g stroke="#065f46" stroke-width="4" fill="none" stroke-linecap="round">' +
      '<path d="M62 92 q-20 -8 -34 -2"/><path d="M62 92 q-16 -14 -30 -18"/>' +
      '<path d="M62 92 q20 -8 34 -2"/><path d="M62 92 q16 -14 30 -18"/>' +
      '<path d="M62 92 q2 -14 8 -22"/></g>';
    b += '<path d="M330 168 L330 122" stroke="#7c2d12" stroke-width="4"/>';
    b += '<path d="M296 122 A34 34 0 0 1 364 122 Z" fill="#f43f5e"/>';
    b += '<path d="M330 122 L310 98 M330 122 L350 98" stroke="#fff" stroke-width="3"/>';
    return wrapSvg(trip.name, sky.def + water.def + halo.def, b);
  },

  lanterns: function (trip) {
    const sky = linGrad([[0, "#0f172a"], [1, "#312e81"]]);
    const halo = radGrad("#fef3c7", 0.5);
    const glow = radGrad("#fb923c");
    let b = '<rect width="400" height="220" fill="' + sky.url + '"/>';
    b += starField(12);
    b += sunDisc(320, 40, 13, "#fef3c7", halo.url);
    const spots = [[62, 84, 1], [108, 52, 0.8], [156, 92, 1.1], [206, 62, 0.9], [252, 102, 1], [298, 72, 0.85], [338, 122, 0.7], [130, 126, 0.6]];
    spots.forEach(function (p) {
      b += lanternGlow(p[0], p[1], p[2], glow.url);
    });
    b += '<rect y="196" width="400" height="24" fill="#0b1020"/>';
    b += '<g fill="#0b1020"><rect x="40" y="160" width="34" height="36"/><rect x="48" y="146" width="18" height="16"/>' +
      '<path d="M57 128 L66 148 L48 148 Z"/><rect x="300" y="168" width="30" height="28"/><rect x="307" y="156" width="16" height="14"/></g>';
    return wrapSvg(trip.name, sky.def + halo.def + glow.def, b);
  },

  cave: function (trip) {
    const sky = linGrad([[0, "#7dd3fc"], [1, "#bae6fd"]]);
    const water = linGrad([[0, "#0c4a6e"], [1, "#082f49"]]);
    let b = '<rect width="400" height="220" fill="' + sky.url + '"/>';
    b += '<rect y="158" width="400" height="62" fill="' + water.url + '"/>';
    b += '<path d="M185 30 L218 30 L290 158 L120 158 Z" fill="#fef3c7" opacity="0.16"/>';
    b += '<rect x="140" y="158" width="120" height="62" fill="#fef3c7" opacity="0.08"/>';
    b += boatHull(200, 172, 0.7, "#0f172a");
    b += '<circle cx="200" cy="160" r="4.5" fill="#0f172a"/>';
    b += '<path d="M0 0 H400 V220 H0 Z M90 30 Q200 8 310 30 Q332 122 310 190 Q200 216 90 190 Q68 122 90 30 Z" fill="#1c1917" fill-rule="evenodd"/>';
    [[110, 18], [160, 26], [215, 20], [270, 28], [320, 16]].forEach(function (p) {
      b += '<path d="M' + (p[0] - 6) + " 28 L" + (p[0] + 6) + " 28 L" + p[0] + " " + (28 + p[1]) + ' Z" fill="#1c1917"/>';
    });
    return wrapSvg(trip.name, sky.def + water.def, b);
  },

  roses: function (trip) {
    const sky = linGrad([[0, "#fbcfe8"], [1, "#fff1d6"]]);
    const halo = radGrad("#fecdd3");
    let b = '<rect width="400" height="220" fill="' + sky.url + '"/>';
    b += sunDisc(200, 58, 20, "#fff7ed", halo.url);
    b += '<rect y="116" width="400" height="10" fill="#bae6fd"/>';
    b += '<path d="M0 130 Q120 98 240 126 T400 118 L400 220 L0 220 Z" fill="#86efac"/>';
    b += '<path d="M0 152 Q100 120 220 150 T400 142 L400 220 L0 220 Z" fill="#4ade80"/>';
    b += '<path d="M0 178 Q140 150 300 174 T400 166 L400 220 L0 220 Z" fill="#16a34a"/>';
    b += '<path d="M0 186 Q120 162 260 182 T400 174 M0 198 Q140 174 300 192 T400 186" stroke="#15803d" stroke-width="2" fill="none" opacity="0.5"/>';
    const roseColors = ["#f43f5e", "#fb7185", "#ec4899"];
    const rosePos = [[30, 166], [52, 176], [75, 160], [98, 180], [120, 168], [146, 182], [170, 162], [196, 178], [222, 166], [248, 184], [272, 158], [298, 176], [322, 164], [348, 180], [372, 168], [60, 196], [180, 198], [300, 200], [240, 192], [110, 196]];
    rosePos.forEach(function (p, i) {
      b += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.4" fill="' + roseColors[i % 3] + '"/>';
    });
    return wrapSvg(trip.name, sky.def + halo.def, b);
  },

  mist: function (trip) {
    const sky = linGrad([[0, "#93c5fd"], [1, "#dbeafe"]]);
    const halo = radGrad("#e0f2fe");
    const glow = radGrad("#fbbf24");
    let b = '<rect width="400" height="220" fill="' + sky.url + '"/>';
    b += sunDisc(200, 80, 14, "#fffbeb", halo.url);
    b += '<path d="M0 116 L60 84 L120 112 L180 78 L240 108 L300 84 L360 112 L400 92 L400 220 L0 220 Z" fill="#94a3b8"/>';
    b += '<path d="M0 124 Q60 114 120 124 T240 120 T360 126 L400 122 L400 152 L0 152 Z" fill="#fff" opacity="0.9"/>';
    b += '<path d="M0 160 L70 126 L150 158 L230 124 L310 156 L400 130 L400 220 L0 220 Z" fill="#64748b"/>';
    b += '<path d="M0 164 Q80 154 160 164 T320 160 L400 164 L400 186 L0 186 Z" fill="#fff" opacity="0.95"/>';
    b += '<path d="M0 200 L90 172 L200 198 L310 170 L400 196 L400 220 L0 220 Z" fill="#334155"/>';
    b += '<circle cx="200" cy="190" r="16" fill="' + glow.url + '"/>';
    b += '<path d="M168 198 L200 150 L232 198 Z" fill="#f97316"/>';
    b += '<path d="M188 198 L200 158 L212 198 Z" fill="#431407"/>';
    b += '<path d="M237 204 L253 196 M237 196 L253 204" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>';
    b += '<circle cx="245" cy="197" r="9" fill="' + glow.url + '"/><circle cx="245" cy="197" r="3" fill="#fbbf24"/>';
    return wrapSvg(trip.name, sky.def + halo.def + glow.def, b);
  },

  plankton: function (trip) {
    const sky = linGrad([[0, "#0c1329"], [1, "#1e3a8a"]]);
    const water = linGrad([[0, "#0b3550"], [1, "#041c2c"]]);
    const halo = radGrad("#fef3c7", 0.5);
    const glow = radGrad("#67e8f9");
    let b = '<rect width="400" height="220" fill="' + sky.url + '"/>';
    b += starField(12);
    b += sunDisc(320, 40, 12, "#fef3c7", halo.url);
    b += '<rect y="134" width="400" height="86" fill="' + water.url + '"/>';
    b += '<path d="M0 220 L0 140 Q36 118 78 142 Q60 176 40 220 Z" fill="#04293d"/>';
    b += '<path d="M400 220 L400 138 Q366 116 328 140 Q348 174 372 220 Z" fill="#04293d"/>';
    b += '<path d="M150 178 q45 14 96 0 l-8 8 q-40 8 -80 0 Z" fill="#0f172a"/>';
    b += '<circle cx="190" cy="164" r="6" fill="#0f172a"/>';
    b += '<path d="M172 168 L214 156" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/>';
    b += '<circle cx="170" cy="168" r="3.5" fill="#67e8f9"/><circle cx="216" cy="156" r="3.5" fill="#67e8f9"/>';
    [[60, 168], [95, 184], [130, 172], [170, 196], [210, 176], [255, 190], [300, 172], [340, 186], [150, 206], [280, 206]].forEach(function (p) {
      b += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="' + glow.url + '"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.2" fill="#a5f3fc"/>';
    });
    return wrapSvg(trip.name, sky.def + water.def + halo.def + glow.def, b);
  },

  railway: function (trip) {
    const sky = linGrad([[0, "#fb923c"], [1, "#fef3c7"]]);
    const water = linGrad([[0, "#b45309"], [1, "#7c2d12"]]);
    const halo = radGrad("#fed7aa");
    const glow = radGrad("#fde68a");
    let b = '<rect width="400" height="220" fill="' + sky.url + '"/>';
    b += sunDisc(96, 92, 17, "#fff7ed", halo.url);
    b += birdArc(300, 60, 0.9, "#7c2d12") + birdArc(340, 72, 0.7, "#7c2d12");
    b += '<path d="M0 112 Q80 84 160 108 T330 100 T400 112 L400 152 L0 152 Z" fill="#9a3412" opacity="0.85"/>';
    b += '<rect y="152" width="400" height="68" fill="' + water.url + '"/>';
    b += '<rect x="88" y="152" width="16" height="62" fill="#fde68a" opacity="0.4"/>';
    b += waveLine(160, 168, 50, "#fde68a", 0.5) + waveLine(240, 186, 56, "#fde68a", 0.4) + waveLine(60, 192, 44, "#fde68a", 0.4);
    b += '<g fill="#431407">' +
      Array.from({ length: 18 }, function (_, i) {
        return '<rect x="' + (i * 22 + 4) + '" y="110" width="4" height="14"/>';
      }).join("") +
      '<rect x="0" y="118" width="400" height="6"/>' +
      '<rect x="60" y="124" width="10" height="28"/><rect x="170" y="124" width="10" height="28"/><rect x="280" y="124" width="10" height="28"/></g>';
    b += '<g fill="#431407"><rect x="46" y="94" width="36" height="24" rx="3"/><rect x="66" y="86" width="8" height="10"/>' +
      '<rect x="92" y="100" width="26" height="18" opacity="0.95"/><rect x="124" y="100" width="26" height="18" opacity="0.95"/><rect x="156" y="100" width="26" height="18" opacity="0.95"/></g>';
    b += '<circle cx="82" cy="106" r="14" fill="' + glow.url + '"/><circle cx="82" cy="106" r="5" fill="#fde68a"/>';
    b += '<circle cx="56" cy="120" r="5" fill="#1c0a06"/><circle cx="72" cy="120" r="5" fill="#1c0a06"/>';
    return wrapSvg(trip.name, sky.def + water.def + halo.def + glow.def, b);
  },

  town: function (trip) {
    const sky = linGrad([[0, "#7c3aed"], [1, "#fbbf24"]]);
    const glow = radGrad("#fb923c");
    let b = '<rect width="400" height="220" fill="' + sky.url + '"/>';
    b += starField(6);
    b += '<circle cx="338" cy="38" r="10" fill="#fef3c7" opacity="0.95"/><circle cx="343" cy="34" r="9" fill="#7c3aed"/>';
    b += '<g fill="#312e81">' +
      '<rect x="0" y="88" width="70" height="102"/><rect x="74" y="76" width="64" height="114"/>' +
      '<rect x="142" y="92" width="58" height="98"/><rect x="204" y="70" width="70" height="120"/>' +
      '<rect x="278" y="86" width="62" height="104"/><rect x="344" y="78" width="56" height="112"/></g>';
    b += '<g fill="#fbbf24" opacity="0.9">' +
      '<rect x="12" y="100" width="10" height="12"/><rect x="34" y="100" width="10" height="12"/><rect x="12" y="126" width="10" height="12"/><rect x="34" y="126" width="10" height="12"/>' +
      '<rect x="88" y="90" width="10" height="12"/><rect x="112" y="90" width="10" height="12"/><rect x="88" y="118" width="10" height="12"/><rect x="112" y="118" width="10" height="12"/>' +
      '<rect x="154" y="104" width="10" height="12"/><rect x="176" y="104" width="10" height="12"/><rect x="154" y="130" width="10" height="12"/><rect x="176" y="130" width="10" height="12"/>' +
      '<rect x="216" y="82" width="10" height="12"/><rect x="244" y="82" width="10" height="12"/><rect x="216" y="112" width="10" height="12"/><rect x="244" y="112" width="10" height="12"/>' +
      '<rect x="290" y="98" width="10" height="12"/><rect x="312" y="98" width="10" height="12"/><rect x="290" y="126" width="10" height="12"/><rect x="312" y="126" width="10" height="12"/>' +
      '<rect x="356" y="90" width="10" height="12"/><rect x="378" y="90" width="10" height="12"/><rect x="356" y="118" width="10" height="12"/><rect x="378" y="118" width="10" height="12"/></g>';
    b += '<path d="M0 66 Q200 84 400 62" stroke="#fde68a" stroke-width="2" fill="none" opacity="0.8"/>';
    [[60, 84], [120, 92], [200, 90], [280, 88], [340, 80]].forEach(function (p) {
      b += lanternGlow(p[0], p[1], 0.5, glow.url);
    });
    b += '<rect y="190" width="400" height="30" fill="#1e1b4b"/>';
    b += '<path d="M110 168 L110 134" stroke="#78350f" stroke-width="3"/>';
    b += '<path d="M78 134 A32 28 0 0 1 142 134 Z" fill="#ef4444"/>';
    b += '<path d="M110 134 L92 112 M110 134 L128 112" stroke="#fff" stroke-width="3"/>';
    b += '<rect x="84" y="168" width="52" height="16" fill="#4c1d95"/>';
    b += '<ellipse cx="100" cy="166" rx="10" ry="4" fill="#fbbf24"/>';
    b += '<path d="M96 160 q4 -8 0 -14 M104 158 q4 -8 0 -14" stroke="#e0e7ff" stroke-width="2" fill="none" opacity="0.8"/>';
    return wrapSvg(trip.name, sky.def + glow.def, b);
  }
};

const budgetInput = document.getElementById("budgetInput");
const searchBtn = document.getElementById("searchBtn");
const promoOnly = document.getElementById("promoOnly");
const quickBtns = document.querySelectorAll("#provinceView .quick-budgets button");
const globalBudgetInput = document.getElementById("globalBudgetInput");
const globalSearchBtn = document.getElementById("globalSearchBtn");
const globalResetBtn = document.getElementById("globalResetBtn");
const globalBtns = document.querySelectorAll("#homeView .quick-budgets button");
const globalBudgetPreview = document.getElementById("globalBudgetPreview");
const homeOriginInput = document.getElementById("homeOriginInput");
const originInput = document.getElementById("originInput");
const homeModeRow = document.getElementById("homeModeRow");
const provinceModeRow = document.getElementById("provinceModeRow");
const homeResultInfo = document.getElementById("homeResultInfo");
const homeTripList = document.getElementById("homeTripList");
const homeView = document.getElementById("homeView");
const createPlanBtn = document.getElementById("createPlanBtn");
const myPlansBtn = document.getElementById("myPlansBtn");
const plannerView = document.getElementById("plannerView");
const plannerBackBtn = document.getElementById("plannerBackBtn");
const plannerHeading = document.getElementById("plannerHeading");
const planTitleInput = document.getElementById("planTitleInput");
const planOwnerInput = document.getElementById("planOwnerInput");
const planBudgetInput = document.getElementById("planBudgetInput");
const planNotesInput = document.getElementById("planNotesInput");
const selectGrid = document.getElementById("selectGrid");
const draftTimeline = document.getElementById("draftTimeline");
const plannerHint = document.getElementById("plannerHint");
const savePlanBtn = document.getElementById("savePlanBtn");
const myPlansView = document.getElementById("myPlansView");
const myPlansBackBtn = document.getElementById("myPlansBackBtn");
const myPlansList = document.getElementById("myPlansList");
const guideView = document.getElementById("guideView");
const guideBackBtn = document.getElementById("guideBackBtn");
const guideEditBtn = document.getElementById("guideEditBtn");
const guidePrintBtn = document.getElementById("guidePrintBtn");
const guideContent = document.getElementById("guideContent");
const addPlanFromModalBtn = document.getElementById("addPlanFromModalBtn");
const provinceView = document.getElementById("provinceView");
const provinceGrid = document.getElementById("provinceGrid");
const backBtn = document.getElementById("backBtn");

const VIEW_SECTIONS = {};

function registerViews() {
  VIEW_SECTIONS.home = homeView;
  VIEW_SECTIONS.province = provinceView;
  VIEW_SECTIONS.plan = document.getElementById("planView");
  VIEW_SECTIONS.planner = plannerView;
  VIEW_SECTIONS.myPlans = myPlansView;
  VIEW_SECTIONS.guide = guideView;
}

function showView(key) {
  registerViews();
  Object.keys(VIEW_SECTIONS).forEach((name) => {
    VIEW_SECTIONS[name].hidden = name !== key;
  });
  window.scrollTo(0, 0);
}
const provinceHeader = document.getElementById("provinceHeader");
const packageTitle = document.getElementById("packageTitle");
const packageGrid = document.getElementById("packageGrid");
const tripList = document.getElementById("tripList");
const resultInfo = document.getElementById("resultInfo");

const provinces = [...new Set(TRIPS.map((trip) => trip.province))].sort(
  (a, b) => a.localeCompare(b, "th")
);

function formatPrice(price) {
  return price.toLocaleString("th-TH") + " ฿";
}

function getFinalPrice(trip) {
  if (!trip.promo) return trip.price;
  return Math.round((trip.price * (100 - trip.promo) / 100) / 10) * 10;
}

homeOriginInput.addEventListener("input", () => {
  originInput.value = homeOriginInput.value;
  syncGlobalUI();
  updateBudgetPreview();
  refreshVisibleTrips();
});

originInput.addEventListener("input", () => {
  homeOriginInput.value = originInput.value;
  syncGlobalUI();
  updateBudgetPreview();
  refreshVisibleTrips();
});

const TRAVEL_MODES = {
  bus: { name: "รถโดยสาร", rate: 1, min: 100 },
  train: { name: "รถไฟ", rate: 0.75, min: 100 },
  car: { name: "รถส่วนตัว", rate: 0.6, min: 100 },
  plane: { name: "เครื่องบิน", rate: 2, min: 800 }
};

let travelMode = "bus";

function setTravelMode(mode) {
  travelMode = mode;
  [homeModeRow, provinceModeRow].forEach((row) => {
    row.querySelectorAll("button").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    });
  });
  syncGlobalUI();
  updateBudgetPreview();
  refreshVisibleTrips();
}

[homeModeRow, provinceModeRow].forEach((row) => {
  row.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => setTravelMode(btn.dataset.mode));
  });
});

const DEFAULT_ORIGIN = "กรุงเทพฯ";
const HOTEL_PER_NIGHT = 500;
const FOOD_PER_DAY = 300;

const START_POINTS = [
  { name: "กรุงเทพฯ", aliases: ["กรุงเทพมหานคร", "กทม", "bangkok"], lat: 13.75, lng: 100.52 },
  { name: "ชลบุรี", aliases: ["พัทยา", "ศรีราชา"], lat: 13.36, lng: 100.98 },
  { name: "นครราชสีมา", aliases: ["โคราช"], lat: 14.97, lng: 102.1 },
  { name: "ขอนแก่น", lat: 16.44, lng: 102.83 },
  { name: "อุดรธานี", lat: 17.41, lng: 102.79 },
  { name: "อุบลราชธานี", lat: 15.24, lng: 104.85 },
  { name: "นครสวรรค์", lat: 15.69, lng: 100.12 },
  { name: "พิษณุโลก", lat: 16.83, lng: 100.26 },
  { name: "เชียงใหม่", lat: 18.79, lng: 98.98 },
  { name: "เชียงราย", lat: 19.91, lng: 99.83 },
  { name: "สุราษฎร์ธานี", lat: 9.14, lng: 99.33 },
  { name: "ภูเก็ต", lat: 7.89, lng: 98.39 },
  { name: "สงขลา", aliases: ["หาดใหญ่"], lat: 7.01, lng: 100.58 },
  { name: "ปัตตานี", lat: 6.87, lng: 101.32 },
  { name: "นครนายก", lat: 14.21, lng: 101.21 },
  { name: "พังงา", aliases: ["คุระบุรี"], lat: 8.45, lng: 98.52 },
  { name: "สุโขทัย", lat: 17.01, lng: 99.83 },
  { name: "เลย", lat: 17.48, lng: 101.35 },
  { name: "ชัยภูมิ", lat: 15.81, lng: 102.05 },
  { name: "สมุทรสงคราม", lat: 13.41, lng: 100.0 },
  { name: "ตราด", aliases: ["เกาะช้าง"], lat: 12.19, lng: 102.52 },
  { name: "กาญจนบุรี", lat: 14.35, lng: 99.53 },
  { name: "สกลนคร", lat: 17.16, lng: 104.33 },
  { name: "กระบี่", lat: 8.34, lng: 98.91 }
];

const DEST_POINTS = {
  "นครนายก": { lat: 14.21, lng: 101.21 },
  "พังงา": { lat: 8.45, lng: 98.52 },
  "สุโขทัย": { lat: 17.01, lng: 99.83 },
  "เลย": { lat: 17.48, lng: 101.35 },
  "ชัยภูมิ": { lat: 15.81, lng: 102.05 },
  "สมุทรสงคราม": { lat: 13.41, lng: 100.0 },
  "เชียงใหม่": { lat: 18.79, lng: 98.98 },
  "ตราด": { lat: 12.19, lng: 102.52 },
  "กาญจนบุรี": { lat: 14.35, lng: 99.53 },
  "สกลนคร": { lat: 17.16, lng: 104.33 },
  "กระบี่": { lat: 8.34, lng: 98.91 },
  "สงขลา – ปัตตานี": { lat: 7.01, lng: 100.58 }
};

function currentOrigin() {
  return (homeOriginInput.value || "").trim() || DEFAULT_ORIGIN;
}

function normalizePlace(text) {
  return String(text || "").trim().replace(/^จังหวัด/, "").replace(/\s+/g, "");
}

function findStartPoint(text) {
  const key = normalizePlace(text).toLowerCase();
  if (!key) return null;
  for (const point of START_POINTS) {
    const names = [point.name].concat(point.aliases || []);
    for (const name of names) {
      if (normalizePlace(name).toLowerCase() === key) return point;
    }
  }
  return null;
}

function originLabel() {
  const point = findStartPoint(currentOrigin());
  return point ? point.name : currentOrigin();
}

function originSuffix() {
  if (findStartPoint(currentOrigin())) return "";
  return " (ยังไม่รู้จัก '" + currentOrigin() + "' — ตอนนี้คิดค่าเดินทางจาก" + DEFAULT_ORIGIN + " ลองเลือกชื่อจากช่อง 'ตอนนี้คุณอยู่ที่ไหน')";
}

function distanceKm(from, to) {
  const midLat = ((from.lat + to.lat) / 2) * Math.PI / 180;
  const x = (to.lng - from.lng) * 111.32 * Math.cos(midLat);
  const y = (to.lat - from.lat) * 110.57;
  return Math.sqrt(x * x + y * y);
}

function estimateTravelCost(originName, province, mode) {
  const from = findStartPoint(originName);
  const to = DEST_POINTS[province];
  const conf = TRAVEL_MODES[mode] || TRAVEL_MODES.bus;
  if (!from || !to) return null;
  const roadKm = distanceKm(from, to) * 1.25;
  return Math.max(conf.min, Math.round((roadKm * 2 * conf.rate) / 10) * 10);
}

function tripNights(trip) {
  const match = String(trip.days).match(/(\d+)\s*คืน/);
  return match ? Number(match[1]) : 0;
}

function tripDayCount(trip) {
  const match = String(trip.days).match(/(\d+)\s*วัน/);
  return match ? Number(match[1]) : 1;
}

function getTotalCost(trip, originName, mode) {
  let travel = estimateTravelCost(originName, trip.province, mode);
  if (travel === null) travel = estimateTravelCost(DEFAULT_ORIGIN, trip.province, mode);
  if (travel === null) travel = 0;
  const hotel = tripNights(trip) * HOTEL_PER_NIGHT;
  const food = tripDayCount(trip) * FOOD_PER_DAY;
  return { total: getFinalPrice(trip) + travel + hotel + food, travel: travel, hotel: hotel, food: food };
}

function totalOf(trip) {
  return getTotalCost(trip, currentOrigin(), travelMode).total;
}

function refreshVisibleTrips() {
  if (!homeView.hidden) {
    const budget = Number(globalBudgetInput.value);
    if (globalBudgetInput.value !== "" && !isNaN(budget) && budget > 0) {
      searchHome(budget);
    } else {
      renderAllHomeTrips();
    }
    return;
  }
  if (!provinceView.hidden && currentProvince) {
    const budget = Number(budgetInput.value);
    if (budgetInput.value !== "" && !isNaN(budget) && budget > 0) {
      search(budget);
    } else {
      renderTrips(
        [...currentProvince.trips].sort((a, b) => totalOf(a) - totalOf(b)),
        "ทริปในจังหวัดนี้ทั้งหมด " + currentProvince.trips.length + " ที่ — เลือกงบแล้วกด 'ไปได้ที่ไหนบ้าง'"
      );
    }
  }
}

const tripVotes = {};
const cardByTripName = {};

function findVoteChip(tagRow) {
  for (const el of tagRow.children) {
    if (el.classList.contains("trip-rating")) return el;
  }
  return null;
}

function updateCardVoteChip(trip) {
  const entry = cardByTripName[trip.name];
  if (!entry) return;
  const myVote = getSiteRating(trip);
  let chip = findVoteChip(entry.tagRow);
  if (myVote) {
    if (!chip) {
      chip = document.createElement("span");
      chip.className = "trip-rating";
      entry.tagRow.appendChild(chip);
    }
    chip.textContent = "★ " + myVote.stars + "/5";
  } else if (chip) {
    chip.remove();
  }
}

function getSiteRating(trip) {
  return tripVotes[trip.name] || null;
}

function starString(stars) {
  return "★".repeat(stars) + "☆".repeat(5 - stars);
}

const PLATFORMS = [
  {
    name: "Google Maps",
    cls: "pf-google",
    url: (place) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(place)
  },
  {
    name: "TikTok",
    cls: "pf-tiktok",
    url: (place) => "https://www.tiktok.com/search?q=" + encodeURIComponent(place)
  },
  {
    name: "YouTube",
    cls: "pf-youtube",
    url: (place) => "https://www.youtube.com/results?search_query=" + encodeURIComponent(place + " รีวิว")
  },
  {
    name: "TripAdvisor",
    cls: "pf-tripadvisor",
    url: (place) => "https://www.tripadvisor.com/Search?q=" + encodeURIComponent(place)
  }
];

const PROVINCE_PHOTO = {
  "นครนายก": "Sarika_Waterfall_-_Khao_Yai_National_Park.jpg",
  "พังงา": "Ko_tasai_-_panoramio.jpg",
  "สุโขทัย": "Sukhothai_Historical_Park_Wat_Mahathat_01.jpg",
  "เลย": "First_light_of_2016_at_Phu_Kradueng_National_Park.jpg",
  "ชัยภูมิ": "Pa_Hin_Ngam_1.jpg",
  "สมุทรสงคราม": "Amphawa_Floating_Market_(I).jpg",
  "เชียงใหม่": "Mahout_Elephant_Nature_Park.JPG",
  "ตราด": "Koh_Chang_(White_Sand_Beach)_-_panoramio.jpg",
  "กาญจนบุรี": "Kanchanaburi,_Kwai_River_and_River_Kwai_bridge,_Thailand.jpg",
  "สกลนคร": "Red_rose_field_(Unsplash).jpg",
  "กระบี่": "Blue_Tears_in_the_Matsu_Islands.jpg",
  "สงขลา – ปัตตานี": "Songkhla_12.jpg"
};

const PROVINCES = provinces.map((name) => {
  const trips = TRIPS.filter((trip) => trip.province === name);
  const minPrice = Math.min(...trips.map((trip) => getFinalPrice(trip)));
  return { name, trips, minPrice, photo: PROVINCE_PHOTO[name], art: trips[0].art };
});

let currentProvince = null;

function buildTripCard(trip, index) {
  const card = document.createElement("article");
  card.className = "trip-card";

  const cover = document.createElement("div");
  cover.className = "trip-cover";
  cover.innerHTML = ART[trip.art](trip);

  if (trip.photo) {
    const img = document.createElement("img");
    img.className = "trip-photo";
    img.src = PHOTO_BASE + trip.photo + "?width=640";
    img.alt = trip.name;
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => img.remove());
    cover.appendChild(img);
  }

  if (trip.promo) {
    const badge = document.createElement("span");
    badge.className = "promo-badge";
    badge.textContent = "โปร ลด " + trip.promo + "%";
    cover.appendChild(badge);
  }

  const body = document.createElement("div");
  body.className = "trip-body";

  const tag = document.createElement("span");
  tag.className = "trip-tag";
  tag.textContent = trip.tag;

  const tagRow = document.createElement("div");
  tagRow.className = "tag-row";
  tagRow.appendChild(tag);

  const myVote = getSiteRating(trip);
  if (myVote) {
    const ratingChip = document.createElement("span");
    ratingChip.className = "trip-rating";
    ratingChip.textContent = "★ " + myVote.stars + "/5";
    tagRow.appendChild(ratingChip);
  }

  if (trip.season) {
    const seasonChip = document.createElement("span");
    seasonChip.className = "trip-season";
    seasonChip.textContent = "ไปช่วง " + trip.season;
    tagRow.appendChild(seasonChip);
  }

  const name = document.createElement("h3");
  name.textContent = trip.name;

  const province = document.createElement("p");
  province.className = "trip-province";
  province.textContent = "จังหวัด" + trip.province;

  const desc = document.createElement("p");
  desc.className = "trip-desc";
  desc.textContent = trip.desc;

  const meta = document.createElement("div");
  meta.className = "trip-meta";

  const days = document.createElement("span");
  days.className = "trip-days";
  days.textContent = trip.days;

  const price = document.createElement("span");
  price.className = "trip-price" + (trip.promo ? " sale" : "");
  price.textContent = formatPrice(getFinalPrice(trip));

  if (trip.promo) {
    const oldPrice = document.createElement("span");
    oldPrice.className = "price-old";
    oldPrice.textContent = formatPrice(trip.price);
    const priceGroup = document.createElement("span");
    priceGroup.className = "price-group";
    priceGroup.append(oldPrice, price);
    meta.append(days, priceGroup);
  } else {
    meta.append(days, price);
  }

  const totals = getTotalCost(trip, currentOrigin(), travelMode);
  const modeOptions = Object.keys(TRAVEL_MODES).map((key) => {
    const cost = estimateTravelCost(currentOrigin(), trip.province, key);
    return TRAVEL_MODES[key].name + " " + formatPrice(cost === null ? 0 : cost);
  }).join(" / ");
  const totalBox = document.createElement("div");
  totalBox.className = "trip-total";
  totalBox.title = "ค่าเดินทางไป-กลับแบบอื่น: " + modeOptions;
  const totalParts = document.createElement("p");
  totalParts.className = "trip-total-parts";
  totalParts.textContent =
    "กิจกรรม " + formatPrice(getFinalPrice(trip)) +
    " + เดินทาง(" + TRAVEL_MODES[travelMode].name + ") " + formatPrice(totals.travel) +
    " + ที่พัก " + formatPrice(totals.hotel) +
    " + ค่ากิน " + formatPrice(totals.food);
  const totalSum = document.createElement("p");
  totalSum.className = "trip-total-sum";
  totalSum.textContent = "รวมทั้งหมด " + formatPrice(totals.total) + " (จาก" + originLabel() + ")";
  totalBox.append(totalParts, totalSum);
  body.append(tagRow, name, province, desc, meta, totalBox);
  card.append(cover, body);
  cardByTripName[trip.name] = { card: card, tagRow: tagRow };
  card.style.transitionDelay = (index % 4) * 70 + "ms";
  card.setAttribute("role", "button");
  card.tabIndex = 0;
  card.setAttribute("aria-label", "ดูรายละเอียด " + trip.name);
  card.addEventListener("click", () => openModal(trip));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openModal(trip);
    }
  });
  cardObserver.observe(card);
  return card;
}

function renderTripResults(container, infoEl, trips, message, suggestion, suggestLabel) {
  infoEl.textContent = message;
  infoEl.className = "result-info " + (trips.length > 0 ? "ok-result" : "no-result");
  infoEl.classList.remove("flash");
  void infoEl.offsetWidth;
  infoEl.classList.add("flash");
  container.innerHTML = "";

  if (trips.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "ไม่พบทริปที่เข้างบนี้ ลองเพิ่มงบดูอีกนิดนะ";
    container.appendChild(empty);

    if (suggestion) {
      const box = document.createElement("div");
      box.className = "suggest-box";

      const place = document.createElement("p");
      place.className = "sug-place";
      place.textContent = (suggestLabel || "ที่ถูกที่สุดในจังหวัดนี้") + ": " + suggestion.tripName;

      const need = document.createElement("p");
      need.className = "sug-need";
      need.textContent = "ต้องมีงบอย่างน้อย " + formatPrice(suggestion.needed) + " ถึงจะไปได้";

      const btn = document.createElement("button");
      btn.className = "suggest-btn";
      btn.type = "button";
      btn.textContent = "ค้นด้วยงบ " + formatPrice(suggestion.needed);
      btn.addEventListener("click", () => suggestion.onUse(suggestion.needed));

      box.append(place, need, btn);
      container.appendChild(box);
    }
    return;
  }

  trips.forEach((trip, index) => {
    container.appendChild(buildTripCard(trip, index));
  });
}

function renderTrips(trips, message, suggestion) {
  renderTripResults(tripList, resultInfo, trips, message, suggestion);
}

function search(budget) {
  const pool = currentProvince.trips.filter((trip) => !promoOnly.checked || trip.promo);

  if (budget === null || isNaN(budget) || budget <= 0) {
    if (promoOnly.checked && pool.length > 0) {
      renderTrips(
        [...pool].sort((a, b) => totalOf(a) - totalOf(b)),
        "ทริปมีโปรในจังหวัดนี้ทั้งหมด " + pool.length + " ทริป — ใส่งบเพื่อค้นหาต่อได้เลย"
      );
    } else if (promoOnly.checked && pool.length === 0) {
      renderTrips([], "ไม่มีทริปที่มีโปรในจังหวัดนี้ — ลองยกเลิกตัวกรอง 'เฉพาะทริปมีโปร' แล้วค้นใหม่");
    } else {
      renderTrips([], "กรุณาใส่งบเป็นตัวเลขก่อนนะ");
    }
    return;
  }

  const matched = pool
    .filter((trip) => totalOf(trip) <= budget)
    .sort((a, b) => totalOf(b) - totalOf(a));

  const promoText = promoOnly.checked ? " (เฉพาะทริปมีโปร)" : "";

  if (matched.length === 0) {
    if (pool.length === 0) {
      renderTrips([], "ไม่มีทริปที่มีโปรในจังหวัดนี้ — ลองยกเลิกตัวกรอง 'เฉพาะทริปมีโปร' แล้วค้นใหม่");
      return;
    }

    const cheapest = [...pool].sort((a, b) => totalOf(a) - totalOf(b))[0];
    const needed = totalOf(cheapest);
    renderTrips(
      [],
      "งบ " + formatPrice(budget) + " ในจังหวัด" + currentProvince.name + " ยังไม่มีที่ไหนที่เข้างบนี้ (รวมค่า" + TRAVEL_MODES[travelMode].name + " ที่พัก ค่ากินแล้ว) — ต้องมีงบอย่างน้อย " + formatPrice(needed) + " ถึงจะไปได้" + promoText + originSuffix(),
      {
        tripName: cheapest.name,
        needed: needed,
        onUse: (n) => {
          budgetInput.value = String(n);
          syncBudgetUI();
          search(n);
          resultInfo.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    );
    return;
  }

  let message = "งบ " + formatPrice(budget) + " ในจังหวัด" + currentProvince.name + " ไปได้ " + matched.length + " ที่ (รวมค่า" + TRAVEL_MODES[travelMode].name + " ที่พัก ค่ากินแล้ว)" + promoText + originSuffix();
  if (matched.length < pool.length) {
    const maxNeeded = Math.max(...pool.map((trip) => totalOf(trip)));
    message += " — เพิ่มงบเป็น " + formatPrice(maxNeeded) + " ไปได้ครบทุกที่ในจังหวัดนี้";
  }
  renderTrips(matched, message);
}

searchBtn.addEventListener("click", () => {
  search(Number(budgetInput.value));
  resultInfo.scrollIntoView({ behavior: "smooth", block: "start" });
});

budgetInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    search(Number(budgetInput.value));
    resultInfo.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

budgetInput.addEventListener("input", syncBudgetUI);

promoOnly.addEventListener("change", () => {
  search(Number(budgetInput.value));
});

quickBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const wasActive = btn.classList.contains("active");
    budgetInput.value = wasActive ? "" : btn.dataset.budget;
    syncBudgetUI();
  });
});

function syncGlobalUI() {
  const value = globalBudgetInput.value;
  globalBtns.forEach((btn) => {
    btn.classList.toggle("active", value !== "" && btn.dataset.budget === value);
  });
  if (value === "" || isNaN(Number(value)) || Number(value) <= 0) {
    globalBudgetPreview.textContent = "กดปุ่มงบหรือพิมพ์เอง แล้วกด 'ไปได้ที่ไหนบ้าง' — คิดรวมค่า" + TRAVEL_MODES[travelMode].name + "จาก" + originLabel() + " ค่าที่พัก ค่ากินให้ทุกทริป";
  } else {
    globalBudgetPreview.textContent = "งบที่เลือก: " + formatPrice(Number(value)) + " — กดปุ่ม 'ไปได้ที่ไหนบ้าง' แล้วเราจะรวมค่า" + TRAVEL_MODES[travelMode].name + "จาก" + originLabel() + " ค่าที่พัก ค่ากินให้";
  }
}

function useGlobalBudget(needed) {
  globalBudgetInput.value = String(needed);
  syncGlobalUI();
  searchHome(needed);
  homeResultInfo.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderAllHomeTrips(message) {
  const sorted = [...TRIPS].sort((a, b) => totalOf(a) - totalOf(b));
  renderTripResults(
    homeTripList,
    homeResultInfo,
    sorted,
    message || "ทริปทั้งหมด " + TRIPS.length + " ที่ทั่วไทย เรียงจากราคารวมทุกค่าถูกสุดก่อน — ใส่งบแล้วกดปุ่ม 'ไปได้ที่ไหนบ้าง'",
    null
  );
}

function searchHome(budget) {
  if (budget === null || isNaN(budget) || budget <= 0) {
    renderAllHomeTrips("ยังไม่ได้ใส่งบ — กำลังแสดงทริปทั้งหมด " + TRIPS.length + " ที่ทั่วไทย ใส่งบแล้วกดปุ่มเพื่อดูว่าไปได้ที่ไหนบ้าง");
    return;
  }

  const matched = TRIPS
    .filter((trip) => totalOf(trip) <= budget)
    .sort((a, b) => totalOf(b) - totalOf(a));

  if (matched.length === 0) {
    const cheapest = [...TRIPS].sort((a, b) => totalOf(a) - totalOf(b))[0];
    const needed = totalOf(cheapest);
    renderTripResults(
      homeTripList,
      homeResultInfo,
      [],
      "งบ " + formatPrice(budget) + " ยังไม่มีที่ไหนในไทยที่เข้างบนี้ (รวมค่า" + TRAVEL_MODES[travelMode].name + " ที่พัก ค่ากินแล้ว) — ที่ถูกที่สุดคือ " + cheapest.name + " ต้องมีงบอย่างน้อย " + formatPrice(needed) + " ถึงจะไปได้" + originSuffix(),
      { tripName: cheapest.name, needed: needed, onUse: useGlobalBudget },
      "ที่ถูกที่สุดในไทยตอนนี้"
    );
    return;
  }

  const provincesHit = new Set(matched.map((trip) => trip.province)).size;
  let message = "มีงบ " + formatPrice(budget) + " ไปได้ " + matched.length + " ที่ ใน " + provincesHit + " จังหวัดทั่วไทย (รวมค่า" + TRAVEL_MODES[travelMode].name + "จาก" + originLabel() + " ค่าที่พัก ค่ากินแล้ว)" + originSuffix();
  if (matched.length < TRIPS.length) {
    const maxNeeded = Math.max(...TRIPS.map((trip) => totalOf(trip)));
    message += " — เพิ่มงบเป็น " + formatPrice(maxNeeded) + " ไปได้ครบทุกทริปทั้งหมด";
  }
  renderTripResults(homeTripList, homeResultInfo, matched, message, null);
}

function resetHomeView() {
  globalBudgetInput.value = "";
  syncGlobalUI();
  renderAllHomeTrips();
}

globalSearchBtn.addEventListener("click", () => {
  searchHome(Number(globalBudgetInput.value));
  homeResultInfo.scrollIntoView({ behavior: "smooth", block: "start" });
});

globalBudgetInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchHome(Number(globalBudgetInput.value));
    homeResultInfo.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

globalBudgetInput.addEventListener("input", syncGlobalUI);

globalBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const wasActive = btn.classList.contains("active");
    globalBudgetInput.value = wasActive ? "" : btn.dataset.budget;
    syncGlobalUI();
  });
});

globalResetBtn.addEventListener("click", resetHomeView);

const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      setTimeout(() => { entry.target.style.transitionDelay = ""; }, 900);
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

const BG_PHOTOS = [
  { file: "Morning_sea_of_mist_at_Si_Nan19.jpg" },
  { file: "YI_PENG_LANTERN_FESTIVAL_THAILAND.jpg" },
  { file: "Ko_tasai_-_panoramio.jpg" }
];

const BG_SPEEDS = { slow: "30s", normal: "18s", fast: "9s" };
const BG_DIRS = {
  left: ["-6%", "0%"],
  right: ["6%", "0%"],
  up: ["0%", "-6%"],
  down: ["0%", "6%"]
};

const bgPhoto = document.getElementById("bgPhoto");
const bgImg = document.getElementById("bgImg");
const motionPanel = document.getElementById("motionPanel");
const panelToggle = document.getElementById("panelToggle");

const bgSettings = { photo: 0, motion: "both", dir: "right", speed: "normal", parallax: true };

function applyBackground() {
  const target = PHOTO_BASE + BG_PHOTOS[bgSettings.photo].file + "?width=1920";
  if (bgImg.src !== target) {
    bgImg.classList.add("fading");
    bgImg.addEventListener("load", () => bgImg.classList.remove("fading"), { once: true });
    bgImg.src = target;
  }
  bgImg.classList.remove("kb-pan", "kb-zoom", "kb-both");
  if (bgSettings.motion !== "none") {
    bgImg.classList.add("kb-" + bgSettings.motion);
  }
  bgImg.style.setProperty("--kb-dur", BG_SPEEDS[bgSettings.speed]);
  bgImg.style.setProperty("--pan-x", BG_DIRS[bgSettings.dir][0]);
  bgImg.style.setProperty("--pan-y", BG_DIRS[bgSettings.dir][1]);
}

function applyParallax() {
  if (bgSettings.parallax) {
    const offset = Math.max(-160, Math.min(160, window.scrollY * -0.08));
    bgPhoto.style.transform = "translateY(" + offset + "px)";
  } else {
    bgPhoto.style.transform = "";
  }
}

window.addEventListener("scroll", applyParallax, { passive: true });

panelToggle.addEventListener("click", () => {
  const collapsed = motionPanel.classList.toggle("collapsed");
  panelToggle.textContent = collapsed ? "แสดง" : "ซ่อน";
});

motionPanel.addEventListener("click", (event) => {
  const btn = event.target.closest("button");
  if (!btn || btn === panelToggle || !btn.dataset.value) return;

  const group = btn.closest(".panel-options");
  const key = group.dataset.key;
  const value = btn.dataset.value;

  if (key === "photo") {
    bgSettings.photo = Number(value);
    applyBackground();
  } else if (key === "motion") {
    bgSettings.motion = value;
    applyBackground();
  } else if (key === "dir") {
    bgSettings.dir = value;
    applyBackground();
  } else if (key === "speed") {
    bgSettings.speed = value;
    applyBackground();
  } else if (key === "parallax") {
    bgSettings.parallax = value === "on";
    applyParallax();
  }

  group.querySelectorAll("button").forEach((b) => {
    b.classList.toggle("active", b === btn);
  });
});

applyBackground();
applyParallax();

const HERO_TILES = [
  { file: "Morning_sea_of_mist_at_Si_Nan19.jpg", big: true },
  { file: "YI_PENG_LANTERN_FESTIVAL_THAILAND.jpg" },
  { file: "Koh_Chang_(White_Sand_Beach)_-_panoramio.jpg" },
  { file: "Wat_Mahathat,_Sukhothai_Historical_Park.jpg" },
  { file: "Mahout_Elephant_Nature_Park.JPG" },
  { file: "Ko_tasai_-_panoramio.jpg" },
  { file: "Sarika_Waterfall_-_Khao_Yai_National_Park.jpg" },
  { file: "Kanchanaburi,_Kwai_River_and_River_Kwai_bridge,_Thailand.jpg" },
  { file: "Red_rose_field_(Unsplash).jpg" },
  { file: "First_light_of_2016_at_Phu_Kradueng_National_Park.jpg" },
  { file: "Amphawa_Floating_Market_8.jpg" },
  { file: "Panorama_of_Sunset_at_White_Sand_Beach,_Koh_Chang.jpg" },
  { file: "Bamboo_rafts_in_the_Tham_Lot_cave.JPG" }
];

const heroMosaic = document.getElementById("heroMosaic");

HERO_TILES.forEach((tile, index) => {
  const img = document.createElement("img");
  img.src = PHOTO_BASE + tile.file + "?width=" + (tile.big ? "960" : "640");
  img.alt = "";
  img.decoding = "async";
  img.style.animationDelay = index * 1.8 + "s";
  if (tile.big) img.classList.add("big");
  img.addEventListener("error", () => img.remove());
  heroMosaic.appendChild(img);
});

const GALLERY_ROWS = [
  {
    speed: 85,
    items: [
      { file: "Phu_Kradueng_National_Park_01.jpg", caption: "ทุ่งหญ้ายอดภูกระดึง" },
      { file: "Doi_Samer_Dao_-_Sri_Nan_National_Park.jpg", caption: "ทะเลหมอกดอยเสมอดาว" },
      { file: "Pang_Ung_(Pang_Oong)_-_Swan_with_fog.jpg", caption: "ปางอุ๋ง แม่ฮ่องสอน" },
      { file: "Hin_Ngam_forest.jpg", caption: "ทุ่งดอกกระเจียว ป่าหินงาม" },
      { file: "Flower's_blooming_in_Sai_Thong_National_Park.jpg", caption: "ดอกไม้บาน อุทยานไทรทอง" },
      { file: "Forest_entrance.jpg", caption: "ป่าบนภูกระดึง" },
      { file: "Tham_Lot_(cave),_Nam_Lod,_Thailand.jpg", caption: "ถ้ำธารลอด" },
      { file: "Tham_Lot_(cave),_Stalactites,_Thailand.jpg", caption: "หินงอกในถ้ำธารลอด" },
      { file: "West_coast_of_Koh_Chang,_Thailand.jpg", caption: "ชายฝั่งตะวันตกเกาะช้าง" },
      { file: "Half_moon_beach,_Koh_Chang.jpg", caption: "หาดฮาฟมูน เกาะช้าง" },
      { file: "Similan_island_beach_1_(15862530910).jpg", caption: "หาดขาวหมู่เกาะสิมิลัน" }
    ]
  },
  {
    speed: 75,
    items: [
      { file: "Amphawa_Floating_Market_(II).jpg", caption: "ตลาดน้ำอัมพวา" },
      { file: "Amphawa_Floating_Market_12.jpg", caption: "สะพานข้ามคลองอัมพวา" },
      { file: "Amphawaaa.jpg", caption: "หิ่งห้อยไฟยามค่ำอัมพวา" },
      { file: "Buddha_Statue_in_Wat_Mahathat_Sukhothai.jpg", caption: "แสงไฟวัดมหาธาตุ" },
      { file: "Sukhothai,_Wat_Mahathat,_Thailand.jpg", caption: "วัดมหาธาตุ สุโขทัย" },
      { file: "Wat_Chang_Lom_Sukhothai_Thailand.jpg", caption: "วัดช้างล้อม สุโขทัย" },
      { file: "Yi_peng_sky_lantern_festival_San_Sai_Thailand.jpg", caption: "โคมลอยยี่เป็ง" },
      { file: "Releasing_a_sky_lantern,_NYE,_Chiang_Mai_(11900798496).jpg", caption: "ปล่อยโคมลอย เชียงใหม่" },
      { file: "The_elephant_herd_of_Elephant_Nature_Park.jpg", caption: "ฝูงช้าง เชียงใหม่" },
      { file: "Asian_Elephant_Dust_Bathing.jpg", caption: "ช้างอาบฝุ่น" },
      { file: "Thailand_Burma_Railway_Bridge.jpg", caption: "สะพานถ้ำกระแซ" },
      { file: "Death_Railway-River_Kwai.JPG", caption: "รถไฟสายมรณะ" },
      { file: "Songkhla_11.jpg", caption: "บ้านเรือนเมืองเก่าสงขลา" },
      { file: "Songkhla_13.jpg", caption: "ภาพวาดฝาผนังสงขลา" }
    ]
  }
];

GALLERY_ROWS.forEach((row, rowIndex) => {
  const track = document.getElementById(rowIndex === 0 ? "galleryTrack1" : "galleryTrack2");
  track.style.animationDuration = row.speed + "s";

  function hideBroken(src) {
    track.querySelectorAll("img").forEach((other) => {
      if (other.src === src) other.parentElement.style.display = "none";
    });
  }

  [0, 1].forEach(() => {
    const copy = document.createElement("div");
    copy.className = "gallery-copy";
    row.items.forEach((item) => {
      const figure = document.createElement("figure");
      figure.className = "gallery-item";
      const img = document.createElement("img");
      img.src = PHOTO_BASE + encodeURIComponent(item.file) + "?width=640";
      img.alt = item.caption;
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", () => hideBroken(img.src));
      const caption = document.createElement("figcaption");
      caption.textContent = item.caption;
      figure.append(img, caption);
      copy.appendChild(figure);
    });
    track.appendChild(copy);
  });
});

const tripModal = document.getElementById("tripModal");
const modalClose = document.getElementById("modalClose");
const modalCover = document.getElementById("modalCover");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalSub = document.getElementById("modalSub");
const modalMeta = document.getElementById("modalMeta");
const modalDetail = document.getElementById("modalDetail");
const modalHighlights = document.getElementById("modalHighlights");
const modalPlaceName = document.getElementById("modalPlaceName");
const platformRow = document.getElementById("platformRow");
const voteBox = document.getElementById("voteBox");
const modalContact = document.getElementById("modalContact");
const modalComments = document.getElementById("modalComments");
const commentForm = document.getElementById("commentForm");
const commentName = document.getElementById("commentName");
const commentText = document.getElementById("commentText");
const commentHint = document.getElementById("commentHint");

const userComments = {};
let currentTrip = null;

function mapsSearchUrl(query) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
}

function mapsDirUrl(place) {
  return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(place);
}

function renderContact(trip) {
  modalContact.innerHTML = "";

  const seasonRow = document.createElement("div");
  seasonRow.className = "contact-row";
  const seasonLabel = document.createElement("span");
  seasonLabel.className = "contact-label";
  seasonLabel.textContent = "ช่วงที่ควรไป";
  const seasonText = document.createElement("span");
  seasonText.textContent = trip.season + " — " + trip.seasonNote;
  seasonRow.append(seasonLabel, seasonText);

  const transportRow = document.createElement("div");
  transportRow.className = "contact-row";
  const transportLabel = document.createElement("span");
  transportLabel.className = "contact-label";
  transportLabel.textContent = "ค่าเดินทาง";
  const transportText = document.createElement("span");
  transportText.textContent = trip.transport;
  const dirLink = document.createElement("a");
  dirLink.href = mapsDirUrl(trip.place);
  dirLink.target = "_blank";
  dirLink.rel = "noopener";
  dirLink.textContent = "ตรวจสอบเส้นทางจริงบน Google Maps";
  transportRow.append(transportLabel, transportText, dirLink);

  const callRow = document.createElement("div");
  callRow.className = "contact-row";
  const callLabel = document.createElement("span");
  callLabel.className = "contact-label";
  callLabel.textContent = "โทรสอบถาม";
  callRow.appendChild(callLabel);

  if (trip.contact && trip.contact.phone) {
    const tel = document.createElement("a");
    tel.className = "phone-num";
    tel.href = "tel:" + trip.contact.phone.replace(/[^0-9+]/g, "");
    tel.textContent = trip.contact.phone;
    const note = document.createElement("span");
    note.className = "contact-note";
    note.textContent = trip.contact.note;
    callRow.append(tel, note);
    if (trip.contact.source) {
      const src = document.createElement("span");
      src.className = "contact-src";
      src.textContent = "ที่มาเบอร์โทร: " + trip.contact.source;
      callRow.appendChild(src);
    }
  } else if (trip.contact && trip.contact.site) {
    const site = document.createElement("a");
    site.href = trip.contact.site;
    site.target = "_blank";
    site.rel = "noopener";
    site.textContent = "เว็บไซต์ทางการ (จอง / สอบถาม)";
    const note = document.createElement("span");
    note.className = "contact-note";
    note.textContent = trip.contact.note;
    callRow.append(site, note);
  } else {
    const callLink = document.createElement("a");
    callLink.href = mapsSearchUrl(trip.place);
    callLink.target = "_blank";
    callLink.rel = "noopener";
    callLink.textContent = "ดูเบอร์โทรจริงบน Google Maps";
    callRow.appendChild(callLink);
  }

  const stayRow = document.createElement("div");
  stayRow.className = "contact-row";
  const stayLabel = document.createElement("span");
  stayLabel.className = "contact-label";
  stayLabel.textContent = "ที่พัก";
  const stayLink = document.createElement("a");
  stayLink.href = mapsSearchUrl("ที่พัก ใกล้ " + trip.place);
  stayLink.target = "_blank";
  stayLink.rel = "noopener";
  stayLink.textContent = "ดูที่พักใกล้ " + trip.place + " พร้อมเบอร์โทรจริงบน Google Maps";
  stayRow.append(stayLabel, stayLink);

  modalContact.append(seasonRow, transportRow, callRow, stayRow);
}

function renderPlatformButtons(trip) {
  platformRow.innerHTML = "";
  PLATFORMS.forEach((platform) => {
    const link = document.createElement("a");
    link.className = "platform-btn " + platform.cls;
    link.href = platform.url(trip.place);
    link.target = "_blank";
    link.rel = "noopener";

    const dot = document.createElement("span");
    dot.className = "pf-dot";
    const label = document.createElement("span");
    label.textContent = platform.name + " · ดูรีวิวจริง";

    link.append(dot, label);
    platformRow.appendChild(link);
  });
}

function renderVoteBox(trip) {
  voteBox.innerHTML = "";
  const myVote = getSiteRating(trip);

  const starsRow = document.createElement("div");
  starsRow.className = "vote-stars";

  [1, 2, 3, 4, 5].forEach((star) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "vote-star" + (myVote && myVote.stars >= star ? " on" : "");
    btn.textContent = "★";
    btn.setAttribute("aria-label", "ให้ " + star + " ดาว");
    btn.addEventListener("click", () => {
      tripVotes[trip.name] = { stars: star };
      renderVoteBox(trip);
      updateCardVoteChip(trip);
    });
    starsRow.appendChild(btn);
  });

  const status = document.createElement("p");
  status.className = "vote-status";
  status.textContent = myVote
    ? "ขอบคุณ! คุณให้ " + myVote.stars + " ดาว — คะแนนจะถูกเก็บถาวรเมื่อต่อฐานข้อมูล"
    : "ยังไม่มีคะแนนจากผู้ใช้เว็บนี้ — เป็นคนแรกที่ให้คะแนนได้เลย";

  voteBox.append(starsRow, status);
}

function renderModalComments(trip) {
  modalComments.innerHTML = "";
  const mine = userComments[trip.name] || [];
  const seeds = trip.comments || [];
  const all = [...mine, ...seeds];

  if (all.length === 0) {
    const empty = document.createElement("p");
    empty.className = "comment-text";
    empty.textContent = "ยังไม่มีคอมเม็น เป็นคนแรกที่คอมเม็นได้เลย";
    modalComments.appendChild(empty);
    return;
  }

  all.forEach((comment) => {
    const item = document.createElement("div");
    item.className = "comment-item";

    const head = document.createElement("div");
    head.className = "comment-head";

    const nameEl = document.createElement("span");
    nameEl.className = "name";
    nameEl.textContent = comment.name;

    const dateEl = document.createElement("span");
    dateEl.className = "date";
    dateEl.textContent = comment.date;

    const textEl = document.createElement("p");
    textEl.className = "comment-text";
    textEl.textContent = comment.text;

    head.append(nameEl, dateEl);
    item.append(head, textEl);
    modalComments.appendChild(item);
  });
}

function openModal(trip) {
  currentTrip = trip;

  modalCover.innerHTML = ART[trip.art](trip);
  if (trip.photo) {
    const img = document.createElement("img");
    img.src = PHOTO_BASE + trip.photo + "?width=960";
    img.alt = trip.name;
    img.decoding = "async";
    img.addEventListener("error", () => img.remove());
    modalCover.appendChild(img);
  }
  if (trip.promo) {
    const badge = document.createElement("span");
    badge.className = "promo-badge";
    badge.textContent = "โปร ลด " + trip.promo + "%";
    modalCover.appendChild(badge);
  }

  modalTag.textContent = trip.tag;
  modalTitle.textContent = trip.name;
  modalSub.textContent = "จังหวัด" + trip.province + " · " + trip.days;

  modalMeta.innerHTML = "";
  const priceLabel = document.createElement("span");
  priceLabel.className = "meta-label";
  priceLabel.textContent = "ราคาต่อคน";
  modalMeta.appendChild(priceLabel);

  if (trip.promo) {
    const oldPrice = document.createElement("span");
    oldPrice.className = "price-old";
    oldPrice.textContent = formatPrice(trip.price);

    const newPrice = document.createElement("span");
    newPrice.className = "trip-price sale";
    newPrice.textContent = formatPrice(getFinalPrice(trip));

    const saveNote = document.createElement("span");
    saveNote.className = "save-note";
    saveNote.textContent = "ประหยัด " + formatPrice(trip.price - getFinalPrice(trip));

    modalMeta.append(oldPrice, newPrice, saveNote);
  } else {
    const price = document.createElement("span");
    price.className = "trip-price";
    price.textContent = formatPrice(trip.price);
    modalMeta.appendChild(price);
  }

  modalDetail.textContent = trip.detail;

  modalHighlights.innerHTML = "";
  trip.highlights.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    modalHighlights.appendChild(li);
  });

  modalDetail.textContent = trip.detail;

  modalHighlights.innerHTML = "";
  trip.highlights.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    modalHighlights.appendChild(li);
  });

  modalPlaceName.textContent = trip.place;
  renderContact(trip);
  renderPlatformButtons(trip);
  renderVoteBox(trip);
  renderModalComments(trip);

  commentName.value = "";
  commentText.value = "";
  commentHint.textContent = "";

  tripModal.classList.add("open");
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeModal() {
  tripModal.classList.remove("open");
  document.body.style.overflow = "";
  currentTrip = null;
}

modalClose.addEventListener("click", closeModal);

tripModal.addEventListener("click", (event) => {
  if (event.target === tripModal) closeModal();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && tripModal.classList.contains("open")) {
    closeModal();
  }
});

commentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = commentName.value.trim();
  const text = commentText.value.trim();

  if (!name || !text) {
    commentHint.textContent = "กรุณาใส่ชื่อและข้อความก่อนส่งนะ";
    return;
  }

  (userComments[currentTrip.name] ||= []).unshift({
    name: name,
    date: "เพิ่งคอมเม็น",
    text: text
  });

  commentName.value = "";
  commentText.value = "";
  commentHint.textContent = "ส่งคอมเม็นแล้ว (รีเฟรชหน้าเว็บคอมเม็นจะหาย เพราะยังไม่มีฐานข้อมูล)";
  renderModalComments(currentTrip);
});

function countDays(trip) {
  const days = parseInt(trip.days, 10);
  return isNaN(days) ? 1 : days;
}

function buildPackages(province) {
  const trips = [...province.trips].sort((a, b) => getFinalPrice(a) - getFinalPrice(b));
  const packages = [];

  if (trips.length === 1) {
    const trip = trips[0];
    packages.push({
      cls: "pkg-1",
      name: "แพ็คเกจประหยัด",
      price: getFinalPrice(trip),
      days: trip.days + " (ไม่รวมที่พัก)",
      trips: [trip],
      hotelNights: 0
    });
    packages.push({
      cls: "pkg-2",
      pop: true,
      name: "แพ็คเกจสบาย",
      price: getFinalPrice(trip) + 1200,
      days: trip.days + " + พัก 1 คืน",
      trips: [trip],
      hotelNights: 1
    });
    packages.push({
      cls: "pkg-3",
      name: "แพ็คเกจพรีเมียม",
      price: getFinalPrice(trip) + 2400,
      days: trip.days + " + พัก 2 คืน",
      trips: [trip],
      hotelNights: 2
    });
  } else {
    packages.push({
      cls: "pkg-1",
      name: "แพ็คเกจประหยัด",
      price: getFinalPrice(trips[0]),
      days: trips[0].days,
      trips: [trips[0]],
      hotelNights: 0
    });

    const pair = [trips[0], trips[1]];
    packages.push({
      cls: "pkg-2",
      pop: true,
      name: "แพ็คเกจคุ้มค่า",
      price: pair.reduce((sum, trip) => sum + getFinalPrice(trip), 0),
      days: "รวมประมาณ " + (countDays(pair[0]) + countDays(pair[1])) + " วัน",
      trips: pair,
      hotelNights: 1
    });

    if (trips.length > 2) {
      packages.push({
        cls: "pkg-3",
        name: "แพ็คเกจเต็มที่",
        price: trips.reduce((sum, trip) => sum + getFinalPrice(trip), 0),
        days: "รวมประมาณ " + trips.reduce((sum, trip) => sum + countDays(trip), 0) + " วัน",
        trips: trips,
        hotelNights: 2
      });
    } else {
      packages.push({
        cls: "pkg-3",
        name: "แพ็คเกจพรีเมียม",
        price: getFinalPrice(trips[1]) + 1200,
        days: trips[1].days + " + พัก 1 คืน",
        trips: [trips[1]],
        hotelNights: 1
      });
    }
  }

  packages.forEach((pkg) => {
    pkg.hasPromo = pkg.trips.some((trip) => trip.promo);
  });
  return packages;
}

function packagePlanItems(pkg) {
  const items = pkg.trips.map((trip, index) => ({
    chip: pkg.trips.length > 1 ? "วันที่ " + (index + 1) : "โปรแกรม",
    text: trip.name + " — " + trip.highlights[0]
  }));
  for (let i = 0; i < pkg.hotelNights; i += 1) {
    items.push({ chip: "ค้างคืน", text: "ที่พัก" + (pkg.hotelNights > 1 ? " " + pkg.hotelNights + " คืน" : " 1 คืน") + " + อาหาร (ประมาณการ)" });
  }
  return items;
}

function renderPackages(province) {
  packageGrid.innerHTML = "";
  buildPackages(province).forEach((pkg) => {
    const card = document.createElement("article");
    card.className = "package-card " + pkg.cls;
    card.setAttribute("role", "button");
    card.tabIndex = 0;
    card.setAttribute("aria-label", "เปิดแผนทริปของ" + pkg.name);

    const head = document.createElement("div");
    head.className = "package-head";

    const nameEl = document.createElement("h4");
    nameEl.textContent = pkg.name;

    const daysEl = document.createElement("div");
    daysEl.className = "pkg-days";
    daysEl.textContent = pkg.days;

    const priceEl = document.createElement("div");
    priceEl.className = "pkg-price";
    priceEl.textContent = formatPrice(pkg.price) + " / คน";

    head.append(nameEl, daysEl, priceEl);
    if (pkg.pop) {
      const pop = document.createElement("span");
      pop.className = "pop-badge";
      pop.textContent = "ยอดนิยม";
      head.appendChild(pop);
    }

    const body = document.createElement("div");
    body.className = "package-body";

    const planTitle = document.createElement("span");
    planTitle.className = "plan-title";
    planTitle.textContent = "แผนโปรแกรม (กดเพื่อดูแผนเต็ม)";
    body.appendChild(planTitle);

    packagePlanItems(pkg).forEach((item) => {
      const row = document.createElement("div");
      row.className = "plan-item";

      const chip = document.createElement("span");
      chip.className = "day-chip";
      chip.textContent = item.chip;

      const text = document.createElement("span");
      text.textContent = item.text;

      row.append(chip, text);
      body.appendChild(row);
    });

    if (pkg.hasPromo) {
      const save = document.createElement("span");
      save.className = "pkg-save";
      save.textContent = "ราคานี้รวมส่วนลดโปรแล้ว";
      body.appendChild(save);
    }

    card.append(head, body);
    card.addEventListener("click", () => openPlan(pkg));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openPlan(pkg);
      }
    });
    packageGrid.appendChild(card);
  });
}

function renderProvinceHeader(province) {
  provinceHeader.innerHTML = ART[province.art]({ name: province.name });
  if (province.photo) {
    const img = document.createElement("img");
    img.src = PHOTO_BASE + province.photo + "?width=960";
    img.alt = "จังหวัด" + province.name;
    img.decoding = "async";
    img.addEventListener("error", () => img.remove());
    provinceHeader.appendChild(img);
  }

  const info = document.createElement("div");
  info.className = "ph-info";

  const title = document.createElement("h2");
  title.textContent = province.name;

  const sub = document.createElement("p");
  sub.className = "ph-sub";
  sub.textContent = province.trips.length + " ทริปให้เลือก · เริ่มต้น " + formatPrice(province.minPrice) + " · กดการ์ดทริปด้านล่างเพื่อดูรีวิวและคอมเม็น";

  info.append(title, sub);
  provinceHeader.appendChild(info);
}

function renderProvinceGrid() {
  provinceGrid.innerHTML = "";
  PROVINCES.forEach((province) => {
    const card = document.createElement("article");
    card.className = "province-card";
    card.setAttribute("role", "button");
    card.tabIndex = 0;
    card.setAttribute("aria-label", "เข้าดูทริปของจังหวัด" + province.name);

    card.innerHTML = ART[province.art]({ name: province.name });
    if (province.photo) {
      const img = document.createElement("img");
      img.src = PHOTO_BASE + province.photo + "?width=640";
      img.alt = "จังหวัด" + province.name;
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", () => img.remove());
      card.appendChild(img);
    }

    const info = document.createElement("div");
    info.className = "province-info";

    const name = document.createElement("h3");
    name.textContent = province.name;

    const stats = document.createElement("p");
    stats.className = "province-stats";
    stats.textContent = province.trips.length + " ทริป · เริ่มต้น " + formatPrice(province.minPrice);

    info.append(name, stats);
    card.appendChild(info);

    card.addEventListener("click", () => openProvince(province));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProvince(province);
      }
    });

    provinceGrid.appendChild(card);
  });
}

const budgetPreview = document.getElementById("budgetPreview");
const resetBtn = document.getElementById("resetBtn");

function updateBudgetPreview() {
  const value = Number(budgetInput.value);
  if (budgetInput.value === "" || isNaN(value) || value <= 0) {
    budgetPreview.textContent = "ยังไม่ได้เลือกงบ — กดปุ่มงบด้านบน หรือพิมพ์งบเอง แล้วกดปุ่ม 'ไปได้ที่ไหนบ้าง' (คิดรวมค่า" + TRAVEL_MODES[travelMode].name + "จาก" + originLabel() + " ค่าที่พัก ค่ากิน)";
  } else {
    budgetPreview.textContent = "งบที่เลือก: " + formatPrice(value) + " — กดปุ่ม 'ไปได้ที่ไหนบ้าง' แล้วเราจะรวมค่า" + TRAVEL_MODES[travelMode].name + "จาก" + originLabel() + " ค่าที่พัก ค่ากินให้";
  }
}

function syncBudgetUI() {
  const value = budgetInput.value;
  quickBtns.forEach((btn) => {
    btn.classList.toggle("active", value !== "" && btn.dataset.budget === value);
  });
  updateBudgetPreview();
}

resetBtn.addEventListener("click", () => {
  budgetInput.value = "";
  promoOnly.checked = false;
  quickBtns.forEach((btn) => btn.classList.remove("active"));
  updateBudgetPreview();
  renderTrips(
    [...currentProvince.trips].sort((a, b) => totalOf(a) - totalOf(b)),
    "ทริปในจังหวัดนี้ทั้งหมด " + currentProvince.trips.length + " ที่ — เลือกงบแล้วกด 'ไปได้ที่ไหนบ้าง'"
  );
  resultInfo.scrollIntoView({ behavior: "smooth", block: "start" });
});

function openProvince(province) {
  currentProvince = province;
  showView("province");
  budgetInput.value = "";
  promoOnly.checked = false;
  quickBtns.forEach((btn) => btn.classList.remove("active"));
  updateBudgetPreview();

  renderProvinceHeader(province);
  packageTitle.textContent = "แพ็คเกจแนะนำ: จังหวัด" + province.name;
  renderPackages(province);
  renderTrips(
    [...province.trips].sort((a, b) => totalOf(a) - totalOf(b)),
    "ทริปในจังหวัดนี้ทั้งหมด " + province.trips.length + " ที่ — เลือกงบแล้วกดปุ่ม 'ไปได้ที่ไหนบ้าง'"
  );
}

function showHome() {
  currentProvince = null;
  showView("home");
  renderAllHomeTrips();
  renderProvinceGrid();
}

backBtn.addEventListener("click", showHome);

const planView = document.getElementById("planView");
const planBackBtn = document.getElementById("planBackBtn");
const planHeader = document.getElementById("planHeader");
const itineraryBox = document.getElementById("itineraryBox");
const guideTitle = document.getElementById("guideTitle");
const guideGrid = document.getElementById("guideGrid");
const expenseSummary = document.getElementById("expenseSummary");
const expenseBar = document.getElementById("expenseBar");
const expenseForm = document.getElementById("expenseForm");
const expDesc = document.getElementById("expDesc");
const expAmount = document.getElementById("expAmount");
const expCat = document.getElementById("expCat");
const expenseHint = document.getElementById("expenseHint");
const expenseList = document.getElementById("expenseList");

const GUIDES = [
  {
    name: "พี่บอย ชูใจ",
    provinces: ["นครนายก", "สมุทรสงคราม"],
    years: 8,
    languages: "ไทย, อังกฤษ",
    rate: 1200,
    role: "ไกด์ทริปธรรมชาติและผจญภัย",
    reviews: [
      { name: "เก้", stars: 5, date: "3 มิ.ย. 2026", text: "พี่บอยดูแลทุกคนทั่วถึง เผื่อของกินเสริมระหว่างทางให้ด้วย ฟิน" },
      { name: "ปอนด์", stars: 4, date: "19 ก.ค. 2026", text: "ใจเย็นมาก คนน้ำเข้าตาก็ไม่ต้องกลัว พี่คอยอยู่ใกล้ตลอด" }
    ]
  },
  {
    name: "พี่แอน สุขเกษม",
    provinces: ["สมุทรสงคราม", "นครนายก"],
    years: 3,
    languages: "ไทย",
    rate: 900,
    role: "ไกด์ตลาดน้ำและชุมชนริมคลอง",
    reviews: []
  },
  {
    name: "พี่ต้อม ใจดี",
    provinces: ["กาญจนบุรี"],
    years: 11,
    languages: "ไทย, อังกฤษ, ญี่ปุ่น",
    rate: 1500,
    role: "ไกด์ประวัติศาสตร์สายมรณะ",
    reviews: [
      { name: "หนึ่ง", stars: 5, date: "12 ม.ค. 2026", text: "เล่าประวัติศาสตร์เพราะมาก ฟังแล้วขนลุกทั้งขบวนรถไฟ" },
      { name: "มะยม", stars: 5, date: "2 ก.พ. 2026", text: "ภาษาญี่ปุ่นคล่องจริง รีวิวจากเพื่อนต่างชาติชมสุด ๆ" },
      { name: "ตังค์", stars: 4, date: "18 ก.พ. 2026", text: "พาไปร้านอาหารริมน้ำที่คนท้องถิ่นกิน อร่อยเกิน" }
    ]
  },
  {
    name: "พี่เอก บุญมา",
    provinces: ["กาญจนบุรี"],
    years: 5,
    languages: "ไทย",
    rate: 1000,
    role: "ไกด์ถ้ำและป่า",
    reviews: []
  },
  {
    name: "พี่ต๋อง คำหอม",
    provinces: ["เชียงใหม่"],
    years: 14,
    languages: "ไทย, อังกฤษ",
    rate: 1800,
    role: "ไกด์อาวุโสเส้นทางล้านนา",
    reviews: [
      { name: "นัท", stars: 5, date: "14 พ.ย. 2025", text: "พี่ต๋องพายืนจุดโคมสวยที่สุด ก่อนคนแน่น ถือว่าโปร" },
      { name: "มิ้นท์", stars: 5, date: "28 มี.ค. 2026", text: "เล่าเรื่องช้างได้ละเอียดมาก ลูกช้างยังเข้ามาหาพี่เลย" },
      { name: "บอส", stars: 5, date: "9 เม.ย. 2026", text: "ดูแลเหมือนญาติ จองร้านอาหารเก่ง ไม่ต้องรอคิวเลย" }
    ]
  },
  {
    name: "พี่มะลิ วงศ์สุวรรณ",
    provinces: ["เชียงใหม่"],
    years: 2,
    languages: "ไทย, จีน",
    rate: 1100,
    role: "ไกด์หน้าใหม่สายคัลเจอร์",
    reviews: [
      { name: "แพร", stars: 5, date: "21 ธ.ค. 2025", text: "พี่มะลิใจดี ช่วยต่อราคาของฝากให้ได้เยอะมาก" }
    ]
  },
  {
    name: "พี่เสี่ยว ทองใบ",
    provinces: ["เลย", "ชัยภูมิ"],
    years: 12,
    languages: "ไทย, อังกฤษ",
    rate: 1400,
    role: "ไกด์ภูเขาอีสาน",
    reviews: [
      { name: "ปอย", stars: 5, date: "5 ม.ค. 2026", text: "พี่เสี่ยวเดินนำทางเก่งสุด มีตาแมวเห็นทางกลางคืน" },
      { name: "อีฟ", stars: 4, date: "30 ม.ค. 2026", text: "อารมณ์ดีตลอดทริป แม้เราจะเดินช้าสุดในกลุ่ม" }
    ]
  },
  {
    name: "พี่หนู มีลาย",
    provinces: ["ชัยภูมิ", "เลย"],
    years: 1,
    languages: "ไทย",
    rate: 800,
    role: "ไกด์ฝึกหัดสายป่าหินงาม",
    reviews: []
  },
  {
    name: "พี่ญาดา เพชรรัตน์",
    provinces: ["สกลนคร"],
    years: 7,
    languages: "ไทย",
    rate: 1000,
    role: "ไกด์ไร่กุหลาบและหนองหาร",
    reviews: [
      { name: "ปิ่น", stars: 4, date: "4 พ.ย. 2025", text: "รู้จักเจ้าของไร่ทุกราย ได้ภาพสวยและกุหลาบถูก" }
    ]
  },
  {
    name: "พี่กุหลาบ บ้านสวน",
    provinces: ["สกลนคร"],
    years: 4,
    languages: "ไทย",
    rate: 900,
    role: "ไกด์ชุมชนท่องเที่ยวโคกกลาง",
    reviews: []
  },
  {
    name: "พี่โอป บุญโสภา",
    provinces: ["สุโขทัย"],
    years: 9,
    languages: "ไทย, อังกฤษ, ฝรั่งเศส",
    rate: 1300,
    role: "ไกด์ประวัติศาสตร์มรดกโลก",
    reviews: [
      { name: "ปั๊ป", stars: 5, date: "26 ธ.ค. 2025", text: "พี่โอปเล่าเรื่องพ่อขุนเก่งมาก เหมือนฟังนิทานก่อนนอน" },
      { name: "หนึ่ง", stars: 5, date: "11 ม.ค. 2026", text: "ถ่ายรูปเป็นสุด ๆ บอกมุมไหนสวยเราก็ได้ภาพสวยจริง" }
    ]
  },
  {
    name: "พี่แพร ศรีสุโข",
    provinces: ["สุโขทัย"],
    years: 2,
    languages: "ไทย",
    rate: 900,
    role: "ไกด์จักรยานชมเมืองเก่า",
    reviews: []
  },
  {
    name: "กัปตันเอก สมุทรแก้ว",
    provinces: ["พังงา", "กระบี่"],
    years: 10,
    languages: "ไทย, อังกฤษ",
    rate: 1600,
    role: "ไกด์เรือและดำน้ำอันดามัน",
    reviews: [
      { name: "เก้", stars: 5, date: "29 มี.ค. 2026", text: "กัปตันหาจุดแพลงก์ตอนหนาแน่นสุดให้เรา เหมือนนักบินหาดาว" },
      { name: "บอส", stars: 4, date: "12 เม.ย. 2026", text: "โดดเรือเร็วสุด ๆ แต่ปลอดภัยมาก มีเสื้อชูชีพครบ" },
      { name: "ฟ้า", stars: 5, date: "25 เม.ย. 2026", text: "รู้จักสัตว์ทะเลทุกตัว เห็นเต่าก็เรียกชื่อได้เลย" }
    ]
  },
  {
    name: "พี่ยิ้ม อรุณรุ่ง",
    provinces: ["กระบี่", "พังงา"],
    years: 4,
    languages: "ไทย",
    rate: 1000,
    role: "ไกด์คายัคยามพลบค่ำ",
    reviews: []
  },
  {
    name: "พี่สุมาลี ใจหาด",
    provinces: ["ตราด"],
    years: 8,
    languages: "ไทย, อังกฤษ",
    rate: 1200,
    role: "ไกด์เกาะช้างและทะเลตะวันออก",
    reviews: [
      { name: "หนึ่ง", stars: 5, date: "6 ก.พ. 2026", text: "พี่สุมาลีรู้จักหาดลับ ๆ เยอะมาก น้ำใสกว่าหาดหลัก" },
      { name: "อีฟ", stars: 4, date: "17 ก.พ. 2026", text: "แนะนำร้านอาหารทะเลเด็ดทุกมื้อ ไม่มีผิดเลย" }
    ]
  },
  {
    name: "พี่ตานี บึกบุญ",
    provinces: ["ตราด"],
    years: 1,
    languages: "ไทย",
    rate: 800,
    role: "ไกด์หน้าใหม่ประจำเกาะ",
    reviews: []
  },
  {
    name: "ครูญา มะยอ",
    provinces: ["สงขลา – ปัตตานี"],
    years: 15,
    languages: "ไทย, มลายู, อังกฤษ",
    rate: 1400,
    role: "ไกด์อาหารและวัฒนธรรมปักษ์ใต้",
    reviews: [
      { name: "แบม", stars: 5, date: "23 ก.พ. 2026", text: "ครูญาพากินร้านเด็ดจริง ๆ ไก่ทอดร้านนั้นยังคิดถึงอยู่" },
      { name: "จูน", stars: 5, date: "8 มี.ค. 2026", text: "เล่าเรื่องบ้านช่างหมอกเพราะมาก อยากฟังต่ออีก" },
      { name: "ฟ้า", stars: 4, date: "19 มี.ค. 2026", text: "ความรู้เรื่องอาหารปักษ์ใต้ลึกมาก ถามอะไรก็ตอบได้" }
    ]
  },
  {
    name: "พี่อนัน ลือชัย",
    provinces: ["สงขลา – ปัตตานี"],
    years: 3,
    languages: "ไทย, มลายู",
    rate: 1000,
    role: "ไกด์เมืองเก่าสงขลา",
    reviews: []
  }
];

const GUIDE_COLORS = ["#0e7490", "#b45309", "#7c3aed", "#be185d", "#15803d", "#c2410c"];

function guideInitial(name) {
  const match = name.match(/^(?:พี่|ครู|กัปตัน)(.)/);
  return match ? match[1] : name.charAt(0);
}

function guideAverage(guide) {
  if (guide.reviews.length === 0) return 0;
  return guide.reviews.reduce((sum, review) => sum + review.stars, 0) / guide.reviews.length;
}

function tripDays(trip, startDay) {
  const hl = trip.highlights;

  if (countDays(trip) <= 1) {
    return [
      {
        title: "วันที่ " + startDay + " · " + trip.name,
        items: [
          { time: "07:30", text: "อาหารเช้า และนัดรวมกับไกด์ประจำทริป" },
          { time: "08:30", text: "ออกเดินทางเข้าสู่จุดท่องเที่ยว" },
          { time: "09:30", text: hl[0] },
          { time: "12:00", text: "อาหารกลางวัน (มีเวลาพัก)" },
          { time: "13:30", text: hl[1] },
          { time: "16:00", text: hl[2] || "ถ่ายรูปช่วงแสงสวยก่อนเลิกกิจกรรม" },
          { time: "18:30", text: "อาหารเย็น + บันทึกค่าใช้จ่ายของวันในสมุดค่าใช้จ่าย" }
        ]
      }
    ];
  }

  return [
    {
      title: "วันที่ " + startDay + " · " + trip.name + " (เข้าสู่พื้นที่)",
      items: [
        { time: "06:30", text: "อาหารเช้า + เตรียมสัมภาระ" },
        { time: "08:00", text: "เริ่มกิจกรรมหลักของวัน" },
        { time: "10:30", text: hl[0] },
        { time: "12:30", text: "อาหารกลางวันกลางธรรมชาติ" },
        { time: "14:00", text: hl[1] },
        { time: "17:30", text: "เข้าที่พัก / ตั้งแคมป์ยามค่ำ" },
        { time: "20:00", text: hl[3] || "ดูดาวเต็มฟ้าและพักผ่อน" }
      ]
    },
    {
      title: "วันที่ " + (startDay + 1) + " · แสงแรกยามเช้า",
      items: [
        { time: "05:00", text: "ตื่นเช้ารอแสงแรก (กาแฟร้อนหนึ่งแก้ว)" },
        { time: "06:15", text: hl[2] || "ชมบรรยากาศยามเช้า" },
        { time: "08:00", text: "อาหารเช้าบนเส้นทาง" },
        { time: "10:00", text: "กิจกรรมท้ายทริป + ถ่ายรูปหมู่" },
        { time: "12:00", text: "อาหารกลางวันก่อนเดินทางกลับ" },
        { time: "15:00", text: "เดินทางกลับโดยสวัสดิภาพ" }
      ]
    }
  ];
}

function buildPlanDays(trips) {
  const days = [];
  let dayNum = 1;
  trips.forEach((trip) => {
    const tripDayList = tripDays(trip, dayNum);
    days.push(...tripDayList);
    dayNum += tripDayList.length;
  });
  return days;
}

function buildItinerary(pkg) {
  const days = buildPlanDays(pkg.trips);

  for (let i = 0; i < pkg.hotelNights; i += 1) {
    days.push({
      title: "วันพักผ่อนที่ " + (i + 1) + " · ชิลล์ ๆ รอบที่พัก",
      items: [
        { time: "08:00", text: "อาหารเช้าช้า ๆ ริมวิว" },
        { time: "10:00", text: "เดินเล่นถ่ายรูปรอบที่พัก" },
        { time: "13:00", text: "อาหารกลางวัน + กาแฟท้องถิ่น" },
        { time: "16:00", text: "เลือกซื้อของฝากก่อนกลับ" },
        { time: "18:00", text: "อาหารเย็นส่งท้ายทริป" }
      ]
    });
  }

  return days;
}

function renderPlanHeader(pkg) {
  planHeader.innerHTML = "";

  const kicker = document.createElement("p");
  kicker.className = "plan-kicker";
  kicker.textContent = "แผนทริปของคุณ · จังหวัด" + currentProvince.name;

  const title = document.createElement("h2");
  title.textContent = pkg.name + " — " + pkg.trips.map((trip) => trip.name).join(" + ");

  const sub = document.createElement("p");
  sub.className = "plan-sub";
  sub.textContent = pkg.days + (pkg.hotelNights > 0 ? " · รวมที่พัก " + pkg.hotelNights + " คืน" : " · ไม่รวมที่พัก");

  const priceRow = document.createElement("div");
  priceRow.className = "plan-price-row";

  const price = document.createElement("span");
  price.className = "plan-price";
  price.textContent = formatPrice(pkg.price) + " / คน";

  priceRow.appendChild(price);
  if (pkg.hasPromo) {
    const save = document.createElement("span");
    save.className = "pkg-save";
    save.textContent = "รวมส่วนลดโปรแล้ว";
    priceRow.appendChild(save);
  }

  planHeader.append(kicker, title, sub, priceRow);
}

function renderItinerary(pkg) {
  itineraryBox.innerHTML = "";
  buildItinerary(pkg).forEach((day) => {
    const card = document.createElement("div");
    card.className = "day-card";

    const title = document.createElement("h4");
    title.textContent = day.title;

    const items = document.createElement("div");
    items.className = "day-items";

    day.items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "day-item";

      const time = document.createElement("span");
      time.className = "day-time";
      time.textContent = item.time;

      const text = document.createElement("span");
      text.className = "day-text";
      text.textContent = item.text;

      row.append(time, text);
      items.appendChild(row);
    });

    card.append(title, items);
    itineraryBox.appendChild(card);
  });
}

function renderGuides(province) {
  guideTitle.textContent = "ไกด์แนะนำ: จังหวัด" + province.name;
  guideGrid.innerHTML = "";

  const guides = GUIDES.filter((guide) => guide.provinces.includes(province.name));
  guides.forEach((guide, index) => {
    const card = document.createElement("article");
    card.className = "guide-card";

    const head = document.createElement("div");
    head.className = "guide-head";

    const avatar = document.createElement("span");
    avatar.className = "guide-avatar";
    avatar.style.background = GUIDE_COLORS[index % GUIDE_COLORS.length];
    avatar.textContent = guideInitial(guide.name);

    const headText = document.createElement("div");
    const nameEl = document.createElement("h4");
    nameEl.textContent = guide.name;
    const role = document.createElement("p");
    role.className = "guide-role";
    role.textContent = guide.role;
    headText.append(nameEl, role);

    head.append(avatar, headText);

    const facts = document.createElement("ul");
    facts.className = "guide-facts";
    [
      "ประสบการณ์ " + guide.years + " ปี",
      "พูดได้: " + guide.languages,
      "ค่าไกด์ " + formatPrice(guide.rate) + " / วัน"
    ].forEach((fact) => {
      const li = document.createElement("li");
      li.textContent = fact;
      facts.appendChild(li);
    });

    const rating = document.createElement("div");
    rating.className = "guide-rating";

    if (guide.reviews.length > 0) {
      const avg = guideAverage(guide);
      const stars = document.createElement("span");
      stars.className = "guide-stars";
      stars.textContent = starString(Math.round(avg));

      const avgEl = document.createElement("span");
      avgEl.className = "guide-avg";
      avgEl.textContent = avg.toFixed(1);

      const count = document.createElement("span");
      count.className = "guide-count";
      count.textContent = "(" + guide.reviews.length + " รีวิว)";

      const toggle = document.createElement("button");
      toggle.className = "toggle-reviews";
      toggle.type = "button";
      toggle.textContent = "ดูรีวิว";

      const reviewBox = document.createElement("div");
      reviewBox.className = "guide-reviews";
      reviewBox.hidden = true;
      guide.reviews.forEach((review) => {
        const item = document.createElement("div");
        item.className = "review-item";

        const head2 = document.createElement("div");
        head2.className = "review-head";
        const rName = document.createElement("span");
        rName.className = "name";
        rName.textContent = review.name;
        const rDate = document.createElement("span");
        rDate.className = "date";
        rDate.textContent = review.date;
        head2.append(rName, rDate);

        const rStars = document.createElement("div");
        rStars.className = "stars";
        rStars.textContent = starString(review.stars);

        const rText = document.createElement("p");
        rText.className = "review-text";
        rText.textContent = review.text;

        item.append(head2, rStars, rText);
        reviewBox.appendChild(item);
      });

      toggle.addEventListener("click", () => {
        reviewBox.hidden = !reviewBox.hidden;
        toggle.textContent = reviewBox.hidden ? "ดูรีวิว" : "ซ่อนรีวิว";
      });

      rating.append(stars, avgEl, count, toggle);
      card.append(head, facts, rating, reviewBox);
    } else {
      const noReview = document.createElement("span");
      noReview.className = "no-review";
      noReview.textContent = "ยังไม่มีรีวิวจากนักท่องเที่ยว";
      rating.appendChild(noReview);
      card.append(head, facts, rating);
    }

    guideGrid.appendChild(card);
  });
}

const EXPENSE_CATS = {
  "เดินทาง": "#1d4ed8",
  "อาหาร": "#c2410c",
  "ที่พัก": "#7c3aed",
  "กิจกรรม": "#15803d",
  "ของฝาก": "#be185d",
  "อื่น ๆ": "#475569"
};

Object.keys(EXPENSE_CATS).forEach((cat) => {
  const option = document.createElement("option");
  option.value = cat;
  option.textContent = cat;
  expCat.appendChild(option);
});

const expenseLogs = {};
let currentPackage = null;

function expenseKey() {
  return currentProvince.name + "|" + currentPackage.name;
}

function renderExpenses() {
  const list = expenseLogs[expenseKey()] || [];
  const spent = list.reduce((sum, item) => sum + item.amount, 0);
  const budget = currentPackage.price;
  const remaining = budget - spent;

  expenseSummary.innerHTML = "";

  const statBudget = document.createElement("div");
  statBudget.className = "exp-stat";
  const lblB = document.createElement("span");
  lblB.className = "lbl";
  lblB.textContent = "งบแพ็คเกจ / คน";
  const valB = document.createElement("div");
  valB.className = "val";
  valB.textContent = formatPrice(budget);
  statBudget.append(lblB, valB);

  const statSpent = document.createElement("div");
  statSpent.className = "exp-stat" + (spent > budget ? " over" : "");
  const lblS = document.createElement("span");
  lblS.className = "lbl";
  lblS.textContent = "บันทึกไปแล้ว";
  const valS = document.createElement("div");
  valS.className = "val";
  valS.textContent = formatPrice(spent);
  statSpent.append(lblS, valS);

  const statLeft = document.createElement("div");
  statLeft.className = "exp-stat" + (remaining < 0 ? " over" : "");
  const lblL = document.createElement("span");
  lblL.className = "lbl";
  lblL.textContent = remaining >= 0 ? "เหลืออยู่" : "เกินงบไปแล้ว";
  const valL = document.createElement("div");
  valL.className = "val";
  valL.textContent = formatPrice(Math.abs(remaining));
  statLeft.append(lblL, valL);

  expenseSummary.append(statBudget, statSpent, statLeft);

  const percent = budget > 0 ? Math.min(100, (spent / budget) * 100) : 0;
  expenseBar.style.width = percent + "%";
  expenseBar.className = "expense-bar" + (spent > budget ? " over" : "");

  expenseList.innerHTML = "";
  if (list.length === 0) {
    const empty = document.createElement("p");
    empty.className = "exp-empty";
    empty.textContent = "ยังไม่มีรายการ — บันทึกค่าใช้จ่ายแรกของทริปได้เลย";
    expenseList.appendChild(empty);
    return;
  }

  list.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "expense-row";

    const chip = document.createElement("span");
    chip.className = "cat-chip";
    chip.style.background = EXPENSE_CATS[item.cat] || EXPENSE_CATS["อื่น ๆ"];
    chip.textContent = item.cat;

    const desc = document.createElement("span");
    desc.className = "exp-desc";
    desc.textContent = item.desc;

    const amount = document.createElement("span");
    amount.className = "exp-amt";
    amount.textContent = "-" + formatPrice(item.amount);

    const del = document.createElement("button");
    del.className = "exp-del";
    del.type = "button";
    del.textContent = "ลบ";
    del.addEventListener("click", () => {
      expenseLogs[expenseKey()].splice(index, 1);
      renderExpenses();
    });

    row.append(chip, desc, amount, del);
    expenseList.appendChild(row);
  });
}

expenseForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const desc = expDesc.value.trim();
  const amount = Number(expAmount.value);
  const cat = expCat.value;

  if (!desc || isNaN(amount) || amount <= 0) {
    expenseHint.textContent = "กรุณาใส่รายการและจำนวนเงินก่อนบันทึกนะ";
    return;
  }

  (expenseLogs[expenseKey()] ||= []).unshift({ desc: desc, amount: amount, cat: cat });
  expDesc.value = "";
  expAmount.value = "";
  expenseHint.textContent = "บันทึกแล้ว (รีเฟรชหน้าเว็บข้อมูลจะหาย เพราะยังไม่มีฐานข้อมูล)";
  renderExpenses();
});

function openPlan(pkg) {
  currentPackage = pkg;
  showView("plan");

  renderPlanHeader(pkg);
  renderItinerary(pkg);
  renderGuides(currentProvince);
  renderExpenses();

  expDesc.value = "";
  expAmount.value = "";
  expenseHint.textContent = "";

  window.scrollTo(0, 0);
}

planBackBtn.addEventListener("click", () => {
  showView("province");
  currentPackage = null;
});

async function apiJson(url, options) {
  const res = await fetch(url, options);
  if (res.status === 204) return null;
  let data = {};
  try {
    data = await res.json();
  } catch (error) {
    data = {};
  }
  if (!res.ok) {
    throw new Error(data.error || "เกิดข้อผิดพลาดในการติดต่อฐานข้อมูล");
  }
  return data;
}

let draftPlan = null;
let lastOwner = "";
let currentGuidePlan = null;

function freshDraft() {
  return {
    id: null,
    title: "",
    owner: lastOwner,
    budget: "",
    notes: "",
    tripNames: []
  };
}

function draftTrips() {
  return draftPlan.tripNames
    .map((name) => TRIPS.find((trip) => trip.name === name))
    .filter((trip) => trip);
}

function renderPlannerSelect() {
  selectGrid.innerHTML = "";
  TRIPS.forEach((trip) => {
    const card = document.createElement("article");
    card.className = "select-card" + (draftPlan.tripNames.includes(trip.name) ? " selected" : "");

    const thumb = document.createElement("div");
    thumb.className = "select-thumb";
    thumb.innerHTML = ART[trip.art]({ name: trip.name });

    const info = document.createElement("div");
    info.className = "select-info";

    const nameEl = document.createElement("h4");
    nameEl.textContent = trip.name;

    const meta = document.createElement("span");
    meta.className = "select-meta";
    meta.textContent = trip.province + " · " + trip.days + " · ไปช่วง " + trip.season;

    const price = document.createElement("span");
    price.className = "select-price";
    price.textContent = formatPrice(getFinalPrice(trip));

    info.append(nameEl, meta, price);
    card.append(thumb, info);

    const order = draftPlan.tripNames.indexOf(trip.name);
    if (order >= 0) {
      const badge = document.createElement("span");
      badge.className = "order-badge";
      badge.textContent = String(order + 1);
      card.appendChild(badge);
    }

    card.addEventListener("click", () => {
      const at = draftPlan.tripNames.indexOf(trip.name);
      if (at >= 0) {
        draftPlan.tripNames.splice(at, 1);
      } else {
        draftPlan.tripNames.push(trip.name);
      }
      plannerHint.textContent = "";
      renderPlannerSelect();
      renderDraftTimeline();
    });

    selectGrid.appendChild(card);
  });
}

function renderTimelineInto(container, days) {
  container.innerHTML = "";
  if (days.length === 0) {
    const empty = document.createElement("p");
    empty.className = "exp-empty";
    empty.textContent = "ยังไม่ได้เลือกสถานที่ — กดเลือกจากการ์ดด้านบนได้เลย";
    container.appendChild(empty);
    return;
  }

  days.forEach((day) => {
    const card = document.createElement("div");
    card.className = "day-card";

    const title = document.createElement("h4");
    title.textContent = day.title;

    const items = document.createElement("div");
    items.className = "day-items";

    day.items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "day-item";

      const time = document.createElement("span");
      time.className = "day-time";
      time.textContent = item.time;

      const text = document.createElement("span");
      text.className = "day-text";
      text.textContent = item.text;

      row.append(time, text);
      items.appendChild(row);
    });

    card.append(title, items);
    container.appendChild(card);
  });
}

function renderDraftTimeline() {
  renderTimelineInto(draftTimeline, buildPlanDays(draftTrips()));
}

function openPlannerUI() {
  if (!draftPlan) draftPlan = freshDraft();
  planTitleInput.value = draftPlan.title;
  planOwnerInput.value = draftPlan.owner;
  planBudgetInput.value = draftPlan.budget;
  planNotesInput.value = draftPlan.notes;
  plannerHeading.textContent = draftPlan.id ? "แก้ไขแผน: " + draftPlan.title : "สร้างแผนท่องเที่ยวของฉัน";
  savePlanBtn.textContent = draftPlan.id ? "บันทึกการแก้ไข" : "บันทึกแผนลงฐานข้อมูล";
  plannerHint.textContent = "";
  renderPlannerSelect();
  renderDraftTimeline();
  showView("planner");
}

function collectPlannerForm() {
  if (!draftPlan) return;
  draftPlan.title = planTitleInput.value.trim();
  draftPlan.owner = planOwnerInput.value.trim();
  draftPlan.budget = planBudgetInput.value;
  draftPlan.notes = planNotesInput.value.trim();
}

createPlanBtn.addEventListener("click", () => {
  collectPlannerForm();
  draftPlan = freshDraft();
  openPlannerUI();
});

plannerBackBtn.addEventListener("click", () => {
  collectPlannerForm();
  lastOwner = draftPlan.owner;
  showView("home");
});

addPlanFromModalBtn.addEventListener("click", () => {
  const trip = currentTrip;
  closeModal();
  if (!trip) return;
  if (!draftPlan) draftPlan = freshDraft();
  if (!draftPlan.id) {
    collectPlannerForm();
    if (!draftPlan.tripNames.includes(trip.name)) {
      draftPlan.tripNames.push(trip.name);
    }
    openPlannerUI();
    plannerHint.textContent = "เพิ่ม \"" + trip.name + "\" เข้าแผนแล้ว — เลือกที่อื่นต่อหรือกดบันทึกได้เลย";
  } else {
    showView("planner");
    plannerHint.textContent = "กำลังแก้ไขแผนอยู่ — ถ้าอยากเพิ่มที่นี่เข้าแผนใหม่ ให้กด \"สร้างแผนท่องเที่ยวของฉัน\" จากหน้าแรกก่อน";
  }
});

savePlanBtn.addEventListener("click", async () => {
  collectPlannerForm();

  if (!draftPlan.title || !draftPlan.owner) {
    plannerHint.textContent = "กรุณาใส่ชื่อทริปและชื่อของคุณก่อนบันทึกนะ";
    return;
  }
  if (draftPlan.tripNames.length === 0) {
    plannerHint.textContent = "กรุณาเลือกสถานที่อย่างน้อย 1 แห่งก่อนบันทึกนะ";
    return;
  }

  savePlanBtn.disabled = true;
  plannerHint.textContent = "กำลังบันทึกลงฐานข้อมูล...";

  const body = {
    title: draftPlan.title,
    owner: draftPlan.owner,
    budget: Number(draftPlan.budget) || 0,
    tripNames: draftPlan.tripNames,
    notes: draftPlan.notes
  };

  try {
    let saved;
    if (draftPlan.id) {
      saved = await apiJson("/api/plans/" + draftPlan.id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
    } else {
      saved = await apiJson("/api/plans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
    }
    lastOwner = saved.owner;
    draftPlan = null;
    await openMyPlans();
    plannerHintStatus("บันทึกแผน \"" + saved.title + "\" ลงฐานข้อมูลเรียบร้อยแล้ว");
  } catch (error) {
    savePlanBtn.disabled = false;
    plannerHint.textContent = error.message;
  }
});

function plannerHintStatus(text) {
  plannerHint.textContent = text;
}

async function openMyPlans() {
  showView("myPlans");
  myPlansList.innerHTML = "";
  const loading = document.createElement("p");
  loading.className = "exp-empty";
  loading.textContent = "กำลังโหลดแผนจากฐานข้อมูล...";
  myPlansList.appendChild(loading);

  let plans = [];
  try {
    plans = await apiJson("/api/plans");
  } catch (error) {
    myPlansList.innerHTML = "";
    const err = document.createElement("p");
    err.className = "exp-empty";
    err.textContent = error.message + " — ลองรีเฟรชหน้า หรือรัน npm run dev ใหม่อีกครั้ง";
    myPlansList.appendChild(err);
    return;
  }

  myPlansList.innerHTML = "";
  if (plans.length === 0) {
    const empty = document.createElement("p");
    empty.className = "exp-empty";
    empty.textContent = "ยังไม่มีแผนของคุณ — กดปุ่ม \"สร้างแผนท่องเที่ยวของฉัน\" ที่หน้าแรกได้เลย";
    myPlansList.appendChild(empty);
    return;
  }

  plans.forEach((plan) => {
    const trips = plan.tripNames
      .map((name) => TRIPS.find((trip) => trip.name === name))
      .filter((trip) => trip);
    const days = buildPlanDays(trips).length;
    const total = trips.reduce((sum, trip) => sum + getFinalPrice(trip), 0);

    const card = document.createElement("article");
    card.className = "myplan-card";

    const title = document.createElement("h3");
    title.textContent = plan.title;

    const owner = document.createElement("p");
    owner.className = "myplan-owner";
    owner.textContent = "โดย " + plan.owner + " · สร้างเมื่อ " + String(plan.createdAt || "").slice(0, 16);

    const stats = document.createElement("p");
    stats.className = "myplan-stats";
    stats.textContent = trips.length + " สถานที่ · ประมาณ " + days + " วัน · " + plan.tripNames.slice(0, 3).join(", ") + (plan.tripNames.length > 3 ? " และอีก " + (plan.tripNames.length - 3) + " แห่ง" : "");

    const price = document.createElement("p");
    price.className = "myplan-price";
    price.textContent = "รวมประมาณ " + formatPrice(total) + " / คน" + (plan.budget > 0 ? " (งบ " + formatPrice(plan.budget) + ")" : "");

    const actions = document.createElement("div");
    actions.className = "myplan-actions";

    const openBtn = document.createElement("button");
    openBtn.className = "open-btn";
    openBtn.type = "button";
    openBtn.textContent = "เปิดคู่มือ";
    openBtn.addEventListener("click", () => openGuide(plan));

    const delBtn = document.createElement("button");
    delBtn.className = "del-btn";
    delBtn.type = "button";
    delBtn.textContent = "ลบ";
    delBtn.addEventListener("click", async () => {
      delBtn.disabled = true;
      try {
        await apiJson("/api/plans/" + plan.id, { method: "DELETE" });
        await openMyPlans();
      } catch (error) {
        delBtn.disabled = false;
        alert(error.message);
      }
    });

    actions.append(openBtn, delBtn);
    card.append(title, owner, stats, price, actions);
    myPlansList.appendChild(card);
  });
}

myPlansBtn.addEventListener("click", () => {
  if (draftPlan && !draftPlan.id) collectPlannerForm();
  openMyPlans();
});

myPlansBackBtn.addEventListener("click", () => {
  showView("home");
});

function openGuide(plan) {
  currentGuidePlan = plan;
  renderGuide(plan);
  showView("guide");
}

guideBackBtn.addEventListener("click", () => {
  openMyPlans();
});

guideEditBtn.addEventListener("click", () => {
  draftPlan = {
    id: currentGuidePlan.id,
    title: currentGuidePlan.title,
    owner: currentGuidePlan.owner,
    budget: String(currentGuidePlan.budget || ""),
    notes: currentGuidePlan.notes || "",
    tripNames: [...currentGuidePlan.tripNames]
  };
  openPlannerUI();
});

guidePrintBtn.addEventListener("click", () => {
  window.print();
});

function renderGuide(plan) {
  guideContent.innerHTML = "";
  const trips = plan.tripNames
    .map((name) => TRIPS.find((trip) => trip.name === name))
    .filter((trip) => trip);
  const days = buildPlanDays(trips);
  const total = trips.reduce((sum, trip) => sum + getFinalPrice(trip), 0);

  const header = document.createElement("div");
  header.className = "guide-header";

  const kicker = document.createElement("p");
  kicker.className = "plan-kicker";
  kicker.textContent = "คู่มือท่องเที่ยวส่วนบุคคล";

  const title = document.createElement("h2");
  title.textContent = plan.title;

  const sub = document.createElement("p");
  sub.className = "plan-sub";
  sub.textContent = "โดย " + plan.owner + " · " + trips.length + " สถานที่ · ประมาณ " + days.length + " วัน · สร้างเมื่อ " + String(plan.createdAt || "").slice(0, 16);

  const priceRow = document.createElement("div");
  priceRow.className = "guide-price-row";

  const totalChip = document.createElement("span");
  totalChip.className = "guide-chip";
  totalChip.textContent = "ราคารวมประมาณ " + formatPrice(total) + " / คน";

  priceRow.appendChild(totalChip);
  if (plan.budget > 0) {
    const budgetChip = document.createElement("span");
    budgetChip.className = "guide-chip" + (total > plan.budget ? " warn" : "");
    budgetChip.textContent = total > plan.budget
      ? "เกินงบ " + formatPrice(total - plan.budget)
      : "อยู่ในงบ (เหลือ " + formatPrice(plan.budget - total) + ")";
    priceRow.appendChild(budgetChip);
  }

  header.append(kicker, title, sub, priceRow);
  guideContent.appendChild(header);

  const timelineEl = document.createElement("div");
  timelineEl.className = "timeline";
  renderTimelineInto(timelineEl, days);
  guideContent.appendChild(timelineEl);

  const placesSection = document.createElement("div");
  placesSection.className = "guide-places";
  const placesTitle = document.createElement("h3");
  placesTitle.textContent = "ข้อมูลสถานที่ในแผนนี้ (เบอร์จริงจากหน่วยงาน + ลิงก์ตรวจสอบ)";
  placesSection.appendChild(placesTitle);

  trips.forEach((trip) => {
    const card = document.createElement("div");
    card.className = "guide-place-card";

    const name = document.createElement("h4");
    name.textContent = trip.name + " — จังหวัด" + trip.province + " · " + formatPrice(getFinalPrice(trip)) + (trip.promo ? " (รวมโปรลด " + trip.promo + "%)" : "");

    const seasonRow = document.createElement("div");
    seasonRow.className = "contact-row";
    const seasonLabel = document.createElement("span");
    seasonLabel.className = "contact-label";
    seasonLabel.textContent = "ช่วงที่ควรไป";
    const seasonText = document.createElement("span");
    seasonText.textContent = trip.season + " — " + trip.seasonNote;
    seasonRow.append(seasonLabel, seasonText);

    const transportRow = document.createElement("div");
    transportRow.className = "contact-row";
    const transportLabel = document.createElement("span");
    transportLabel.className = "contact-label";
    transportLabel.textContent = "ค่าเดินทาง";
    const transportText = document.createElement("span");
    transportText.textContent = trip.transport + " ";
    const dirLink = document.createElement("a");
    dirLink.href = mapsDirUrl(trip.place);
    dirLink.target = "_blank";
    dirLink.rel = "noopener";
    dirLink.textContent = "(ดูเส้นทางจริง)";
    transportRow.append(transportLabel, transportText, dirLink);

    const callRow = document.createElement("div");
    callRow.className = "contact-row";
    const callLabel = document.createElement("span");
    callLabel.className = "contact-label";
    callLabel.textContent = "โทรสอบถาม";
    callRow.appendChild(callLabel);
    if (trip.contact && trip.contact.phone) {
      const tel = document.createElement("a");
      tel.className = "phone-num";
      tel.href = "tel:" + trip.contact.phone.replace(/[^0-9+]/g, "");
      tel.textContent = trip.contact.phone;
      const note = document.createElement("span");
      note.className = "contact-note";
      note.textContent = " " + trip.contact.note + " (ที่มา: " + trip.contact.source + ")";
      callRow.append(tel, note);
    } else if (trip.contact && trip.contact.site) {
      const site = document.createElement("a");
      site.href = trip.contact.site;
      site.target = "_blank";
      site.rel = "noopener";
      site.textContent = "เว็บไซต์ทางการ";
      callRow.appendChild(site);
    } else {
      const callLink = document.createElement("a");
      callLink.href = mapsSearchUrl(trip.place);
      callLink.target = "_blank";
      callLink.rel = "noopener";
      callLink.textContent = "ดูเบอร์โทรจริงบน Google Maps";
      callRow.appendChild(callLink);
    }

    const stayRow = document.createElement("div");
    stayRow.className = "contact-row";
    const stayLabel = document.createElement("span");
    stayLabel.className = "contact-label";
    stayLabel.textContent = "ที่พัก";
    const stayLink = document.createElement("a");
    stayLink.href = mapsSearchUrl("ที่พัก ใกล้ " + trip.place);
    stayLink.target = "_blank";
    stayLink.rel = "noopener";
    stayLink.textContent = "ดูที่พักใกล้ " + trip.place + " พร้อมเบอร์โทรจริง";
    stayRow.append(stayLabel, stayLink);

    card.append(name, seasonRow, transportRow, callRow, stayRow);
    placesSection.appendChild(card);
  });
  guideContent.appendChild(placesSection);

  if (plan.notes) {
    const notesSection = document.createElement("div");
    notesSection.className = "guide-notes";
    const notesTitle = document.createElement("h3");
    notesTitle.textContent = "โน้ตของทริปนี้";
    const notesText = document.createElement("p");
    notesText.textContent = plan.notes;
    notesSection.append(notesTitle, notesText);
    guideContent.appendChild(notesSection);
  }

  const expenseSection = document.createElement("div");
  expenseSection.className = "guide-expense no-print";
  expenseSection.id = "guideExpenseSection";
  guideContent.appendChild(expenseSection);

  renderGuideExpenses(plan, total);
}

async function renderGuideExpenses(plan, planTotal) {
  const section = document.getElementById("guideExpenseSection");
  if (!section) return;
  section.innerHTML = "";

  let list = [];
  try {
    list = await apiJson("/api/plans/" + plan.id + "/expenses");
  } catch (error) {
    const err = document.createElement("p");
    err.className = "exp-empty";
    err.textContent = "โหลดค่าใช้จ่ายไม่สำเร็จ: " + error.message;
    section.appendChild(err);
    return;
  }

  const title = document.createElement("h3");
  title.textContent = "สมุดบันทึกค่าใช้จ่าย (บันทึกถาวรในฐานข้อมูล)";
  section.appendChild(title);

  const box = document.createElement("div");
  box.className = "expense-box";

  const spent = list.reduce((sum, item) => sum + item.amount, 0);
  const budget = plan.budget > 0 ? plan.budget : planTotal;
  const remaining = budget - spent;

  const summary = document.createElement("div");
  summary.className = "expense-summary";

  function statBox(labelText, valueText, over) {
    const box = document.createElement("div");
    box.className = "exp-stat" + (over ? " over" : "");
    const label = document.createElement("span");
    label.className = "lbl";
    label.textContent = labelText;
    const value = document.createElement("div");
    value.className = "val";
    value.textContent = valueText;
    box.append(label, value);
    return box;
  }

  summary.append(
    statBox("งบที่ตั้งไว้", formatPrice(budget), false),
    statBox("ใช้ไปแล้ว (บันทึกจริง)", formatPrice(spent), spent > budget),
    statBox(remaining >= 0 ? "เหลืออยู่" : "เกินงบ", formatPrice(Math.abs(remaining)), remaining < 0)
  );

  const progress = document.createElement("div");
  progress.className = "expense-progress";
  const bar = document.createElement("div");
  bar.className = "expense-bar" + (spent > budget ? " over" : "");
  bar.style.width = Math.min(100, budget > 0 ? (spent / budget) * 100 : 0) + "%";
  progress.appendChild(bar);

  const form = document.createElement("form");
  form.className = "expense-form";

  const descInput = document.createElement("input");
  descInput.type = "text";
  descInput.placeholder = "รายการ เช่น ค่ารถตู้ไป-กลับ";
  descInput.maxLength = 60;

  const amountInput = document.createElement("input");
  amountInput.type = "number";
  amountInput.placeholder = "จำนวนเงิน";
  amountInput.min = "1";
  amountInput.step = "1";

  const catSelect = document.createElement("select");
  Object.keys(EXPENSE_CATS).forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    catSelect.appendChild(option);
  });

  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.textContent = "บันทึก";

  const hint = document.createElement("p");
  hint.className = "comment-hint";

  form.append(descInput, amountInput, catSelect, submitBtn);
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const description = descInput.value.trim();
    const amount = Number(amountInput.value);
    if (!description || isNaN(amount) || amount <= 0) {
      hint.textContent = "กรุณาใส่รายการและจำนวนเงินก่อนบันทึกนะ";
      return;
    }
    try {
      await apiJson("/api/plans/" + plan.id + "/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: description, amount: amount, category: catSelect.value })
      });
      renderGuideExpenses(plan, planTotal);
    } catch (error) {
      hint.textContent = error.message;
    }
  });

  const listEl = document.createElement("div");
  listEl.className = "expense-list";

  if (list.length === 0) {
    const empty = document.createElement("p");
    empty.className = "exp-empty";
    empty.textContent = "ยังไม่มีรายการ — บันทึกค่าใช้จ่ายแรกของทริปได้เลย (เก็บถาวรในฐานข้อมูล)";
    listEl.appendChild(empty);
  } else {
    list.forEach((item) => {
      const row = document.createElement("div");
      row.className = "expense-row";

      const chip = document.createElement("span");
      chip.className = "cat-chip";
      chip.style.background = EXPENSE_CATS[item.category] || EXPENSE_CATS["อื่น ๆ"];
      chip.textContent = item.category;

      const desc = document.createElement("span");
      desc.className = "exp-desc";
      desc.textContent = item.description;

      const amount = document.createElement("span");
      amount.className = "exp-amt";
      amount.textContent = "-" + formatPrice(item.amount);

      const del = document.createElement("button");
      del.className = "exp-del";
      del.type = "button";
      del.textContent = "ลบ";
      del.addEventListener("click", async () => {
        del.disabled = true;
        try {
          await apiJson("/api/expenses/" + item.id, { method: "DELETE" });
          renderGuideExpenses(plan, planTotal);
        } catch (error) {
          del.disabled = false;
          hint.textContent = error.message;
        }
      });

      row.append(chip, desc, amount, del);
      listEl.appendChild(row);
    });
  }

  box.append(summary, progress, form, hint, listEl);
  section.appendChild(box);
}

renderAllHomeTrips();
renderProvinceGrid();
