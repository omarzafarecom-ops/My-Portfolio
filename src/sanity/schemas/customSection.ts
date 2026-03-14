import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'customSection',
  title: 'Custom Section',
  type: 'document',
  fields: [
    defineField({
      name: 'sectionType',
      title: 'Section Type',
      type: 'string',
      options: {
        list: [
          { title: '📝 Text Section', value: 'text' },
          { title: '🖼 Image + Text Section', value: 'imageText' },
          { title: '📊 Stats Section', value: 'stats' },
          { title: '💬 Testimonials Section', value: 'testimonials' },
        ],
      },
    }),
    defineField({ name: 'sectionId', title: 'Section ID (unique, no spaces)', type: 'string', description: 'Used for navigation e.g. "my-section"' }),
    defineField({ name: 'labelText', title: 'Small Label Above Heading', type: 'string' }),
    defineField({ name: 'heading', title: 'Section Heading', type: 'string' }),
    defineField({ name: 'subheading', title: 'Subheading', type: 'string' }),
    defineField({
      name: 'body',
      title: 'Body Text',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'ctaLabel', title: 'CTA Button Label', type: 'string',
      description: 'Optional button text e.g. "Learn More"',
    }),
    defineField({ name: 'ctaUrl', title: 'CTA Button URL', type: 'string' }),
    defineField({
      name: 'image', title: 'Image', type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'imagePosition',
      title: 'Image Position',
      type: 'string',
      options: { list: [
        { title: 'Left', value: 'left' },
        { title: 'Right', value: 'right' },
        { title: 'Full Width', value: 'full' },
      ]},
      initialValue: 'right',
    }),
    defineField({
      name: 'stats',
      title: 'Stats',
      type: 'array',
      description: 'For Stats Section type only',
      of: [{
        type: 'object',
        fields: [
          defineField({ name: 'value', title: 'Value e.g. £2M+', type: 'string' }),
          defineField({ name: 'label', title: 'Label e.g. Revenue Managed', type: 'string' }),
          defineField({ name: 'icon', title: 'Icon/Emoji', type: 'string' }),
        ],
        preview: { select: { title: 'value', subtitle: 'label' } },
      }],
    }),
    defineField({
      name: 'testimonials',
      title: 'Testimonials',
      type: 'array',
      description: 'For Testimonials Section type only',
      of: [{
        type: 'object',
        fields: [
          defineField({ name: 'quote', title: 'Quote', type: 'text', rows: 3 }),
          defineField({ name: 'name', title: 'Person Name', type: 'string' }),
          defineField({ name: 'role', title: 'Role / Title', type: 'string' }),
          defineField({ name: 'company', title: 'Company', type: 'string' }),
          defineField({
            name: 'avatar', title: 'Avatar Photo', type: 'image',
            options: { hotspot: true },
          }),
        ],
        preview: { select: { title: 'name', subtitle: 'company' } },
      }],
    }),
    defineField({
      name: 'backgroundColor',
      title: 'Background Color',
      type: 'string',
      options: {
        list: [
          { title: 'Dark (default)', value: 'dark' },
          { title: 'Slightly Lighter', value: 'surface' },
          { title: 'Custom Hex', value: 'custom' },
        ],
      },
      initialValue: 'dark',
    }),
    defineField({ name: 'customBgColor', title: 'Custom Background Color (hex)', type: 'string', description: 'Only used if Background Color is set to Custom Hex e.g. #1a1a2e' }),
    defineField({ name: 'order', title: 'Display Order', type: 'number', initialValue: 0 }),
  ],
  preview: {
    select: { title: 'heading', subtitle: 'sectionType' },
    prepare({ title, subtitle }: any) {
      const icons: any = { text: '📝', imageText: '🖼', stats: '📊', testimonials: '💬' }
      return { title: title || 'Untitled Section', subtitle: `${icons[subtitle] || ''} ${subtitle || ''}` }
    },
  },
})