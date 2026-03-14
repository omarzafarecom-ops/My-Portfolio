import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'pageSettings',
  title: 'Page Builder',
  type: 'document',
  preview: {
    prepare() {
      return {
        title: 'Page Layout & Sections',
        subtitle: 'Manage your page structure here',
      }
    },
  },
  fields: [
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      description: 'Add, remove, reorder and rename sections. Toggle visibility on/off.',
      of: [
        {
          type: 'object',
          name: 'builtInSection',
          title: 'Built-in Section',
          fields: [
            defineField({
              name: 'sectionId',
              title: 'Section',
              type: 'string',
              options: {
                list: [
                  { title: 'Hero', value: 'hero' },
                  { title: 'Metrics', value: 'metrics' },
                  { title: 'Experience', value: 'experience' },
                  { title: 'Achievements', value: 'achievements' },
                  { title: 'Projects', value: 'projects' },
                  { title: 'Skills', value: 'skills' },
                  { title: 'Education', value: 'education' },
                  { title: 'Contact / Footer', value: 'contact' },
                ],
              },
            }),
            defineField({
              name: 'sectionTitle',
              title: 'Section Heading',
              type: 'string',
              description: 'Rename this section e.g. "Work History" instead of "Experience"',
            }),
            defineField({
              name: 'labelText',
              title: 'Small Label Above Heading',
              type: 'string',
            }),
            defineField({
              name: 'isVisible',
              title: 'Show this section?',
              type: 'boolean',
              initialValue: true,
            }),
          ],
          preview: {
            select: {
              title: 'sectionTitle',
              subtitle: 'sectionId',
              isVisible: 'isVisible',
            },
            prepare({ title, subtitle, isVisible }: any) {
              const icons: any = {
                hero: '🏠', metrics: '📊', experience: '💼',
                achievements: '🏆', projects: '🚀', skills: '🛠',
                education: '🎓', contact: '📬',
              }
              return {
                title: title || subtitle || 'Section',
                subtitle: `${icons[subtitle] || '📄'} ${isVisible ? '✅ Visible' : '❌ Hidden'}`,
              }
            },
          },
        },
        {
          type: 'object',
          name: 'customSectionRef',
          title: 'Custom Section',
          fields: [
            defineField({
              name: 'section',
              title: 'Custom Section',
              type: 'reference',
              to: [{ type: 'customSection' }],
              description: 'Pick a custom section you created',
            }),
            defineField({
              name: 'isVisible',
              title: 'Show this section?',
              type: 'boolean',
              initialValue: true,
            }),
          ],
          preview: {
            select: {
              title: 'section.heading',
              subtitle: 'section.sectionType',
              isVisible: 'isVisible',
            },
            prepare({ title, subtitle, isVisible }: any) {
              const icons: any = { text: '📝', imageText: '🖼', stats: '📊', testimonials: '💬' }
              return {
                title: title || 'Custom Section',
                subtitle: `${icons[subtitle] || '📄'} ${isVisible ? '✅ Visible' : '❌ Hidden'}`,
              }
            },
          },
        },
      ],
    }),
  ],
})