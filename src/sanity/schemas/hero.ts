import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'hero',
  title: 'Hero Section',
  type: 'document',
  fields: [
    defineField({ name: 'headline', title: 'Headline', type: 'string' }),
    defineField({ name: 'subheadline', title: 'Subheadline', type: 'text', rows: 3 }),
    defineField({
      name: 'profilePhoto',
      title: 'Profile Photo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'ctaButtons',
      title: 'CTA Buttons',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          defineField({ name: 'label', title: 'Button Label', type: 'string' }),
          defineField({ name: 'url', title: 'URL', type: 'string' }),
          defineField({
            name: 'variant', title: 'Style', type: 'string',
            options: { list: ['primary', 'secondary', 'outline'] },
          }),
        ],
      }],
    }),
  ],
})