/** Homepage and About page sections for Liyan Building. */
import { settings, t } from '../helpers'
import { doc, p, ul } from '../richtext'

const quoteBtn = { type: 'custom', url: '/request-a-quote', label: t('اطلب عرض سعر', 'Request a quote'), appearance: 'primary' }

const companyStats = () => [
  { value: 20, suffix: '+', icon: 'calendar', label: t('عامًا في قطر', 'Years in Qatar') },
  { value: 100, suffix: '+', icon: 'building', label: t('قصر وفيلا وتجهيز', 'Palaces, villas & fit-outs') },
  { value: 45, suffix: '+', icon: 'shield', label: t('شهادة إتمام', 'Completion certificates') },
  { value: 33, icon: 'star', label: t('نوعًا من الحجر والرخام', 'Stone & marble types') },
]

export const homePage = (m: { heroImg: number; aboutImg: number }) => ({
  _status: 'published',
  slug: 'home',
  title: t('الرئيسية', 'Home'),
  meta: {
    keyword: t('مقاولات', 'contracting'),
    image: m.heroImg,
    title: t('ليان للمباني | المقاولات والحجر في قطر', 'Liyan Building | Contracting & Stone in Qatar'),
    description: t(
      'مقاولات عامة تسليم مفتاح، وقصور وفلل فاخرة، وتصنيع وتركيب الرخام والحجر الطبيعي في قطر.',
      'Turnkey contracting, luxury palaces and villas, and natural stone and marble fabrication in Qatar.',
    ),
  },
  layout: [
    {
      blockType: 'hero',
      headline: t('نبني المعالم، ونصوغ الحجر', 'Building landmarks. Crafting stone.'),
      subheading: t(
        'مقاولات عامة وأعمال حجر ورخام متخصصة، من الهيكل حتى التشطيب.',
        'General contracting and specialist stonework, from core and shell to final fit-out.',
      ),
      backgroundImage: m.heroImg,
      buttons: [
        { link: quoteBtn },
        { link: { type: 'custom', url: '/projects', label: t('شاهد مشاريعنا', 'See our projects'), appearance: 'secondary' } },
      ],
      overlay: 'medium',
      alignment: 'start',
      height: 'large',
      settings: settings(),
    },
    {
      blockType: 'stats',
      items: companyStats(),
      settings: settings({ background: 'light', spacing: 'compact' }),
    },
    {
      blockType: 'serviceCards',
      title: t('خدماتنا', 'Our services'),
      intro: t('من المقاولات العامة إلى التصنيع والتركيب المتخصص.', 'From general contracting to specialist fabrication and installation.'),
      mode: 'all',
      columns: '3',
      showExcerpt: true,
      showViewAll: false,
      settings: settings(),
    },
    {
      blockType: 'textImage',
      eyebrow: t('عن ليان', 'About Liyan'),
      title: t('مقاولات عامة وحرفية حجرية تحت سقف واحد', 'Contracting and stone craftsmanship under one roof'),
      content: t(
        doc(
          p('تجمع ليان للمباني بين المقاولات العامة ومصنع الحجر والرخام لتنفيذ القصور والفلل والمراكز الطبية ومشاريع الضيافة في قطر.'),
          ul(['أعمال العظم والهيكل والتسليم المفتاح', 'مصنع داخلي لتقنيات CNC وWaterjet', 'ضبط الجودة وفق QCS 2014']),
        ),
        doc(
          p(
            'Liyan Building combines general contracting with an in-house stone and marble factory to deliver palaces, villas, medical centres and hospitality projects across Qatar.',
          ),
          ul(['Core, shell and turnkey construction', 'In-house CNC and Waterjet fabrication', 'Quality control aligned with QCS 2014']),
        ),
      ),
      image: m.aboutImg,
      imageSide: 'end',
      addButton: true,
      button: { type: 'custom', url: '/about', label: t('تعرّف علينا', 'About us'), appearance: 'secondary' },
      settings: settings({ background: 'light' }),
    },
    {
      blockType: 'projectGallery',
      title: t('مشاريع مختارة', 'Selected projects'),
      mode: 'featured',
      layout: 'grid',
      limit: 6,
      showViewAll: true,
      settings: settings(),
    },
    {
      blockType: 'process',
      title: t('كيف نعمل', 'How we work'),
      intro: t('من مراجعة المخططات إلى التنفيذ والتسليم.', 'From drawing review through execution and handover.'),
      steps: [
        {
          title: t('مراجعة المخططات', 'Drawing review'),
          text: t('نراجع المخططات ونحدد متطلبات المشروع.', 'We review the drawings and project requirements.'),
          icon: 'users',
        },
        {
          title: t('العينات والعرض', 'Samples & proposal'),
          text: t('نقدم عينات المواد وعرضًا مناسبًا لنطاق العمل.', 'We provide material samples and a proposal for the agreed scope.'),
          icon: 'tools',
        },
        {
          title: t('التنفيذ', 'Delivery'),
          text: t('تنفيذ ومتابعة أعمال المقاولات والحجر والرخام.', 'Construction, stone and marble work with project follow-up.'),
          icon: 'building',
        },
        {
          title: t('الفحص والتسليم', 'Inspection & handover'),
          text: t('فحوصات الجودة والتسليم وفق متطلبات المشروع.', 'Quality checks and handover against project requirements.'),
          icon: 'shield',
        },
      ],
      settings: settings({ background: 'light' }),
    },
    {
      blockType: 'faq',
      title: t('الأسئلة الشائعة', 'Frequently asked questions'),
      structuredData: true,
      items: [
        {
          question: t('ما أنواع المشاريع التي تنفذها ليان؟', 'What types of projects does Liyan deliver?'),
          answer: t(
            'تشمل أعمالنا القصور والفلل والمراكز الطبية ومشاريع الضيافة والتجهيز الفندقي.',
            'Our portfolio includes palaces, villas, medical centres, hospitality projects and hotel fit-outs.',
          ),
        },
        {
          question: t('هل لديكم مصنع لتصنيع الحجر؟', 'Do you have an in-house stone fabrication facility?'),
          answer: t(
            'نعم، يضم مصنعنا تقنيات CNC وWaterjet لقص وتصنيع الحجر والرخام.',
            'Yes. Our factory uses CNC and Waterjet technology to cut and fabricate stone and marble.',
          ),
        },
        {
          question: t('ما معايير الجودة التي تتبعونها؟', 'Which quality standards do you follow?'),
          answer: t(
            'تذكر خطة الجودة في ملف الشركة الالتزام بكود البناء القطري QCS 2014 وإجراءات الفحص والاعتماد.',
            'The company profile describes quality procedures aligned with Qatar Construction Specifications (QCS 2014), including inspection and approval steps.',
          ),
        },
      ],
      settings: settings(),
    },
    {
      blockType: 'cta',
      headline: t('جاهز لمناقشة مشروعك؟', 'Ready to discuss your project?'),
      text: t(
        'أرسل المخططات ومتطلبات المشروع لمراجعتها مع فريقنا الهندسي.',
        'Send your drawings and project requirements for review by our engineering team.',
      ),
      button: { ...quoteBtn, appearance: 'primary' },
      showWhatsApp: true,
      settings: settings({ background: 'primary' }),
    },
  ],
})

export const aboutPage = (m: { heroImg: number; aboutImg: number }) => ({
  _status: 'published',
  slug: 'about',
  meta: {
    title: t('من نحن | ليان للمباني', 'About Liyan Building'),
    description: t(
      'تعرّف على خبرة ليان للمباني في المقاولات العامة وتصنيع وتركيب الحجر والرخام في قطر.',
      'Learn about Liyan Building’s general contracting and stone and marble fabrication work in Qatar.',
    ),
    image: m.aboutImg,
  },
  title: t('من نحن', 'About us'),
  layout: [
    {
      blockType: 'hero',
      headline: t('من نحن', 'About us'),
      subheading: t(
        'أكثر من عقدين من المقاولات والحرفية الحجرية في قطر.',
        'Over two decades of contracting and stone craftsmanship in Qatar.',
      ),
      backgroundImage: m.aboutImg,
      overlay: 'strong',
      alignment: 'start',
      height: 'medium',
      settings: settings(),
    },
    {
      blockType: 'textImage',
      title: t('قصتنا', 'Our story'),
      content: t(
        doc(
          p(
            'تجمع ليان للمباني بين المقاولات العامة ومصنعها الداخلي للحجر والرخام. وتنفذ الشركة مشاريع القصور والفلل والمراكز الطبية والضيافة، مع أعمال تبدأ من العظم والهيكل وتمتد إلى التشطيبات وتسليم المفتاح.',
          ),
          p(
            'تشمل قدرات التصنيع تقنيات CNC وWaterjet، فيما توضح خطة الجودة والسلامة في ملف الشركة إجراءات متوافقة مع كود البناء القطري QCS 2014.',
          ),
        ),
        doc(
          p(
            'Liyan Building brings general contracting together with an in-house stone and marble factory. The company delivers palace, villa, medical and hospitality projects, from core and shell works through finishes and turnkey handover.',
          ),
          p(
            'Its fabrication capabilities include CNC and Waterjet technology. The company profile describes quality and safety procedures aligned with Qatar Construction Specifications (QCS 2014).',
          ),
        ),
      ),
      image: m.heroImg,
      imageSide: 'end',
      settings: settings({ spacing: 'compact' }),
    },
    {
      blockType: 'stats',
      title: t('قدراتنا', 'Our capabilities'),
      items: companyStats(),
      settings: settings({ background: 'light', spacing: 'compact' }),
    },
    {
      blockType: 'cta',
      headline: t('لنعمل معاً', "Let's work together"),
      button: quoteBtn,
      settings: settings({ background: 'dark', spacing: 'compact' }),
    },
  ],
})
