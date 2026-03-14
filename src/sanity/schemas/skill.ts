import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'skill',
  title: 'Skill',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Skill Name', type: 'string' }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'E-Commerce', value: 'E-Commerce' },
          { title: 'Operations', value: 'Operations' },
          { title: 'Analytics & Data', value: 'Analytics & Data' },
          { title: 'Marketing & Growth', value: 'Marketing & Growth' },
          { title: 'Platforms & Tools', value: 'Platforms & Tools' },
          { title: 'Leadership', value: 'Leadership' },
          { title: 'Technical', value: 'Technical' },
          { title: 'Design', value: 'Design' },
          { title: 'Other', value: 'Other' },
        ],
      },
    }),
    defineField({
      name: 'proficiency',
      title: 'Proficiency (1–5)',
      type: 'number',
      validation: (Rule) => Rule.min(1).max(5),
    }),
    defineField({ name: 'order', title: 'Display Order', type: 'number', initialValue: 0 }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'category' },
  },
})
