import { Article, PracticeArea, OrgMember, MediaAsset, InquiryMessage, OfficeContactInfo } from '../types';

export const INITIAL_CONTACT_INFO: OfficeContactInfo = {
  firmNameTh: 'บริษัท หงษ์หยก ลอว์ จำกัด (HONGYOK LAW CO., LTD.)',
  firmNameEn: 'HONGYOK LAW CO., LTD.',
  phone: '095-986-8111',
  hotline: '095-986-8111 (ติดต่อสำนักงาน / สายด่วน)',
  email: 'hongyoklaw@gmail.com',
  lineId: '@hongyoklaw',
  address: '65/335 อาคารลอนดอน ห้องเลขที่ L-201 ชั้นที่ 2 หมู่บ้านซิตี้เกท คอนโด หมู่ที่ 3 ตำบลกมลา, Kathu, Thailand, 83150',
  workingHours: 'จันทร์ - ศุกร์ 08:30 - 17:30 น. (หยุดทำการเสาร์-อาทิตย์ และวันหยุดนักขัตฤกษ์ เว้นแต่คดีฉุกเฉิน)',
  courtHours: 'ว่าความและดำเนินกระบวนพิจารณาทั่วราชอาณาจักร'
};

export const INITIAL_PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'litigation-nationwide',
    title: 'บริการรับว่าความทั่วราชอาณาจักร',
    titleEn: 'Nationwide Litigation Services',
    categoryTag: 'Litigation',
    iconName: 'gavel',
    isFeatured: true,
    description: 'บริการว่าความ ดำเนินกระบวนพิจารณา และแก้ต่างคดีในศาลยุติธรรมทุกระดับชั้น (ศาลชั้นต้น ศาลอุทธรณ์ ศาลฎีกา) ทั่วทุกจังหวัดของประเทศไทย',
    details: [
      'ว่าความในศาลชั้นต้น ศาลอุทธรณ์ ศาลฎีกา ทั่วราชอาณาจักร',
      'ว่าความศาลชำนัญพิเศษ (ทรัพย์สินทางปัญญา, ภาษีอากร, ล้มละลาย, แรงงาน)',
      'แก้ต่างและต่อสู้คดีทั้งฐานะโจทก์และจำเลย',
      'จัดเตรียมสำนวน สืบพยาน และดำเนินกระบวนพิจารณาทางศาลอย่างรัดกุม'
    ],
    cases: ['คดีพิพาทเชิงพาณิชย์', 'คดีละเมิดความเสียหายสูง', 'คดีความซับซ้อนหลายฝ่าย']
  },
  {
    id: 'civil-case',
    title: 'คดีแพ่ง',
    titleEn: 'Civil Case & Commercial Disputes',
    categoryTag: 'Civil Law',
    iconName: 'account_balance',
    description: 'ฟ้องร้องและต่อสู้คดีแพ่งทุกประเภท ผิดสัญญา ละเมิด เรียกค่าเสียหาย ทวงถามหนี้สิน ติดตามทรัพย์สิน และบังคับคดีตามคำพิพากษา',
    details: [
      'คดีผิดสัญญาซื้อขาย กู้ยืมเงิน จ้างทำของ และเช่าทรัพย์',
      'คดีละเมิด เรียกค่าสินไหมทดแทนและค่าเสียหายทางแพ่ง',
      'การบังคับคดี สืบทรัพย์ ยึดและอายัดทรัพย์สินลูกหนี้ตามคำพิพากษา',
      'การเจรจาไกล่เกลี่ยประนีประนอมยอมความชั้นศาล'
    ],
    cases: ['ผิดสัญญาธุรกิจ', 'คดีเงินกู้-ค้ำประกัน', 'คดีละเมิดสิทธิ']
  },
  {
    id: 'criminal-case',
    title: 'คดีอาญา',
    titleEn: 'Criminal Defense & Prosecution',
    categoryTag: 'Criminal Law',
    iconName: 'balance',
    isFeatured: true,
    description: 'ว่าความแก้ต่างและฟ้องร้องคดีอาญาทุกฐานความผิด คดีความผิดต่อชีวิต ร่างกาย เสรีภาพ ทรัพย์สิน ความผิดเกี่ยวกับเอกสาร และคดีอาญาเศรษฐกิจ',
    details: [
      'คดีฉ้อโกง ยักยอกทรัพย์ ปลอมแปลงเอกสารและใช้เอกสารปลอม',
      'คดีความผิดต่อชีวิต ร่างกาย เสรีภาพ และชื่อเสียง (หมิ่นประมาท)',
      'คดีความผิดเกี่ยวกับคอมพิวเตอร์และเทคโนโลยีสารสนเทศ',
      'การร่วมฟังการสอบสวนและแก้ต่างสิทธิในชั้นพนักงานสอบสวน'
    ],
    cases: ['คดีฉ้อโกงประชาชน', 'คดียักยอกทรัพย์', 'คดีหมิ่นประมาท']
  },
  {
    id: 'family-law',
    title: 'คดีครอบครัว',
    titleEn: 'Family Law & Domestic Relations',
    categoryTag: 'Family Law',
    iconName: 'family_restroom',
    description: 'ระงับข้อพิพาททางครอบครัวด้วยความเข้าใจและรัดกุม ฟ้องหย่า แบ่งสินสมรส อำนาจปกครองบุตร เรียกค่าอุปการะเลี้ยงดู และรับรองบุตร',
    details: [
      'ฟ้องหย่า เรียกค่าทดแทน และฟ้องแบ่งสินสมรส',
      'การกำหนดอำนาจปกครองบุตรและสิทธิการติดต่อ (Child Custody)',
      'การเรียกค่าอุปการะเลี้ยงดูบุตรและคู่สมรส',
      'การทำสัญญาก่อนสมรส (Prenuptial Agreement) และคดีขอรับรองบุตร'
    ],
    cases: ['ฟ้องหย่าและแบ่งทรัพย์สิน', 'ขอใช้อำนาจปกครองบุตร', 'สัญญาก่อนสมรส']
  },
  {
    id: 'labour-law',
    title: 'คดีแรงงาน',
    titleEn: 'Labour & Employment Law',
    categoryTag: 'Labour Law',
    iconName: 'badge',
    description: 'ดำเนินคดีในศาลแรงงาน คดีเลิกจ้างไม่เป็นธรรม เรียกค่าชดเชย ค่าบอกกล่าวล่วงหน้า จัดทำข้อบังคับการทำงาน และสัญญาจ้างผู้บริหาร',
    details: [
      'ฟ้องร้องคดีเลิกจ้างไม่เป็นธรรมและเรียกค่าเสียหาย',
      'เรียกเงินค่าชดเชย ค่าจ้างค้างจ่าย ค่าทำงานล่วงเวลา (OT)',
      'ยกร่างและตรวจสอบข้อบังคับการทำงาน สัญญาจ้างผู้บริหารและสัญญาห้ามแข่งขัน',
      'การเจรจาไกล่เกลี่ยข้อพิพาทแรงงานในศาลแรงงาน'
    ],
    cases: ['คดีเลิกจ้างไม่เป็นธรรม', 'ข้อพิพาทสัญญาจ้าง', 'ข้อตกลงรักษาความลับ NDA']
  },
  {
    id: 'real-estate',
    title: 'คดีที่ดิน',
    titleEn: 'Real Estate & Property Law',
    categoryTag: 'Real Estate',
    iconName: 'home_work',
    description: 'ฟ้องขับไล่ ฟ้องครอบครองปรปักษ์ ภาระจำยอม ทางจำเป็น ข้อพิพาทแนวเขตที่ดิน และการตรวจสอบความถูกต้องของกรรมสิทธิ์อสังหาริมทรัพย์',
    details: [
      'ฟ้องขับไล่ผู้บุกรุกและเรียกค่าเสียหายค่าขาดประโยชน์',
      'คดีร้องขอครอบครองปรปักษ์และแย่งการครอบครอง',
      'คดีขอเปิดทางจำเป็น ภาระจำยอม และรังวัดตรวจสอบแนวเขต',
      'ตรวจสอบสถานะโฉนดที่ดิน (Due Diligence) สัญญาจะซื้อจะขายที่ดินและคอนโด'
    ],
    cases: ['ฟ้องขับไล่ผู้เช่า/ผู้บุกรุก', 'ครอบครองปรปักษ์ที่ดิน', 'ข้อพิพาททางจำเป็น']
  },
  {
    id: 'bankruptcy',
    title: 'คดีล้มละลาย',
    titleEn: 'Bankruptcy & Business Rehabilitation',
    categoryTag: 'Bankruptcy',
    iconName: 'trending_down',
    description: 'แก้ต่างและฟ้องร้องคดีล้มละลาย การยื่นคำร้องขอฟื้นฟูกิจการ การยื่นคำขอรับชำระหนี้ต่อเจ้าพนักงานพิทักษ์ทรัพย์ และการเจรจาประนอมหนี้',
    details: [
      'แก้ต่างคดีถูกฟ้องล้มละลายทั้งบุคคลธรรมดาและนิติบุคคล',
      'ยื่นคำขอรับชำระหนี้ในคดีล้มละลายต่อเจ้าพนักงานพิทักษ์ทรัพย์ (จพท.)',
      'วางแผนและจัดทำคำร้องขอฟื้นฟูกิจการของลูกหนี้ (Rehabilitation Plan)',
      'การเจรจาประนอมหนี้ทั้งก่อนและหลังคำพิพากษาล้มละลาย'
    ],
    cases: ['ฟ้องล้มละลายหนี้สถาบันการเงิน', 'คำร้องขอฟื้นฟูกิจการ', 'ยื่นคำขอรับชำระหนี้']
  },
  {
    id: 'the-legacy',
    title: 'คดีมรดก (The Legacy)',
    titleEn: 'Estate, Inheritance & Probate Law',
    categoryTag: 'The Legacy',
    iconName: 'history_edu',
    isFeatured: true,
    description: 'ฟ้องแบ่งมรดก ร้องขอตั้งหรือถอดถอนผู้จัดการมรดก จัดทำและตรวจสอบพินัยกรรมทุกประเภท และการวางแผนถ่ายโอนมรดกตระกูลอย่างปลอดภัย',
    details: [
      'ยื่นคำร้องขอตั้งผู้จัดการมรดกและถอดถอนผู้จัดการมรดกต่อศาล',
      'ฟ้องแบ่งทรัพย์มรดก เพิกถอนนิติกรรมโอนมรดกโดยมิชอบ',
      'ยกร่างและตรวจสอบพินัยกรรม (แบบธรรมดา, ฝ่ายเมือง, เอกสารลับ, เขียนเองทั้งฉบับ)',
      'การวางแผนส่งต่อความมั่งคั่งและทรัพย์สินครอบครัว (Family Succession)'
    ],
    cases: ['คำร้องขอตั้งผู้จัดการมรดก', 'ฟ้องแบ่งทรัพย์มรดกที่ดิน', 'จัดทำพินัยกรรมตามกฎหมาย']
  },
  {
    id: 'ip-litigation',
    title: 'คดีทรัพย์สินทางปัญญา',
    titleEn: 'Intellectual Property Litigation',
    categoryTag: 'IP Law',
    iconName: 'lightbulb',
    description: 'ดำเนินคดีในศาลทรัพย์สินทางปัญญาและการค้าระหว่างประเทศกลาง ปกป้องเครื่องหมายการค้า สิทธิบัตร สิทธิบัตรการออกแบบ และความลับทางการค้า',
    details: [
      'ฟ้องร้องคดีละเมิดเครื่องหมายการค้า (Trademark Infringement)',
      'คดีละเมิดสิทธิบัตรและอนุสิทธิบัตร (Patent Infringement)',
      'การปกป้องและฟ้องร้องการละเมิดความลับทางการค้า (Trade Secrets)',
      'การเพิกถอนการจดทะเบียนเครื่องหมายการค้าที่ไม่สุจริต'
    ],
    cases: ['คดีลอกเลียนแบบเครื่องหมายการค้า', 'ข้อพิพาทสิทธิบัตรประดิษฐ์', 'คดีละเมิดความลับทางการค้า']
  },
  {
    id: 'piracy-lawsuit',
    title: 'คดีละเมิดลิขสิทธิ์',
    titleEn: 'Piracy Lawsuit & Copyright Disputes',
    categoryTag: 'Copyright',
    iconName: 'copyright',
    description: 'ดำเนินคดีและแก้ต่างคดีละเมิดลิขสิทธิ์งานวรรณกรรม ศิลปกรรม ซอฟต์แวร์ ภาพถ่าย งานดนตรี การละเมิดทางออนไลน์และระบบดิจิทัล',
    details: [
      'ดำเนินคดีละเมิดลิขสิทธิ์ซอฟต์แวร์ คอมพิวเตอร์โปรแกรม และเว็บไซต์',
      'ฟ้องร้องและเรียกค่าเสียหายคดีละเมิดลิขสิทธิ์รูปภาพ เพลง ภาพยนตร์ และสื่อมีเดีย',
      'ประสานงานเจ้าหน้าที่ตำรวจในการตรวจค้น ยึดของกลาง และดำเนินคดีอาญา',
      'การเจรจาระงับข้อพิพาทและไกล่เกลี่ยค่าเสียหายฐานละเมิดลิขสิทธิ์'
    ],
    cases: ['ละเมิดลิขสิทธิ์ซอฟต์แวร์ธุรกิจ', 'การนำภาพ/วิดีโอไปใช้เพื่อการค้าโดยไม่ได้รับอนุญาต', 'เจรจาประนีประนอมลิขสิทธิ์']
  },
  {
    id: 'cheque-disputes',
    title: 'คดีเช็ค เช็คเด้ง',
    titleEn: 'Cheque Offenses & Negotiable Instruments',
    categoryTag: 'Commercial Paper',
    iconName: 'payments',
    description: 'ดำเนินคดีตาม พ.ร.บ. ว่าด้วยความผิดอันเกิดจากการใช้เช็ค พ.ศ. 2534 ทั้งทางอาญาและทางแพ่ง การเจรจาชำระเงิน และการต่อสู้คดีเช็คขาดอายุความ',
    details: [
      'ฟ้องร้องคดีอาญาเช็คเด้ง (ออกเช็คโดยเจตนาไม่ให้มีการใช้เงิน หรือไม่มีเงินในบัญชี)',
      'ฟ้องคดีแพ่งเรียกเงินตามตั๋วเงินและเช็ค พร้อมดอกเบี้ยตามกฎหมาย',
      'การเจรจาไกล่เกลี่ยจัดทำสัญญาประนีประนอมยอมความผ่อนชำระหนี้ตามเช็ค',
      'แก้ต่างคดีเช็คที่ออกเพื่อประกันหนี้ หรือคดีขาดอายุความตามกฎหมาย'
    ],
    cases: ['ฟ้องร้องเช็คเด้งคู่ค้าธุรกิจ', 'คดีเช็คหลักประกันการกู้ยืม', 'เจรจาผ่อนชำระเงินตามเช็ค']
  },
  {
    id: 'consumer-protection',
    title: 'คดีผู้บริโภค บัตรเครดิต สินเชื่อเงินกู้ยืม ค้ำประกัน จำนอง',
    titleEn: 'Consumer Protection, Credit Card & Loans',
    categoryTag: 'Consumer Law',
    iconName: 'credit_card',
    description: 'แก้ต่างและดำเนินคดีตาม พ.ร.บ. วิธีพิจารณาคดีผู้บริโภค หนี้บัตรเครดิต สินเชื่อบุคคล สัญญากู้ยืมเงิน คดีผู้ค้ำประกัน บังคับจำนอง และการปรับโครงสร้างหนี้',
    details: [
      'แก้ต่างคดีหนี้บัตรเครดิต หนี้สินเชื่อส่วนบุคคล และคดีกู้ยืมเงินสถาบันการเงิน',
      'ตรวจสอบอัตราดอกเบี้ยเกินอัตรากฎหมาย และยกข้อต่อสู้เรื่องอายุความ',
      'คุ้มครองสิทธิผู้ค้ำประกันตามกฎหมายค้ำประกันฉบับแก้ไขใหม่',
      'คดีฟ้องบังคับจำนอง ขายทอดตลาด และการเจรจาปรับโครงสร้างหนี้ (Hair-cut)'
    ],
    cases: ['คดีบัตรเครดิตและสินเชื่อส่วนบุคคล', 'คดีฟ้องบังคับจำนองที่ดิน', 'ปกป้องสิทธิผู้ค้ำประกัน']
  },
  {
    id: 'narcotics-case',
    title: 'คดียาเสพติด มีไว้ครอบครอง จำหน่าย หรือเสพ',
    titleEn: 'Narcotics & Controlled Substances Law',
    categoryTag: 'Narcotics Defense',
    iconName: 'health_and_safety',
    description: 'ว่าความแก้ต่างคดีตามประมวลกฎหมายยาเสพติดฉบับใหม่ ข้อหาเสพ ครอบครองเพื่อเสพ มีไว้ในครอบครองเพื่อจำหน่าย นำเข้า-ส่งออก และการขอปล่อยชั่วคราว',
    details: [
      'ให้คำปรึกษาและเข้าร่วมฟังการสอบสวนตั้งแต่ชั้นจับกุมและชั้นพนักงานสอบสวน',
      'ต่อสู้คดีเพื่อแยกแยะระหว่างพฤติการณ์ผู้เสพและผู้ค้า เพื่อรับการบำบัดฟื้นฟู',
      'การยื่นคำร้องขอปล่อยชั่วคราว (ขอประกันตัว) ในคดียาเสพติดต่อศาล',
      'ตรวจสอบความชอบด้วยกฎหมายของขั้นตอนการล่อซื้อ การตรวจค้น และพยานหลักฐาน'
    ],
    cases: ['คดีครอบครองเพื่อเสพ/บำบัด', 'คดีครอบครองเพื่อจำหน่าย', 'ยื่นขอปล่อยชั่วคราวคดียาเสพติด']
  },
  {
    id: 'appeals-supreme-court',
    title: 'รับทำอุทธรณ์ – ฎีกา แก้อุทธรณ์ – ฎีกา คดีแพ่ง และคดีอาญา',
    titleEn: 'Appeals & Supreme Court Litigation',
    categoryTag: 'Appellate Practice',
    iconName: 'auto_stories',
    isFeatured: true,
    description: 'ยกร่างคำฟ้องอุทธรณ์ ฎีกา คำแก้อุทธรณ์ แก้ฎีกา ทั้งคดีแพ่งและคดีอาญา การยื่นคำร้องขออนุญาตฎีกา การวิเคราะห์ข้อเท็จจริงและข้อกฎหมายเชิงลึก',
    details: [
      'ตรวจทานสำนวนและร่างอุทธรณ์ - ฎีกาคดีแพ่ง คดีอาญา และคดีชำนัญพิเศษ',
      'จัดทำคำแก้อุทธรณ์และคำแก้ฎีกาเพื่อหักล้างข้ออ้างของฝ่ายตรงข้าม',
      'ยื่นคำร้องขออนุญาตฎีกาตามประมวลกฎหมายวิธีพิจารณาความแพ่ง มาตรา 247',
      'ยื่นคำร้องขอทุเลาการบังคับคดีในระหว่างการพิจารณาของศาลอุทธรณ์และศาลฎีกา'
    ],
    cases: ['อุทธรณ์-ฎีกาคดีแพ่งทุนทรัพย์สูง', 'อุทธรณ์-ฎีกาแก้โทษคดีอาญา', 'คำร้องขอทุเลาการบังคับคดี']
  },
  {
    id: 'corporate-business',
    title: 'บริการด้านทะเบียนพาณิชย์และธุรกิจ (Corporate Business)',
    titleEn: 'Corporate Business & Commercial Registration',
    categoryTag: 'Corporate Business',
    iconName: 'domain',
    description: 'จดทะเบียนจัดตั้งบริษัทจำกัด ห้างหุ้นส่วน จดทะเบียนเปลี่ยนแปลงกรรมการ เพิ่มทุน-ลดทุน ย้ายสำนักงาน ขอใบอนุญาตประกอบธุรกิจ และสัญญาทางธุรกิจ',
    details: [
      'จดทะเบียนจัดตั้งบริษัทจำกัด ห้างหุ้นส่วนนิติบุคคล และสาขาบริษัทต่างด้าว',
      'จดทะเบียนแก้ไขเพิ่มเติม บอจ.5 เปลี่ยนแปลงกรรมการ วัตถุประสงค์ และตราประทับ',
      'ขอใบอนุญาตประกอบธุรกิจคนต่างด้าว (FBL) และสิทธิประโยชน์ส่งเสริมการลงทุน (BOI)',
      'ยกร่างและตรวจทานสัญญาทางการค้า สัญญาผู้ถือหุ้น (Shareholder Agreement)'
    ],
    cases: ['จัดตั้งบริษัทจำกัดและภาษีมูลค่าเพิ่ม', 'ปรับโครงสร้างผู้ถือหุ้นและทุนจดทะเบียน', 'ขอใบอนุญาตประกอบธุรกิจเฉพาะทาง']
  },
  {
    id: 'notarial-services',
    title: 'ทนายความผู้ทำคำรับรองเอกสาร (Notarial Services Attorney)',
    titleEn: 'Notarial Services Attorney',
    categoryTag: 'Notarial Services',
    iconName: 'verified',
    isFeatured: true,
    description: 'บริการรับรองลายมือชื่อ รับรองเอกสาร รับรองสำเนาถูกต้อง รับรองคำแปล และรับรองข้อเท็จจริงโดยทนายความผู้ได้รับอนุญาตจากสภาทนายความ สำหรับใช้ในและต่างประเทศ',
    details: [
      'รับรองลายมือชื่อในเอกสาร (Signature Verification)',
      'รับรองสำเนาเอกสารถูกต้อง (Certified True Copy)',
      'รับรองคำแปลภาษาและเอกสารราชการ (Certified Translation)',
      'รับรองเอกสารเพื่อนำไปใช้ในต่างประเทศ สถานทูต และกระทรวงการต่างประเทศ (Apostille / Legalization)',
      'รับรองหนังสือมอบอำนาจ (Power of Attorney) และฐานะนิติบุคคล',
      'รับรองคำให้การและข้อเท็จจริง (Affidavit & Statutory Declarations)'
    ],
    cases: ['รับรองเอกสารศึกษาต่อต่างประเทศ', 'รับรองหนังสือมอบอำนาจต่างประเทศ', 'รับรองสัญญาและเอกสารนิติบุคคลข้ามชาติ']
  },
  {
    id: 'bail-bond-defense',
    title: 'ประกันตัวผู้ต้องหา ชั้นตำรวจ และชั้นศาล',
    titleEn: 'Bail Bond & Pre-Trial Release Services',
    categoryTag: 'Bail & Defense',
    iconName: 'security',
    isFeatured: true,
    description: 'บริการยื่นคำร้องขอปล่อยชั่วคราว (ขอประกันตัว) ในชั้นสถานีตำรวจ พนักงานอัยการ และชั้นศาลทุกระดับ ให้คำปรึกษาหลักทรัพย์ค้ำประกันเร่งด่วน',
    details: [
      'ยื่นคำร้องขอปล่อยชั่วคราวในชั้นพนักงานสอบสวน (สถานีตำรวจ) ตลอด 24 ชั่วโมง',
      'ยื่นคำร้องขอปล่อยชั่วคราวในชั้นศาลชั้นต้น ศาลอุทธรณ์ และศาลฎีกา',
      'ให้คำปรึกษาและจัดเตรียมหลักทรัพย์ประกันตัว (เงินสด โฉนดที่ดิน ตำแหน่งข้าราชการ)',
      'ยื่นอุทธรณ์คำสั่งกรณีศาลชั้นต้นมีคำสั่งไม่อนุญาตให้ปล่อยชั่วคราว'
    ],
    cases: ['ขอประกันตัวฉุกเฉินชั้นพนักงานสอบสวน', 'ยื่นประกันตัวในชั้นศาลยุติธรรม', 'อุทธรณ์คำสั่งไม่ให้ประกันตัว']
  }
];

export const INITIAL_ORG_MEMBERS: OrgMember[] = [
  {
    id: 'md-hongyok',
    order: 1,
    name: 'นายหงษ์หยก ธนสิทธิ์',
    nameEn: 'Hongyok Thanasit, Senior Partner',
    role: 'Managing Director & Senior Partner',
    roleTh: 'กรรมการผู้จัดการ & หัวหน้าสำนักกฎหมาย',
    department: 'executive',
    departmentLabel: 'คณะผู้บริหารสูงสุด (Board of Directors)',
    reportsTo: 'board',
    reportsToLabel: 'ขึ้นตรงต่อ: คณะกรรมการบริหาร',
    degree: 'เนติบัณฑิตไทย • LL.M. Inter Law • 25+ ปี',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCe0YnaHhfF2D0qClAoDPfcPNyD-dS6W5hkbbm9IWg1w1Q-BcL4sPks7a0S6VxO4vj__NupTRLcql_XzB6N95eN8LXfuQuf3h6JeopQCD4NJNyj7GZG01JuOroiM0PaKQMynqnkWWD3x1q48IMbRY7RTFMag4VvTDHyFxCs7ZAG4bfjCBscSVBJ2-vuaROY1EalaqyzO7TaTaQu1m754xva13QU0UTAhzTm4oWNpSIgM-0-d1uToZPXEA',
    expYears: 25,
    isDisplayed: true,
    badge: 'Managing Director',
    bio: 'ผู้อำนวยการสูงสุดและผู้ก่อตั้งสำนักกฎหมาย HONGYOK LAW ผู้เชี่ยวชาญด้านคดีความพาณิชย์และยุทธศาสตร์การว่าความชั้นสูง'
  },
  {
    id: 'head-litigation',
    order: 2,
    name: 'ทนายเกียรติศักดิ์ วงศ์พิสิฐ',
    nameEn: 'Kiattisak Wongpisit, Partner',
    role: 'Head of Litigation & Dispute Resolution',
    roleTh: 'หัวหน้าฝ่ายคดีความและว่าความ',
    department: 'litigation',
    departmentLabel: 'สายงานคดีและระงับข้อพิพาท',
    reportsTo: 'md-hongyok',
    reportsToLabel: 'รายงานตรงต่อ: นายหงษ์หยก ธนสิทธิ์',
    degree: 'เนติบัณฑิตไทย สมัยที่ 58 • น.บ. เกียรตินิยม จุฬาฯ',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxaHK3AglMaQ0b9QDSE7UaXmMLhJ2FtIzl0nfKkrGW05W_zafQCd22Gdnd-1nlbGMEtUiF6Eqkkkp_hTtghC6p4GZQw0mQ9lNBY8UsGJu8ygN67Ri-2fL9jH3Qm5pJQXHFxVW54FMb9rMG9bSd6Iyx6M_W0NBgONy_l5etao9BH9j80P0SjbKjXjQb6zMiZATH_fiZXpI9l_QgGkjMiPy4wKcNqd5jxuhyKG1e7UN81GgiNCF6aQBCpA',
    expYears: 18,
    isDisplayed: true,
    badge: 'Partner',
    bio: 'ผู้เชี่ยวชาญคดีแพ่ง พาณิชย์ และคดีอาญาเศรษฐกิจ ว่าความทั่วราชอาณาจักร'
  },
  {
    id: 'head-corporate',
    order: 3,
    name: 'ดร. กรกนก รัตนสุวรรณ',
    nameEn: 'Dr. Kornkanok Rattanasuwan, Partner',
    role: 'Head of Corporate & M&A',
    roleTh: 'หัวหน้าฝ่ายกฎหมายธุรกิจและ M&A',
    department: 'corporate',
    departmentLabel: 'สายงานที่ปรึกษากฎหมายองค์กรและธุรกิจ',
    reportsTo: 'md-hongyok',
    reportsToLabel: 'รายงานตรงต่อ: นายหงษ์หยก ธนสิทธิ์',
    degree: 'LL.D. Columbia Law School • น.บ. เกียรตินิยมอันดับ 1 จุฬาฯ',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCG87dDxm5KIlP3iUb6waQVL324E08cyio_0otKUAz8VP0UHEbjq41u6_Hjo39n91j7dVVQuC8nbrG8LCBWp17i32IqTazF6qpiRfJCg98aczkh3NaL70L6wSeEDFasbYqlAk9nQ6TOC0iudbYJ_qjUQRtZKp8jdbJNS7iY3lLc_EiRk5iZVUklcYCQy4-xm-RqPXoGOCeX35eMc_deAUe0LYJ-8abAyP4EYc4-EfbUiHgxzfeLt6ZBPQ',
    expYears: 18,
    isDisplayed: true,
    badge: 'Partner',
    bio: 'ผู้เชี่ยวชาญการควบรวมกิจการ ปรับโครงสร้างทุน ธุรกรรมข้ามชาติ และสัญญาผู้ถือหุ้น'
  },
  {
    id: 'head-labor',
    order: 4,
    name: 'ทนายวรภัทร ชลธิชา',
    nameEn: 'Woraphat Chonthicha, Partner',
    role: 'Head of Labor & Private Wealth',
    roleTh: 'หัวหน้าฝ่ายแรงงานและมรดก',
    department: 'labor',
    departmentLabel: 'สายงานกฎหมายแรงงาน ครอบครัว และมรดก',
    reportsTo: 'head-corporate',
    reportsToLabel: 'รายงานตรงต่อ: ดร. กรกนก รัตนสุวรรณ',
    degree: 'LL.M. Employment Law (LSE) • เนติบัณฑิตไทย',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABxgpjytlzJ4LDz2GLXqFnEw3AISJAnbj5afp5HuPyEl6e2i4mmCqTjpaXM9j02AAnsN9-r9MghntEKPRHWky_AQVwykrhY2kRXWzsu9c2N8t7f08Czx3N_6KTlmJSf0USs_AQ3tZzcWtLw_KCdjFgk4eNGeD-L1SquiJ27nZfR6uMgImIbna_3N-P6v8kv2iLWr4ERZaCRifHgYXNBxe3NAYwgCZj2F6uRSx4syeI6WG_Cm63CVuLcA',
    expYears: 14,
    isDisplayed: true,
    badge: 'Partner',
    bio: 'ผู้เชี่ยวชาญข้อพิพาทแรงงาน สัญญาจ้างผู้บริหาร และการวางแผนมรดกครอบครัว'
  },
  {
    id: 'senior-assoc-anucha',
    order: 5,
    name: 'ทนายอนุชา ชาญณรงค์',
    nameEn: 'Anucha Channarong',
    role: 'Senior Associate (Civil & Commercial)',
    roleTh: 'ทนายความอาวุโส (คดีแพ่ง & พาณิชย์)',
    department: 'litigation',
    departmentLabel: 'สายงานคดีและระงับข้อพิพาท',
    reportsTo: 'head-litigation',
    reportsToLabel: 'รายงานตรงต่อ: ทนายเกียรติศักดิ์ วงศ์พิสิฐ',
    degree: 'น.บ. มหาวิทยาลัยธรรมศาสตร์ • เนติบัณฑิตไทย',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxaHK3AglMaQ0b9QDSE7UaXmMLhJ2FtIzl0nfKkrGW05W_zafQCd22Gdnd-1nlbGMEtUiF6Eqkkkp_hTtghC6p4GZQw0mQ9lNBY8UsGJu8ygN67Ri-2fL9jH3Qm5pJQXHFxVW54FMb9rMG9bSd6Iyx6M_W0NBgONy_l5etao9BH9j80P0SjbKjXjQb6zMiZATH_fiZXpI9l_QgGkjMiPy4wKcNqd5jxuhyKG1e7UN81GgiNCF6aQBCpA',
    initials: 'อน',
    expYears: 12,
    isDisplayed: true
  },
  {
    id: 'assoc-kanda',
    order: 6,
    name: 'ทนายกานดา ศรีสวัสดิ์',
    nameEn: 'Kanda Srisawat',
    role: 'Associate (Execution & Asset Recovery)',
    roleTh: 'ทนายความประจำสำนัก (การบังคับคดี)',
    department: 'litigation',
    departmentLabel: 'สายงานคดีและระงับข้อพิพาท',
    reportsTo: 'head-litigation',
    reportsToLabel: 'รายงานตรงต่อ: ทนายเกียรติศักดิ์ วงศ์พิสิฐ',
    degree: 'น.บ. จุฬาลงกรณ์มหาวิทยาลัย',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCG87dDxm5KIlP3iUb6waQVL324E08cyio_0otKUAz8VP0UHEbjq41u6_Hjo39n91j7dVVQuC8nbrG8LCBWp17i32IqTazF6qpiRfJCg98aczkh3NaL70L6wSeEDFasbYqlAk9nQ6TOC0iudbYJ_qjUQRtZKp8jdbJNS7iY3lLc_EiRk5iZVUklcYCQy4-xm-RqPXoGOCeX35eMc_deAUe0LYJ-8abAyP4EYc4-EfbUiHgxzfeLt6ZBPQ',
    initials: 'กศ',
    expYears: 8,
    isDisplayed: true
  },
  {
    id: 'counsel-chanon',
    order: 7,
    name: 'ทนายชานนท์ ปรีชาธรรม',
    nameEn: 'Chanon Preechatham',
    role: 'Corporate Legal Counsel',
    roleTh: 'ที่ปรึกษากฎหมายองค์กรและสัญญาร่วมค้า',
    department: 'corporate',
    departmentLabel: 'สายงานที่ปรึกษากฎหมายองค์กรและธุรกิจ',
    reportsTo: 'head-corporate',
    reportsToLabel: 'รายงานตรงต่อ: ดร. กรกนก รัตนสุวรรณ',
    degree: 'LL.M. Business Law • เนติบัณฑิตไทย',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCe0YnaHhfF2D0qClAoDPfcPNyD-dS6W5hkbbm9IWg1w1Q-BcL4sPks7a0S6VxO4vj__NupTRLcql_XzB6N95eN8LXfuQuf3h6JeopQCD4NJNyj7GZG01JuOroiM0PaKQMynqnkWWD3x1q48IMbRY7RTFMag4VvTDHyFxCs7ZAG4bfjCBscSVBJ2-vuaROY1EalaqyzO7TaTaQu1m754xva13QU0UTAhzTm4oWNpSIgM-0-d1uToZPXEA',
    initials: 'ชป',
    expYears: 10,
    isDisplayed: true
  },
  {
    id: 'specialist-pimonporn',
    order: 8,
    name: 'นิติกรพิมลพร สิทธิเวช',
    nameEn: 'Pimonporn Sitthivej',
    role: 'Contract Drafting Specialist',
    roleTh: 'ผู้เชี่ยวชาญการร่างสัญญาธุรกิจ (Specialist)',
    department: 'corporate',
    departmentLabel: 'สายงานที่ปรึกษากฎหมายองค์กรและธุรกิจ',
    reportsTo: 'head-corporate',
    reportsToLabel: 'รายงานตรงต่อ: ดร. กรกนก รัตนสุวรรณ',
    degree: 'น.บ. เกียรตินิยม มหาวิทยาลัยธรรมศาสตร์',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABxgpjytlzJ4LDz2GLXqFnEw3AISJAnbj5afp5HuPyEl6e2i4mmCqTjpaXM9j02AAnsN9-r9MghntEKPRHWky_AQVwykrhY2kRXWzsu9c2N8t7f08Czx3N_6KTlmJSf0USs_AQ3tZzcWtLw_KCdjFgk4eNGeD-L1SquiJ27nZfR6uMgImIbna_3N-P6v8kv2iLWr4ERZaCRifHgYXNBxe3NAYwgCZj2F6uRSx4syeI6WG_Cm63CVuLcA',
    initials: 'พส',
    expYears: 6,
    isDisplayed: true
  },
  {
    id: 'assoc-teeradej',
    order: 9,
    name: 'ทนายธีรเดช นรินทร์สุข',
    nameEn: 'Theeradej Narinsuk',
    role: 'Employment Associate',
    roleTh: 'ทนายความคดีแรงงานสัมพันธ์และเลิกจ้าง',
    department: 'labor',
    departmentLabel: 'สายงานกฎหมายแรงงาน ครอบครัว และมรดก',
    reportsTo: 'head-labor',
    reportsToLabel: 'รายงานตรงต่อ: ทนายวรภัทร ชลธิชา',
    degree: 'น.บ. มหาวิทยาลัยรามคำแหง • เนติบัณฑิตไทย',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxaHK3AglMaQ0b9QDSE7UaXmMLhJ2FtIzl0nfKkrGW05W_zafQCd22Gdnd-1nlbGMEtUiF6Eqkkkp_hTtghC6p4GZQw0mQ9lNBY8UsGJu8ygN67Ri-2fL9jH3Qm5pJQXHFxVW54FMb9rMG9bSd6Iyx6M_W0NBgONy_l5etao9BH9j80P0SjbKjXjQb6zMiZATH_fiZXpI9l_QgGkjMiPy4wKcNqd5jxuhyKG1e7UN81GgiNCF6aQBCpA',
    initials: 'ธน',
    expYears: 9,
    isDisplayed: true
  },
  {
    id: 'assoc-nittaya',
    order: 10,
    name: 'ทนายนิตยา วัฒนไพบูลย์',
    nameEn: 'Nittaya Wattanapaiboon',
    role: 'Estate & Family Associate',
    roleTh: 'ผู้ช่วยทนายความฝ่ายคดีครอบครัวและพินัยกรรม',
    department: 'labor',
    departmentLabel: 'สายงานกฎหมายแรงงาน ครอบครัว และมรดก',
    reportsTo: 'head-labor',
    reportsToLabel: 'รายงานตรงต่อ: ทนายวรภัทร ชลธิชา',
    degree: 'น.บ. มหาวิทยาลัยเชียงใหม่',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCG87dDxm5KIlP3iUb6waQVL324E08cyio_0otKUAz8VP0UHEbjq41u6_Hjo39n91j7dVVQuC8nbrG8LCBWp17i32IqTazF6qpiRfJCg98aczkh3NaL70L6wSeEDFasbYqlAk9nQ6TOC0iudbYJ_qjUQRtZKp8jdbJNS7iY3lLc_EiRk5iZVUklcYCQy4-xm-RqPXoGOCeX35eMc_deAUe0LYJ-8abAyP4EYc4-EfbUiHgxzfeLt6ZBPQ',
    initials: 'นว',
    expYears: 5,
    isDisplayed: true
  }
];

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'art-m-and-a',
    title: 'กลยุทธ์การตรวจสอบสถานะทางกฎหมาย (Legal Due Diligence) ในการควบรวมกิจการ M&A เพื่อป้องกันความเสี่ยงสัญญาและหนี้สินแฝง',
    slug: 'legal-due-diligence-ma-strategy',
    summary: 'เจาะลึกขั้นตอนการประเมินความเสี่ยงทางกฎหมาย พันธสัญญาหนี้สินที่ซ่อนเร้น และข้อพิจารณาสำคัญด้านใบอนุญาตก่อนการเข้าซื้อกิจการบริษัทจำกัด เพื่อเสริมสร้างความได้เปรียบเชิงโครงสร้างภาษีและการคุ้มครองมูลค่าสินทรัพย์สูงสุด',
    content: `## นิยามและขอบเขตของการตรวจสอบ Legal Due Diligence

ในการเข้าซื้อหรือควบรวมกิจการในบริบทของนิติบุคคลไทย การตรวจสอบสถานะทางกฎหมายมิใช่เป็นเพียงระเบียบพิธีการทางเอกสาร (Procedural formality) แต่เป็นเครื่องมือเชิงกลยุทธ์ในการค้นพบความเสี่ยงที่ยังไม่ปรากฏในงบการเงิน เพื่อให้ผู้ซื้อสามารถปรับราคาเสนอซื้อ (Purchase Price Adjustment) หรือกำหนดเงื่อนไขชดใช้ความเสียหาย (Indemnity) ได้อย่างรัดกุม

ขอบเขตสำคัญที่ทีมที่ปรึกษากฎหมาย Hongyok Law ดำเนินการตรวจสอบโดยละเอียด มักครอบคลุม 6 เสาหลักขององค์กรเป้าหมาย:
1. **เอกสารและโครงสร้างองค์กร:** หนังสือบริคณห์สนธิ บัญชีรายชื่อผู้ถือหุ้น (บอจ.5) มติที่ประชุมกรรมการและผู้ถือหุ้นย้อนหลัง 3–5 ปี เพื่อตรวจทานความถูกต้องของการออกหุ้น
2. **ใบอนุญาตประกอบธุรกิจ:** ใบอนุญาตประกอบธุรกิจคนต่างด้าว (FBL) สิทธิประโยชน์ทางภาษีจาก BOI รวมถึงใบอนุญาตโรงงานและสิ่งแวดล้อมเฉพาะทาง
3. **สัญญาทางการค้าที่สำคัญ:** สัญญาจำหน่ายสินค้าหลัก สัญญาเงินกู้ธนาคาร สัญญาเช่าอสังหาริมทรัพย์ระยะยาว และข้อตกลงห้ามแข่งขันทางการค้า
4. **ข้อพิพาทและคดีความคั่งค้าง:** การตรวจสอบสารบบศาลยุติธรรม ศาลล้มละลายกลาง อนุญาโตตุลาการ และข้อร้องเรียนจากหน่วยงานกำกับดูแลของรัฐ
5. **ภาระผูกพันด้านแรงงานและสวัสดิการ:** สัญญาจ้างผู้บริหาร กองทุนสำรองเลี้ยงชีพ ข้อพิพาทสหภาพแรงงาน
6. **การคุ้มครองข้อมูลส่วนบุคคลและทรัพย์สินทางปัญญา:** การปฏิบัติตาม พ.ร.บ. PDPA และกรรมสิทธิ์ในเครื่องหมายการค้า สิทธิบัตร

---

### จุดตรวจสอบสัญญาสำคัญ (Key Contractual Pitfalls) ที่พบบ่อย

จากประสบการณ์ในการปิดดีล M&A มูลค่าสูง ความเสียหายมักไม่ได้เกิดจากข้อพิพาทคดีที่เปิดเผย แต่เกิดจากกับดักในสัญญาที่ถูกละเลย การสแกนสัญญาเชิงลึกจำเป็นต้องมุ่งเน้น 3 จุดวิกฤติหลัก:
- **ข้อสัญญาจำกัดการเปลี่ยนอำนาจควบคุม (Change of Control Clauses):** สัญญาคู่ค้าหลักหรือสัญญาเงินกู้กับสถาบันการเงินมักระบุว่า หากมีการเปลี่ยนแปลงผู้ถือหุ้นเกินกว่าร้อยละ 50 หรือเปลี่ยนอำนาจบริหาร จะถือเป็นเหตุผิดสัญญา (Event of Default) ทันที
- **ภาระหนี้สินที่อาจเกิดขึ้นในอนาคต (Contingent Liabilities) และการค้ำประกัน:** การตรวจสอบภาระหนี้ค้ำประกันไขว้ (Cross-Guarantee) ระหว่างบริษัทเป้าหมายกับบริษัทย่อยหรือกรรมการส่วนบุคคล
- **การไม่ปฏิบัติตามกฎหมายคุ้มครองข้อมูลส่วนบุคคล (PDPA) และทรัพย์สินทางปัญญา (IP):** มูลค่ากิจการอาจลดลงหากละเมิดสิทธิบัตรหรือจัดเก็บข้อมูลขัดต่อกฎหมาย

---

### มาตรการบรรเทาความเสี่ยงในสัญญาซื้อขาย (SPA & Indemnity)

1. **เงื่อนไขบังคับก่อน (Conditions Precedent - CPs):** ผู้ขายต้องแก้ไขปัญหาข้อพิพาทหรือโอนกรรมสิทธิ์ให้เสร็จสิ้นก่อนชำระเงินค่าหุ้นงวดสุดท้าย
2. **การกันเงินค้ำประกันไว้ในบัญชีดูแลผลประโยชน์ (Escrow Account):** หักเงินค่าซื้อขาย 10–20% ฝากไว้กับ Escrow Agent 12–24 เดือน
3. **ข้อสัญญาชดใช้ความเสียหายแบบเจาะจง (Specific Indemnity):** รับผิดชอบชดใช้เต็มจำนวน (Dollar-for-Dollar) สำหรับประเด็นที่พบใน Due Diligence
4. **ข้อกำหนดหลังการปิดดีล (Post-Closing Covenants):** ห้ามผู้ขายดำเนินธุรกิจแข่งขัน (Non-Compete) และห้ามชักชวนพนักงานหลัก (Non-Solicitation) อย่างน้อย 3 ปี`,
    category: 'กฎหมายธุรกิจและองค์กร',
    author: 'ดร. กรกนก รัตนสุวรรณ',
    authorRole: 'หัวหน้าฝ่ายกฎหมายธุรกิจและ M&A • เนติบัณฑิตไทย • LL.D.',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCG87dDxm5KIlP3iUb6waQVL324E08cyio_0otKUAz8VP0UHEbjq41u6_Hjo39n91j7dVVQuC8nbrG8LCBWp17i32IqTazF6qpiRfJCg98aczkh3NaL70L6wSeEDFasbYqlAk9nQ6TOC0iudbYJ_qjUQRtZKp8jdbJNS7iY3lLc_EiRk5iZVUklcYCQy4-xm-RqPXoGOCeX35eMc_deAUe0LYJ-8abAyP4EYc4-EfbUiHgxzfeLt6ZBPQ',
    date: '18 พฤษภาคม 2567',
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeyp5pV1oQE2M6uLGvZYMYzSQvAIG4o1xGyeUwnOImwYAIXwLorcr_zE1qDpo5l6RtYGBfiIraYwIXywBLVQWO6-FeZKUwvWCiBwJ8OS_GMo0WjBKsE8geb69pUQm_EUp4PaahIaq0vXhYA1L6-Wpjy3Jnumdm7wi69K4mmlCklquC-vVqpt7Xp6W2v78k7zPWzfXc5EJWzmVyu7dJb1HQGesPAgXVr46V6M3o56HyzAo_v7NLJBoEOQ',
    tags: ['LegalDueDiligence', 'ควบรวมกิจการ', 'สัญญาธุรกิจ', 'ที่ปรึกษากฎหมาย', 'HONGYOKLAW'],
    views: 5110,
    isPublished: true,
    isFeatured: true,
    coverFit: 'original',
    coverWidth: 'wide',
    readTimeMinutes: 7,
    status: 'published'
  },
  {
    id: 'art-nda',
    title: 'ข้อควรระวังในการทำสัญญาจ้างและข้อตกลงรักษาความลับ (NDA) สำหรับองค์กร',
    slug: 'employment-contract-nda-precautions',
    summary: 'เจาะลึกเงื่อนไขสำคัญที่นายจ้างและพนักงานต้องเข้าใจ เพื่อป้องกันการฟ้องร้องทางแพ่งในอนาคตและรักษาความลับทางการค้าภายใต้กรอบคำพิพากษาฎีกา',
    content: `การทำข้อตกลงรักษาความลับ (Non-Disclosure Agreement: NDA) เป็นเครื่องมือสำคัญในการปกป้องความลับทางการค้า องค์ประกอบสำคัญต้องระบุขอบเขตข้อมูลลับ ระยะเวลาการคุ้มครอง และข้อยกเว้นการเปิดเผยข้อมูลตามคำสั่งศาลหรือหน่วยงานกำกับดูแลอย่างรัดกุม`,
    category: 'กฎหมายธุรกิจและองค์กร',
    author: 'ดร. กรกนก รัตนสุวรรณ',
    date: '18 พฤษภาคม 2567',
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCf7FW6xhKXhAv0IccVsfp0u3-hGIH7syz_sdemB2tLHue0Tc4_ur1gaF0Th2AHRNyXHv4WBI9fpf4eI_wYwq_Bys7V2cbFMYfgD8B-h1EZkUo4tp2B9VJFc7vo3H1akk8Mx-EIqF-L3jOI-pOlcy_aTvX5glYCWGNlXGzlH5OgvkhAjB36WVLojScmJJdrI9AEHnJtsne_ADNBWzR6ELSpgxTEeK9E7cFmDJk3eP0p62J2kyK-RKVTVQ',
    tags: ['NDA', 'สัญญาจ้าง', 'ความลับทางการค้า'],
    views: 3420,
    isPublished: true,
    coverFit: 'original',
    coverWidth: 'wide',
    readTimeMinutes: 4,
    status: 'published'
  },
  {
    id: 'art-labor-severance',
    title: 'แนวทางปฏิบัติการเลิกจ้างตาม พ.ร.บ. คุ้มครองแรงงาน ค่าชดเชยที่ถูกต้อง',
    slug: 'labor-protection-severance-guidelines',
    summary: 'หลักเกณฑ์การจ่ายค่าชดเชย การบอกกล่าวล่วงหน้า และข้อกฎหมายที่นายจ้างมักมองข้ามอันอาจนำไปสู่คดีเลิกจ้างไม่เป็นธรรมและข้อพิพาทแรงงาน',
    content: `ตามพระราชบัญญัติคุ้มครองแรงงาน พ.ศ. 2541 อัตราค่าชดเชยจะคำนวณตามอายุงานของลูกจ้าง เริ่มตั้งแต่ 30 วันสำหรับอายุงาน 120 วันขึ้นไป จนถึง 400 วันสำหรับอายุงาน 20 ปีขึ้นไป การเลิกจ้างโดยไม่มีความผิดจำเป็นต้องบอกกล่าวล่วงหน้าตามงวดการจ่ายค่าจ้าง`,
    category: 'กฎหมายแรงงานและการจ้างงาน',
    author: 'ทนายวรภัทร ชลธิชา',
    date: '10 พฤษภาคม 2567',
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqq6UkLqxqRSTbYcJdo21Xbw-ANlmgH_OLUUOUEHjNJXp4kYEo7NiAzM5zMRsaQEtFlUnjPvXkeZX2TluFM25xZfsy_c-nLMsx8_BQbFwdjIZUpzgfMrDAMiHOWaqBotEo_M3aOd0SUPnUrFWNMfuVQcYlAD9Nx5yLmast4AIhKv5lJyrm--nACIWBwZkqW6izSys_8APjE-DjL25tsuEiR9dpajwwOlN_rpKOVmzmb2wQp1vPUIKhcg',
    tags: ['กฎหมายแรงงาน', 'เลิกจ้าง', 'ค่าชดเชย'],
    views: 1980,
    isPublished: true,
    coverFit: 'original',
    coverWidth: 'wide',
    readTimeMinutes: 6,
    status: 'published'
  },
  {
    id: 'art-will-estate',
    title: 'การทำพินัยกรรมอย่างถูกต้องตามกฎหมาย ป้องกันปัญหาข้อพิพาทกองมรดก',
    slug: 'valid-will-inheritance-dispute-prevention',
    summary: 'รูปแบบพินัยกรรม 5 ชนิด และพยานที่กฎหมายกำหนด ให้พินัยกรรมมีผลสมบูรณ์และบังคับใช้ได้จริงตามประมวลกฎหมายแพ่งและพาณิชย์',
    content: `ประมวลกฎหมายแพ่งและพาณิชย์กำหนดรูปแบบพินัยกรรมไว้ 5 แบบ ได้แก่ แบบเขียนเองทั้งฉบับ แบบธรรมดา แบบเอกสารฝ่ายเมือง แบบเอกสารลับ และแบบทำด้วยวาจา แต่ละแบบมีข้อกำหนดเรื่องลายมือชื่อ พยาน และการจดทะเบียนต่างกัน`,
    category: 'กฎหมายครอบครัวและมรดก',
    author: 'ทนายวรภัทร ชลธิชา',
    date: '2 พฤษภาคม 2567',
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCblZ1xZBpfXhyLrv190PD_jvAW3GdXNWUV1jGtzCYMUCJ8CL2p04SJfmBLf8EWFG5oth6m2Wi6kI4SM7wIy-cci9dlR0r34UB319LSDsHva9FHvGDfUssBhOFdG0qIkk3SW9gOBr6Zv3VAuUB8hh4UhaYaawT0kquHh5HLef_cSKXqNb2DyHVZhyub9YSQ-6Y3xWfo-ia2o4Ej7dDaDvSRLg80-Cg43C5wjeTquDMbn8nBliiBJSppUg',
    tags: ['พินัยกรรม', 'มรดก', 'ครอบครัว'],
    views: 2840,
    isPublished: true,
    coverFit: 'original',
    coverWidth: 'wide',
    readTimeMinutes: 5,
    status: 'published'
  },
  {
    id: 'art-civil-execution',
    title: 'เทคนิคการบังคับคดีแพ่งและการติดตามทรัพย์สินลูกหนี้ตามคำพิพากษาศาล',
    slug: 'civil-judgment-execution-asset-tracing',
    summary: 'แนวทางการสืบทรัพย์ ยึด อายัดทรัพย์สินของลูกหนี้อย่างรวดเร็ว ก่อนการถ่ายโอนทรัพย์สินหรือการยักย้ายถ่ายเทในระหว่างดำเนินคดี',
    content: `เมื่อชนะคดีและศาลออกคำบังคับและหมายบังคับคดีแล้ว โจทก์มีระยะเวลาบังคับคดี 10 ปี การสืบทรัพย์เชิงลึกทั้งบัญชีเงินฝาก กรรมสิทธิ์ที่ดิน หุ้นในบริษัท และสิทธิเรียกร้องจะช่วยให้การชำระหนี้สัมฤทธิ์ผลอย่างแท้จริง`,
    category: 'คดีแพ่งและพาณิชย์',
    author: 'ทนายเกียรติศักดิ์ วงศ์พิสิฐ',
    date: '24 เมษายน 2567',
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaA8PRP1TsJAu71p3sxSBnSYjZGAdlF0M-LJMQPefrN72BOU93AFZCf6jJQzxgduOl3HKZrarA7coxxjima4aVReYdp3yRI4IlvCItKf8Go3xmEhwJG6lzUTFciWaeqiYCJdPOUXtAmXnHMplYSkPOwe4_qgHMdjrBfr4G8b-GBpAfDfZz2jnuWGCiuvqy20JZcO4S2fYmc1JJJKbcVhImLpwfsUHvzKvgKaNwxGgAkvPQQj5QFPt__w',
    tags: ['บังคับคดี', 'สืบทรัพย์', 'คดีแพ่ง'],
    views: 5110,
    isPublished: true,
    coverFit: 'original',
    coverWidth: 'wide',
    readTimeMinutes: 7,
    status: 'published'
  },
  {
    id: 'art-pdpa-directors',
    title: 'ความรับผิดชอบของกรรมการบริษัทและการปฏิบัติตามกฎหมายคุ้มครองข้อมูลส่วนบุคคล (PDPA)',
    slug: 'directors-liability-pdpa-compliance',
    summary: 'สำรวจมาตรการคุ้มครองข้อมูลส่วนบุคคลที่ทุกบริษัทต้องมี โทษทางแพ่ง อาญา และมาตรการป้องกันความเสี่ยงของฝ่ายบริหาร',
    content: `พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 มีบทลงโทษทั้งโทษปรับทางปกครองสูงสุด 5 ล้านบาท และโทษจำคุกสำหรับกรรมการผู้มีอำนาจ หากการละเมิดเกิดจากการสั่งการหรือละเลยการปฏิบัติหน้าที่`,
    category: 'กฎหมายธุรกิจและองค์กร',
    author: 'นิติกรพิมลพร สิทธิเวช',
    date: '15 เมษายน 2567',
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQKfQv-3P4srzUsqJIqqR9Lr9kiWJ0HUmdb1g_PoAxvqmYukodQ1r9Gnz3V0epwdjEGqL9yharnIS9W92OKAJgqZPz1bAS-UtSj9nFnGzwNKcgC52_TvkM-YlDJYEzfhNF2RZQfZr80whY0NufOnJjMQ0Y3_pK87NJq-iMoz_W6PF2TDs7dTRu5bBFSiMpNMmTpPsjF7WXXuiYhZD2IOTTfPk-T-xhWIXSOjxO1auvXK3d4PXBYKeB_Q',
    tags: ['PDPA', 'กรรมการบริษัท', 'การคุ้มครองข้อมูล'],
    views: 1980,
    isPublished: true,
    coverFit: 'original',
    coverWidth: 'wide',
    readTimeMinutes: 5,
    status: 'published'
  },
  {
    id: 'art-adr-arbitration',
    title: 'การระงับข้อพิพาททางเลือก (ADR): อนุญาโตตุลาการและการไกล่เกลี่ยข้อพิพาทธุรกิจ',
    slug: 'alternative-dispute-resolution-arbitration',
    summary: 'ข้อดีของการระงับข้อพิพาทนอกศาลเพื่อรักษาความลับทางการค้าและประหยัดเวลาการดำเนินคดีสำหรับสัญญาพาณิชย์ระหว่างประเทศ',
    content: `อนุญาโตตุลาการ (Arbitration) และการไกล่เกลี่ย (Mediation) ช่วยรักษาความลับทางการค้าได้ 100% และคำชี้ขาดสามารถนำไปบังคับใช้ในกว่า 160 ประเทศตามอนุสัญญาแห่งนิวยอร์ก 1958`,
    category: 'คดีแพ่งและพาณิชย์',
    author: 'ดร. กรกนก รัตนสุวรรณ',
    date: '8 เมษายน 2567',
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9omWxSHYuIx48yydPKYJs1732v_PWlpKlWTYX2-yG62yai9WRZbfMpAtS5mbgO7Jav5ZJ0seYEiEU__g6pfSZFbHVo2Bt3v17ChYPQkNtLiDOQdNjffidtcxBXcJf4zYmrLVfTpNSObLBDruiB3UbokQyOlkLcVuMXOI7E3wDSLm_dYvf7VkzE1Wzd0M1v7YQH44rrUGD4oUYSyXH7BBCvGoS6GNBXXJg-Za6b8C2NoXyoHNncAHKKw',
    tags: ['อนุญาโตตุลาการ', 'ADR', 'ข้อพิพาทการค้า'],
    views: 2840,
    isPublished: true,
    readTimeMinutes: 6,
    status: 'published'
  },
  {
    id: 'art-draft-pdpa',
    title: 'มาตรฐานความรับผิดและบทลงโทษทางอาญาภายใต้ พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA)',
    slug: 'criminal-liability-pdpa-standard',
    summary: 'บทวิเคราะห์โทษทางอาญาและแนวทางการสอบสวนของคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล',
    content: `ฉบับตรวจทานที่ 2 กำลังอยู่ระหว่างการรับรองจากฝ่ายบริหาร`,
    category: 'กฎหมายธุรกิจและองค์กร',
    author: 'นิติกรพิมลพร สิทธิเวช',
    date: '21 พฤษภาคม 2567',
    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQKfQv-3P4srzUsqJIqqR9Lr9kiWJ0HUmdb1g_PoAxvqmYukodQ1r9Gnz3V0epwdjEGqL9yharnIS9W92OKAJgqZPz1bAS-UtSj9nFnGzwNKcgC52_TvkM-YlDJYEzfhNF2RZQfZr80whY0NufOnJjMQ0Y3_pK87NJq-iMoz_W6PF2TDs7dTRu5bBFSiMpNMmTpPsjF7WXXuiYhZD2IOTTfPk-T-xhWIXSOjxO1auvXK3d4PXBYKeB_Q',
    tags: ['PDPA', 'โทษอาญา'],
    views: 0,
    isPublished: false,
    readTimeMinutes: 5,
    status: 'draft'
  }
];

export const INITIAL_INQUIRIES: InquiryMessage[] = [
  {
    id: 'INQ-2024-042',
    clientName: 'คุณกิตติศักดิ์ เจริญกิจการุณย์',
    company: 'บจก. สยามเทรดดิ้ง กรุ๊ป (Siam Trading Group Co., Ltd.)',
    phone: '081-892-XXXX',
    email: 'kittisak@siamtrading.co.th',
    category: 'สัญญาธุรกิจ M&A',
    urgency: 'urgent',
    urgencyLabel: 'ด่วนมาก (Urgent)',
    subject: 'ขอรับคำปรึกษาการร่างสัญญา Shareholder Agreement และควบรวมกิจการ (M&A)',
    message: `เรียน สถาบันกฎหมาย HONGYOK LAW และท่านหัวหน้าฝ่ายกฎหมายธุรกิจ M&A

ทางบริษัท สยามเทรดดิ้ง กรุ๊ป จำกัด กำลังอยู่ในช่วงเตรียมการเข้าทำสัญญาควบรวมกิจการกับคู่ค้าระหว่างประเทศ และมีการปรับโครงสร้างผู้ถือหุ้นใหม่สำหรับการระดมทุนรอบ Series A มูลค่าประมาณ 85 ล้านบาท

พวกเรามีความประสงค์จะขอคำปรึกษาและว่าจ้างทางสำนักงานในประเด็นสำคัญ ดังนี้:
1. การตรวจสอบและร่างสัญญาผู้ถือหุ้น (Shareholder Agreement): เพื่อให้ครอบคลุมเงื่อนไขสิทธิพิเศษ Tag-Along, Drag-Along, Anti-Dilution และเงื่อนไขห้ามแข่งขันทางการค้า (Non-Compete Clause)
2. การให้คำแนะนำการทำ Legal Due Diligence: กรอบตรวจสอบเบื้องต้นก่อนการลงนามในสัญญาจะซื้อจะขายหุ้น (Share Purchase Agreement - SPA)
3. ประสงค์ขอนัดหมายเวลาเพื่อเข้าพบ: ดร. กรกนก รัตนสุวรรณ หรือ นายหงษ์หยก ธนสิทธิ์ ณ สำนักงานอาคารหงษ์หยกทาวเวอร์ ในช่วงสัปดาห์หน้า วันพฤหัสบดีที่ 30 พฤษภาคม 2567 เวลา 10:30 น.

ขอความกรุณาติดต่อกลับทางเบอร์โทรศัพท์ที่ระบุไว้เพื่อยืนยันคิวนัดหมายล่วงหน้า ขอบพระคุณอย่างยิ่งครับ`,
    receivedAt: '22 พฤษภาคม 2567',
    receivedTime: '14:15 น.',
    unread: true,
    status: 'in_progress',
    statusLabel: 'กำลังติดต่อกลับเพื่อนัดหมาย',
    assignedLawyer: 'ดร. กรกนก รัตนสุวรรณ (Partner M&A)',
    urgencyIndex: 88,
    attachments: [
      { name: 'Brief_Project_Overview_May2024.pdf', size: '2.4 MB', type: 'PDF' }
    ],
    internalNotes: [
      { author: 'ทนายหงษ์หยก ธนสิทธิ์', text: 'มอบหมายให้ ดร. กรกนก รัตนสุวรรณ เป็นผู้รับผิดชอบหลักเนื่องจากติดประเด็นควบรวมธุรกิจ (Cross-border M&A)', time: '14:20 น.', tag: 'Auto-Assigned' },
      { author: 'ระบบอัตโนมัติ (Juris Bot)', text: 'ส่งข้อความยืนยันการรับเรื่องเบื้องต้นไปยังหมายเลข 081-892-XXXX เรียบร้อยแล้ว', time: '14:16 น.', tag: 'SMS Notification' }
    ]
  },
  {
    id: 'INQ-2024-041',
    clientName: 'พญ. วราภรณ์ สถิตย์กุล',
    company: 'โรงพยาบาลเอกชน (Bangkok Private Care)',
    phone: '089-445-XXXX',
    email: 'varaporn@bangkokcare.med',
    category: 'กฎหมายการแพทย์ & PDPA',
    urgency: 'high',
    urgencyLabel: 'ความสำคัญสูง',
    subject: 'ต้องการที่ปรึกษาเฉพาะทางด้านการตรวจสอบข้อปฏิบัติตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล',
    message: 'ทางโรงพยาบาลต้องการให้ตรวจสอบนโยบาย Data Privacy และข้อกำหนด consent ของคนไข้ในระบบเวชระเบียนคลาวด์ เพื่อป้องกันข้อร้องเรียนจากผู้รับบริการ',
    receivedAt: '21 พฤษภาคม 2567',
    receivedTime: '17:40 น.',
    unread: true,
    status: 'pending',
    statusLabel: 'รอเปิดตรวจ',
    assignedLawyer: 'ทนายวรภัทร ชลธิชา',
    urgencyIndex: 75
  },
  {
    id: 'INQ-2024-040',
    clientName: 'คุณสมชาย อัศวรุ่งเรือง',
    company: 'บุคคลธรรมดา (Private Client)',
    phone: '086-778-XXXX',
    email: 'somchai.asawa@gmail.com',
    category: 'จัดการมรดก & พินัยกรรม',
    urgency: 'normal',
    urgencyLabel: 'ปกติ',
    subject: 'ขอปรึกษาแนวทางการทำพินัยกรรมฝ่ายเมืองและการแบ่งทรัพย์สินมรดกที่ดิน',
    message: 'ต้องการนัดหมายเข้าพบทนายความเพื่อปรึกษาการร่างพินัยกรรมให้ครอบคลุมทรัพย์สินที่ดินในย่านเพลินจิต และพอร์ตการลงทุนในต่างประเทศ',
    receivedAt: '18 พฤษภาคม 2567',
    receivedTime: '09:15 น.',
    unread: true,
    status: 'scheduled',
    statusLabel: 'นัดหมายแล้ว',
    assignedLawyer: 'ทนายวรภัทร ชลธิชา',
    urgencyIndex: 60
  },
  {
    id: 'INQ-2024-039',
    clientName: 'คุณธนพล วงศ์สวัสดิ์',
    company: 'บริษัท พัฒนาสินทรัพย์ จำกัด',
    phone: '082-334-XXXX',
    email: 'tanapol@assetdev.co.th',
    category: 'ระงับข้อพิพาท & THAC',
    urgency: 'normal',
    urgencyLabel: 'ปกติ',
    subject: 'สอบถามกระบวนการยื่นข้อพิพาทต่อสถาบันอนุญาโตตุลาการ (THAC)',
    message: 'ทางบริษัทได้ส่งเอกสารข้อสัญญาให้ทนายพงษ์หยกตรวจสอบเบื้องต้นแล้ว ขอทราบกำหนดการและค่าธรรมเนียมขั้นตอนถัดไปครับ',
    receivedAt: '15 พฤษภาคม 2567',
    receivedTime: '11:20 น.',
    unread: false,
    status: 'replied',
    statusLabel: 'ตอบแล้ว',
    assignedLawyer: 'นายหงษ์หยก ธนสิทธิ์',
    urgencyIndex: 45
  },
  {
    id: 'INQ-2024-038',
    clientName: 'คุณศิริพร เลิศประเสริฐ',
    company: 'ห้างหุ้นส่วนจำกัด วังทองเจริญยนต์',
    phone: '085-112-XXXX',
    email: 'siriporn@wangthong.co.th',
    category: 'คดีแพ่ง & การค้า',
    urgency: 'normal',
    urgencyLabel: 'ปกติ',
    subject: 'ปรึกษาคดีผิดสัญญาซื้อขายสินค้าอุตสาหกรรม',
    message: 'ส่งสำเนาหนังสือทวงถามหนี้ (Notice) เรียบร้อยแล้ว ขณะนี้รอการชำระหรือดำเนินการฟ้องร้องต่อศาลจังหวัดพระโขนง',
    receivedAt: '12 พฤษภาคม 2567',
    receivedTime: '16:05 น.',
    unread: false,
    status: 'closed',
    statusLabel: 'ปิดการสนทนาชั้นต้น',
    assignedLawyer: 'ทนายเกียรติศักดิ์ วงศ์พิสิฐ',
    urgencyIndex: 30
  }
];

export const INITIAL_MEDIA_ASSETS: MediaAsset[] = [
  {
    id: 'media-1',
    filename: 'hongyok_page_cover.png',
    title: 'แบนเนอร์หลัก Facebook Hongyok Law',
    dimensions: '2560 x 1440',
    sizeStr: '2.4 MB',
    category: 'banner',
    categoryLabel: 'แบนเนอร์หลัก',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9icF72y9hnTxXvCdgGAV23AOjpnmbMsXlu0GSRrtaEeWDH6kpPX14dt52BLaaE8tjWDmJqkqCCASgdfKLyVfplYqDPYQC5oowJPoR_95v868-GqL_YI-wi7Sd46soC9LOd8UjzOMVQQxwxxm8YW1ccmicN9zr_80NpQabj8qKp9WnrPPckpeNOqhpq-cLJgJByy8fmhpN2OnGjBRMz5Mn3Y_IaqnDP_JhZVRDtLS0RgQN0evna42lWFLSR7FE8ct0F0E',
    usageLabel: 'กำลังใช้งาน 3 หน้า',
    uploadDate: '18 ต.ค. 2024'
  },
  {
    id: 'media-2',
    filename: 'hongyok_swan_logo.png',
    title: 'ตราสัญลักษณ์หงษ์หยก (Swan Emblem Green)',
    dimensions: '1920 x 1920',
    sizeStr: '480 KB',
    category: 'logo',
    categoryLabel: 'ตราสัญลักษณ์',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDstbTr2WBuaY50ZaczlGgabUxM31k2nbyID0CXm78sIPQhSzv2ew-IaXMxw_8Si_LCDXH7H-c46p4db0JtuntC_JyavJHE6qWSnQ9qinbjGIFfnAV1QnAPk4d-OzY5vszuqoaHMBRe_zTu-5tLdPIy9OQUhCTAMfJo_kK-OV-d8Wy3189hX6yZuuBozhV5TWUbCABruzgyHAO3DDyen3mn7CRS8q6ErwOyvgdQ9kl60fVjmklcQb9CzvMkP88R9T_Edc',
    usageLabel: 'ไอคอนประจำแบรนด์',
    uploadDate: '15 ต.ค. 2024'
  },
  {
    id: 'media-3',
    filename: 'portrait_md_hongyok.jpg',
    title: 'ภาพโปรไฟล์กรรมการผู้จัดการ นายหงษ์หยก ธนสิทธิ์',
    dimensions: '1024 x 1024',
    sizeStr: '1.2 MB',
    category: 'portrait',
    categoryLabel: 'โปรไฟล์ทนาย',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCe0YnaHhfF2D0qClAoDPfcPNyD-dS6W5hkbbm9IWg1w1Q-BcL4sPks7a0S6VxO4vj__NupTRLcql_XzB6N95eN8LXfuQuf3h6JeopQCD4NJNyj7GZG01JuOroiM0PaKQMynqnkWWD3x1q48IMbRY7RTFMag4VvTDHyFxCs7ZAG4bfjCBscSVBJ2-vuaROY1EalaqyzO7TaTaQu1m754xva13QU0UTAhzTm4oWNpSIgM-0-d1uToZPXEA',
    usageLabel: 'รูปโปรไฟล์ผู้บริหาร',
    uploadDate: '12 ต.ค. 2024'
  },
  {
    id: 'media-4',
    filename: 'portrait_partner_kornkanok.jpg',
    title: 'ดร. กรกนก รัตนสุวรรณ - Partner M&A',
    dimensions: '1024 x 1024',
    sizeStr: '1.1 MB',
    category: 'portrait',
    categoryLabel: 'โปรไฟล์ทนาย',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCG87dDxm5KIlP3iUb6waQVL324E08cyio_0otKUAz8VP0UHEbjq41u6_Hjo39n91j7dVVQuC8nbrG8LCBWp17i32IqTazF6qpiRfJCg98aczkh3NaL70L6wSeEDFasbYqlAk9nQ6TOC0iudbYJ_qjUQRtZKp8jdbJNS7iY3lLc_EiRk5iZVUklcYCQy4-xm-RqPXoGOCeX35eMc_deAUe0LYJ-8abAyP4EYc4-EfbUiHgxzfeLt6ZBPQ',
    usageLabel: 'ใช้งานใน 2 หน้า',
    uploadDate: '10 ต.ค. 2024'
  },
  {
    id: 'media-5',
    filename: 'portrait_partner_kiattisak.jpg',
    title: 'ทนายเกียรติศักดิ์ - หัวหน้าแผนกคดีความ',
    dimensions: '1024 x 1024',
    sizeStr: '980 KB',
    category: 'portrait',
    categoryLabel: 'โปรไฟล์ทนาย',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxaHK3AglMaQ0b9QDSE7UaXmMLhJ2FtIzl0nfKkrGW05W_zafQCd22Gdnd-1nlbGMEtUiF6Eqkkkp_hTtghC6p4GZQw0mQ9lNBY8UsGJu8ygN67Ri-2fL9jH3Qm5pJQXHFxVW54FMb9rMG9bSd6Iyx6M_W0NBgONy_l5etao9BH9j80P0SjbKjXjQb6zMiZATH_fiZXpI9l_QgGkjMiPy4wKcNqd5jxuhyKG1e7UN81GgiNCF6aQBCpA',
    usageLabel: 'ใช้งานใน 2 หน้า',
    uploadDate: '08 ต.ค. 2024'
  },
  {
    id: 'media-6',
    filename: 'portrait_nicharee.jpg',
    title: 'ทนายวรภัทร ชลธิชา - แผนกแรงงานและมรดก',
    dimensions: '1024 x 1024',
    sizeStr: '1.0 MB',
    category: 'portrait',
    categoryLabel: 'โปรไฟล์ทนาย',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABxgpjytlzJ4LDz2GLXqFnEw3AISJAnbj5afp5HuPyEl6e2i4mmCqTjpaXM9j02AAnsN9-r9MghntEKPRHWky_AQVwykrhY2kRXWzsu9c2N8t7f08Czx3N_6KTlmJSf0USs_AQ3tZzcWtLw_KCdjFgk4eNGeD-L1SquiJ27nZfR6uMgImIbna_3N-P6v8kv2iLWr4ERZaCRifHgYXNBxe3NAYwgCZj2F6uRSx4syeI6WG_Cm63CVuLcA',
    usageLabel: 'ใช้งานใน 1 หน้า',
    uploadDate: '05 ต.ค. 2024'
  },
  {
    id: 'media-7',
    filename: 'kamala_office_citygate.jpg',
    title: 'อาคารลอนดอน ซิตี้เกท คอนโด สำนักงานกมลา ภูเก็ต',
    dimensions: '1920 x 1080',
    sizeStr: '1.8 MB',
    category: 'location',
    categoryLabel: 'สถานที่ & อาคาร',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJPmWL9vQq2xd9PEoT5JZgdlw-h7MM04xgzUy0EGtj38VjES83zNJnpP6vErgf5pGL1yzCSh4iJfwjOCPG9QIaSbOEPK9cy8b_lXNPGBC23yuJo0E9v9nsR-7GiI9aifO_Eh6Lg2VXJT_MAajiP6n2-O97B__JzQrofGRc_HgcV2humnhQaBC7r5lQuc3QJw83lnpqGF7Q_9BG-J1ou3XM3vbP6ZVcXUPAKgUkPhKFi3JkOR6akt2Nbw',
    usageLabel: 'ใช้งานใน 4 บทความ',
    uploadDate: '02 ต.ค. 2024'
  },
  {
    id: 'media-8',
    filename: 'courtroom_gavel.jpg',
    title: 'ค้อนศาลและหนังสือกฎหมายในห้องพิจารณาคดี',
    dimensions: '1376 x 768',
    sizeStr: '1.4 MB',
    category: 'article',
    categoryLabel: 'บทความคดีความ',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaA8PRP1TsJAu71p3sxSBnSYjZGAdlF0M-LJMQPefrN72BOU93AFZCf6jJQzxgduOl3HKZrarA7coxxjima4aVReYdp3yRI4IlvCItKf8Go3xmEhwJG6lzUTFciWaeqiYCJdPOUXtAmXnHMplYSkPOwe4_qgHMdjrBfr4G8b-GBpAfDfZz2jnuWGCiuvqy20JZcO4S2fYmc1JJJKbcVhImLpwfsUHvzKvgKaNwxGgAkvPQQj5QFPt__w',
    usageLabel: 'ใช้งานใน 8 บทความ',
    uploadDate: '28 ก.ย. 2024'
  },
  {
    id: 'media-9',
    filename: 'contract_signing.jpg',
    title: 'การลงนามสัญญาทางธุรกิจด้วยปากกาหมึกซึมและตราประทับ',
    dimensions: '1920 x 1080',
    sizeStr: '1.6 MB',
    category: 'contract',
    categoryLabel: 'สัญญาธุรกิจ',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXQql6L2xIHGsHB_paYuzOisuvFJidwWWHeSj0UOd22V4dSbcRJGWir-SPLNOgSyzKfLFvLBmqU1JUdGCx5crPUX-3rJox6bjKrIDJIWeujFt_FncKim1M4eXQ-AL6ZtS9u_w3U99V2zcnebspv6WunG9T_ukPJjoTxADtQadTm0f4uxnZfgBV8Bx7sV3FI0JJmen6qNoD5nPVId4B8MZYAIV_be9BQwJHV_aIY4hDpXD8nKCoOftVeA',
    usageLabel: 'ใช้งานใน 5 บทความ',
    uploadDate: '25 ก.ย. 2024'
  },
  {
    id: 'media-banner-hongyok',
    filename: 'hongyok_banner.svg',
    title: 'ป้ายแบนเนอร์ทางการ บริษัท หงษ์หยก ลอว์ จำกัด (หงษ์หยก & ตราสัญลักษณ์)',
    dimensions: '1600 x 740',
    sizeStr: '1.0 MB',
    category: 'location',
    categoryLabel: 'อัตลักษณ์องค์กร',
    url: '/assets/hongyok_banner.svg',
    usageLabel: 'ใช้งานในหน้าแรก (เกี่ยวกับเรา)',
    uploadDate: '18 ก.ย. 2026'
  },
  {
    id: 'media-10',
    filename: 'corporate_boardroom.jpg',
    title: 'ห้องประชุมเจรจาควบรวมกิจการ M&A ยามพลบค่ำ',
    dimensions: '1920 x 1080',
    sizeStr: '1.9 MB',
    category: 'article',
    categoryLabel: 'บทความ M&A',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuSRladzICfLsm6QMoeOsOcyirOxu8ueOQp5VGJ4gOW-h51no1LYgn9F5Xd0dqWjChEreqkyLyy0DUObC0Pi18rpt9iwTn6EI9yZ-DUhHBjHFBoKZE6g_nNbOYUF3Rre46jA8dZjNpLYLYl3DqqJl8sI9l6Ie1nQRFcX6mBb2SQooU84SO2BmKEA0AwfNfuFe56QE-ybQd6BfN-IoRfZBq6eIoHZilR6Vkt5nlJ8jQyjyDHThI7M_a6Q',
    usageLabel: 'ใช้งานใน 3 บทความ',
    uploadDate: '20 ก.ย. 2024'
  },
  {
    id: 'media-11',
    filename: 'legal_library_classic.jpg',
    title: 'ห้องสมุดคลังประมวลกฎหมายและคำพิพากษาฎีกา',
    dimensions: '1920 x 1080',
    sizeStr: '1.5 MB',
    category: 'location',
    categoryLabel: 'คลังตำรา',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBt_q2sFPw3ANYS6vkhF7xzpHord1_3G52L2qqJUmG1qP34KVJuvIfWGcZMpSzQPHxf8TY78riWJqFqhZuxBMTSZo30VnMMmCGzlvP-TFNUp2C1LPebwnqpFxR6jOX6BcLymh_3q2sooEcUzRWQbgBIHLFZxdefup2bapnIdlM3c_kvoi28zXALj9ahm4Q7B8RHu9B7QakbdcG6VP0grsTjQeme9AFVFO7ePAdyhijn3kjnfYn-Xhqc8A',
    usageLabel: 'ใช้งานใน 7 บทความ',
    uploadDate: '15 ก.ย. 2024'
  },
  {
    id: 'media-12',
    filename: 'official_corporate_seal.svg',
    title: 'ตราประทับรับรองวิชาชีพกฎหมาย (Licensed Seal)',
    dimensions: 'SVG Vector',
    sizeStr: '124 KB',
    category: 'seal',
    categoryLabel: 'ตราประทับ',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBe6XLvTw2af2ngIL7IOR_nI85BPHCCYYcd34trUrmayADXlqIAqKH7KPxp8gvffrItHrnocaq7cFWaRueEqdJwN4U9-_FKYEAZ4z_jQbOT4skalYrahHo-TWT2wuIhXSvzXIWG4IO_VVWQIQCyBPoFiHIusLvMsmZnTurT1hmACXstfDzjzjykH10ptCuZt2ipsre9-07Izlm2x1UzdrTWEe10CnFb7AhDY86M-cxoIZvSK3gi2v_n4vf3DulMKgHApOo',
    usageLabel: 'ไม่ได้ใช้งาน',
    uploadDate: '10 ก.ย. 2024'
  }
];
