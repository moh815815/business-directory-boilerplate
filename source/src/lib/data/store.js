// ============================================================
//  BizDir Pro — Central Data Store
//  src/lib/data/store.js
//  Edit this file to customise all listings across the site.
// ============================================================

/** @type {string[]} */
export const categories = [
  'مطاعم وكافيهات',
  'تقنية ومعلوماتية',
  'عقارات',
  'صحة وجمال',
  'تعليم وتدريب',
  'سيارات وميكانيكا',
  'أزياء وموضة',
  'مواد بناء',
  'سياحة وسفر',
  'خدمات قانونية',
];

/** @type {{ id: string; label: string; icon: string }[]} */
export const categoryMeta = [
  { id: 'restaurants',  label: 'مطاعم وكافيهات',   icon: '🍽️' },
  { id: 'tech',         label: 'تقنية ومعلوماتية', icon: '💻' },
  { id: 'realestate',   label: 'عقارات',            icon: '🏠' },
  { id: 'health',       label: 'صحة وجمال',         icon: '💆' },
  { id: 'education',    label: 'تعليم وتدريب',      icon: '📚' },
  { id: 'automotive',   label: 'سيارات وميكانيكا',  icon: '🚗' },
  { id: 'fashion',      label: 'أزياء وموضة',       icon: '👗' },
  { id: 'construction', label: 'مواد بناء',          icon: '🏗️' },
  { id: 'travel',       label: 'سياحة وسفر',        icon: '✈️' },
  { id: 'legal',        label: 'خدمات قانونية',      icon: '⚖️' },
];

/**
 * @typedef {Object} Listing
 * @property {string}   id
 * @property {string}   name
 * @property {string}   category
 * @property {string}   categoryId
 * @property {string}   description
 * @property {string}   address
 * @property {string}   city
 * @property {string}   phone
 * @property {string}   email
 * @property {string}   website
 * @property {number}   rating        – 1-5
 * @property {number}   reviewCount
 * @property {string[]} tags
 * @property {string}   priceRange    – '$' | '$$' | '$$$' | '$$$$'
 * @property {boolean}  featured
 * @property {boolean}  verified
 * @property {string}   image         – placeholder gradient class or URL
 * @property {string}   openHours
 * @property {string[]} services
 * @property {Object}   social
 * @property {string}   social.instagram
 * @property {string}   social.twitter
 * @property {string}   social.facebook
 */

/** @type {Listing[]} */
export const listings = [
  // ── RESTAURANTS ─────────────────────────────────────────
  {
    id: 'lst-001',
    name: 'مطعم الأندلس الذهبي',
    category: 'مطاعم وكافيهات',
    categoryId: 'restaurants',
    description: 'أجواء أندلسية أصيلة مع أشهى المأكولات العربية والبحرية المطبوخة على الفحم. نقدم تجربة طعام لا تُنسى في قلب المدينة.',
    address: 'شارع الملك فهد، حي الروضة',
    city: 'الرياض',
    phone: '+966-11-234-5678',
    email: 'info@andalus-gold.com',
    website: 'https://andalus-gold.com',
    rating: 4.8,
    reviewCount: 1240,
    tags: ['مأكولات عربية', 'بحري', 'فحم', 'عائلي', 'مناسبات'],
    priceRange: '$$$',
    featured: true,
    verified: true,
    image: 'from-amber-500 to-orange-600',
    openHours: 'يومياً 12:00 ظ – 2:00 ص',
    services: ['طلب توصيل', 'حجز طاولات', 'قاعات خاصة', 'كيترينج'],
    social: { instagram: '@andalus_gold', twitter: '@andalus_gold', facebook: 'andalusgold' }
  },
  {
    id: 'lst-002',
    name: 'كافيه سيول الحديث',
    category: 'مطاعم وكافيهات',
    categoryId: 'restaurants',
    description: 'كافيه كوري-فيوجن يقدم أجود أصناف القهوة المختصة والحلويات الكورية الأصيلة. مكان مثالي للعمل والاسترخاء.',
    address: 'طريق الأمير محمد بن عبدالعزيز',
    city: 'جدة',
    phone: '+966-12-345-6789',
    email: 'hello@seoul-cafe.sa',
    website: 'https://seoul-cafe.sa',
    rating: 4.6,
    reviewCount: 893,
    tags: ['قهوة مختصة', 'كوري', 'حلويات', 'كاجوال', 'واي فاي'],
    priceRange: '$$',
    featured: true,
    verified: true,
    image: 'from-rose-400 to-pink-600',
    openHours: 'السبت-الخميس 7:00 ص – 12:00 م',
    services: ['واي فاي مجاني', 'مساحة عمل', 'توصيل', 'اشتراكات شهرية'],
    social: { instagram: '@seoul_cafe_sa', twitter: '@seoulcafesa', facebook: 'seoulcafesa' }
  },
  {
    id: 'lst-003',
    name: 'بيتزا فيرنتسي',
    category: 'مطاعم وكافيهات',
    categoryId: 'restaurants',
    description: 'بيتزا إيطالية أصيلة تُخبز في فرن حطب استُورد مباشرة من نابولي. عجينة نابولية خفيفة ومكونات طازجة كل يوم.',
    address: 'مول العرب، الدور الثالث',
    city: 'جدة',
    phone: '+966-12-456-7890',
    email: 'orders@firenze-pizza.com',
    website: 'https://firenze-pizza.com',
    rating: 4.5,
    reviewCount: 654,
    tags: ['إيطالي', 'بيتزا', 'فرن حطب', 'عائلي'],
    priceRange: '$$',
    featured: false,
    verified: true,
    image: 'from-red-500 to-rose-700',
    openHours: 'يومياً 11:00 ص – 11:00 م',
    services: ['أكل هنا', 'سفري', 'توصيل', 'حفلات أطفال'],
    social: { instagram: '@firenze_ksa', twitter: '@firenzeksa', facebook: 'firenzeksa' }
  },

  // ── TECH ────────────────────────────────────────────────
  {
    id: 'lst-004',
    name: 'نيكست كود — تطوير البرمجيات',
    category: 'تقنية ومعلوماتية',
    categoryId: 'tech',
    description: 'شركة متخصصة في تطوير تطبيقات الويب والجوال باستخدام أحدث تقنيات React و Node.js و Flutter. نبني منتجات رقمية تدوم.',
    address: 'برج التقنية، شارع التخصصي',
    city: 'الرياض',
    phone: '+966-11-567-8901',
    email: 'projects@nextcode.sa',
    website: 'https://nextcode.sa',
    rating: 4.9,
    reviewCount: 312,
    tags: ['تطوير ويب', 'تطبيقات', 'SaaS', 'UI/UX', 'Flutter'],
    priceRange: '$$$$',
    featured: true,
    verified: true,
    image: 'from-blue-500 to-cyan-600',
    openHours: 'الأحد-الخميس 8:00 ص – 6:00 م',
    services: ['تطوير مواقع', 'تطبيقات موبايل', 'استشارات تقنية', 'صيانة وتطوير'],
    social: { instagram: '@nextcode_sa', twitter: '@nextcode_sa', facebook: 'nextcodesa' }
  },
  {
    id: 'lst-005',
    name: 'كلاود بيز — خدمات الحوسبة السحابية',
    category: 'تقنية ومعلوماتية',
    categoryId: 'tech',
    description: 'نخصص بنية تحتية سحابية على AWS و Azure و GCP. هجرة، إدارة، وتحسين تكاليف الحوسبة للشركات المتوسطة والكبيرة.',
    address: 'حي الملقا، برج الأعمال 5',
    city: 'الرياض',
    phone: '+966-11-678-9012',
    email: 'cloud@cloudbiz.sa',
    website: 'https://cloudbiz.sa',
    rating: 4.7,
    reviewCount: 178,
    tags: ['AWS', 'Azure', 'DevOps', 'سحابة', 'أمن معلومات'],
    priceRange: '$$$$',
    featured: false,
    verified: true,
    image: 'from-sky-500 to-blue-700',
    openHours: 'الأحد-الخميس 8:00 ص – 5:00 م',
    services: ['هجرة سحابية', 'DevOps', 'أمن سيبراني', 'تدريب'],
    social: { instagram: '@cloudbiz_sa', twitter: '@cloudbizsa', facebook: 'cloudbizsa' }
  },
  {
    id: 'lst-006',
    name: 'ديزاين هاب — تصميم جرافيك وهوية',
    category: 'تقنية ومعلوماتية',
    categoryId: 'tech',
    description: 'استوديو تصميم إبداعي متكامل. هويات بصرية، تسويق رقمي، موشن جرافيك، وحزم العلامات التجارية للشركات الناشئة والكبيرة.',
    address: 'حي الزهراء',
    city: 'جدة',
    phone: '+966-12-789-0123',
    email: 'hello@designhub.sa',
    website: 'https://designhub.sa',
    rating: 4.8,
    reviewCount: 429,
    tags: ['جرافيك', 'هوية بصرية', 'UI/UX', 'موشن', 'برندينج'],
    priceRange: '$$$',
    featured: true,
    verified: true,
    image: 'from-violet-500 to-purple-700',
    openHours: 'الأحد-الخميس 9:00 ص – 6:00 م',
    services: ['هوية بصرية', 'تصميم موقع', 'موشن جرافيك', 'إنفوجرافيك'],
    social: { instagram: '@designhub_sa', twitter: '@designhubsa', facebook: 'designhubsa' }
  },

  // ── REAL ESTATE ─────────────────────────────────────────
  {
    id: 'lst-007',
    name: 'عقارات الفرسان',
    category: 'عقارات',
    categoryId: 'realestate',
    description: 'وساطة عقارية موثوقة منذ 2008. بيع، شراء، وإيجار فلل وشقق ومكاتب في أرقى أحياء الرياض وجدة. تقييم عقاري معتمد.',
    address: 'طريق الملك عبدالعزيز',
    city: 'الرياض',
    phone: '+966-11-890-1234',
    email: 'sales@alfursan-realty.com',
    website: 'https://alfursan-realty.com',
    rating: 4.6,
    reviewCount: 764,
    tags: ['بيع', 'إيجار', 'فلل', 'شقق', 'مكاتب', 'تقييم'],
    priceRange: '$$$',
    featured: true,
    verified: true,
    image: 'from-emerald-500 to-teal-700',
    openHours: 'الأحد-الخميس 8:00 ص – 8:00 م، السبت 10:00 ص – 4:00 م',
    services: ['وساطة بيع', 'إدارة أملاك', 'تقييم عقاري', 'استشارات استثمارية'],
    social: { instagram: '@alfursan_realty', twitter: '@alfursanrealty', facebook: 'alfursanrealty' }
  },
  {
    id: 'lst-008',
    name: 'بريميوم هومز — فلل فاخرة',
    category: 'عقارات',
    categoryId: 'realestate',
    description: 'متخصصون في العقارات الفاخرة فوق المليون. فلل مسبح، قصور، مجمعات سكنية راقية. خدمة VIP لعملائنا على مدار الساعة.',
    address: 'حي النرجس',
    city: 'الرياض',
    phone: '+966-11-901-2345',
    email: 'vip@premiumhomes.sa',
    website: 'https://premiumhomes.sa',
    rating: 4.9,
    reviewCount: 201,
    tags: ['فاخر', 'فلل', 'مسبح', 'VIP', 'استثمار'],
    priceRange: '$$$$',
    featured: false,
    verified: true,
    image: 'from-yellow-500 to-amber-700',
    openHours: '7 أيام في الأسبوع — على موعد',
    services: ['فلل فاخرة', 'قصور', 'مجمعات VIP', 'إدارة استثمار'],
    social: { instagram: '@premiumhomes_sa', twitter: '@premiumhomessa', facebook: 'premiumhomessa' }
  },

  // ── HEALTH & BEAUTY ─────────────────────────────────────
  {
    id: 'lst-009',
    name: 'كلينيك بيور — عيادة تجميل',
    category: 'صحة وجمال',
    categoryId: 'health',
    description: 'عيادة تجميل وطب جلدي تحت إشراف أطباء متخصصين. بوتوكس، فيلر، ليزر، وعلاجات الجلد المتقدمة بأحدث الأجهزة الأوروبية.',
    address: 'شارع العليا، برج الطبية',
    city: 'الرياض',
    phone: '+966-11-012-3456',
    email: 'booking@pureclinic.sa',
    website: 'https://pureclinic.sa',
    rating: 4.7,
    reviewCount: 983,
    tags: ['تجميل', 'جلدية', 'بوتوكس', 'ليزر', 'بشرة'],
    priceRange: '$$$',
    featured: true,
    verified: true,
    image: 'from-pink-400 to-rose-600',
    openHours: 'الأحد-الجمعة 10:00 ص – 9:00 م',
    services: ['بوتوكس وفيلر', 'ليزر إزالة شعر', 'علاج حب الشباب', 'تفتيح البشرة'],
    social: { instagram: '@pureclinic_sa', twitter: '@pureclinicsa', facebook: 'pureclinicsa' }
  },
  {
    id: 'lst-010',
    name: 'سبا لوتس — مركز الاسترخاء الشامل',
    category: 'صحة وجمال',
    categoryId: 'health',
    description: 'مركز صحي متكامل يجمع بين العلاجات الآسيوية الأصيلة والأساليب الحديثة. مساج، حمام مغربي، جاكوزي، وبرامج تخسيس.',
    address: 'الواجهة البحرية، أبراج ابن بطوطة',
    city: 'جدة',
    phone: '+966-12-123-4567',
    email: 'relax@lotus-spa.sa',
    website: 'https://lotus-spa.sa',
    rating: 4.8,
    reviewCount: 1102,
    tags: ['سبا', 'مساج', 'حمام مغربي', 'استرخاء', 'تخسيس'],
    priceRange: '$$$',
    featured: true,
    verified: true,
    image: 'from-teal-400 to-cyan-600',
    openHours: 'يومياً 9:00 ص – 10:00 م',
    services: ['مساج تايلاندي', 'حمام مغربي', 'جاكوزي', 'برامج تخسيس', 'يوغا'],
    social: { instagram: '@lotus_spa_sa', twitter: '@lotusspa_sa', facebook: 'lotusspa' }
  },

  // ── EDUCATION ────────────────────────────────────────────
  {
    id: 'lst-011',
    name: 'أكاديمية ليدرز — التدريب المهني',
    category: 'تعليم وتدريب',
    categoryId: 'education',
    description: 'أكاديمية تدريب وتطوير مهني معتمدة. برامج PMP، CIPD، إدارة أعمال، قيادة، وتحول رقمي. أكثر من 10,000 خريج منذ التأسيس.',
    address: 'حي السليمانية',
    city: 'الرياض',
    phone: '+966-11-234-5670',
    email: 'enroll@leaders-academy.sa',
    website: 'https://leaders-academy.sa',
    rating: 4.8,
    reviewCount: 2310,
    tags: ['تدريب مهني', 'PMP', 'قيادة', 'موارد بشرية', 'أونلاين'],
    priceRange: '$$$',
    featured: true,
    verified: true,
    image: 'from-indigo-500 to-blue-700',
    openHours: 'الأحد-الخميس 8:00 ص – 10:00 م',
    services: ['دورات حضورية', 'دورات أونلاين', 'شهادات معتمدة', 'استشارات HR'],
    social: { instagram: '@leaders_acad_sa', twitter: '@leadersacadsa', facebook: 'leadersacadsa' }
  },
  {
    id: 'lst-012',
    name: 'كود كيدز — برمجة الأطفال',
    category: 'تعليم وتدريب',
    categoryId: 'education',
    description: 'مركز تعليم برمجة للأطفال (6-18 سنة). Scratch، Python، تصميم ألعاب، ذكاء اصطناعي للناشئين. تجارب تعليمية ممتعة وفعّالة.',
    address: 'العليا، مول الراشد',
    city: 'الرياض',
    phone: '+966-11-345-6781',
    email: 'kids@codekids.sa',
    website: 'https://codekids.sa',
    rating: 4.9,
    reviewCount: 876,
    tags: ['برمجة أطفال', 'Scratch', 'Python', 'روبوتيك', 'STEM'],
    priceRange: '$$',
    featured: false,
    verified: true,
    image: 'from-lime-400 to-green-600',
    openHours: 'السبت-الخميس 4:00 م – 9:00 م',
    services: ['برمجة', 'روبوتيك', 'تصميم ألعاب', 'مخيمات صيفية'],
    social: { instagram: '@codekids_sa', twitter: '@codekidssa', facebook: 'codekidssa' }
  },

  // ── AUTOMOTIVE ───────────────────────────────────────────
  {
    id: 'lst-013',
    name: 'مركز الخليج للصيانة',
    category: 'سيارات وميكانيكا',
    categoryId: 'automotive',
    description: 'مركز صيانة سيارات معتمد لجميع الماركات. كهرباء، ميكانيكا، كمبيوتر، وهيكل. استخدام قطع أصلية وضمان على الأعمال.',
    address: 'طريق الدائري الشرقي',
    city: 'الرياض',
    phone: '+966-11-456-7892',
    email: 'service@gulf-auto.sa',
    website: 'https://gulf-auto.sa',
    rating: 4.5,
    reviewCount: 1543,
    tags: ['صيانة', 'ميكانيكا', 'كهرباء', 'كمبيوتر سيارات', 'هيكل'],
    priceRange: '$$',
    featured: false,
    verified: true,
    image: 'from-slate-500 to-gray-700',
    openHours: 'السبت-الخميس 7:00 ص – 9:00 م',
    services: ['صيانة دورية', 'كهرباء وكمبيوتر', 'تصليح هيكل', 'تبديل إطارات'],
    social: { instagram: '@gulf_auto_sa', twitter: '@gulfautosa', facebook: 'gulfautosa' }
  },

  // ── FASHION ──────────────────────────────────────────────
  {
    id: 'lst-014',
    name: 'عبايات نور — للأزياء العصرية',
    category: 'أزياء وموضة',
    categoryId: 'fashion',
    description: 'تصاميم عبايات حصرية تجمع بين الأصالة والعصرية. أقمشة مستوردة فاخرة، تفصيل حسب الطلب، وتوصيل لجميع أنحاء المملكة.',
    address: 'حي العزيزية، شارع الستين',
    city: 'جدة',
    phone: '+966-12-567-8903',
    email: 'orders@nourabayas.com',
    website: 'https://nourabayas.com',
    rating: 4.7,
    reviewCount: 2198,
    tags: ['عبايات', 'موضة', 'تفصيل', 'فاخر', 'توصيل'],
    priceRange: '$$$',
    featured: true,
    verified: true,
    image: 'from-fuchsia-500 to-pink-700',
    openHours: 'الأحد-الجمعة 10:00 ص – 10:00 م',
    services: ['عبايات جاهزة', 'تفصيل حسب الطلب', 'توصيل', 'استشارة أزياء'],
    social: { instagram: '@nour_abayas', twitter: '@nourabayas', facebook: 'nourabayas' }
  },

  // ── TRAVEL ───────────────────────────────────────────────
  {
    id: 'lst-015',
    name: 'أفق للسياحة والسفر',
    category: 'سياحة وسفر',
    categoryId: 'travel',
    description: 'وكالة سفر رائدة تقدم باقات سياحية مميزة لأوروبا وآسيا وأمريكا. تأشيرات، فنادق، جولات، وتذاكر طيران بأفضل الأسعار.',
    address: 'شارع التحلية',
    city: 'جدة',
    phone: '+966-12-678-9014',
    email: 'travel@ufuq.sa',
    website: 'https://ufuq.sa',
    rating: 4.6,
    reviewCount: 3401,
    tags: ['سياحة', 'فيزا', 'باقات', 'طيران', 'فنادق'],
    priceRange: '$$$',
    featured: true,
    verified: true,
    image: 'from-orange-400 to-amber-600',
    openHours: 'السبت-الخميس 8:00 ص – 8:00 م',
    services: ['باقات سياحية', 'تأشيرات', 'حجز فنادق', 'تذاكر طيران', 'تأمين سفر'],
    social: { instagram: '@ufuq_travel', twitter: '@ufuqtravel', facebook: 'ufuqtravel' }
  },
];

/** Featured listings shortcut */
export const featuredListings = listings.filter(l => l.featured);

/** Get listing by ID */
export function getListingById(id) {
  return listings.find(l => l.id === id) ?? null;
}

/** Get listings by category id */
export function getListingsByCategory(categoryId) {
  return listings.filter(l => l.categoryId === categoryId);
}

/** Site-wide config */
export const siteConfig = {
  name: 'BizDir Pro',
  nameAr: 'بيزدير برو',
  tagline: 'Your City\'s Business Directory',
  taglineAr: 'الدليل التجاري الأشمل لمدينتك',
  description: 'Discover the best businesses, services, and products near you.',
  descriptionAr: 'اكتشف أفضل الأعمال والخدمات والمنتجات بالقرب منك.',
  email: 'contact@bizdir.pro',
  phone: '+966-11-000-0000',
  address: 'الرياض، المملكة العربية السعودية',
  socialLinks: {
    twitter: 'https://twitter.com/bizdirpro',
    instagram: 'https://instagram.com/bizdirpro',
    linkedin: 'https://linkedin.com/company/bizdirpro',
  },
  stats: {
    listings: '2,400+',
    cities: '14',
    categories: '50+',
    reviews: '18,000+',
  }
};
