import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'education',
  title: 'Education',
  type: 'document',
  fields: [
    defineField({ name: 'institution', title: 'Institution / University', type: 'string' }),
    defineField({ name: 'degree', title: 'Degree / Qualification', type: 'string' }),
    defineField({ name: 'field', title: 'Field of Study', type: 'string' }),
    defineField({
      name: 'logo', title: 'Institution Logo', type: 'image',
      options: { hotspot: true },
    }),
    defineField({ name: 'startYear', title: 'Start Year', type: 'number' }),
    defineField({ name: 'endYear', title: 'End Year', type: 'number', description: 'Leave blank if ongoing' }),
    defineField({ name: 'current', title: 'Currently Studying?', type: 'boolean', initialValue: false }),
    defineField({ name: 'grade', title: 'Grade / Result', type: 'string' }),
    defineField({ name: 'description', title: 'Description / Notes', type: 'text', rows: 3 }),
    defineField({ name: 'order', title: 'Display Order', type: 'number', initialValue: 0 }),
  ],
  orderings: [
    { title: 'End Year, New → Old', name: 'endYearDesc', by: [{ field: 'endYear', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'degree', subtitle: 'institution', media: 'logo' },
    prepare({ title, subtitle, media }) {
      return { title: title || 'Degree', subtitle: subtitle || 'Institution', media }
    },
  },
})
