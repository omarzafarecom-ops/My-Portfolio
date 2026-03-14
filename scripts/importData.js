// scripts/importData.js
// Run from project root: node scripts/importData.js

const { createClient } = require('@sanity/client')
const fs = require('fs')
const path = require('path')

// ── Load .env.local ───────────────────────────────────────────────
const envPath = path.resolve(__dirname, '../.env.local')
try {
  const lines = fs.readFileSync(envPath, 'utf8').split('\n')
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eqIdx = trimmed.indexOf('=')
    if (eqIdx === -1) continue
    const key = trimmed.slice(0, eqIdx).trim()
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '')
    if (!process.env[key]) process.env[key] = val
  }
} catch {
  console.error('Could not read .env.local — make sure it exists in the project root.')
  process.exit(1)
}

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset   = process.env.NEXT_PUBLIC_SANITY_DATASET
const token     = process.env.SANITY_API_TOKEN

if (!projectId || !dataset) {
  console.error('Missing NEXT_PUBLIC_SANITY_PROJECT_ID or NEXT_PUBLIC_SANITY_DATASET in .env.local')
  process.exit(1)
}
if (!token) {
  console.error('\n Missing SANITY_API_TOKEN in .env.local')
  console.error('  Add this line:  SANITY_API_TOKEN=your_token_here\n')
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2024-01-01',
  token,
  useCdn: false,
})

// ── Data ─────────────────────────────────────────────────────────

const experiences = [
  {
    _type: 'experience',
    company: 'Abendsoft Pvt Ltd',
    location: 'Lahore',
    role: 'E-Commerce Operations Manager',
    startDate: '2025-03-01',
    current: true,
    highlights: [
      'Spearheaded end-to-end e-commerce operations for multiple international DTC brands generating 7-figure annual revenue across UK, Ireland, USA, Australia, and New Zealand.',
      'Achieved £1M+ revenue per month across managed channels.',
      'Led cross-functional team of 30+ professionals across operations, marketing, and fulfilment.',
      'Managed Shopify, Amazon, and TikTok Shop channels simultaneously.',
    ],
    order: 1,
  },
  {
    _type: 'experience',
    company: 'MyDrobe.pk',
    location: 'Lahore',
    role: 'E-Commerce Manager',
    startDate: '2021-01-01',
    endDate: '2025-01-01',
    current: false,
    highlights: [
      'Developed and executed e-commerce strategies to drive online sales growth.',
      'Led cross-functional teams across design, marketing, and logistics.',
      'Managed Google Ads and Facebook Ads campaigns.',
      'Conducted A/B testing, implemented loyalty programs, and optimized conversion rates.',
    ],
    order: 2,
  },
  {
    _type: 'experience',
    company: 'OOTD.PK',
    location: 'Lahore',
    role: 'E-Commerce Specialist',
    startDate: '2019-01-01',
    endDate: '2021-01-01',
    current: false,
    highlights: [
      'Managed daily operations of online shop including inventory system and product listings.',
      'Maintained stock levels and coordinated with suppliers.',
      'Planned and executed digital marketing campaigns including SEO, PPC, email marketing and social media.',
    ],
    order: 3,
  },
  {
    _type: 'experience',
    company: 'Wateen Telecom Ltd',
    location: 'Lahore',
    role: 'NOC Engineer',
    startDate: '2018-01-01',
    endDate: '2019-01-01',
    current: false,
    highlights: [
      'NMS Transmission Network Monitoring.',
      'Monitoring corporate links using OP Manager and Solar Winds.',
      'Huawei GPON devices monitoring.',
      'Network outage escalation and fiber cable restoration.',
    ],
    order: 4,
  },
  {
    _type: 'experience',
    company: 'Remap Media',
    location: 'Lahore',
    role: 'Business Development Executive',
    startDate: '2017-01-01',
    endDate: '2018-01-01',
    current: false,
    highlights: [
      'Conducted market research and competitive analysis.',
      'Generated leads via Fiverr and Upwork platforms.',
      'Developed sales strategies and led negotiations with prospective clients.',
      'Tracked and reported sales performance metrics.',
    ],
    order: 5,
  },
]

const education = [
  {
    _type: 'education',
    institution: 'Comsats University',
    degree: 'Bachelor of Science',
    field: 'Electrical (Computer) Engineering',
    startYear: 2012,
    endYear: 2017,
    description: 'Additional degree of Computer Engineering awarded by Lancaster University UK.',
    order: 1,
  },
]

const skills = [
  { name: 'E-commerce Strategy Development',       category: 'E-Commerce',         proficiency: 5, order: 1  },
  { name: 'Multi-channel E-commerce Management',   category: 'E-Commerce',         proficiency: 5, order: 2  },
  { name: 'E-commerce Platform Management',        category: 'E-Commerce',         proficiency: 5, order: 3  },
  { name: 'TikTok Shop Management',                category: 'E-Commerce',         proficiency: 4, order: 4  },
  { name: 'Market Expansion & Rollout Strategy',   category: 'E-Commerce',         proficiency: 4, order: 5  },
  { name: 'Paid Media Campaigns (PPC & Meta Ads)', category: 'Marketing & Growth', proficiency: 4, order: 6  },
  { name: 'Influencer Marketing & Collaboration',  category: 'Marketing & Growth', proficiency: 4, order: 7  },
  { name: 'Website Optimization',                  category: 'Marketing & Growth', proficiency: 4, order: 8  },
  { name: 'A/B Testing',                           category: 'Marketing & Growth', proficiency: 4, order: 9  },
  { name: 'Customer Experience & Retention',       category: 'Marketing & Growth', proficiency: 5, order: 10 },
  { name: 'Cross-functional Team Leadership',      category: 'Leadership',         proficiency: 5, order: 11 },
  { name: 'Recruitment & Talent Management',       category: 'Leadership',         proficiency: 4, order: 12 },
  { name: 'Operational Workflow Management',       category: 'Leadership',         proficiency: 5, order: 13 },
  { name: 'Performance Metrics Monitoring',        category: 'Leadership',         proficiency: 5, order: 14 },
].map((s) => ({ ...s, _type: 'skill' }))

const achievements = [
  {
    _type: 'achievement',
    icon: '💰',
    metric: '£1M+/mo',
    title: 'Monthly Revenue Milestone',
    description: 'Consistently achieved over £1 million in monthly revenue across managed international DTC brands.',
    order: 1,
  },
  {
    _type: 'achievement',
    icon: '👥',
    metric: '30+',
    title: 'Team Leadership',
    description: 'Built and led a cross-functional team of 30+ professionals across operations, marketing, and logistics.',
    order: 2,
  },
  {
    _type: 'achievement',
    icon: '🌍',
    metric: '5 Markets',
    title: 'International Expansion',
    description: 'Expanded and managed e-commerce operations across UK, Ireland, USA, Australia, and New Zealand.',
    order: 3,
  },
  {
    _type: 'achievement',
    icon: '📈',
    metric: '7-Figure',
    title: 'Annual Revenue Managed',
    description: 'Oversaw multiple DTC brands with combined 7-figure annual revenue across all channels.',
    order: 4,
  },
  {
    _type: 'achievement',
    icon: '🛒',
    metric: '3 Channels',
    title: 'Multi-Platform Mastery',
    description: 'Expert-level management across Shopify, Amazon, and TikTok Shop platforms simultaneously.',
    order: 5,
  },
  {
    _type: 'achievement',
    icon: '⚡',
    metric: '8 Years',
    title: 'Industry Experience',
    description: 'Over 8 years of progressive experience in e-commerce, operations, and digital marketing.',
    order: 6,
  },
]

const siteSettings = {
  _type: 'siteSettings',
  _id: 'siteSettings',
  name: 'Omar Zafar',
  tagline: 'E-Commerce Operations Manager',
  shortBio: 'Results-driven E-Commerce Operations Manager with 8+ years of experience scaling international DTC brands. Expert in multi-channel management, cross-functional team leadership, and data-driven growth strategies across UK, USA, Australia, and beyond.',
  ctaButtons: [
    { label: 'Book a Call',  url: '#contact',  variant: 'primary'   },
    { label: 'View My Work', url: '#projects', variant: 'secondary' },
    { label: 'Download CV',  url: '#',         variant: 'outline'   },
  ],
  accentColor:     '#7c3aed',
  backgroundColor: '#0a0a0f',
  headingFont:     'Clash Display',
  bodyFont:        'Satoshi',
}

// ── Helpers ───────────────────────────────────────────────────────

async function deleteExisting(type) {
  const ids = await client.fetch('*[_type == $type]._id', { type })
  if (!ids.length) return
  const tx = client.transaction()
  ids.forEach((id) => tx.delete(id))
  await tx.commit()
  console.log(`    Cleared ${ids.length} existing record(s)`)
}

async function importDocs(label, docs) {
  console.log(`\n-> ${label} (${docs.length} records)`)
  await deleteExisting(docs[0]._type)
  const tx = client.transaction()
  docs.forEach((doc) => tx.create(doc))   // create (no _id needed)
  await tx.commit()
  console.log('   Done')
}

// ── Run ───────────────────────────────────────────────────────────

async function run() {
  console.log('\n-------------------------------------------')
  console.log('  Sanity Import - Omar Zafar Portfolio')
  console.log('  Project: ' + projectId + '  Dataset: ' + dataset)
  console.log('-------------------------------------------')

  try {
    console.log('\n-> Site Settings')
    await client.createOrReplace(siteSettings)
    console.log('   Done')

    await importDocs('Work Experience', experiences)
    await importDocs('Education',       education)
    await importDocs('Skills',          skills)
    await importDocs('Achievements',    achievements)

    console.log('\n-------------------------------------------')
    console.log('  All data imported successfully!')
    console.log('-------------------------------------------')
    console.log('\nNext steps:')
    console.log('  1. Open localhost:3000/studio -> Site Settings')
    console.log('     - Upload your profile photo')
    console.log('     - Update your real email address')
    console.log('     - Add your Calendly URL to "Book a Call" button')
    console.log('     - Upload your CV PDF and update "Download CV" URL')
    console.log('  2. Add projects in Studio -> Project')
    console.log('  3. Add social links (LinkedIn, GitHub, etc.)\n')
  } catch (err) {
    console.error('\nImport failed: ' + err.message)
    if (err.statusCode === 401) {
      console.error('Your SANITY_API_TOKEN is invalid or has insufficient permissions.')
      console.error('Make sure the token has Editor or Administrator role.')
    }
    process.exit(1)
  }
}

run()
