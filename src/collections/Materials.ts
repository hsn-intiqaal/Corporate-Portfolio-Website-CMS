import type { CollectionConfig } from 'payload'
import { archivedField, contentCollectionDefaults, featuredField } from './shared'

export const Materials: CollectionConfig = {
  slug: 'materials',
  orderable: true,
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'featured', '_status', 'updatedAt'],
    group: 'Content',
    description: 'Manage the marble, natural stone and granite catalog shown on the website.',
  },
  ...contentCollectionDefaults(),
  fields: [
    { name: 'title', type: 'text', localized: true, required: true },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Marble', value: 'marble' },
        { label: 'Natural stone', value: 'stone' },
        { label: 'Granite', value: 'granite' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: { description: 'Material sample image shown on the catalog page.' },
    },
    { name: 'description', type: 'textarea', localized: true, maxLength: 280 },
    featuredField,
    archivedField,
  ],
}
