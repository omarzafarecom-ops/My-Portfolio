import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './src/sanity/schemas'

export default defineConfig({
  name: 'default',
  title: 'My Portfolio CMS',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .id('profileInformation')
              .title('Profile Information')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.listItem()
              .id('pageBuilder')
              .title('Page Builder')
              .child(S.document().schemaType('pageSettings').documentId('pageSettings')),
            S.divider(),
            S.listItem()
              .id('customSections')
              .title('Custom Sections')
              .child(S.documentTypeList('customSection')),
            S.divider(),
            S.listItem()
              .id('heroSection')
              .title('Hero Section')
              .child(S.document().schemaType('hero').documentId('hero')),
            S.listItem()
              .id('experience')
              .title('Experience')
              .child(S.documentTypeList('experience')),
            S.listItem()
              .id('achievements')
              .title('Achievements')
              .child(S.documentTypeList('achievement')),
            S.listItem()
              .id('projects')
              .title('Projects')
              .child(S.documentTypeList('project')),
            S.listItem()
              .id('skills')
              .title('Skills')
              .child(S.documentTypeList('skill')),
            S.listItem()
              .id('education')
              .title('Education')
              .child(S.documentTypeList('education')),
          ]),
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
  },
})