import path from 'node:path'
import type { Payload } from 'payload'
import { brochureProjectDefs, catDefs, materialDefs } from './content/catalog'
import { ctx, createBi, resolve, t, type LiyanImage, uploadLiyanImage, withIds } from './helpers'

const driveReviewFiles = [
  'projects/drive-review/dsc-00915.jpg',
  'projects/drive-review/dsc-00918.jpg',
  'projects/drive-review/dsc-00927.jpg',
  'projects/drive-review/dsc-00931.jpg',
  'projects/drive-review/dsc-00935.jpg',
  'projects/drive-review/dsc-00939.jpg',
  'projects/drive-review/dsc-00942.jpg',
  'projects/drive-review/dsc-00948.jpg',
  'projects/drive-review/dsc-00953.jpg',
  'projects/drive-review/dsc-00957.jpg',
  'projects/drive-review/dsc-00960.jpg',
  'projects/drive-review/dsc-00962.jpg',
  'projects/drive-review/dsc-00967.jpg',
  'projects/drive-review/dsc-00974.jpg',
  'projects/drive-review/dsc-00977.jpg',
] as const satisfies readonly LiyanImage[]

const allImageFiles = [
  ...brochureProjectDefs.flatMap((project) => project.files),
  ...materialDefs.map(([, , , image]) => `materials/${image}.jpg` as const),
  ...driveReviewFiles,
]

const imageAlt = (file: string) => {
  const project = brochureProjectDefs.find((item) => item.files.some((image) => image === file))
  if (project) return t(`صورة من مشروع ${project.ar} في ملف أعمال ليان`, `${project.en} portfolio image`)

  if (driveReviewFiles.some((image) => image === file))
    return t(
      'صورة تقدم أعمال بناء من مجلد ليان المشترك؛ تفاصيل المشروع قيد المراجعة.',
      'Construction progress image from Liyan’s shared Drive; project details are under review.',
    )

  const material = materialDefs.find(([, , , slug]) => `materials/${slug}.jpg` === file)
  if (!material) throw new Error(`Missing brochure image metadata for ${file}`)
  const [, name, category] = material
  const arCategory = category === 'marble' ? 'رخام' : category === 'stone' ? 'حجر طبيعي' : 'جرانيت'
  return t(`عينة ${arCategory}: ${name}`, `${category} sample: ${name}`)
}

async function ensureMedia(payload: Payload) {
  const names = allImageFiles.map((file) => path.basename(file))
  const existing = await payload.find({
    collection: 'media',
    where: { filename: { in: names } },
    limit: 500,
    depth: 0,
    overrideAccess: true,
  })
  const mediaByName = new Map<string, number | string>()
  for (const doc of existing.docs) {
    if (doc.filename) mediaByName.set(doc.filename, doc.id)
  }

  for (const file of allImageFiles) {
    const name = path.basename(file)
    if (!mediaByName.has(name)) mediaByName.set(name, await uploadLiyanImage(payload, file, imageAlt(file)))
  }
  return mediaByName
}

async function ensureProjectCategories(payload: Payload) {
  const ids = new Map<string, number>()
  for (const category of catDefs) {
    const existing = await payload.find({
      collection: 'project-categories',
      where: { slug: { equals: category.slug } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })
    const saved =
      existing.docs[0] ??
      (await createBi(payload, 'project-categories', {
        slug: category.slug,
        title: t(category.ar, category.en),
      }))
    ids.set(category.slug, Number(saved.id))
  }
  return ids
}

async function ensureDriveReviewProject(payload: Payload, mediaByName: Map<string, number | string>) {
  const existing = await payload.find({
    collection: 'projects',
    where: { slug: { equals: 'drive-construction-progress-review' } },
    limit: 1,
    depth: 0,
    draft: true,
    overrideAccess: true,
  })
  if (existing.docs[0]) return false

  const mediaId = (file: LiyanImage) => {
    const id = mediaByName.get(path.basename(file))
    if (id == null) throw new Error(`Media upload did not return an ID for ${file}`)
    return Number(id)
  }
  const coverImage = mediaId(driveReviewFiles[0])
  const data = {
    _status: 'draft',
    slug: 'drive-construction-progress-review',
    title: t('مجموعة صور تقدم أعمال البناء — تحتاج مراجعة', 'Construction progress set — needs review'),
    excerpt: t(
      'صور تقدم أعمال بناء من مجلد الشركة المشترك. يرجى تأكيد اسم المشروع والعميل والموقع وحالة الإنجاز قبل النشر.',
      'Construction progress photos from the shared company Drive. Confirm the project name, client, location and completion status before publishing.',
    ),
    coverImage,
    gallery: driveReviewFiles.slice(1).map(mediaId),
    meta: {
      title: t('مجموعة صور قيد المراجعة | ليان للمباني', 'Photo set under review | Liyan Building'),
      description: t(
        'مجموعة صور من مجلد الشركة المشترك، بانتظار تأكيد تفاصيل المشروع.',
        'A photo set from the shared company Drive, pending confirmation of project details.',
      ),
      image: coverImage,
    },
    featured: false,
  }
  const ar = await payload.create({
    collection: 'projects',
    data: resolve(data, 'ar') as never,
    locale: 'ar',
    context: ctx,
    draft: true,
  })
  const saved = await payload.findByID({
    collection: 'projects',
    id: ar.id,
    locale: 'ar',
    depth: 0,
    draft: true,
    overrideAccess: true,
  })
  await payload.update({
    collection: 'projects',
    id: ar.id,
    data: withIds(resolve(data, 'en'), saved) as never,
    locale: 'en',
    context: ctx,
    draft: true,
  })
  return true
}

async function addMaterialsNavigation(payload: Payload) {
  const [headerAr, headerEn] = await Promise.all([
    payload.findGlobal({ slug: 'header', locale: 'ar', depth: 0, overrideAccess: true }),
    payload.findGlobal({ slug: 'header', locale: 'en', depth: 0, overrideAccess: true }),
  ])
  const hasMaterialsLink = (items: typeof headerAr.navItems) =>
    (items ?? []).some((item) => item.link?.type === 'custom' && item.link.url === '/materials')

  if (!hasMaterialsLink(headerAr.navItems) && !hasMaterialsLink(headerEn.navItems)) {
    if ((headerAr.navItems ?? []).length >= 8) {
      payload.logger.warn('Could not add Materials to the header: the menu already has its maximum of 8 items.')
    } else {
      const arItems = [...(headerAr.navItems ?? []), { link: { type: 'custom' as const, url: '/materials', label: 'الخامات' } }]
      const enItems = [...(headerEn.navItems ?? []), { link: { type: 'custom' as const, url: '/materials', label: 'Materials' } }]
      await payload.updateGlobal({ slug: 'header', data: { navItems: arItems } as never, locale: 'ar', context: ctx })
      const savedAr = await payload.findGlobal({ slug: 'header', locale: 'ar', depth: 0, overrideAccess: true })
      await payload.updateGlobal({
        slug: 'header',
        data: { navItems: withIds(enItems, savedAr.navItems) } as never,
        locale: 'en',
        context: ctx,
      })
    }
  }

  const [footerAr, footerEn] = await Promise.all([
    payload.findGlobal({ slug: 'footer', locale: 'ar', depth: 0, overrideAccess: true }),
    payload.findGlobal({ slug: 'footer', locale: 'en', depth: 0, overrideAccess: true }),
  ])
  const hasFooterLink = (columns: typeof footerAr.columns) =>
    (columns ?? []).some((column) => (column.links ?? []).some((item) => item.link?.type === 'custom' && item.link.url === '/materials'))

  if (!hasFooterLink(footerAr.columns) && !hasFooterLink(footerEn.columns)) {
    const arColumns = [...(footerAr.columns ?? [])]
    const enColumns = [...(footerEn.columns ?? [])]
    const companyIndex = enColumns.findIndex((column) => column.title === 'Company')
    if (companyIndex >= 0 && (enColumns[companyIndex]?.links ?? []).length < 10) {
      arColumns[companyIndex] = {
        ...arColumns[companyIndex],
        links: [...(arColumns[companyIndex]?.links ?? []), { link: { type: 'custom', url: '/materials', label: 'الخامات' } }],
      }
      enColumns[companyIndex] = {
        ...enColumns[companyIndex],
        links: [...(enColumns[companyIndex]?.links ?? []), { link: { type: 'custom', url: '/materials', label: 'Materials' } }],
      }
    } else if (arColumns.length < 3 && enColumns.length < 3) {
      arColumns.push({ title: 'الخامات', links: [{ link: { type: 'custom', url: '/materials', label: 'الخامات' } }] })
      enColumns.push({ title: 'Materials', links: [{ link: { type: 'custom', url: '/materials', label: 'Materials' } }] })
    } else {
      payload.logger.warn('Could not add Materials to the footer: there is no available footer column.')
      return
    }

    await payload.updateGlobal({ slug: 'footer', data: { columns: arColumns } as never, locale: 'ar', context: ctx })
    const savedAr = await payload.findGlobal({ slug: 'footer', locale: 'ar', depth: 0, overrideAccess: true })
    await payload.updateGlobal({
      slug: 'footer',
      data: { columns: withIds(enColumns, savedAr.columns) } as never,
      locale: 'en',
      context: ctx,
    })
  }
}

export async function seedBrochureCatalogue(payload: Payload) {
  const [mediaByName, categoryIds] = await Promise.all([ensureMedia(payload), ensureProjectCategories(payload)])
  const mediaId = (file: string) => {
    const id = mediaByName.get(path.basename(file))
    if (id == null) throw new Error(`Media upload did not return an ID for ${file}`)
    return Number(id)
  }

  for (const project of brochureProjectDefs) {
    const coverImage = mediaId(project.files[0])
    const gallery = project.files.slice(1).map(mediaId)
    const category = categoryIds.get(project.category)
    if (!category) throw new Error(`Missing project category: ${project.category}`)

    let existing = await payload.find({
      collection: 'projects',
      where: { slug: { equals: project.slug } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })
    if (project.slug === 'muaither-majlis' && existing.totalDocs === 0) {
      existing = await payload.find({
        collection: 'projects',
        where: { slug: { equals: 'muaither-royal-majlis' } },
        limit: 1,
        depth: 0,
        overrideAccess: true,
      })
    }

    if (existing.docs[0]) {
      const saved = existing.docs[0]
      const current = await payload.findByID({
        collection: 'projects',
        id: saved.id,
        depth: 1,
        locale: 'en',
        draft: true,
        overrideAccess: true,
      })
      const needsBrochureImages = !current.gallery?.length
      const needsSlugUpdate = current.slug !== project.slug
      if (needsBrochureImages || needsSlugUpdate) {
        await payload.update({
          collection: 'projects',
          id: saved.id,
          data: {
            ...(needsSlugUpdate ? { slug: project.slug } : {}),
            ...(needsBrochureImages ? { coverImage, gallery } : {}),
            ...(needsSlugUpdate ? { title: project.ar } : {}),
          },
          locale: 'ar',
          context: ctx,
        })
        if (needsSlugUpdate) {
          await payload.update({
            collection: 'projects',
            id: saved.id,
            data: { title: project.en },
            locale: 'en',
            context: ctx,
          })
        }
      }
      continue
    }

    await createBi(payload, 'projects', {
      _status: 'published',
      slug: project.slug,
      meta: {
        title: t(`${project.ar} | مشاريع ليان للمباني`, `${project.en} | Liyan Building projects`),
        description: project.excerpt,
        image: coverImage,
      },
      title: t(project.ar, project.en),
      excerpt: project.excerpt,
      coverImage,
      gallery,
      categories: [category],
      featured: false,
    })
  }

  for (const [key, name, category, image] of materialDefs) {
    const existing = await payload.find({
      collection: 'materials',
      where: { title: { equals: name } },
      limit: 1,
      depth: 0,
      locale: 'en',
      fallbackLocale: false,
      overrideAccess: true,
    })
    if (existing.totalDocs > 0) continue

    await createBi(payload, 'materials', {
      _status: 'published',
      title: t(name, name),
      category,
      image: mediaId(`materials/${image}.jpg`),
      featured: false,
    })
    payload.logger.debug(`Seeded material ${key}`)
  }

  const driveDraftCreated = await ensureDriveReviewProject(payload, mediaByName)
  await addMaterialsNavigation(payload)
  payload.logger.info(
    `Brochure seed complete: ${brochureProjectDefs.length} projects and ${materialDefs.length} materials; Drive review draft ${driveDraftCreated ? 'created' : 'already exists'}.`,
  )
}
