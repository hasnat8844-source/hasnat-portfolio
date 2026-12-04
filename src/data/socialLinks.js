import { BriefcaseBusiness, Code2, ContactRound, Mail, MessageCircle } from 'lucide-react'

export const contactDetails = {
  email: '',
  linkedin: '',
  github: '',
  fiverr: '',
  whatsapp: '',
}

export const socialLinks = [
  { name: 'WhatsApp', href: contactDetails.whatsapp, icon: MessageCircle },
  { name: 'GitHub', href: contactDetails.github, icon: Code2 },
  { name: 'LinkedIn', href: contactDetails.linkedin, icon: ContactRound },
  { name: 'Fiverr', href: contactDetails.fiverr, icon: BriefcaseBusiness },
  { name: 'Email', href: contactDetails.email ? `mailto:${contactDetails.email}` : '', icon: Mail },
]
