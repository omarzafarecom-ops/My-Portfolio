import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'experience',
  title: 'Experience',
  type: 'document',
  fields: [
    defineField({ name: 'company', title: 'Company', type: 'string' }),
    defineField({ name: 'role', title: 'Role / Title', type: 'string' }),
    defineField({ name: 'location', title: 'Location', type: 'string' }),
    defineField({ name: 'startDate', title: 'Start Date (YYYY-MM)', type: 'string' }),
    defineField({ name: 'endDate', title: 'End Date (YYYY-MM)', type: 'string' }),
    defineField({ name: 'current', title: 'Currently Working Here?', type: 'boolean' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 5 }),
    defineField({ name: 'order', title: 'Display Order', type: 'number' }),
  ],
  preview: {
    select: { title: 'company', subtitle: 'role' },
  },
})