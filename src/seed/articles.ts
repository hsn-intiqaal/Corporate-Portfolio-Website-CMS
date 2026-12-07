import type { Payload } from 'payload'
import { createBi, t } from './helpers'
import { doc, h, p, ul } from './richtext'

const featuredArticles = [
  {
    slug: 'choosing-stone-for-your-project',
    title: t('كيف تختار الحجر والرخام المناسب لمشروعك؟', 'How to choose stone and marble for your project'),
    excerpt: t(
      'اختيار الحجر لا يعتمد على اللون وحده؛ فالاستخدام والإضاءة وسهولة العناية عناصر تساعدك على قرار يدوم.',
      'Choosing stone is about more than colour. Use, lighting and care all help you make a lasting decision.',
    ),
    content: t(
      doc(
        h('ابدأ بطبيعة الاستخدام'),
        p(
          'حدّد مكان الاستخدام وحركة المرور وطريقة التنظيف المتوقعة. هذه التفاصيل تساعد على مقارنة الخيارات المناسبة قبل التركيز على الشكل.',
        ),
        h('راجع العينة في موقعها'),
        p('تتغير درجات اللون والعروق مع الإضاءة المحيطة. جرّب العينة قرب المواد الأخرى في المشروع، وفي أكثر من وقت من اليوم.'),
        h('وازن بين المظهر والعناية'),
        p('اسأل عن طريقة التنظيف والعناية الدورية، واطلب توضيحاً لطريقة معالجة السطح قبل اعتماد الخامة.'),
        ul(['حدّد الاستخدام أولاً', 'قارن العينات في إضاءة الموقع', 'اعتمد الخامة بعد مراجعة العناية المطلوبة']),
      ),
      doc(
        h('Start with how the space will be used'),
        p(
          'Consider the location, expected foot traffic and cleaning routine. These details help narrow down suitable options before you focus on appearance.',
        ),
        h('Review samples in place'),
        p(
          'Colour and veining change with surrounding light. Compare samples beside the other project materials and at different times of day.',
        ),
        h('Balance appearance and care'),
        p('Ask about routine cleaning and maintenance, and clarify the surface finish before approving a material.'),
        ul(['Define the use first', 'Compare samples in the actual light', 'Approve the material with its care requirements in mind']),
      ),
    ),
  },
  {
    slug: 'from-design-to-stone-installation',
    title: t('من المخططات إلى التركيب: كيف تتكامل مراحل المشروع؟', 'From drawings to installation: how project stages fit together'),
    excerpt: t(
      'التنسيق المبكر بين المخططات والمواد والقياسات يسهّل الانتقال من التصميم إلى التنفيذ والتسليم.',
      'Early coordination between drawings, materials and measurements helps a project move from design to delivery.',
    ),
    content: t(
      doc(
        h('التخطيط قبل التنفيذ'),
        p('تبدأ الرحلة بمراجعة المخططات ونطاق العمل، وتحديد نقاط الالتقاء بين الأعمال الإنشائية والتشطيبات والخامات.'),
        h('تأكيد المقاسات والعينات'),
        p('تساعد مراجعة المقاسات والعينات المعتمدة قبل التصنيع على توحيد التوقعات وتقليل التعديلات المتأخرة.'),
        h('التركيب والمراجعة'),
        p('بعد تجهيز الموقع، يتم التركيب وفق تسلسل الأعمال المتفق عليه، ثم تُراجع التفاصيل والتشطيبات قبل التسليم.'),
      ),
      doc(
        h('Plan before work begins'),
        p(
          'The process starts with a review of the drawings and scope, including the interfaces between structural work, finishes and materials.',
        ),
        h('Confirm dimensions and samples'),
        p('Reviewing dimensions and approved samples before fabrication helps align expectations and reduce late changes.'),
        h('Install and review'),
        p('Once the site is ready, installation follows the agreed sequence. Details and finishes are then reviewed before handover.'),
      ),
    ),
  },
]

export async function seedFeaturedArticles(payload: Payload) {
  const projects = await payload.find({
    collection: 'projects',
    where: {
      and: [{ featured: { equals: true } }, { _status: { equals: 'published' } }, { archived: { not_equals: true } }],
    },
    sort: '-completedAt',
    limit: 2,
    depth: 0,
    overrideAccess: true,
  })
  const coverImages = projects.docs
    .map((project) => (typeof project.coverImage === 'object' && project.coverImage ? project.coverImage.id : project.coverImage))
    .filter((id): id is number => typeof id === 'number')

  if (coverImages.length === 0) {
    payload.logger.warn('Homepage articles were not seeded because there are no featured project images to use as covers.')
    return
  }

  for (const [index, article] of featuredArticles.entries()) {
    const existing = await payload.find({
      collection: 'articles',
      where: { slug: { equals: article.slug } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })
    if (existing.totalDocs > 0) continue

    await createBi(payload, 'articles', {
      _status: 'published',
      slug: article.slug,
      title: article.title,
      excerpt: article.excerpt,
      content: article.content,
      coverImage: coverImages[index % coverImages.length],
      featured: true,
    })
  }
}
