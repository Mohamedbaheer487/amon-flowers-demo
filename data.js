/* Amon Flowers (Manial, Cairo) - demo content. English opens first.
   Photos: Amon Flowers' Google Maps profile (enhanced). Videos: free Pexels stock clips (display only). Reviews: Google. No prices shown. */
const C = {
 key: 'fl', lang: 'en',
 name: { ar: 'زهور آمون', en: 'Amon Flowers' }, sub: { ar: 'محل ورد · المنيل', en: 'Florist · Manial' },
 title: { ar: 'زهور آمون | محل ورد في المنيل', en: 'Amon Flowers | Florist in Manial, Cairo' },
 phone: '01288205757', phoneShow: '012 8820 5757', wa: '201288205757',
 soc: [['Google Maps', 'https://www.google.com/maps/search/?api=1&query=Amon+flowers+Manial+Cairo']],
 rating: '4.9', ratingTxt: { ar: '130 تقييمًا على جوجل', en: '130 Google reviews' },
 stats: [{ v: '4.9', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '130', ar: 'تقييمًا', en: 'reviews' }, { v: '1 min', ar: 'لتصميم باقتك', en: 'to design your bouquet' }, { v: 'Cairo', ar: 'توصيل في القاهرة', en: 'delivery' }],
 marquee: { ar: ['بوكيهات', 'ورد بلدي', 'توليب', 'بوكس ورد', 'خطوبة وفرح', 'أعياد ميلاد', 'توصيل', 'كارت بإسمك'], en: ['Bouquets', 'Roses', 'Tulips', 'Flower boxes', 'Engagements', 'Birthdays', 'Delivery', 'Your own card'] },
 hero: { v: ['ribbon', 'pink', 'deliver'], cap: [{ ar: 'تتربط بإيدينا', en: 'Tied by hand' }, { ar: 'ورد طازة كل يوم', en: 'Fresh every day' }, { ar: 'لحد الباب', en: 'To the door' }] },
 cats: [{ id: 'bq', ar: 'البوكيهات', en: 'Bouquets' }, { id: 'occ', ar: 'المناسبات', en: 'Occasions' }, { id: 'dl', ar: 'التوصيل والهدايا', en: 'Delivery & gifts' }],
 services: [
  { id: 'hand', cat: 'bq', v: 'ribbon', ar: 'بوكيه متربط باليد', en: 'Hand-tied bouquet', dAr: 'بوكيه بنختاره معاك وردة وردة، ويتربط ويتغلف قدامك.', dEn: 'A bouquet we pick with you stem by stem, then tie and wrap while you watch.', meta: [{ ar: 'صغير · وسط · كبير', en: 'Small · Medium · Large' }], incAr: ['ورد طازة من اليوم', 'تغليف بلونك', 'كارت مكتوب بخط اليد'], incEn: ['Flowers fresh from today', 'Wrapping in your colour', 'Handwritten card'] },
  { id: 'roses', cat: 'bq', v: 'red', ar: 'بوكيه ورد بلدي', en: 'Classic roses', dAr: 'ورد أحمر أو بينك أو أبيض، بالعدد اللي تحبه.', dEn: 'Red, pink or white roses, in the number you choose.', meta: [{ ar: 'من 7 لـ 101 وردة', en: '7 to 101 stems' }], incAr: ['ورد مختار', 'جيبسوفيلا أو ورق أخضر', 'شريطة ستان'], incEn: ['Selected roses', 'Baby\'s breath or greenery', 'Satin ribbon'] },
  { id: 'box', cat: 'bq', v: 'vase', ar: 'بوكس وفازة ورد', en: 'Flower box & vase', dAr: 'تنسيق جاهز في بوكس أو فازة، يتحط على الترابيزة على طول.', dEn: 'A ready arrangement in a box or vase that goes straight on the table.', meta: [{ ar: 'هدية جاهزة', en: 'Gift-ready' }], incAr: ['بوكس أو فازة', 'إسفنج مايه يحافظ على الورد', 'كارت'], incEn: ['Box or vase', 'Water foam to keep it fresh', 'Card'] },
  { id: 'wed', cat: 'occ', v: 'arrange', ar: 'خطوبة وكتب كتاب وفرح', en: 'Engagement & wedding', dAr: 'بوكيه العروسة، ورد الكوشة والترابيزات، وكل تفاصيل اليوم.', dEn: 'Bridal bouquet, stage and table flowers, and every detail of the day.', meta: [{ ar: 'بالحجز المسبق', en: 'Book ahead' }], incAr: ['بوكيه العروسة', 'ورد الترابيزات', 'بوتونيير العريس'], incEn: ['Bridal bouquet', 'Table flowers', 'Groom\'s boutonniere'] },
  { id: 'event', cat: 'occ', v: 'table', ar: 'أعياد ميلاد ومناسبات', en: 'Birthdays & events', dAr: 'تنسيقات للبيت أو المكتب أو المطعم، لأي مناسبة.', dEn: 'Arrangements for home, office or restaurant, for any occasion.', meta: [{ ar: 'تنسيق حسب المكان', en: 'Styled to the place' }], incAr: ['زيارة أو صور للمكان', 'تنسيق بالألوان', 'تركيب في الميعاد'], incEn: ['Visit or photos of the place', 'Colour-matched styling', 'Set up on time'] },
  { id: 'deliv', cat: 'dl', v: 'deliver', ar: 'توصيل ورد في القاهرة', en: 'Flower delivery in Cairo', dAr: 'نوصل البوكيه لحد الباب مع كارتك، وتوصلك صورته قبل ما يخرج.', dEn: 'We deliver to the door with your card, and send you a photo before it leaves.', meta: [{ ar: 'اختار الساعة', en: 'Pick the time slot' }], incAr: ['صورة قبل التوصيل', 'كارت بكلامك', 'رسالة لما يوصل'], incEn: ['Photo before delivery', 'Card with your words', 'Message when delivered'] },
  { id: 'tulip', cat: 'dl', v: 'tulips', ar: 'توليب وورد موسمي', en: 'Tulips & seasonal flowers', dAr: 'توليب وليليام وعباد شمس وورد الموسم حسب المتاح النهارده.', dEn: 'Tulips, lilies, sunflowers and seasonal flowers, depending on today\'s stock.', meta: [{ ar: 'حسب الموسم', en: 'Seasonal' }], incAr: ['اسأل عن المتاح النهارده', 'تنسيق على ذوقك'], incEn: ['Ask what is in today', 'Styled to your taste'] }
 ],
 works: [
  { v: 'arrange', ar: 'التنسيق', en: 'Arranging', sAr: 'كل وردة في مكانها', sEn: 'Every stem in place' },
  { v: 'pink', ar: 'ورد طازة', en: 'Fresh roses', sAr: 'من السوق للمحل', sEn: 'From market to shop' },
  { v: 'ribbon', ar: 'الشريطة', en: 'The ribbon', sAr: 'اللمسة الأخيرة', sEn: 'The final touch' },
  { v: 'shop', ar: 'اختار بنفسك', en: 'Pick your own', sAr: 'في المحل', sEn: 'In the shop' },
  { v: 'team', ar: 'الفريق', en: 'The team', sAr: 'بنحب اللي بنعمله', sEn: 'We love what we do' },
  { v: 'deliver', ar: 'التوصيل', en: 'Delivery', sAr: 'فرحة على الباب', sEn: 'Joy at the door' }
 ],
 wall: [{ img: 'media/g0.jpg', ar: 'من محل آمون', en: 'At Amon' }, { img: 'media/g1.jpg' }, { img: 'media/g2.jpg', ar: 'بوكيهات', en: 'Bouquets' }, { img: 'media/g3.jpg' }, { img: 'media/g4.jpg' }, { img: 'media/g5.jpg', ar: 'تنسيق', en: 'Arrangement' }, { img: 'media/g6.jpg' }, { img: 'media/g7.jpg' }, { img: 'media/g8.jpg' }],
 why: [
  { ar: 'ورد طازة فعلًا', en: 'Truly fresh flowers', dAr: 'زبايننا بيقولوا: الورد طازة وجميل والجودة ممتازة.', dEn: 'Our customers say it: fresh, gorgeous flowers and excellent quality.' },
  { ar: 'أحلى بوكيهات', en: 'The cutest bouquets', dAr: 'بوكيهات بتترسم بإيد، لكل مناسبة ولكل ميزانية.', dEn: 'Hand-made bouquets for every occasion and every budget.' },
  { ar: 'رد سريع', en: 'Fast response', dAr: 'ابعت على واتساب ونرد عليك بسرعة بالصور والاختيارات.', dEn: 'Message us on WhatsApp and we reply fast with photos and options.' },
  { ar: 'زباين بيرجعوا', en: 'Customers who come back', dAr: 'في زباين بيشتروا من عندنا بقالهم سنين، ده أحسن دليل.', dEn: 'Some customers have bought from us for years. That says it all.' }
 ],
 reviews: [
  { n: 'Huda', native: true, en: 'Have been buying my bouquets from this place for 6 years and I always come back. Excellent service, price and surely the best flowers all over Cairo. They make the cutest bouquets.', ar: 'بشتري البوكيهات من هنا بقالي 6 سنين ودايمًا برجع. خدمة وسعر ممتازين وأحلى ورد في القاهرة كلها. بيعملوا أجمل بوكيهات.' },
  { n: 'Jana Sleem', native: true, en: 'Found this flower shop by chance, and it turned out to be an amazing experience! The staff were so kind, the flowers were fresh and gorgeous, and the service was exceptional.', ar: 'لقيت المحل بالصدفة وكانت تجربة رائعة! الناس لطاف جدًا والورد طازة وجميل والخدمة ممتازة.' },
  { n: 'Laci Várady', native: true, en: 'Fast response, good quality, excellent price, beautiful flowers.', ar: 'رد سريع، جودة كويسة، سعر ممتاز، وورد جميل.' },
  { n: 'Dmitry I', native: true, en: 'Very good store. There is always a good choice of fresh flowers. I can recommend this store.', ar: 'محل ممتاز. دايمًا فيه اختيارات كتير من الورد الطازة. أنصح بيه.' }
 ],
 visit: { addr: { ar: '1 شارع متحف المنيل، أمام كلية طب الأسنان، المنيل، القاهرة', en: '1 El Manial Museum St, opposite the Faculty of Dentistry, Manial, Cairo' }, hours: { ar: 'اتصل أو ابعت واتساب لمواعيد النهارده', en: 'Call or WhatsApp for today\'s hours' }, map: 'https://www.google.com/maps/search/?api=1&query=Amon+flowers+Manial+Cairo', q: '30.0283274,31.2272613' },
 form: {
  svcLabel: { ar: 'عايز إيه؟', en: 'What would you like?' },
  fields: [
   { k: 'date', type: 'date', def: 1, ar: 'يوم التسليم', en: 'Delivery day' },
   { k: 'time', type: 'times', opts: ['10:00-13:00', '13:00-16:00', '16:00-19:00', '19:00-22:00'], ar: 'الوقت', en: 'Time slot' },
   { k: 'how', type: 'select', ar: 'الاستلام', en: 'Pickup or delivery', opts: [{ v: 'deliver', ar: 'توصيل', en: 'Delivery' }, { v: 'pickup', ar: 'استلام من المحل', en: 'Pick up in Manial' }] },
   { k: 'area', ar: 'المنطقة', en: 'Area', ph: { ar: 'مثلًا: الزمالك، المعادي', en: 'e.g. Zamalek, Maadi' } }
  ]
 },
 T: {
  ar: {
   slogan: 'ورد طازة يتربط بإيدينا في المنيل', navFeat: 'صمّم باقتك', navBook: 'اطلب ورد',
   heroKick: 'محل ورد · المنيل، القاهرة', heroTitle: 'ورد طازة، <em>بيتربط بالإيد.</em>', heroSub: 'بوكيهات وبوكسات وورد مناسبات من المنيل لأي مكان في القاهرة. صمّم باقتك من موبايلك في دقيقة وإحنا نجهزها ونوصلها.',
   heroCta: 'صمّم باقتك', heroCta2: 'شوف الورد',
   svKick: 'إيه اللي بنعمله', svTitle: 'ورد لكل <em>مناسبة.</em>', svSub: 'الفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'من ورا الكواليس', wkTitle: 'كل بوكيه <em>حكاية.</em>',
   glKick: 'من المحل', glTitle: 'صور حقيقية <em>من آمون.</em>',
   whyKick: 'ليه آمون', whyTitle: '4.9 من 130 زبون <em>بيحبوا الورد.</em>',
   rvKick: 'آراء الزباين', rvTitle: '4.9 على <em>جوجل.</em>',
   bkKick: 'اطلب', bkTitle: 'قولنا المناسبة، <em>والباقي علينا.</em>', bkSub: 'ابعت طلبك ونرد عليك على واتساب بالصور والتأكيد.',
   st1: 'اختار الورد والميعاد', st2: 'يوصلك تأكيد وصورة على واتساب', st3: 'الورد يوصل في ميعاده',
   fNotesPh: 'الكلام اللي يتكتب في الكارت، أو الألوان اللي بتحبها',
   viKick: 'العنوان', viTitle: 'في قلب <em>المنيل.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. الصور من صفحة زهور آمون على خرائط جوجل (محسّنة)، والفيديوهات لقطات مجانية من Pexels للعرض فقط، والتقييمات من جوجل.'
  },
  en: {
   slogan: 'Fresh flowers, tied by hand in Manial', navFeat: 'Build a bouquet', navBook: 'Order flowers',
   heroKick: 'Florist · Manial, Cairo', heroTitle: 'Fresh flowers, <em>tied by hand.</em>', heroSub: 'Bouquets, flower boxes and occasion flowers from Manial to anywhere in Cairo. Design your bouquet on your phone in a minute, and we make it and deliver it.',
   heroCta: 'Build your bouquet', heroCta2: 'See the flowers',
   svKick: 'What we make', svTitle: 'Flowers for <em>every occasion.</em>', svSub: 'Videos are illustrative clips for display.',
   wkKick: 'Behind the counter', wkTitle: 'Every bouquet <em>tells a story.</em>',
   glKick: 'From the shop', glTitle: 'Real photos <em>from Amon.</em>',
   whyKick: 'Why Amon', whyTitle: '4.9 from 130 people <em>who love flowers.</em>',
   rvKick: 'Reviews', rvTitle: '4.9 on <em>Google.</em>',
   bkKick: 'Order', bkTitle: 'Tell us the occasion, <em>we do the rest.</em>', bkSub: 'Send your order and we reply on WhatsApp with photos and a confirmation.',
   st1: 'Pick the flowers and time', st2: 'Get a photo and confirmation on WhatsApp', st3: 'Flowers arrive on time',
   fNotesPh: 'The words for your card, or the colours you love',
   viKick: 'Address', viTitle: 'In the heart of <em>Manial.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Photos are from Amon Flowers\' Google Maps page (enhanced), videos are free Pexels stock clips for display only, and reviews are from Google.'
  }
 },
 crm: {
  prefix: 'AF', start: 300, money: false,
  item: { ar: 'طلب', en: 'order' },
  flow: [{ id: 'new', ar: 'طلب جديد', en: 'New order' }, { id: 'confirmed', ar: 'متأكد', en: 'Confirmed' }, { id: 'making', ar: 'بيتجهز', en: 'Being made' }, { id: 'out', ar: 'خرج للتوصيل', en: 'Out for delivery' }, { id: 'done', ar: 'اتسلم', en: 'Delivered' }],
  doneId: 'done', lostId: 'cancel', lost: { ar: 'اتلغى', en: 'Cancelled' },
  kpi: ['new', 'making', 'out'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'توصيلات النهارده' : 'Deliveries today', I.filter(j => j.date === DB.off(0) && j.status !== 'cancel').length]],
  sources: ['website', 'whatsapp', 'instagram', 'facebook', 'google', 'walkin', 'repeat'],
  fields: [
   { k: 'how', type: 'select', ar: 'الاستلام', en: 'Pickup / delivery', card: true, opts: [{ v: 'deliver', ar: 'توصيل', en: 'Delivery' }, { v: 'pickup', ar: 'استلام', en: 'Pickup' }] },
   { k: 'area', ar: 'المنطقة', en: 'Area', card: true },
   { k: 'to', ar: 'اسم المستلم', en: 'Recipient' },
   { k: 'card', ar: 'كلام الكارت', en: 'Card message', full: true },
   { k: 'occ', grp: 'cust', ar: 'مناسبات مهمة', en: 'Key dates (birthday, anniversary)' }
  ],
  blank: { how: 'deliver', source: 'whatsapp' },
  custCol: 'occ',
  line: (j, h) => h.svN(j) + (j.area ? ' · ' + j.area : ''),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'تأكيد الطلب', en: 'Confirm', text: `أهلًا ${j.name}، طلبك من زهور آمون اتأكد (${h.svN(j)}) ${h.fmtD(j.date)} ${j.time || ''}. هنبعتلك صورة الورد قبل ما يخرج.` },
   { ar: 'صورة قبل التوصيل', en: 'Photo before delivery', text: `أهلًا ${j.name}، دي صورة البوكيه قبل ما يخرج للتوصيل. يارب يعجبك.` },
   { ar: 'اتسلم', en: 'Delivered', text: `أهلًا ${j.name}، الورد وصل بالسلامة. شكرًا إنك اخترت زهور آمون.` }
  ] : [
   { ar: 'تأكيد', en: 'Confirm', text: `Hi ${j.name}, your Amon Flowers order is confirmed (${h.svN(j)}) for ${h.fmtD(j.date)} ${j.time || ''}. We will send you a photo before it leaves.` },
   { ar: 'صورة', en: 'Photo before delivery', text: `Hi ${j.name}, here is your bouquet before it goes out for delivery. We hope you love it.` },
   { ar: 'اتسلم', en: 'Delivered', text: `Hi ${j.name}, the flowers were delivered. Thank you for choosing Amon Flowers.` }
  ],
  follow: { days: 330, ar: 'تذكير بالمناسبة السنة الجاية', en: 'Next year\'s occasion reminder', msg: (j, h) => h.lang === 'en' ? `Hi ${j.name}, last year you sent flowers around this time. Shall we prepare something for the same occasion this year?` : `أهلًا ${j.name}، السنة اللي فاتت بعت ورد في نفس الوقت ده. تحب نجهزلك حاجة للمناسبة السنة دي؟` },
  print: { ar: 'كارت الطلب', en: 'Order ticket' },
  T: {
   ar: { newItem: '+ طلب جديد', v_board: 'الطلبات', s_board: 'من الطلب للتوصيل', v_agenda: 'جدول التوصيل', s_agenda: 'التوصيلات بالساعة', v_follow: 'مناسبات السنة الجاية', s_follow: 'افكر الزبون بمناسبته قبلها بأيام', bySvc: 'الأكثر طلبًا', d_info: 'الطلب' },
   en: { newItem: '+ New order', v_board: 'Orders', s_board: 'From order to delivery', v_agenda: 'Delivery plan', s_agenda: 'Deliveries by time slot', v_follow: 'Next year\'s occasions', s_follow: 'Remind customers before their date comes round', d_info: 'Order' }
  },
  seed: [
   { name: 'Hoda Mahmoud', phone: '01011223344', services: ['hand'], d: 0, time: '16:00-19:00', status: 'making', how: 'deliver', area: 'Garden City', to: 'Mama', card: 'Happy birthday Mama, we love you', source: 'repeat', occ: 'Mother birthday 19 Dec' },
   { name: 'Jana Sherif', phone: '01122334455', services: ['roses'], d: 0, time: '19:00-22:00', status: 'confirmed', how: 'pickup', area: 'Manial', source: 'google' },
   { name: 'Omar Saad', phone: '01233445566', services: ['box'], d: 0, time: '13:00-16:00', status: 'out', how: 'deliver', area: 'Dokki', to: 'Salma', card: 'Congratulations on the new job', source: 'whatsapp' },
   { name: 'Mariam Adel', phone: '01544556677', services: ['wed'], d: 6, time: '10:00-13:00', status: 'confirmed', how: 'deliver', area: 'Heliopolis', card: 'Bride: white and blush', source: 'instagram', notes: 'Bridal bouquet + 8 tables' },
   { name: 'Karim Fathy', phone: '01066778899', services: ['deliv', 'roses'], d: 1, time: '16:00-19:00', status: 'new', how: 'deliver', area: 'Maadi', to: 'Nour', card: 'Happy anniversary', source: 'website' },
   { name: 'Dmitri Volkov', phone: '01277889900', services: ['tulip'], d: 1, time: '10:00-13:00', status: 'new', how: 'pickup', source: 'walkin' },
   { name: 'Laila Hassan', phone: '01188990011', services: ['event'], d: 3, time: '13:00-16:00', status: 'confirmed', how: 'deliver', area: 'Zamalek', source: 'facebook', notes: 'Office opening, 3 arrangements' },
   { name: 'Ahmed Samir', phone: '01099001122', services: ['roses'], d: -340, status: 'done', how: 'deliver', area: 'Nasr City', to: 'Dina', card: 'Happy anniversary', source: 'whatsapp', occ: 'Anniversary' },
   { name: 'Nadine Farouk', phone: '01200112233', services: ['hand'], d: -335, status: 'done', how: 'pickup', source: 'repeat', occ: 'Sister birthday' },
   { name: 'Youssef Kamal', phone: '01511223344', services: ['box'], d: -2, status: 'done', how: 'deliver', area: 'Mohandessin', source: 'google' },
   { name: 'Sara Nabil', phone: '01022334455', services: ['roses'], d: -1, status: 'cancel', how: 'deliver', area: 'October', source: 'website' }
  ]
 }
};
