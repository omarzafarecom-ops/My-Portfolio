export const heroQuery = `*[_type == "hero"][0]`
export const experienceQuery = `*[_type == "experience"] | order(order asc)`
export const achievementsQuery = `*[_type == "achievement"] | order(order asc)`
export const projectsQuery = `*[_type == "project"] | order(order asc)`
export const skillsQuery = `*[_type == "skill"] | order(order asc)`
export const educationQuery = `*[_type == "education"] | order(order asc)`
export const settingsQuery = `*[_type == "siteSettings"][0]`
export const pageSettingsQuery = `*[_type == "pageSettings"][0]{
  sections[]{
    ...,
    section->{
      _id,
      sectionType,
      sectionId,
      labelText,
      heading,
      subheading,
      body,
      ctaLabel,
      ctaUrl,
      image,
      imagePosition,
      stats,
      testimonials,
      backgroundColor,
      customBgColor
    }
  }
}`