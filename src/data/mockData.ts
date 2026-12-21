import { NursingService, ServiceRequest, MedicalReport } from '../types';

export const CENTER_INFO = {
  name: 'مركز سند لخدمات التمريض',
  nameEn: 'SANAD CENTER FOR NURSING SERVICES',
  slogan: 'مركز سند ... سندك في كل وقت',
  availability: 'نقدم الخدمات على مدار 24 ساعة',
  primaryPhone: '01096381261',
  secondaryPhone: '01501954195',
  whatsapp: '01096381261',
  whatsappLink: 'https://wa.me/201096381261',
  email: 'sanad.nursing.center@gmail.com',
  address: 'خدمة تمريض منزلي تغطي القاهرة الكبرى والجيزة والمحافظات المجاورة على مدار الساعة',
  team: [
    {
      name: 'محمود فائق أحمد',
      role: 'أخصائي تمريض طوارئ وعناية حرجة',
      degree: 'بكالوريوس علوم التمريض - تخصص طوارئ ورعاية حرجة',
      experience: 'خبرة متقدمة في إدارة الحالات الحرجة، أجهزة التنفس الصناعي، الإنعاش القلبي الرئوي، ورعاية مرضى الغيبوبة والجلطات الدماغية.',
      badge: 'أخصائي العناية المركزة',
      phone: '01096381261'
    },
    {
      name: 'أحمد سامح بكر',
      role: 'باحث ماجستير تمريض الطوارئ والعناية الحرجة',
      degree: 'ماجستير علوم تمريض الحالات الحرجة والطوارئ',
      experience: 'باحث أكاديمي وخبير في بروتوكولات مكافحة العدوى، الرعاية بعد العمليات الكبرى، وإدارة المحاليل والعلاجات الوريدية المتقدمة.',
      badge: 'باحث ماجستير الحالات الحرجة',
      phone: '01501954195'
    }
  ]
};

export const NURSING_SERVICES: NursingService[] = [
  {
    id: 'icu-home-care',
    title: 'تمريض العناية المركزة بالمنزل (ICU)',
    category: 'icu',
    isPopular: true,
    shortDesc: 'رعاية فائقة لمرضى الحالات الحرجة، الغيبوبة، أجهزة التنفس الصناعي والجلطات الدماغية على مدار 24 ساعة.',
    fullDesc: 'توفير تمريض عناية مركزة متخصص متواجد مع المريض بشكل مستمر، مزودين بالخبرة في التعامل مع أجهزة المونيتور، الشفط، جلسات التنفس، تغذية الأنبوبة، والمتابعة الدقيقة لكل التغيرات اللحظية في المؤشرات الحيوية.',
    iconName: 'Activity',
    duration: 'شفت 12 ساعة أو إقامة 24 ساعة',
    priceEstimate: 'حسب خطة الرعاية وحالة المريض',
    features: [
      'مراقبة أجهزة التنفس الصناعي ونسبة الأكسجين',
      'إدارة أدوية ومحاليل العناية بدقة شديدة',
      'شفط الإفرازات والتنفس الرئوي المعقم',
      'تقليب دوري لمنع قرح الفراش وتحريك المفاصل',
      'تقارير طبية دورية للطبيب المعالج'
    ]
  },
  {
    id: 'elderly-care',
    title: 'رعاية كبار السن وأصحاب الأمراض المزمنة',
    category: 'elderly',
    isPopular: true,
    shortDesc: 'رعاية إنسانية وطبية متكاملة لكبار السن ومساعدتهم في كافة الأنشطة اليومية والدوائية.',
    fullDesc: 'خدمة متخصصة تهتم بالجانب النفسي والطبي لكبار السن، تنظيم مواعيد وجرعات الأدوية، فحص السكر والضغط يومياً، الاهتمام بالنظافة الشخصية والتغذية الصحية المناسبة لحالتهم الصحية.',
    iconName: 'HeartHandshake',
    duration: 'زيارات يومية / شفتات ممتدة',
    priceEstimate: 'باقات أسبوعية وشهرية ميسرة',
    features: [
      'تنظيم مواعيد وتناول العلاج بانتظام',
      'قياس مستمر للسكر والضغط والحرارة',
      'مساعدة في النظافة الشخصية والتحرك بأمان',
      'دعم نفسي ومعنوي للمريض وتأهيل حركي خفيف',
      'مرافقة المريض في الفحوصات والزيارات الطبية'
    ]
  },
  {
    id: 'wounds-and-bedsore',
    title: 'غيار الجروح المعقدة وقرح الفراش',
    category: 'wounds',
    isPopular: true,
    shortDesc: 'غيار جراحي معقم بأحدث الغيارات الطبية المتطورة (Hydrogel, Foam, Silver) لعلاج قرح الفراش والجروح.',
    fullDesc: 'علاج وتضميد جروح العمليات، جروح القدم السكري، والحروق وقرح الفراش بجميع درجاتها مع اتباع أقصى درجات التعقيم الطبي لضمان سرعة الالتئام وتجنب العدوى البكتيرية.',
    iconName: 'ShieldAlert',
    duration: 'جلسات مجدولة حسب بروتوكول الطبيب',
    features: [
      'غيار معقم 100% بأحدث المستلزمات الطبية',
      'تنظيف وتنضير الأنسجة المتضررة بعناية',
      'استخدام غيارات الفضة والسيليكون لتسريع الالتئام',
      'متابعة مصورة لتطور التئام القرحة أو الجرح',
      'إرشادات وقائية لتجنب انتكاس قرح الفراش'
    ]
  },
  {
    id: 'injections-and-iv',
    title: 'تركيب الكانيولا وإعطاء المحاليل والحقن',
    category: 'injections',
    shortDesc: 'تركيب كانيولا وريدية بدقة للأوردة الصعبة، إعطاء الحقن الوريدية والعضلية والمحاليل بجميع أنواعها.',
    fullDesc: 'زيارة تمريضية سريعة بالمنزل لتركيب الكانيولا دون ألم حتى للأوردة الدقيقة، إعطاء المضادات الحيوية، الفيتامينات، محاليل الجفاف، وحقن التجلط والأنسولين تحت إشراف طبي.',
    iconName: 'Syringe',
    duration: 'زيارة سريعة (30 - 60 دقيقة)',
    features: [
      'مهارة عالية في فتح الوريد من أول محاولة',
      'اختبار الحساسية قبل إعطاء المضادات الحيوية',
      'ضبط معدل تنقيط المحاليل بدقة بالغة',
      'توفير أدوات ومحاليل طبية معقمة ومطابقة للمواصفات'
    ]
  },
  {
    id: 'catheters-and-ryle',
    title: 'تركيب وتغيير القساطر والأنبوبة المعدية (رايل)',
    category: 'catheters',
    shortDesc: 'تركيب وتغيير قسطرة البول (Foley Catheter) وأنبوبة التغذية المعوية (Ryle Tube) بمنتهى الاحترافية والتعقيم.',
    fullDesc: 'إجراء طبي دقيق يحتاج تعقيماً صارماً لحماية المريض من التهابات مجرى البول أو مضاعفات التغذية. نقوم بتركيب وفك وتغيير القساطر البولية والرايل وتدريب المرافقين على أسلوب التغذية الصحيح.',
    iconName: 'Layers',
    duration: 'زيارة متخصصة',
    features: [
      'تقنية معقمة كاملة لتفادي التهابات مجرى البول',
      'تثبيت آمن ومريح يمنع حركة الأنبوبة أو انزلاقها',
      'فحص كفاءة الأنبوبة المعوية والتأكد من موضعها بالمعدة',
      'تدريب أهل المريض على كيفية إدخال السوائل والوجبات'
    ]
  },
  {
    id: 'home-lab-tests',
    title: 'سحب عينات التحاليل الطبية المنزلية',
    category: 'labs',
    isPopular: true,
    shortDesc: 'سحب عينات الدم والبول من المنزل وتوصيلها لأكبر المعامل المعتمدة مع إرسال النتائج للمريض فور صدورها.',
    fullDesc: 'نوفر عليك عناء الانتقال والانتظار في المعامل. يحضر أخصائي التمريض لسحب العينات بأمان وحفظها في درجات حرارة قياسية وإرسال التقرير الطبي والنتيجة مباشرة عبر صفحة الموقع والواتساب.',
    iconName: 'FileCheck2',
    duration: 'زيارة صباحية سريعة',
    features: [
      'سحب عينات مريح دون ألم للأطفال وكبار السن',
      'التعامل مع معامل معتمدة وضمان دقة النتائج',
      'حفظ العينات بأنابيب مفرغة وأوعية تبريد متخصصة',
      'استلام التقرير أونلاين وتحميله من الموقع بضغطة زر'
    ]
  },
  {
    id: 'vital-signs-check',
    title: 'متابعة العلامات الحيوية ورسم القلب المنزلي',
    category: 'icu',
    shortDesc: 'قياس دقيق لضغط الدم، نبض القلب، نسبة الأكسجين، السكر العشوائي والتراكمي، مع إمكانية عمل رسم قلب ECG.',
    fullDesc: 'متابعة دورية للمؤشرات الحيوية لكشف أي اضطرابات مبكرة وضبط جرعات العلاج بالتنسيق مع الطبيب المختص مع توفير أجهزة طبية معتمدة.',
    iconName: 'Stethoscope',
    duration: 'جلسة فحص شامل',
    features: [
      'أجهزة قياس ديجيتال وهوائية عالية الدقة',
      'تسجيل المؤشرات الحيوية في تقرير طبي رسمي بالموقع',
      'تنبيه فوري لأهل المريض في حالة وجود أي قراءة حرجة',
      'فحص نسبة تشبع الأكسجين لمرضى الجهاز التنفسي'
    ]
  },
  {
    id: 'emergency-intervention',
    title: 'الإسعافات الأولية وتدخلات الطوارئ 24/7',
    category: 'icu',
    shortDesc: 'استجابة سريعة لحالات الإغماء، هبوط السكر المفاجئ، ضيق التنفس الشديد، ونوبات ارتفاع الضغط الحاد.',
    fullDesc: 'فريق طوارئ متخصص جاهز للتحرك الفوري وتقديم الإسعافات الأولية المنقذة للحياة وتأمين المريض ريثما يتم نقله أو استقرار حالته تحت إشراف أخصائي طوارئ.',
    iconName: 'Flame',
    duration: 'تحرك سريع فوري 24 ساعة',
    features: [
      'خط ساخن متاح دقيقة بدقيقة: 01096381261',
      'فريق مدرب على بروتوكولات الإنعاش القلبي المتقدمة (ACLS)',
      'تأمين مجرى الهواء وإعطاء الأكسجين الطارئ',
      'تقييم فوري لدرجة الوعي وسرعة الاستجابة'
    ]
  }
];

export const INITIAL_REQUESTS: ServiceRequest[] = [
  {
    id: 'REQ-101',
    created_at: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    patient_name: 'الحاج إبراهيم الدسوقي',
    phone: '01012345678',
    alternate_phone: '01287654321',
    address: 'شارع الهرم - محطة العريش - الدور 4',
    governorate: 'الجيزة',
    service_id: 'icu-home-care',
    service_title: 'تمريض العناية المركزة بالمنزل (ICU)',
    urgency: 'emergency',
    patient_age: 72,
    gender: 'male',
    medical_condition: 'مريض ما بعد جلطة دماغية، يحتاج مراقبة مستمرة لنسبة الأكسجين وجهاز المونيتور والعلاج الوريدي.',
    status: 'in_progress',
    assigned_specialist: 'محمود فائق أحمد',
    admin_notes: 'تم تأكيد وصول الأخصائي وتجهيز جهاز الأكسجين والمونيتور.'
  },
  {
    id: 'REQ-102',
    created_at: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    patient_name: 'أمينة عبد الرحمن محمد',
    phone: '01198765432',
    address: 'مدينة نصر - الحي السابع - عمارة 14',
    governorate: 'القاهرة',
    service_id: 'wounds-and-bedsore',
    service_title: 'غيار الجروح المعقدة وقرح الفراش',
    urgency: 'today',
    patient_age: 65,
    gender: 'female',
    medical_condition: 'قرحة فراش من الدرجة الثالثة بمنطقة العجز، تحتاج غياراً جراحياً معقماً بغيارات فضة.',
    status: 'pending',
    assigned_specialist: 'أحمد سامح بكر',
    admin_notes: 'الاتصال بالمرافق لتحديد الموعد بين 5 إلى 6 مساءً.'
  },
  {
    id: 'REQ-103',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    patient_name: 'عصام كمال الشافعي',
    phone: '01555123456',
    address: 'الدقي - شارع مصدق',
    governorate: 'الجيزة',
    service_id: 'catheters-and-ryle',
    service_title: 'تركيب وتغيير القساطر والأنبوبة المعدية (رايل)',
    urgency: 'scheduled',
    preferred_date: '2026-11-13',
    preferred_time: '11:00 صباحاً',
    patient_age: 80,
    gender: 'male',
    medical_condition: 'تغيير رايل التغذية الدوري مع تركيب كيس جمع بول جديد.',
    status: 'completed',
    assigned_specialist: 'محمود فائق أحمد',
    admin_notes: 'تم الإجراء بنجاح وتعليم الأسرة أسلوب التغذية المعوية.'
  }
];

export const INITIAL_REPORTS: MedicalReport[] = [
  {
    id: 'REP-101',
    report_code: 'SND-2026-081',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    patient_name: 'الحاج إبراهيم الدسوقي',
    patient_phone: '01012345678',
    patient_age: 72,
    patient_gender: 'male',
    report_type: 'icu_monitoring',
    title: 'تقرير متابعة العلامات الحيوية والعناية المركزة',
    specialist_name: 'محمود فائق أحمد',
    diagnosis: 'استقرار الحالة بعد جلطة دماغية مع انتظام معدل التنفس والأكسجين',
    vital_signs: {
      blood_pressure: '125/82',
      pulse: 76,
      spo2: 97,
      temperature: 37.1,
      blood_sugar: 135
    },
    lab_results: [
      { test_name: 'Hemoglobin (Hb)', result_value: '13.2', reference_range: '13.0 - 17.0', unit: 'g/dL', status: 'normal' },
      { test_name: 'Platelets Count', result_value: '220,000', reference_range: '150,000 - 450,000', unit: '/mcL', status: 'normal' },
      { test_name: 'Serum Creatinine', result_value: '1.05', reference_range: '0.7 - 1.3', unit: 'mg/dL', status: 'normal' },
      { test_name: 'Random Blood Glucose', result_value: '135', reference_range: '70 - 140', unit: 'mg/dL', status: 'normal' }
    ],
    nursing_procedures: [
      'شفط إفرازات معقم لمجرى التنفس',
      'إعطاء مضاد التجلط والأدوية الموصوفة بالوريد',
      'تقليب المريض بزاوية 30 درجة ووضع وسائد دعم المفاصل',
      'عمل تمارين علاج طبيعي صدري خفيف'
    ],
    recommendations: 'الاستمرار في مراقبة تشبع الأكسجين كل 3 ساعات، والاستمرار في جلسات التنفس مرتين يومياً، مع تقليب المريض كل ساعتين لتفادي قرح الفراش.',
    is_verified: true
  },
  {
    id: 'REP-102',
    report_code: 'SND-2026-082',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    patient_name: 'أمينة عبد الرحمن محمد',
    patient_phone: '01198765432',
    patient_age: 65,
    patient_gender: 'female',
    report_type: 'wound_care',
    title: 'تقرير جلسة غيار قرح الفراش وتقييم الأنسجة',
    specialist_name: 'أحمد سامح بكر',
    diagnosis: 'تحسن ملحوظ في أنسجة القرحة مع ظهور أنسجة حبيبية صحية (Granulation Tissue)',
    vital_signs: {
      blood_pressure: '130/85',
      pulse: 82,
      spo2: 98,
      temperature: 36.9,
      blood_sugar: 140
    },
    lab_results: [
      { test_name: 'WBC (كرات الدم البيضاء)', result_value: '7,400', reference_range: '4,000 - 11,000', unit: '/mcL', status: 'normal' },
      { test_name: 'CRP (مؤشر الالتهاب)', result_value: '6.2', reference_range: '0.0 - 5.0', unit: 'mg/L', status: 'high' }
    ],
    nursing_procedures: [
      'تنظيف قرحة العجز بمحلول ملحي معقم مع تجنب الكحول',
      'تطبيق مرهم مضاد حيوي وهيدروجيل طبي',
      'تغطية الجرح بغيار فضة فومي رغوي (Silver Foam Dressing)',
      'وضع المرتبة الهوائية وتعديل وضعية النوم'
    ],
    recommendations: 'تكرار جلسة الغيار بعد 48 ساعة. الحفاظ على جفاف ونظافة المنطقة واستخدام المرتبة الهوائية بانتظام وتجنب النوم على الظهر مباشرة.',
    is_verified: true
  },
  {
    id: 'REP-103',
    report_code: 'SND-2026-083',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    patient_name: 'عصام كمال الشافعي',
    patient_phone: '01555123456',
    patient_age: 80,
    patient_gender: 'male',
    report_type: 'lab_test',
    title: 'تقرير نتائج تحاليل وظائف الكلى وصورة الدم الكاملة',
    specialist_name: 'محمود فائق أحمد',
    diagnosis: 'فحوصات دورية لوظائف الكلى ونسبة الهيموجلوبين',
    vital_signs: {
      blood_pressure: '120/78',
      pulse: 72,
      spo2: 99,
      temperature: 36.8,
      blood_sugar: 110
    },
    lab_results: [
      { test_name: 'CBC - Hemoglobin', result_value: '11.8', reference_range: '13.0 - 17.0', unit: 'g/dL', status: 'low' },
      { test_name: 'Serum Urea', result_value: '38', reference_range: '15 - 45', unit: 'mg/dL', status: 'normal' },
      { test_name: 'Serum Creatinine', result_value: '1.1', reference_range: '0.7 - 1.3', unit: 'mg/dL', status: 'normal' },
      { test_name: 'Serum Potassium (K+)', result_value: '4.2', reference_range: '3.5 - 5.1', unit: 'mEq/L', status: 'normal' },
      { test_name: 'Serum Sodium (Na+)', result_value: '139', reference_range: '135 - 145', unit: 'mEq/L', status: 'normal' }
    ],
    nursing_procedures: [
      'سحب عينة دم وريدي معقمة من الكوع الأيسر',
      'حفظ العينات في حافظة مبردة ونقلها للمختبر المعتمد'
    ],
    recommendations: 'وظائف الكلى ضمن المعدل الطبيعي الممتاز. يوجد أنيميا طفيفة يُوصى باستشارة الطبيب المعالج لإضافة مكملات الحديد والاهتمام بالتغذية الغنية بالبروتين.',
    is_verified: true
  }
];

export const TESTIMONIALS = [
  {
    name: 'م. طارق عبد العزيز',
    relation: 'ابن مريض عناية مركزة منزلية',
    quote: 'أ/ محمود فائق وفريق مركز سند كانوا قمة في الأمانة والإتقان. وفروا لوالدي رعاية كاملة تضاهي أفضل المستشفيات الخاصة بعد جلطة المخ. ربنا يبارك فيهم سند حقيقي في أصعب الأوقات.',
    service: 'تمريض عناية مركزة 24 ساعة',
    rating: 5
  },
  {
    name: 'د. سارة المنشاوي',
    relation: 'ابنة مريضة قرح فراش',
    quote: 'أ/ أحمد سامح أخصائي محترف جداً وأسلوبه راقي. عالج قرحة فراش لوالدتي كانت صعبة جداً وبفضل الله ثم غياراته المعقمة التأمت في أسابيع قليلة.',
    service: 'غيار جروح وقرح فراش معقدة',
    rating: 5
  },
  {
    name: 'أ. خالد الشناوي',
    relation: 'مريض سحب تحاليل ومحاليل وريدية',
    quote: 'الالتزام بالميعاد بالدقيقة وسحب العينات بدون أي ألم، والنتيجة والتقرير الطبي تم تحميلهم من الموقع مباشرة بكل وضوح وسرعة.',
    service: 'سحب تحاليل ومحاليل منزلية',
    rating: 5
  }
];

