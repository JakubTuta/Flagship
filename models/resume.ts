import type { ITranslatedText } from './translatedText'

export interface IPersonalInfo {
  name: string
  title: ITranslatedText
  email: string
  phone: string
  location: ITranslatedText
}

export interface IEducation {
  institution: ITranslatedText
  startDate: Date
  endDate: Date | null
  field: ITranslatedText
  specialization: ITranslatedText
  level: ITranslatedText
}

export interface IWorkExperience {
  position: ITranslatedText
  company: string | ITranslatedText
  startDate: Date
  endDate: Date | null
  responsibilities: ITranslatedText[]
}

export interface IHighlightedProject {
  name: ITranslatedText
  url: string
  description: ITranslatedText
}

export interface ISkill {
  name: string | ITranslatedText
}

export interface ISkillCategory {
  title: ITranslatedText
  icon: string
  showOnHome: boolean
  skills: ISkill[]
}

export interface ILink {
  name: ITranslatedText
  url: string
  icon: string
  color: string
}

export interface IResume {
  personalInfo: IPersonalInfo
  education: IEducation[]
  workExperience: IWorkExperience[]
  highlightedProjects: IHighlightedProject[]
  skills: ISkillCategory[]
  links: ILink[]
  footerText: ITranslatedText
}
