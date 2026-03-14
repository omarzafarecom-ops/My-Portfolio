import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'achievement',
  title: 'Achievement',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Achievement Title', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
    defineField({
      name: 'icon', title: 'Icon / Emoji', type: 'string',
      description: 'Paste an emoji or short icon text, e.g. 🚀 or ⚡',
    }),
    defineField({
      name: 'metric', title: 'Key Metric / Number', type: 'string',
      description: 'Optional highlight number, e.g. "£2M+" or "98%"',
    }),
    defineField({ name: 'order', title: 'Display Order', type: 'number', initialValue: 0 }),
  ],
  orderings: [
    { title: 'Display Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'title', subtitle: 'metric' },
  },
})
