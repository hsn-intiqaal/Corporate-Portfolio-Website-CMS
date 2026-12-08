/**
 * Seeds the bilingual Liyan Building site from the supplied company profile.
 *
 *   pnpm seed            # only if the database is empty
 *   pnpm seed --force    # wipe content collections first (never use on production!)
 */
import type { CollectionSlug } from 'payload'
import { getPayload } from 'payload'
import config from '@payload-config'
import { catDefs, projectDefs, serviceDefs } from './content/catalog'
import { seedBrochureCatalogue } from './brochure'
import { seedFeaturedArticles } from './articles'
import { aboutPage, homePage } from './content/pages'
import { createBi, ctx, ref, settings, t, updateGlobalBi, uploadLiyanImage } from './helpers'
import { doc, h, p, ul } from './richtext'

async function seed() {
  const payload = await getPayload({ config })
  const force = process.argv.includes('--force')

  const existing = await payload.count({ collection: 'pages' })
  if (existing.totalDocs > 0 && !force) {
    payload.logger.info(
      'Existing content found - adding missing homepage stories and brochure catalog records without replacing existing content.',
    )
    await seedFeaturedArticles(payload)
    await seedBrochureCatalogue(payload)
    process.exit(0)
  }
  if (force && process.env.NODE_ENV === 'production') {
    throw new Error('Refusing to wipe content in production')
  }

  const adminEmail = process.env.SEED_ADMIN_EMAIL?.trim()
  const adminPassword = process.env.SEED_ADMIN_PASSWORD
  const editorEmail = process.env.SEED_EDITOR_EMAIL?.trim()
  const editorPassword = process.env.SEED_EDITOR_PASSWORD
  if (!adminEmail || !adminPassword) {
    throw new Error('Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD before seeding.')
  }
  if (Boolean(editorEmail) !== Boolean(editorPassword)) {
    throw new Error('Set both SEED_EDITOR_EMAIL and SEED_EDITOR_PASSWORD to seed an editor account.')
  }

  if (force) {
    for (const collection of [
      'redirects',
      'leads',
      'lead-files',
      'subscribers',
      'pages',
      'articles',
      'article-categories',
      'authors',
      'documents',
      'projects',
      'services',
      'project-categories',
      'media',
      'audit-logs',
    ] as CollectionSlug[]) {
      await payload.delete({ collection, where: { id: { exists: true } }, context: ctx })
    }
  }

  payload.logger.info('Seeding users...')
  const users = await payload.find({ collection: 'users', where: { email: { equals: adminEmail } }, limit: 1 })
  if (users.totalDocs === 0) {
    await payload.create({
      collection: 'users',
      data: { name: 'Site Administrator', email: adminEmail, password: adminPassword, roles: ['admin'], receivesLeadEmails: true },
      context: ctx,
    })
  }

  if (editorEmail && editorPassword) {
    const editors = await payload.find({
      collection: 'users',
      where: { email: { equals: editorEmail } },
      limit: 1,
    })
    if (editors.totalDocs === 0) {
      await payload.create({
        collection: 'users',
        data: { name: 'Content Editor', email: editorEmail, password: editorPassword, roles: ['editor'] },
        context: ctx,
      })
    }
  }

  payload.logger.info('Seeding media...')
  const logo = await uploadLiyanImage(payload, 'logo.png', t('شعار ليان للمباني', 'Liyan Building logo'))
  const heroImg = await uploadLiyanImage(
    payload,
    'palace.jpg',
    t('مدخل قصر من أعمال ليان للمباني', 'Palace entrance from Liyan Building’s portfolio'),
  )
  const contractingImg = await uploadLiyanImage(
    payload,
    'contracting.jpg',
    t('أعمال مقاولات عامة من ملف ليان للمباني', 'General contracting image from Liyan Building’s profile'),
  )
  const marbleImg = await uploadLiyanImage(
    payload,
    'marble.jpg',
    t('أعمال الرخام من ملف ليان للمباني', 'Marble work from Liyan Building’s profile'),
  )
  const hospitalityImg = await uploadLiyanImage(
    payload,
    'hospitality.jpg',
    t('أعمال الضيافة من ملف ليان للمباني', 'Hospitality work from Liyan Building’s profile'),
  )
  const aboutImg = contractingImg
  const images = {
    palace: heroImg,
    contracting: contractingImg,
    marble: marbleImg,
    hospitality: hospitalityImg,
  }

  payload.logger.info('Seeding services...')

  const services: number[] = []
  for (const [i, s] of serviceDefs.entries()) {
    const image = images[s.image]
    const created = await createBi(payload, 'services', {
      _status: 'published',
      slug: s.slug,
      meta: {
        keyword: t(s.ar, s.en),
        title: t(`${s.ar} | ليان للمباني`, `${s.en} | Liyan Building`),
        description: t(s.arEx, s.enEx),
        image,
      },
      icon: s.icon,
      image,
      featured: i < 6,
      title: t(s.ar, s.en),
      excerpt: t(s.arEx, s.enEx),
      content: t(
        doc(
          h('نظرة عامة'),
          p(s.arEx),
          h('نطاق الخدمة'),
          ul(['توريد المواد حسب متطلبات المشروع', 'التصنيع والتركيب ضمن نطاق العمل', 'متابعة الجودة والسلامة']),
        ),
        doc(
          h('Overview'),
          p(s.enEx),
          h('Scope of service'),
          ul([
            'Material supply to project requirements',
            'Fabrication and installation within the agreed scope',
            'Quality and safety follow-up',
          ]),
        ),
      ),
    })
    services.push(created.id)
  }

  payload.logger.info('Seeding project categories and projects...')

  const categories: number[] = []
  for (const c of catDefs) categories.push((await createBi(payload, 'project-categories', { slug: c.slug, title: t(c.ar, c.en) })).id)

  for (const [i, pr] of projectDefs.entries()) {
    const cover = images[pr.image]
    await createBi(payload, 'projects', {
      _status: 'published',
      slug: pr.slug,
      meta: {
        title: t(`${pr.ar} | مشاريع ليان للمباني`, `${pr.en} | Liyan Building projects`),
        description: t(pr.scope.ar, pr.scope.en),
        image: cover,
      },
      title: t(pr.ar, pr.en),
      excerpt: t(pr.scope.ar, pr.scope.en),
      coverImage: cover,
      categories: [categories[pr.cat]],
      services: pr.services.map((serviceIndex) => services[serviceIndex]),
      location: pr.loc,
      ...(pr.client ? { client: t(pr.client.ar, pr.client.en) } : {}),
      featured: i < 6,
      content: t(doc(h('نطاق الأعمال'), p(pr.scope.ar)), doc(h('Scope of work'), p(pr.scope.en))),
      details: [
        { label: t('نطاق الأعمال', 'Scope of work'), value: t(pr.scope.ar, pr.scope.en) },
        ...(pr.area ? [{ label: t('المساحة', 'Area'), value: t(pr.area, pr.area) }] : []),
      ],
    })
  }

  await seedFeaturedArticles(payload)

  payload.logger.info('Seeding pages...')
  const home = await createBi(payload, 'pages', homePage({ heroImg, aboutImg }))

  const about = await createBi(payload, 'pages', aboutPage({ heroImg, aboutImg }))

  const contact = await createBi(payload, 'pages', {
    _status: 'published',
    slug: 'contact',
    meta: {
      title: t('تواصل معنا | ليان للمباني', 'Contact Liyan Building'),
      description: t('تواصل مع فريق ليان للمباني لمناقشة مشروعك في قطر.', 'Contact Liyan Building to discuss your project in Qatar.'),
      image: heroImg,
    },
    title: t('تواصل معنا', 'Contact us'),
    layout: [
      {
        blockType: 'contact',
        title: t('نسعد بتواصلك', "We'd love to hear from you"),
        intro: t('أرسل تفاصيل مشروعك وسيتواصل معك فريق ليان.', 'Share your project details and the Liyan team will be in touch.'),
        form: 'contact',
        showDetails: true,
        showMap: false,
        settings: settings(),
      },
    ],
  })

  const quote = await createBi(payload, 'pages', {
    _status: 'published',
    slug: 'request-a-quote',
    meta: {
      title: t('اطلب عرض سعر | ليان للمباني', 'Request a quotation | Liyan Building'),
      description: t(
        'أرسل مخططات مشروعك ومتطلباته لمراجعتها مع فريق ليان للمباني.',
        'Send your project drawings and requirements for review by the Liyan Building team.',
      ),
      image: heroImg,
    },
    title: t('اطلب عرض سعر', 'Request a quotation'),
    layout: [
      {
        blockType: 'contact',
        title: t('تفاصيل مشروعك', 'Your project details'),
        intro: t('كلما زادت التفاصيل كان العرض أدق.', 'The more detail you share, the more accurate the quotation.'),
        form: 'quote',
        showDetails: true,
        showMap: false,
        settings: settings(),
      },
    ],
  })

  const legal = (ar: string, en: string) =>
    t(
      doc(h('نص تجريبي'), p(`يجب استبدال هذا النص بنص ${ar} المعتمد من المستشار القانوني للعميل.`)),
      doc(h('Placeholder'), p(`This text must be replaced with the ${en} approved by the client's legal adviser.`)),
    )
  const privacy = await createBi(payload, 'pages', {
    _status: 'published',
    slug: 'privacy-policy',
    meta: {
      title: t('سياسة الخصوصية | ليان للمباني', 'Privacy policy | Liyan Building'),
      description: t(
        'تعرّف على كيفية جمع بياناتك واستخدامها عند التواصل مع ليان للمباني.',
        'How Liyan Building handles information submitted through this website.',
      ),
      image: heroImg,
    },
    title: t('سياسة الخصوصية', 'Privacy policy'),
    layout: [{ blockType: 'richText', width: 'narrow', content: legal('سياسة الخصوصية', 'privacy policy'), settings: settings() }],
  })
  const terms = await createBi(payload, 'pages', {
    _status: 'published',
    slug: 'terms',
    meta: {
      title: t('الشروط والأحكام | ليان للمباني', 'Terms and conditions | Liyan Building'),
      description: t('الشروط والأحكام المتعلقة باستخدام موقع ليان للمباني.', 'Terms and conditions for using the Liyan Building website.'),
      image: heroImg,
    },
    title: t('الشروط والأحكام', 'Terms and conditions'),
    layout: [{ blockType: 'richText', width: 'narrow', content: legal('الشروط والأحكام', 'terms and conditions'), settings: settings() }],
  })

  payload.logger.info('Seeding navigation and settings...')
  const link = (relationTo: 'pages' | 'services' | 'projects', id: number, ar: string, en: string) => ({
    type: 'internal',
    reference: ref(relationTo, id),
    label: t(ar, en),
  })
  const custom = (url: string, ar: string, en: string) => ({ type: 'custom', url, label: t(ar, en) })
  await updateGlobalBi(payload, 'header', {
    navItems: [
      { link: link('pages', home.id, 'الرئيسية', 'Home') },
      { link: link('pages', about.id, 'من نحن', 'About') },
      {
        link: custom('/services', 'الخدمات', 'Services'),
        children: serviceDefs.map((s, i) => ({ link: link('services', services[i], s.ar, s.en) })),
      },
      { link: custom('/projects', 'المشاريع', 'Projects') },
      { link: custom('/materials', 'الخامات', 'Materials') },
      { link: link('pages', contact.id, 'تواصل معنا', 'Contact') },
    ],
    showQuoteButton: true,
    quoteButton: link('pages', quote.id, 'اطلب عرض سعر', 'Request a quote'),
  })
  await updateGlobalBi(payload, 'footer', {
    about: t(
      'ليان للمباني: مقاولات عامة، وأعمال حجر ورخام متخصصة، ومصنع داخلي في قطر.',
      'Liyan Building delivers general contracting and specialist stone and marble work, supported by an in-house factory in Qatar.',
    ),
    columns: [
      {
        title: t('الشركة', 'Company'),
        links: [
          { link: link('pages', about.id, 'من نحن', 'About') },
          { link: custom('/projects', 'المشاريع', 'Projects') },
          { link: custom('/materials', 'الخامات', 'Materials') },
          { link: link('pages', contact.id, 'تواصل معنا', 'Contact') },
        ],
      },
      {
        title: t('الخدمات', 'Services'),
        links: serviceDefs.map((s, i) => ({ link: link('services', services[i], s.ar, s.en) })),
      },
    ],
    legalLinks: [
      { link: link('pages', privacy.id, 'سياسة الخصوصية', 'Privacy policy') },
      { link: link('pages', terms.id, 'الشروط والأحكام', 'Terms') },
    ],
  })
  await updateGlobalBi(payload, 'settings', {
    siteName: t('ليان للمباني', 'Liyan Building'),
    tagline: t('مقاولات عامة وحجر ورخام', 'General Contracting & Stone'),
    logo,
    theme: { colorMode: 'preset', preset: 'navy', arabicFont: 'ibm-plex-arabic', latinFont: 'montserrat' },
    phone: '+974 4413 5522',
    whatsapp: '97474448118',
    email: 'info@liyanbuilding.com',
    address: t(
      'الدفنة، المنطقة 60، شارع 820، مبنى 19، وحدة 51، الدور الخامس، الدوحة، قطر، ص.ب 23328',
      'Al Dafna, Zone 60, Street 820, Building 19, Unit 51, Floor 5, Doha, Qatar, P.O. Box 23328',
    ),
    social: [{ platform: 'instagram', url: 'https://www.instagram.com/liyan.qatar/' }],
    titleSuffix: t(' | ليان للمباني', ' | Liyan Building'),
    defaultDescription: t(
      'المقاولات العامة وتصنيع وتركيب الحجر والرخام في قطر.',
      'General contracting, stone fabrication and marble installation in Qatar.',
    ),
    defaultImage: heroImg,
    organizationType: 'HomeAndConstructionBusiness',
    siteAlternateName: t('ليان', 'Liyan'),
    legalName: t('شركة ليان للمباني', 'Liyan Building'),
    streetAddress: t(
      'الدفنة، المنطقة 60، شارع 820، مبنى 19، وحدة 51، الدور الخامس',
      'Al Dafna, Zone 60, Street 820, Building 19, Unit 51, Floor 5',
    ),
    city: t('الدوحة', 'Doha'),
    region: t('الدوحة', 'Doha'),
    countryCode: 'QA',
    areaServed: t('الدوحة، الظعاين، معيذر، الوكرة، اللؤلؤة', 'Doha, Al Daayen, Muaither, Al Wakrah and The Pearl'),
    indexNow: true,
    missingTranslation: 'fallback',
    arabicNumerals: 'western',
    leadRecipients: [{ email: 'info@liyanbuilding.com' }],
    spamAlertThreshold: 30,
    editorsCanPublish: false,
    newsletterEnabled: true,
  })

  await seedBrochureCatalogue(payload)
  payload.logger.info(`Seed complete. Dashboard: /admin  (login: ${adminEmail})`)
  process.exit(0)
}

// `payload run` exits as soon as the module finishes loading, so the seed must be awaited at top level.
await seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
