export const BUSINESS = {
  name: 'مؤسسة قلب الرياض للستائر',
  googleTitle: 'ستائر ويفي وكنب وجلسات خارجيه مؤسسة قلب الرياض',
  shortName: 'مؤسسة قلب الرياض',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://qalb-riyadh.sa',
  tagline: 'تفصيل وتركيب الستائر والكنب والجلسات الخارجية في الرياض',
  location: 'الرياض – حي الملك فهد (أسواق العويس)',
  neighborhood: 'حي الملك فهد',
  streetAddress: 'حي الملك فهد، أسواق العويس، الرياض 12274',
  postalCode: '12274',
  plusCode: 'PMQ6+F4 الملك فهد، الرياض',
  geo: {
    lat: 24.7386596,
    lng: 46.6603532,
  },
  placeId: 'ChIJD--ogFcdLz4RofNf1ElWhoU',
  mapsUrl: 'https://maps.app.goo.gl/59w1wWr6hFJKR5uw6',
  googleMapsProfileUrl:
    'https://www.google.com/maps/search/?api=1&query=%D8%B3%D8%AA%D8%A7%D8%A6%D8%B1%20%D9%88%D9%8A%D9%81%D9%8A%20%D9%88%D9%83%D9%86%D8%A8%20%D9%88%D8%AC%D9%84%D8%B3%D8%A7%D8%AA%20%D8%AE%D8%A7%D8%B1%D8%AC%D9%8A%D8%A9%20%D9%85%D8%A4%D8%B3%D8%B3%D8%A9%20%D9%82%D9%84%D8%A8%20%D8%A7%D9%84%D8%B1%D9%8A%D8%A7%D8%B6&query_place_id=ChIJD--ogFcdLz4RofNf1ElWhoU',
  coverage: 'نخدم جميع أحياء الرياض (الشمال، الشرق، الغرب، الجنوب، والوسط)',
  phoneDisplay: '050 644 9226',
  phoneIntl: '966506449226',
  telHref: 'tel:+966506449226',
  secondaryPhoneDisplay: '053 273 9462',
  secondaryTelHref: 'tel:+966532739462',
  tiktokUrl: 'https://www.tiktok.com/@qalbalriyadh?_r=1&_t=ZS-9C0gHW9LLRE',
  openingHoursSummary: 'السبت – الأربعاء والأحد: 9:00 ص – 11:00 م · الخميس: 9:30 ص – 11:00 م · الجمعة: 1:00 م – 11:00 م',
  leadTime: '3 إلى 5 أيام عمل',
  warrantyYears: 5,
  standardHeight: 3,
} as const

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'السلام عليكم، أرغب في الاستفسار وطلب موعد لأخذ المقاسات وتوصيل العينات مجاناً من مؤسسة قلب الرياض للستائر.'
  return `https://wa.me/${BUSINESS.phoneIntl}?text=${encodeURIComponent(message || defaultMsg)}`
}

export interface FreeServiceItem {
  id: string
  title: string
  description: string
  badge: string
}

export const FREE_SERVICES: FreeServiceItem[] = [
  {
    id: 'measure-samples',
    title: 'أخذ المقاسات وتوصيل العينات مجاناً',
    description:
      'يصلك الفني المختص إلى منزلك في أي حي بالرياض مع كتالوج العينات لمعاينة الأقمشة والألوان تحت إضاءة الغرفة.',
    badge: 'خدمة منزلية مجانية',
  },
  {
    id: 'free-install',
    title: 'التركيب مجاناً',
    description:
      'تركيب احترافي على يد فنيين متخصصين مع ضبط استقامة المجرى والأبعاد بدقة كاملة دون أي رسوم إضافية.',
    badge: 'خدمة مجانية',
  },
  {
    id: 'steam-iron',
    title: 'الكوي بالبخار والتدبيس مجاناً',
    description:
      'بعد التركيب مباشرة يتم كي الستائر بالبخار وتدبيس الطيات والكسرات لتظهر بانسيابية مثالية من اليوم الأول.',
    badge: 'تشطيب فوري',
  },
  {
    id: 'all-riyadh',
    title: 'نخدم جميع أحياء الرياض',
    description:
      'تغطية كاملة لشمال وشرق وغرب وجنوب ووسط الرياض انطلاقاً من مقرنا في أسواق العويس.',
    badge: 'تغطية شاملة',
  },
  {
    id: 'warranty-5y',
    title: 'ضمان 5 سنوات',
    description:
      'ضمان شامل لمدة 5 سنوات على جودة التركيب والمجرى (السكة) والإكسسوارات، مع ضمان ثبات الألوان وجودة الأقمشة.',
    badge: 'ضمان موثق',
  },
  {
    id: 'cod',
    title: 'الدفع عند الاستلام',
    description:
      'اطمئن على جودة التنفيذ والتركيب أولاً — يتوفر خيار الدفع عند الاستلام بعد إتمام التركيب بالكامل.',
    badge: 'ثقة وأمان',
  },
]

export interface ProductSpec {
  label: string
  value: string
}

export interface CurtainProduct {
  slug: string
  name: string
  englishName: string
  category: 'wave' | 'blackout' | 'chiffon' | 'roller' | 'zebra' | 'smart'
  badge?: string
  shortDesc: string
  description: string
  supportsTwoLayers: boolean
  supportsSmartMotor: boolean
  image: string
  gallery: string[]
  specs: ProductSpec[]
  options: string[]
}

export const CURTAIN_PRODUCTS: CurtainProduct[] = [
  {
    slug: 'wave-curtains',
    name: 'ستائر الويفي',
    englishName: 'Wave Curtains',
    category: 'wave',
    badge: 'الأكثر طلباً',
    shortDesc:
      'تموجات انسيابية متساوية بمجرى ألمنيوم مبطن بالبلاستيك ونسبة وفرة قماش 3.50 من السقف إلى الأرض.',
    description:
      'تصميم عصري بتموجات انسيابية متساوية، مجرى ألمنيوم مبطن بالبلاستيك لضمان الهدوء والانسيابية، مع نسبة كسرات (وفرة قماش) 3.50 وتركيب من السقف إلى الأرض مع ترك مسافة 2 سم عن الأرضية.',
    supportsTwoLayers: true,
    supportsSmartMotor: true,
    image: '/images/curtains/wave-cream-cove.webp',
    gallery: [
      '/images/curtains/wave-cream-cove.webp',
      '/images/curtains/hero-living-wave.webp',
      '/images/curtains/wave-sand-majlis.webp',
      '/images/curtains/wave-grey-minimal.webp',
      '/images/curtains/curved-bay-wave.webp',
      '/images/curtains/linen-pleats-closeup.webp',
    ],
    specs: [
      { label: 'نسبة الكسرات (وفرة القماش)', value: '3.50' },
      { label: 'المجرى (السكة)', value: 'ألمنيوم مبطن بالبلاستيك لحركة هادئة وانسيابية' },
      { label: 'طريقة التركيب', value: 'من السقف إلى الأرض مع ترك مسافة 2 سم عن الأرضية' },
      { label: 'خيار الطبقة الواحدة', value: 'قماش كتان عازل 70% للصالات وغرف المعيشة أو شيفون' },
      { label: 'خيار الطبقتين', value: 'كتان مبطن ببلاك أوت عازل 100% لغرف النوم + طبقة شيفون' },
      { label: 'التحكم الذكي', value: 'متوافق مع إضافة المحرك الذكي بالريموت والجوال' },
    ],
    options: [
      'طبقة واحدة كتان عازل 70% للصالات وغرف المعيشة',
      'طبقة واحدة شيفون ناعم',
      'طبقتين كتان مبطن ببلاك أوت 100% + شيفون لغرف النوم',
      'إمكانية الترقية لمحرك ذكي كهربائي بالريموت والجوال',
    ],
  },
  {
    slug: 'blackout-curtains',
    name: 'ستائر البلاك أوت',
    englishName: 'Blackout Curtains',
    category: 'blackout',
    badge: 'عزل 100%',
    shortDesc:
      'عازلة للضوء بنسبة 100% وتساعد في تقليل الحرارة والضوضاء، مثالية لغرف النوم بخامات متعددة.',
    description:
      'عازلة للضوء بنسبة 100%، وتساعد في تقليل الحرارة والضوضاء، مثالية لغرف النوم وتمنحك خصوصية تامة وراحة في النوم طوال اليوم.',
    supportsTwoLayers: true,
    supportsSmartMotor: true,
    image: '/images/curtains/blackout-double-grey.webp',
    gallery: [
      '/images/curtains/blackout-double-grey.webp',
      '/images/curtains/blackout-double-taupe.webp',
      '/images/curtains/blackout-double-open.webp',
      '/images/curtains/blackout-bedroom-warm.webp',
      '/images/curtains/wave-taupe-bedroom.webp',
    ],
    specs: [
      { label: 'نسبة العزل الضوئي', value: '100% عزل تام للضوء' },
      { label: 'العزل الحراري والصوتي', value: 'يساعد في تقليل حرارة الشمس وضوضاء الشارع' },
      { label: 'الخامات المتاحة', value: 'كتان مبطن، مخمل، سادة، منقوش بألوان متعددة' },
    ],
    options: [
      'كتان مبطن ببلاك أوت سادة أو منقوش',
      'مخمل فاخر عازل للضوء',
      'طبقة واحدة مستقلة أو طبقتين مع شيفون داخلي',
    ],
  },
  {
    slug: 'chiffon-sheer-curtains',
    name: 'ستائر الشيفون',
    englishName: 'Chiffon / Sheer',
    category: 'chiffon',
    shortDesc:
      'قماش خفيف وناعم يسمح بدخول إضاءة الشمس الطبيعية مع الحفاظ على الخصوصية نهاراً.',
    description:
      'قماش خفيف وناعم يسمح بدخول إضاءة الشمس الطبيعية مع الحفاظ على الخصوصية نهاراً، يُركب كطبقة داخلية خلف البلاك أوت أو كطبقة مستقلة للصالات والمجالس المضيئة.',
    supportsTwoLayers: false,
    supportsSmartMotor: true,
    image: '/images/curtains/chiffon-sheer-wall.webp',
    gallery: [
      '/images/curtains/chiffon-sheer-wall.webp',
      '/images/curtains/chiffon-arch-layers.webp',
      '/images/curtains/chiffon-warm-window.webp',
      '/images/curtains/wave-sheer-ivory.webp',
    ],
    specs: [
      { label: 'طبيعة القماش', value: 'خفيف وناعم بانسيابية عالية' },
      { label: 'الإضاءة والخصوصية', value: 'يسمح بدخول ضوء الشمس الطبيعي مع خصوصية نهارية' },
      { label: 'طرق التركيب', value: 'طبقة مستقلة أو طبقة داخلية مع ستائر الويفي والبلاك أوت' },
    ],
    options: [
      'شيفون أبيض ناصع أو أوف وايت أو بيج دافئ',
      'تفصيل ويفي أو كسرات عصرية على مجرى ألمنيوم صامت',
      'إمكانية دمجه مع طبقة كتان أو بلاك أوت',
    ],
  },
  {
    slug: 'roller-blinds',
    name: 'ستائر الرول',
    englishName: 'Roller Blinds',
    category: 'roller',
    badge: 'عملية وعصرية',
    shortDesc:
      'عملية وأنيقة وسهلة التنظيف، مثالية للمطابخ والمكاتب والنوافذ الصغيرة بخيارات عازلة وصن سكرين.',
    description:
      'عملية وأنيقة وسهلة التنظيف، مثالية للمطابخ، المكاتب، والنوافذ الصغيرة. متوفرة بخيارات رول بلاك أوت العازل، رول صن سكرين الذي يسمح بالرؤية من الداخل ويحجب الشمس، والرول المطبوع.',
    supportsTwoLayers: false,
    supportsSmartMotor: true,
    image: '/images/curtains/roller-dark-layered.webp',
    gallery: [
      '/images/curtains/roller-dark-layered.webp',
      '/images/curtains/chiffon-arch-layers.webp',
      '/images/curtains/office-curved-wave.webp',
    ],
    specs: [
      { label: 'الأنواع المتاحة', value: 'رول بلاك أوت (عازل)، رول صن سكرين، رول مطبوع' },
      { label: 'الاستخدام المثالي', value: 'المطابخ، المكاتب، غرف الدراسة، والنوافذ الصغيرة' },
      { label: 'الصيانة', value: 'سهلة التنظيف ومقاومة للاستخدام اليومي' },
      { label: 'التحكم الذكي', value: 'متوفرة مع خيار المحرك الذكي بالريموت والجوال' },
    ],
    options: [
      'رول بلاك أوت عازل للضوء 100%',
      'رول صن سكرين (يسمح بالرؤية من الداخل ويحجب الشمس والحرارة)',
      'رول مطبوع بتصاميم عصرية ومكتبية',
      'متاح للترقية بمحرك ذكي كهربائي',
    ],
  },
  {
    slug: 'zebra-blinds',
    name: 'ستائر الزيبرا',
    englishName: 'Zebra Blinds',
    category: 'zebra',
    shortDesc:
      'تجمع بين الشرائح الشفافة والمعتمة للتحكم الدقيق بدرجة الإضاءة والخصوصية دون رفع الستارة بالكامل.',
    description:
      'تجمع بين الشرائح الشفافة والمعتمة للتحكم الدقيق بدرجة الإضاءة والخصوصية دون الحاجة لرفع الستارة بالكامل، بتصميم أنيق يناسب الغرف الحديثة والمكاتب.',
    supportsTwoLayers: false,
    supportsSmartMotor: false,
    image: '/images/curtains/zebra-velvet-detail.webp',
    gallery: [
      '/images/curtains/zebra-velvet-detail.webp',
      '/images/curtains/roller-dark-layered.webp',
    ],
    specs: [
      { label: 'آلية التحكم', value: 'شرائح مزدوجة شفافة ومعتمة للتحكم المرن بالضوء' },
      { label: 'الخصوصية', value: 'تعديل الإضاءة والخصوصية بسهولة دون رفع الستارة بالكامل' },
    ],
    options: [
      'درجات ألوان محايدة (أبيض، سكري، رمادي، بيج، أسود)',
      'سلاسل سحب متينة وتشطيب عالي الدقة',
    ],
  },
  {
    slug: 'smart-motorized-curtains',
    name: 'الستائر الكهربائية (المحرك الذكي)',
    englishName: 'Smart Motorized System',
    category: 'smart',
    badge: 'تحكم ذكي',
    shortDesc:
      'إمكانية فتح وإغلاق الستارة عن بُعد عبر الريموت كنترول أو الجوال لستائر الويفي والرول.',
    description:
      'إمكانية فتح وإغلاق الستارة عن بُعد عبر الريموت كنترول أو الجوال (متوفرة لستائر الويفي والرول)، مع تشغيل هادئ وسلس يرفع من فخامة المجالس وغرف المعيشة والنوم.',
    supportsTwoLayers: true,
    supportsSmartMotor: true,
    image: '/images/curtains/smart-motor-remote.webp',
    gallery: [
      '/images/curtains/smart-motor-remote.webp',
      '/images/curtains/hero-living-wave.webp',
      '/images/curtains/hall-commercial-wave.webp',
    ],
    specs: [
      { label: 'طرق التحكم', value: 'ريموت كنترول لاسلكي + تطبيق الجوال' },
      { label: 'التوافق', value: 'متوفرة لستائر الويفي وستائر الرول' },
      { label: 'الضمان', value: 'ضمان 5 سنوات على التركيب والمجرى والإكسسوارات' },
    ],
    options: [
      'ترقية أي ستارة ويفي (طبقة أو طبقتين) للنظام الكهربائي الذكي',
      'ترقية ستائر الرول للتحكم عبر الريموت أو الجوال',
      'تمديد وتشغيل وتدريب كامل عند التركيب',
    ],
  },
]

export interface SofaProduct {
  id: string
  slug: string
  name: string
  title: string
  englishName: string
  category: string
  badge?: string
  shortDesc: string
  description: string
  image: string
  gallery: string[]
  specs: ProductSpec[]
  options: string[]
}

export const SOFA_PRODUCTS: SofaProduct[] = [
  {
    id: 'majlis-grand',
    slug: 'majlis-double-height',
    name: 'مجالس فاخرة متكاملة مع الستائر',
    title: 'مجالس فاخرة متكاملة مع الستائر',
    englishName: 'Grand Majlis Suite',
    category: 'مجالس رسمية',
    badge: 'تفصيل متكامل',
    shortDesc:
      'طقم مجلس ثلاثي رسمي بحواف داكنة متباينة وتنسيق كامل مع ستائر الويفي والشيفون بارتفاع السقف.',
    description:
      'تفصيل مجالس رسمية متكاملة للفلل والقصور في الرياض، بتصميم خطوط مستقيمة أنيقة وحواف متباينة مع قاعدة خشبية داكنة، ومطابقة تامة لألوان وأقمشة ستائر الويفي والشيفون في نفس المساحة لتحقيق تناغم بصري راقٍ.',
    image: '/images/sofas/majlis-double-height.webp',
    gallery: [
      '/images/sofas/majlis-double-height.webp',
      '/images/sofas/curved-majlis-stone.webp',
      '/images/sofas/modern-grey-salon.webp',
      '/images/curtains/wave-cream-cove.webp',
    ],
    specs: [
      { label: 'التكوين', value: 'مجلس ثلاثي منفصل أو متصل (حرف U أو متقابل) حسب المساحة' },
      { label: 'المقاسات والأبعاد', value: 'تفصيل مخصص بالكامل حسب أبعاد المجلس وارتفاع النوافذ' },
      { label: 'الأقمشة المتوفرة', value: 'كتان فاخر، مخمل، شانيل، وأقمشة عملية سهلة التنظيف' },
      { label: 'الهيكل والحشوة', value: 'هيكل خشبي متين مع إسفنج عالي الكثافة لثبات الجلسة' },
      { label: 'التنسيق مع الستائر', value: 'اختيار قماش المجلس والستائر من كتالوج موحّد في زيارة واحدة' },
      { label: 'المقاسات والعينات', value: 'زيارة ميدانية مجانية لأخذ المقاسات وعرض العينات بالرياض' },
    ],
    options: [
      'إضافة حواف متباينة (بايبينج) بلون داكن أو ذهبي دافئ',
      'تفصيل خداديات ديكورية متناسقة مع لون الستائر',
      'تشكيل عدد القطع والكراسي الجانبية حسب مساحة المجلس',
      'إمكانية طلب المجلس منفرداً أو مع باقة ستائر الويفي المتناسقة',
    ],
  },
  {
    id: 'curved-boucle',
    slug: 'curved-boucle-sofa',
    name: 'كنب بوكلية منحني عصري',
    title: 'كنب بوكلية منحني عصري',
    englishName: 'Curved Bouclé Sofa',
    category: 'كنب صالات',
    badge: 'الأكثر طلباً',
    shortDesc:
      'تصميم منحني انسيابي بقماش البوكلية الفاخر يتكامل مع ستائر الشيفون والويفي الطبيعية للصالات الحديثة.',
    description:
      'كنب عصري بتصميم منحني ناعم يمنح الصالة حضوراً معمارياً دافئاً دون زوايا حادة. يُفصّل بأقمشة البوكلية أو الكتان الناعم بدرجات الأوف وايت والكريمي والبيج، مع مقعد عميق ومريح ينسجم مع ستائر الشيفون المضيئة.',
    image: '/images/sofas/curved-boucle-living.webp',
    gallery: [
      '/images/sofas/curved-boucle-living.webp',
      '/images/sofas/modular-boucle-showroom.webp',
      '/images/sofas/modular-tray-sofa.webp',
      '/images/curtains/chiffon-sheer-wall.webp',
    ],
    specs: [
      { label: 'نوع التصميم', value: 'كنب منحني انسيابي بقطعة واحدة أو قطعتين متصلة' },
      { label: 'الخامة الأساسية', value: 'قماش بوكلية أوروبي الملمس أو كتان ناعم مقاوم للوبر' },
      { label: 'الأبعاد المتاحة', value: 'يُفصّل بطول من 240 سم وحتى 420 سم حسب اتساع الصالة' },
      { label: 'الإسفنج والراحة', value: 'طبقات إسفنج مرن عالي الكثافة مع حشوة ظهر داعمة' },
      { label: 'التنسيق المقترح', value: 'يتناغم مع ستائر الشيفون والويفي بلون عاجي أو رملي' },
      { label: 'الخدمة المنزلية', value: 'توصيل عينات البوكلية وأخذ المقاسات مجاناً في الرياض' },
    ],
    options: [
      'تنفيذ الانحناء جهة اليمين أو اليسار أو بشكل هلالي مزدوج',
      'إضافة كرسي مفرد (فوتيه) بنفس القماش أو بلون مكمل دافئ',
      'خيارات أقمشة بوكلية متعددة الدرجات (أبيض، سكري، رملي، تاوبي)',
      'تضمين خداديات قماشية من نفس خامة الكنب أو الستارة',
    ],
  },
  {
    id: 'corner-taupe',
    slug: 'corner-l-sofa',
    name: 'كنب زاوية تفصيل حسب المساحة',
    title: 'كنب زاوية تفصيل حسب المساحة',
    englishName: 'L-Shape Corner Sofa',
    category: 'كنب زاوية',
    badge: 'حسب المقاس',
    shortDesc:
      'كنب زاوية حرف L بمقعد عميق وأذرع منحنية دائرية، يُفصّل بدقة ليناسب أبعاد صالتك مع تنسيق الستائر.',
    description:
      'حل عملي وفاخر للصالات وغرف المعيشة في الرياض، يجمع بين الجلسة الواسعة المريحة والتشطيب الأنيق بأذرع مستديرة مبطنة بالكامل. يمكن تفصيله بالاتجاه المناسب للمساحة مع خيار إضافة وحدة طاولة خشبية جانبية مدمجة.',
    image: '/images/sofas/corner-l-taupe.webp',
    gallery: [
      '/images/sofas/corner-l-taupe.webp',
      '/images/sofas/showroom-l-beige.webp',
      '/images/sofas/corner-tufted-beige.webp',
    ],
    specs: [
      { label: 'التشكيل', value: 'زاوية حرف L (يمين أو يسار) أو حرف U للمساحات الكبيرة' },
      { label: 'التفصيل', value: 'مقاسات دقيقة لكل ضلع بما يترك مساراً مريحاً للحركة والستائر' },
      { label: 'الخامات المقترحة', value: 'نوبوك ناعم، كتان معالج، أو قماش منسوج مقاوم للبقع' },
      { label: 'إضافات عملية', value: 'إمكانية دمج صينية أو وحدة تخزين خشبية جانبية' },
      { label: 'الخداديات', value: 'توزيع مرن للخداديات بألوان متناغمة مع الجدران والستائر' },
      { label: 'التسليم والتركيب', value: 'توصيل وتركيب احترافي داخل جميع أحياء الرياض' },
    ],
    options: [
      'اختيار زاوية يمين أو زاوية يسار وفق مخطط الصالة',
      'إضافة طاولة خدمة خشبية مدمجة في الذراع أو بين القطع',
      'تعديل عمق المقعد وارتفاع الظهر لراحة الجلوس اليومي',
      'تنسيق ألوان الكنب مع ستائر الويفي أو الرول في نفس الغرفة',
    ],
  },
  {
    id: 'curved-stone-majlis',
    slug: 'curved-stone-majlis',
    name: 'كنب مجالس بتصميم دائري فاخر',
    title: 'كنب مجالس بتصميم دائري فاخر',
    englishName: 'Curved Two-Tone Majlis',
    category: 'مجالس خاصة',
    shortDesc:
      'طقم مجلس فاخر ثنائي اللون بظهر مزدوج الانحناء مع كراسي فوتيه متطابقة للفلل والمجالس الواسعة.',
    description:
      'تصميم استثنائي للمجالس الكبيرة يمزج بين الهيكل الخارجي الملتف بدرجة التاوبي الدافئة والمقاعد الداخلية الكريمية الناعمة، مع طقم كراسي مفردة متناغمة، ليمنح ضيوفك تجربة جلوس مريحة وحضوراً فخماً.',
    image: '/images/sofas/curved-majlis-stone.webp',
    gallery: [
      '/images/sofas/curved-majlis-stone.webp',
      '/images/sofas/majlis-double-height.webp',
      '/images/sofas/modern-grey-salon.webp',
    ],
    specs: [
      { label: 'مكونات الطقم', value: '3 كنبات منحنية رئيسية + كرسيين فوتيه (قابلة للتعديل)' },
      { label: 'نظام الألوان', value: 'تنسيق ثنائي اللون بين الإطار الخارجي والمقعد الداخلي' },
      { label: 'الأقمشة', value: 'مزيج كتان منسوج للظهر ومخمل أو بوكلية ناعم للمقاعد' },
      { label: 'مستوى الراحة', value: 'حشوة مزدوجة الطبقات تحفظ استقامة الظهر ونعومة الجلوس' },
      { label: 'المساحة المناسبة', value: 'مثالي لمجالس الضيوف الواسعة وصالات الاستقبال' },
      { label: 'المعاينة', value: 'فحص العينات ومقاسات المجلس ميدانياً مجاناً في الرياض' },
    ],
    options: [
      'طلب الطقم كاملاً أو تخصيص عدد الكنبات والكراسي المفردة',
      'تغيير تدرج اللونين وفق ألوان الرخام والدهان والستائر',
      'إضافة بوف دائري أو طاولة وسط متناسقة مع التصميم',
      'تفصيل ستائر ويفي أو بلاك أوت متناغمة للنوافذ العالية',
    ],
  },
  {
    id: 'tufted-corner',
    slug: 'tufted-corner-sofa',
    name: 'كنب زاوية مبطن (تافتنج) مريح',
    title: 'كنب زاوية مبطن (تافتنج) مريح',
    englishName: 'Tufted Cloud Corner',
    category: 'كنب معيشة',
    badge: 'راحة فائقة',
    shortDesc:
      'كنب زاوية بتنجيد عميق (تافتنج) وإسفنج فائق الليونة مع شازلونج ممتد لغرف المعيشة العائلية.',
    description:
      'مصمم لعشاق الاسترخاء اليومي، يتميز بتفصيل التنجيد المربّع (تافتنج) على كامل المقعد مع أذرع عريضة مريحة وشازلونج ممتد، مما يجعله مثالياً لغرف المعيشة ومشاهدة التلفاز مع تنسيقه بستائر البلاك أوت.',
    image: '/images/sofas/corner-tufted-beige.webp',
    gallery: [
      '/images/sofas/corner-tufted-beige.webp',
      '/images/sofas/corner-l-taupe.webp',
      '/images/curtains/blackout-double-grey.webp',
    ],
    specs: [
      { label: 'نمط التنجيد', value: 'تافتنج مربّع عميق يمنع تجمع القماش مع الاستخدام اليومي' },
      { label: 'الخامات المناسبة', value: 'شنيل ناعم، مخمل مطفي، أو كتان ملمس دافئ' },
      { label: 'الشازلونج', value: 'امتداد مريح بجهة اليمين أو اليسار حسب رغبة العميل' },
      { label: 'الهيكل', value: 'إطار خشبي مقوّى يتحمل الاستخدام العائلي المكثف' },
      { label: 'العزل والتنسيق', value: 'يتكامل مع ستائر البلاك أوت طبقتين لتقليل الضوء والوهج' },
      { label: 'الخدمة', value: 'معاينة وأخذ مقاسات مجاني داخل الرياض' },
    ],
    options: [
      'اختيار درجة ليونة الإسفنج (متوسط أو ناعم فندقي)',
      'تحديد موقع الشازلونج (يمين / يسار) وطول كل ضلع',
      'إمكانية تنفيذ أقمشة مقاومة للبقع وسهلة التنظيف للعائلات',
      'تنسيق وسائد ظهر إضافية بنفس القماش',
    ],
  },
  {
    id: 'modular-tray',
    slug: 'modular-tray-sofa',
    name: 'كنب مودولار بقطع مرنة',
    title: 'كنب مودولار بقطع مرنة',
    englishName: 'Modular Island Sofa',
    category: 'كنب مودرن',
    shortDesc:
      'جلسة مودولار ذكية بقطع حرة ومساند أسطوانية متحركة وصينية خشبية مدمجة تمنحك حرية إعادة الترتيب.',
    description:
      'نظام جلسات مودرن مرن يتيح لك تغيير توزيع الصالة بسهولة عبر قطع مستقلة متناسقة، مع مساند ظهر أسطوانية داعمة وإكسسوار صينية خشبية عملية بين المقاعد لتقديم الضيافة بأناقة عصرية.',
    image: '/images/sofas/modular-tray-sofa.webp',
    gallery: [
      '/images/sofas/modular-tray-sofa.webp',
      '/images/sofas/showroom-l-beige.webp',
      '/images/sofas/modular-boucle-showroom.webp',
    ],
    specs: [
      { label: 'المرونة', value: 'وحدات متعددة قابلة للفصل وإعادة التوزيع حسب المناسبة' },
      { label: 'المساند', value: 'وسائد ظهر مستقلة مع مساند أسطوانية مريحة' },
      { label: 'الإضافات', value: 'صينية خشبية مدمجة وأرجل خشبية طبيعية' },
      { label: 'الأقمشة', value: 'بوكلية فاخر، كتان سميك، أو شانيل عصري' },
      { label: 'التناسب مع الديكور', value: 'مناسب للصالات المفتوحة والاستقبال العصري' },
      { label: 'الخدمة', value: 'استشارة توزيع القطع وعرض العينات مجاناً في منزلك' },
    ],
    options: [
      'إضافة أو تقليل عدد الوحدات حسب مساحة الصالة',
      'تخصيص لون الخشب في الصينية والأرجل (سنديان، جوزي، داكن)',
      'دمج كرسي جانبي بلون جريء متباين أو من نفس لون الكنب',
      'تجهيز ستائر ويفي أو رول متناغمة مع ألوان القماش',
    ],
  },
]

export const SOFA_SHOWCASE = SOFA_PRODUCTS

export interface GalleryItem {
  id: string
  title: string
  category: 'curtains' | 'sofas'
  tag: string
  image: string
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'ستارة ويفي صالة معيشة — إضاءة مخفية',
    category: 'curtains',
    tag: 'ستائر الويفي',
    image: '/images/curtains/hero-living-wave.webp',
  },
  {
    id: 'g-2',
    title: 'ستارة ويفي من السقف للأرض بلون كريمي',
    category: 'curtains',
    tag: 'ستائر الويفي',
    image: '/images/curtains/wave-cream-cove.webp',
  },
  {
    id: 'g-3',
    title: 'ستارة طبقتين بلاك أوت رمادي + شيفون أبيض',
    category: 'curtains',
    tag: 'بلاك أوت + شيفون',
    image: '/images/curtains/blackout-double-grey.webp',
  },
  {
    id: 'g-4',
    title: 'ستارة ذكية بمحرك كهربائي وريموت جداري',
    category: 'curtains',
    tag: 'محرك ذكي',
    image: '/images/curtains/smart-motor-remote.webp',
  },
  {
    id: 'g-5',
    title: 'ستارة طبقتين تدرج دافئ لغرف النوم',
    category: 'curtains',
    tag: 'بلاك أوت + شيفون',
    image: '/images/curtains/blackout-double-taupe.webp',
  },
  {
    id: 'g-6',
    title: 'ستارة شيفون ناعمة تغطي كامل الواجهة',
    category: 'curtains',
    tag: 'ستائر الشيفون',
    image: '/images/curtains/chiffon-sheer-wall.webp',
  },
  {
    id: 'g-7',
    title: 'تنسيق زيبرا مع ستائر مخمل وكسرات متقنة',
    category: 'curtains',
    tag: 'ستائر الزيبرا',
    image: '/images/curtains/zebra-velvet-detail.webp',
  },
  {
    id: 'g-8',
    title: 'نوافذ مقوسة بشيفون وكتان ورول داخلي',
    category: 'curtains',
    tag: 'رول + شيفون',
    image: '/images/curtains/chiffon-arch-layers.webp',
  },
  {
    id: 'g-9',
    title: 'سكة ويفي منحنية للواجهات الدائرية',
    category: 'curtains',
    tag: 'مجرى منحني',
    image: '/images/curtains/curved-bay-wave.webp',
  },
  {
    id: 'g-10',
    title: 'تنفيذ ستائر ويفي لقاعات ومجالس واسعة',
    category: 'curtains',
    tag: 'مشاريع وقاعات',
    image: '/images/curtains/hall-commercial-wave.webp',
  },
  {
    id: 'g-11',
    title: 'ستارة ويفي بزاوية متصلة 90 درجة',
    category: 'curtains',
    tag: 'ستائر الويفي',
    image: '/images/curtains/wave-corner-wrap.webp',
  },
  {
    id: 'g-12',
    title: 'ستائر كلاسيكية فاخرة للمجالس والصالونات',
    category: 'curtains',
    tag: 'تصاميم مجالس',
    image: '/images/curtains/royal-salon-burgundy.webp',
  },
  {
    id: 's-1',
    title: 'مجلس فيلا بارتفاع مزدوج مع ستائر متناسقة',
    category: 'sofas',
    tag: 'كنب ومجالس',
    image: '/images/sofas/majlis-double-height.webp',
  },
  {
    id: 's-2',
    title: 'جلسة بوكلية منحنية مع ستائر شيفون',
    category: 'sofas',
    tag: 'كنب صالات',
    image: '/images/sofas/curved-boucle-living.webp',
  },
  {
    id: 's-3',
    title: 'كنب زاوية مودرن بلون دافئ',
    category: 'sofas',
    tag: 'كنب زاوية',
    image: '/images/sofas/corner-l-taupe.webp',
  },
  {
    id: 's-4',
    title: 'مجلس منحني فاخر بتفصيل خاص',
    category: 'sofas',
    tag: 'مجالس فاخرة',
    image: '/images/sofas/curved-majlis-stone.webp',
  },
  {
    id: 's-5',
    title: 'كنب زاوية مبطن للصالة العائلية',
    category: 'sofas',
    tag: 'كنب معيشة',
    image: '/images/sofas/corner-tufted-beige.webp',
  },
  {
    id: 's-6',
    title: 'طقم كنب مودرن رمادي فاتح',
    category: 'sofas',
    tag: 'كنب صالات',
    image: '/images/sofas/modern-grey-salon.webp',
  },
]

export interface FaqItem {
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'كيف أختار القماش واللون المناسب لبيتي؟',
    answer:
      'نوفر خدمة توصيل العينات إلى منزلكم مجاناً مع الفني المختص، لمعاينة الأقمشة والألوان على الطبيعة ومطابقتها مع لون الجدران والأثاث وإضاءة الغرفة قبل الاعتماد.',
  },
  {
    question: 'هل أخذ المقاسات والتركيب عليه رسوم إضافية؟',
    answer:
      'لا، نقدم باقة خدمات مجانية بالكامل تشمل: أخذ المقاسات، توصيل العينات، التركيب، بالإضافة إلى الكوي بالبخار والتدبيس بعد التركيب.',
  },
  {
    question: 'ما هي الأحياء التي تغطونها في الرياض؟',
    answer: 'نخدم جميع أحياء الرياض (الشمال، الشرق، الغرب، الجنوب، والوسط).',
  },
  {
    question: 'كم يستغرق تفصيل وتركيب الستائر؟',
    answer:
      'تستغرق عملية التفصيل والتجهيز والتركيب من 3 إلى 5 أيام عمل من تاريخ اعتماد المقاسات واختيار الأقمشة.',
  },
  {
    question: 'ما هي طرق الدفع المتاحة؟',
    answer: 'يتوفر خيار الدفع عند الاستلام بعد التركيب.',
  },
  {
    question: 'هل يوجد ضمان على الستائر والإكسسوارات؟',
    answer:
      'نعم، نضمن جودة الأقمشة وثبات الألوان، بالإضافة إلى ضمان لمدة 5 سنوات على جودة التركيب والمجرى (السكة) والإكسسوارات.',
  },
  {
    question: 'كيف يمكنني حجز موعد لأخذ المقاسات؟',
    answer:
      'عبر الطلب المباشر من المتجر، أو التواصل معنا عبر الواتساب أو الاتصال على 050 644 9226 أو 053 273 9462 وإرسال الموقع والوقت المناسب لك.',
  },
]

export interface BlogSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface BlogArticle {
  slug: string
  title: string
  excerpt: string
  category: string
  readTime: string
  publishedAt: string
  image: string
  sections: BlogSection[]
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'choosing-curtains-riyadh',
    title: 'كيف تختار ستائر صالونك في الرياض؟ دليل عملي للألوان والتصميم',
    excerpt:
      'خطوات واضحة لاختيار ستائر تناسب المساحة والإضاءة والأثاث، مع مقارنة بين الويفي والشيفون والبلاك أوت.',
    category: 'دليل الاختيار',
    readTime: '5 دقائق',
    publishedAt: '2026-12-07',
    image: '/images/curtains/hero-living-wave.webp',
    sections: [
      {
        heading: 'ابدأ بقراءة الإضاءة ومساحة الصالة',
        paragraphs: [
          'قبل اختيار القماش، حدّد مقدار ضوء الشمس المباشر الذي تدخل إليه الصالة. النوافذ الجنوبية والغربية غالباً تحتاج خيارات تحكم أقوى، بينما الصالات ذات الإضاءة الخافتة تستفيد من أقمشة الشيفون أو الويفي بلون فاتح.',
          'من المهم أيضاً قياس عرض النافذة وارتفاع السقف وتحديد ما إذا كان المجرى سيُثبت من السقف أو الجدار، لأن ذلك يؤثر مباشرة في مظهر الستارة ونسبة الكسرات.',
        ],
        bullets: [
          'للواجهات المفتوحة والمداخل الواسعة: ستائر ويفي بلون متدرج يعطي انسيابية فاخرة.',
          'للصالونات الهادئة: الشيفون أو الويفي الفاتح لإضافة عمق دون حجب الإضاءة.',
          'للخصوصية الكاملة نهاراً وليلاً: بلاك أوت كطبقة ثانية خلف الشيفون.',
        ],
      },
      {
        heading: 'طابق لون الستارة مع الأثاث والإضاءة',
        paragraphs: [
          'الألوان المتعادلة مثل الكريمي والبيج والتاوبي سهلة التنسيق مع معظم الألوان. أما الألوان الداكنة فهي مناسبة عند وجود إضاءة جيدة، وتحتاج إلى مراجعة العينات داخل الغرفة نفسها لتفادي ظهورها بدرجة مختلفة.',
          'توصيل العينات مجاناً يتيح مقارنة القماش تحت الإضاءة الطبيعية والصناعية في منزلك، وهو قرار أدق من الاعتماد على صور المتجر فقط.',
        ],
      },
      {
        heading: 'اختر نظاماً يدوم ويوفر تجربة يومية مريحة',
        paragraphs: [
          'يفضل في الصالات ذات الاستخدام اليومي مجرى ألمنيوم مبطناً بالبلاستيك للحركة الهادئة، مع نسبة وفرة قماش مناسبة لتشكيل تموجات متساوية.',
          'وتشمل خدمة مؤسسة قلب الرياض للستائر أخذ المقاسات وتوصيل العينات والتركيب والكوي بالبخار والتدبيس مجاناً، مع تنفيذ غالباً خلال 3 إلى 5 أيام عمل.',
        ],
      },
    ],
  },
  {
    slug: 'blackout-curtains-bedroom',
    title: 'ستائر البلاك أوت لغرف النوم: الخصوصية والعزل والراحة',
    excerpt:
      'تعرف على فوائد الستائر العازلة للضوء ومتى تحتاج إلى طبقة واحدة أو طبقتين مع الشيفون.',
    category: 'غرف النوم',
    readTime: '4 دقائق',
    publishedAt: '2026-12-07',
    image: '/images/curtains/blackout-double-grey.webp',
    sections: [
      {
        heading: 'متى تكون ستارة البلاك أوت هي الخيار الأفضل؟',
        paragraphs:
          ['تستخدم ستائر البلاك أوت في غرف النوم والأماكن التي تحتاج إلى ظلام أكبر خصوصاً للأطفال أو العاملين بنظام مناوبات، كما تساعد في تقليل دخول الحرارة والضوضاء نسبياً.', 'عند اختيارها، تأكد من تغطية مساحة النافذة مع هوامش مناسبة لمنع تسرب الضوء الجانبي.'],
      },
      {
        heading: 'الفرق بين الطبقة الواحدة والطبقتين',
        paragraphs:
          ['الطبقة الواحدة تكفي للعزل التام للحجرة وتمنح مظهراً مبسطاً وسهلاً في الاستخدام. أما الطبقتين فتجمع بين البلاك أوت للعزل والشيفون لتوزيع الضوء النهاري والحصول على حوار هادئ وعصري.', 'يعتمد الاختيار على درجة العزل واحتياج الغرفة للإضاءة الطبيعية والمساحة المراد تغطيتها.'],
        bullets:
          ['طبقة واحدة: أفضل حلول العزل والخصوصية بكلفة أقل.',
            'طبقتين: إمكانية فتح الشيفون نهاراً وإبقاء البلاك أوت للاستراحة الليلية.',
            'الألوان المتاحة: سادة ومنقوشة، ومختلف درجات البيج والرمادي وغيرها.'],
      },
      {
        heading: 'تفاصيل التركيب والضمان',
        paragraphs:
          ['يُحسم شكل الستارة من نسبة الوفرة ونوع المجرى ودقة المقاسات، لذلك تُؤخذ المقاسات ميدانياً قبل القطع. يشمل التنفيذ التركيب والكوي بالبخار والتدبيس، مع ضمان 5 سنوات على التركيب والمجرى والإكسسوارات.',
          ],
      },
    ],
  },
  {
    slug: 'smart-electric-curtains',
    title: 'الستائر الكهربائية الذكية: هل تناسب منزلك؟',
    excerpt:
      'دليل مبسط لفهم محركات الستائر الذكية والتحكم بالريموت والجوال واختيار النظام المناسب.',
    category: 'التحكم الذكي',
    readTime: '6 دقائق',
    publishedAt: '2026-12-07',
    image: '/images/curtains/smart-motor-remote.webp',
    sections: [
      {
        heading: 'متى تختار الستائر الكهربائية؟',
        paragraphs:
          ['تكون مثالية للنوافذ العالية أو الواجهات الواسعة، ولغرف النوم والصالونات التي ترغب في فتحها وإغلاقها بسهولة بالريموت أو الجوال.', 'يمكن تجهيز ستائر الويفي والرول بمحرك ذكي، بينما لا تدعم ستائر الزيبرا إضافة المحرك الذكي وفق خيارات المؤسسة الحالية.'],
      },
      {
        heading: 'كيف يعمل المحرك الذكي؟',
        paragraphs:
          ['يعمل المحرك من خلال سكة كهربائية مخصصة ويمكن تشغيله بالريموت أو التطبيق على الجوال.', 'يعتمد اختيار المحرك والسكة على عرض النافذة ونوع الستارة وطول الواجهة.'],
        bullets:
          ['تحكم بالريموت أو الجوال.',
            'فتحة وإغلاق سلسة حتى للواجهات الكبيرة.',
            'تركيب وتشغيل وتدريب كامل عند التسليم.',
            'ضمان 5 سنوات على التركيب والمجرى والإكسسوارات.'],
      },
      {
        heading: 'قبل حجز التركيب',
        paragraphs:
          ['يفضل التأكد من مصدر الكهرباء قرب نافذة التركيب، وطول المجرى، ووزن القماش أو مساحة الواجهة. تساعد معاينة المقاسات مجاناً على تحديد النظام المناسب وتجنب مفاجآت الحجم أو الأداء.', 'يقوم فريقنا بتحديد المواصفات المناسبة بعد زيارة الفني ومعاينة العينات.'],
      },
    ],
  },
]

export interface OpeningHourItem {
  day: string
  hours: string
  schemaDays: string[]
  opens: string
  closes: string
}

export const OPENING_HOURS: OpeningHourItem[] = [
  {
    day: 'السبت – الأربعاء',
    hours: '9:00 صباحاً – 11:00 مساءً',
    schemaDays: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday'],
    opens: '09:00',
    closes: '23:00',
  },
  {
    day: 'الخميس',
    hours: '9:30 صباحاً – 11:00 مساءً',
    schemaDays: ['Thursday'],
    opens: '09:30',
    closes: '23:00',
  },
  {
    day: 'الجمعة',
    hours: '1:00 ظهراً – 11:00 مساءً',
    schemaDays: ['Friday'],
    opens: '13:00',
    closes: '23:00',
  },
]

export interface GoogleReviewItem {
  id: string
  authorLabel: string
  sourceLabel: string
  initial: string
  stars: number
  text: string
  publishAt: string
}

export const GOOGLE_REVIEWS_SUMMARY = {
  ratingValue: 4.2,
  reviewCount: 256,
  fiveStarCount: 161,
  topTags: [
    { label: 'أسعار ممتازة', count: 10 },
    { label: 'سرعة التنفيذ', count: 8 },
    { label: 'جودة الستائر', count: 7 },
    { label: 'تفصيل الكنب', count: 6 },
    { label: 'تصميم راقي', count: 5 },
  ],
} as const

export const GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    id: 'rev-1',
    authorLabel: 'عميل موثّق',
    sourceLabel: 'مراجعة Google · منذ 6 أشهر',
    initial: 'ع',
    stars: 5,
    publishAt: '2026-05-17',
    text: 'ماشاء الله تبارك الله، قمة في الاحترافية والتعامل. أبو نورة ما قصر معي أبداً، سرعة في التجاوب وسرعة في تنفيذ الطلب والتسليم، ونصحني بأكثر من شغلة وكان كلامه صحيح.',
  },
  {
    id: 'rev-2',
    authorLabel: 'عميل موثّق',
    sourceLabel: 'مراجعة Google · منذ 8 أشهر',
    initial: 'و',
    stars: 5,
    publishAt: '2026-03-10',
    text: 'ماشاء الله تبارك الرحمن سويت عندهم ستائر ويفي جدار كامل، والسعر كان حلو وتنفيذهم سريع والخامة حلوة جداً.',
  },
  {
    id: 'rev-3',
    authorLabel: 'مرشد محلي',
    sourceLabel: 'مراجعة Google · منذ 11 شهراً',
    initial: 'م',
    stars: 5,
    publishAt: '2025-12-28',
    text: 'الصراحة أبو نورة من أفضل الناس اللي اشتغلت معهم، حريص جداً ولطيف وتعامله لبق ومحترم. بالنسبة للنتائج فكانت فوق المتوقع؛ جبت صورة ومقاسات موديل كنب وجابه بالملي.',
  },
  {
    id: 'rev-4',
    authorLabel: 'مرشد محلي',
    sourceLabel: 'مراجعة Google · منذ 8 أشهر',
    initial: 'س',
    stars: 5,
    publishAt: '2026-03-26',
    text: 'صراحة أبدعوا بالستائر وزي ما توقعتها وأحسن، وجوني على الموعد واحتجت تعديل وجوني مباشرة. أنصح بالتعامل معهم وأسعارهم ممتازة جداً.',
  },
  {
    id: 'rev-5',
    authorLabel: 'عميل موثّق',
    sourceLabel: 'مراجعة Google · منذ 8 أشهر',
    initial: 'ت',
    stars: 5,
    publishAt: '2026-04-02',
    text: 'تعامل راقٍ وجودة ممتازة، صاحب المحل أبو نورة متعاون وصادق، والتسليم كان في الوقت. أنصح فيه وبقوة.',
  },
  {
    id: 'rev-6',
    authorLabel: 'مرشد محلي',
    sourceLabel: 'مراجعة Google · منذ سنة',
    initial: 'د',
    stars: 5,
    publishAt: '2025-12-02',
    text: 'شهادة حق أبو نورة شغل وخدمة وأمانة. فصّلت من عندهم جلسة أرضية للديوانية إسفنج وشغل جداً ممتاز وقمة في الأخلاق والتعامل المهني.',
  },
]

export interface StoreFeatureGroup {
  title: string
  items: string[]
}

export const STORE_FEATURES: StoreFeatureGroup[] = [
  {
    title: 'خيارات الخدمة والتنفيذ',
    items: [
      'أخذ المقاسات وتوصيل العينات مجاناً لجميع أحياء الرياض',
      'التسوق والاستلام داخل المعرض بأسواق العويس',
      'خدمة التوصيل والتركيب والتجميع والكوي بالبخار',
      'خدمات تفصيل وإصلاح الستائر والكنب والجلسات',
    ],
  },
  {
    title: 'وسائل الدفع المتاحة',
    items: [
      'الدفع عند الاستلام بعد إتمام التركيب',
      'الدفع عبر البطاقات البنكية ومدى وبطاقات الائتمان',
      'الدفع اللاتلامسي عبر الجوال (NFC)',
    ],
  },
  {
    title: 'تسهيلات المعرض والوصول',
    items: [
      'مواقف سيارات مجانية في الموقع وفي الشارع بأسواق العويس',
      'مدخل ومواقف وأماكن جلوس مهيأة للكراسي المتحركة',
      'ساعات عمل مرنة طوال الأسبوع حتى 11:00 مساءً',
    ],
  },
]
