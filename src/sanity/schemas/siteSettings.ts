import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  groups: [
    { name: 'identity', title: 'Identity' },
    { name: 'contact', title: 'Contact & Social' },
    { name: 'cta', title: 'CTA Buttons' },
    { name: 'theme', title: 'Theme' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // Identity
    defineField({ name: 'name', title: 'Full Name', type: 'string', group: 'identity' }),
    defineField({ name: 'tagline', title: 'Tagline / Role', type: 'string', group: 'identity' }),
    defineField({ name: 'shortBio', title: 'Short Bio (Hero)', type: 'text', rows: 3, group: 'identity' }),
    defineField({
      name: 'profilePhoto', title: 'Profile Photo', type: 'image',
      options: { hotspot: true }, group: 'identity',
    }),
    defineField({
      name: 'resumePDF', title: 'Resume / CV (PDF)',
      type: 'file', options: { accept: '.pdf' }, group: 'identity',
    }),

    // Contact & Social
    defineField({ name: 'email', title: 'Email', type: 'string', group: 'contact' }),
    defineField({ name: 'github', title: 'GitHub URL', type: 'url', group: 'contact' }),
    defineField({ name: 'linkedin', title: 'LinkedIn URL', type: 'url', group: 'contact' }),
    defineField({ name: 'twitter', title: 'Twitter/X URL', type: 'url', group: 'contact' }),
    defineField({ name: 'instagram', title: 'Instagram URL', type: 'url', group: 'contact' }),

    // CTA Buttons
    defineField({
      name: 'ctaButtons', title: 'CTA Buttons (Hero)',
      type: 'array', group: 'cta',
      description: 'Add 3 CTA buttons: e.g. Book a Call, View My Work, Download CV',
      of: [{
        type: 'object',
        fields: [
          defineField({ name: 'label', title: 'Label', type: 'string' }),
          defineField({ name: 'url', title: 'URL / Link', type: 'string' }),
          defineField({
            name: 'variant', title: 'Style Variant', type: 'string',
            options: { list: [
              { title: 'Primary (filled)', value: 'primary' },
              { title: 'Secondary (ghost)', value: 'secondary' },
              { title: 'Outline', value: 'outline' },
            ]},
          }),
        ],
        preview: { select: { title: 'label', subtitle: 'variant' } },
      }],
    }),

    // Theme
    defineField({
      name: 'accentColor', title: 'Accent Color (hex)', type: 'string', group: 'theme',
      description: 'Primary brand accent color, e.g. #7c3aed',
      initialValue: '#7c3aed',
    }),
    defineField({
      name: 'backgroundColor', title: 'Background Color (hex)', type: 'string', group: 'theme',
      description: 'Main background color, e.g. #0a0a0f',
      initialValue: '#0a0a0f',
    }),
    defineField({
      name: 'headingFont', title: 'Heading Font', type: 'string', group: 'theme',
      options: { list: [
        { title: 'Clash Display (modern)', value: 'Clash Display' },
        { title: 'Bebas Neue (bold)', value: 'Bebas Neue' },
        { title: 'Playfair Display (editorial)', value: 'Playfair Display' },
        { title: 'DM Sans (clean)', value: 'DM Sans' },
      ]},
      initialValue: 'Clash Display',
    }),
    defineField({
      name: 'bodyFont', title: 'Body Font', type: 'string', group: 'theme',
      options: { list: [
        { title: 'Satoshi (modern)', value: 'Satoshi' },
        { title: 'DM Sans (clean)', value: 'DM Sans' },
        { title: 'Inter (neutral)', value: 'Inter' },
      ]},
      initialValue: 'Satoshi',
    }),

    // SEO
    defineField({
      name: 'seo', title: 'SEO', type: 'object', group: 'seo',
      fields: [
        defineField({ name: 'metaTitle', title: 'Meta Title', type: 'string' }),
        defineField({ name: 'metaDescription', title: 'Meta Description', type: 'text', rows: 3 }),
        defineField({ name: 'ogImage', title: 'OG Image', type: 'image' }),
      ],
    }),
  ],
})
