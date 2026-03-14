import { createClient } from 'next-sanity'
import { readFileSync } from 'fs'

const env = readFileSync('.env.local', 'utf8')
const lines = env.split('\n')
let projectId = ''
let dataset = ''
let token = ''

for (const line of lines) {
  if (line.startsWith('NEXT_PUBLIC_SANITY_PROJECT_ID=')) {
    projectId = line.split('=')[1].trim().replace(/\r/g, '').replace(/"/g, '')
  }
  if (line.startsWith('NEXT_PUBLIC_SANITY_DATASET=')) {
    dataset = line.split('=')[1].trim().replace(/\r/g, '').replace(/"/g, '')
  }
  if (line.startsWith('SANITY_API_TOKEN=')) {
    token = line.split('=')[1].trim().replace(/\r/g, '').replace(/"/g, '')
  }
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2024-01-01',
  useCdn: false,
  token,
})

const pageSettings = await client.fetch(`*[_type == "pageSettings"][0]{
  sections[]{
    ...,
    section->{
      _id,
      sectionType,
      heading
    }
  }
}`)

console.log('PAGE SETTINGS:', JSON.stringify(pageSettings, null, 2))