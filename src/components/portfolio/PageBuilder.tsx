import HeroSection from './HeroSection'
import MetricsSection from './MetricsSection'
import ExperienceSection from './ExperienceSection'
import AchievementsSection from './AchievementsSection'
import ProjectsSection from './ProjectsSection'
import SkillsSection from './SkillsSection'
import EducationSection from './EducationSection'
import Footer from './Footer'
import CustomSectionRenderer from './CustomSectionRenderer'

interface PageBuilderProps {
  pageSettings: any
  hero: any
  experience: any[]
  achievements: any[]
  projects: any[]
  skills: any[]
  education: any[]
  settings: any
}

const defaultSections = [
  'hero', 'metrics', 'experience', 'achievements',
  'projects', 'skills', 'education', 'contact'
]

export default function PageBuilder({
  pageSettings, hero, experience, achievements,
  projects, skills, education, settings
}: PageBuilderProps) {

  const sections = pageSettings?.sections?.length
    ? pageSettings.sections
    : defaultSections.map(id => ({ _type: 'builtInSection', sectionId: id, isVisible: true, sectionTitle: '', labelText: '' }))

  const renderSection = (section: any, i: number) => {
    if (!section.isVisible) return null

    // Custom section
    if (section._type === 'customSectionRef' && section.section) {
      return <CustomSectionRenderer key={i} section={section.section} />
    }

    // Built-in section
    if (section._type === 'builtInSection') {
      const { sectionId, sectionTitle, labelText } = section
      switch (sectionId) {
        case 'hero':
          return <HeroSection key={i} data={hero} settings={settings} />
        case 'metrics':
          return <MetricsSection key={i} settings={settings} sectionTitle={sectionTitle} labelText={labelText} />
        case 'experience':
          return <ExperienceSection key={i} data={experience} sectionTitle={sectionTitle} labelText={labelText} />
        case 'achievements':
          return <AchievementsSection key={i} data={achievements} sectionTitle={sectionTitle} labelText={labelText} />
        case 'projects':
          return <ProjectsSection key={i} data={projects} sectionTitle={sectionTitle} labelText={labelText} />
        case 'skills':
          return <SkillsSection key={i} data={skills} sectionTitle={sectionTitle} labelText={labelText} />
        case 'education':
          return <EducationSection key={i} data={education} sectionTitle={sectionTitle} labelText={labelText} />
        case 'contact':
          return <Footer key={i} settings={settings} sectionTitle={sectionTitle} labelText={labelText} />
        default:
          return null
      }
    }

    return null
  }

  return (
    <>
      {sections.map((section: any, i: number) => renderSection(section, i))}
    </>
  )
}