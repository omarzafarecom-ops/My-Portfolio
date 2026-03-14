import { client } from '@/lib/sanity'
import {
  heroQuery,
  experienceQuery,
  achievementsQuery,
  projectsQuery,
  skillsQuery,
  educationQuery,
  settingsQuery,
  pageSettingsQuery,
} from '@/lib/queries'
import Navbar from '@/components/portfolio/Navbar'
import PageBuilder from '@/components/portfolio/PageBuilder'

export const revalidate = 0

export default async function HomePage() {
  const [hero, experience, achievements, projects, skills, education, settings, pageSettings] =
    await Promise.all([
      client.fetch(heroQuery, {}, { cache: 'no-store' }),
      client.fetch(experienceQuery, {}, { cache: 'no-store' }),
      client.fetch(achievementsQuery, {}, { cache: 'no-store' }),
      client.fetch(projectsQuery, {}, { cache: 'no-store' }),
      client.fetch(skillsQuery, {}, { cache: 'no-store' }),
      client.fetch(educationQuery, {}, { cache: 'no-store' }),
      client.fetch(settingsQuery, {}, { cache: 'no-store' }),
      client.fetch(pageSettingsQuery, {}, { cache: 'no-store' }),
    ])

  return (
    <div style={{ backgroundColor: '#050508' }}>
      <Navbar settings={settings} />
      <PageBuilder
        pageSettings={pageSettings}
        hero={hero}
        experience={experience ?? []}
        achievements={achievements ?? []}
        projects={projects ?? []}
        skills={skills ?? []}
        education={education ?? []}
        settings={settings}
      />
    </div>
  )
}