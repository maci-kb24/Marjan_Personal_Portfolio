import njlawyers from '../public/njlawyers.png'
import skylog from '../public/sky_log.png'
import movabeer from '../public/mova-beer.png'
import widersa from '../public/wider-sa.png'
import louxibiza from '../public/loux_ibiza.png'
import hunterhealthcare from '../public/hunter_healthcare.png'
import domesiconcepthouse from '../public/domesi_concept.png'
import elecbrakes from '../public/elecbrakes.png'
type Project = {
  label: string
  description: string
  link: string
  // github_label: string
  // github_link: string
  image: string
  id: string
}

type WorkExperience = {
  company: string
  title: string
  start: string
  end: string
  link: string
  id: string
}

type BlogPost = {
  title: string
  description: string
  link: string
  uid: string
}

type SocialLink = {
  label: string
  link: string
}

export const PROJECTS: Project[] = [
  {
    label: 'Njlawyers',
    description:
      'Nicholas James Lawyers, a trusted law firm serving the Essendon, Sunbury, and Moonee Ponds communities in Australia',
    link: 'https://njlawyers.com.au/',
    // github_label: 'Github',
    // github_link: 'https://github.com/ibelick/njlawyers',
    image: njlawyers.src,
    id: 'project1',
  },
  {
    label: 'Sky Log',
    description: 'Sky-Log: Complete Logistics Solutions for Your Business ',
    link: 'https://new.marketingtodo.es/',
    image: skylog.src,
    // github_label: 'Github',
    // github_link: 'https://github.com/ibelick/motion-primitives',
    id: 'project2',
  },
  {
    label: 'Mova Beer',
    description:
      'Brewing website with custom design, e-commerce functionality, and responsive layout.',
    link: 'https://njlawyers.com.au/',
    // github_label: 'Github',
    // github_link: 'https://github.com/ibelick/njlawyers',
    image: movabeer.src,
    id: 'project3',
  },
  {
    label: 'Wider-Sa',
    description:
      'Interior design and custom furniture manufacturing.',
    link: 'https://wider-sa.ch/en/',
    // github_label: 'Github',
    // github_link: 'https://github.com/ibelick/njlawyers',
    image: widersa.src,
    id: 'project4',
  },
  {
    label: 'Loux Ibiza',
    description:
      ' Luxury Villas & Concierge in Ibiza.',
    link: 'https://www.louxibiza.com/',
    // github_label: 'Github',
    // github_link: 'https://github.com/ibelick/njlawyers',
    image: louxibiza.src,
    id: 'project5',
  },
  {
    label: 'Hunter Healthcare',
    description:
      'Recruitment agency specializing in healthcare professionals.',
    link: 'https://hunter-healthcare.com/',
    // github_label: 'Github',
    // github_link: 'https://github.com/ibelick/njlawyers',
    image: hunterhealthcare.src,
    id: 'project6',
  },
  {
    label: 'Domesi Concept House',
    description:
      'Modern architectural design for residential and commercial spaces.',
    link: 'https://www.domesiconcepthouse.cz/en/',
    // github_label: 'Github',
    // github_link: 'https://github.com/ibelick/njlawyers',
    image: domesiconcepthouse.src,
    id: 'project7',
  },
  {
    label: 'ElecBrakes',
    description:
      'Platform for electric brakes controllers in Australia.',
    link: 'https://www.elecbrakes.com/',
    // github_label: 'Github',
    // github_link: 'https://github.com/ibelick/njlawyers',
    image: elecbrakes.src,
    id: 'project8',
  }
]

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'Flytrippers',
    title: 'Front End Developer',
    start: '2022',
    end: '2025',
    link: 'https://flytrippers.com',
    id: 'work1',
  },
  {
    company: 'CRMT Digital',
    title: 'Digital Marketing Production Specialist',
    start: '2021',
    end: '2022',
    link: 'https://www.crmtdigital.com/',
    id: 'work2',
  },
  {
    company: 'Freelance',
    title: 'Front-end Developer',
    start: '2018',
    end: 'Present',
    link: 'https://marjanstojanovski.com',
    id: 'work3',
  },
  {
    company: 'Tabellarius',
    title: 'Web Developer Intern',
    start: '2017',
    end: '2018',
    link: 'https://tabellarius.org',
    id: 'work4',
  },
]

export const BLOG_POSTS: BlogPost[] = [
  {
    title: 'WordPress Website for Nicholas James Lawyers',
    description: 'I built a professional, content-rich WordPress website for Nicholas James Lawyers, a trusted law firm serving the Essendon, Sunbury, and Moonee Ponds communities in Australia',
    link: '/blog/wordpress-website-for-nicholas-james-lawyers',
    uid: 'blog-1',
  },
  {
    title: 'Why I left my job to start my own company',
    description:
      'A deep dive into my decision to leave my job and start my own company',
    link: '/blog/exploring-the-intersection-of-design-ai-and-design-engineering',
    uid: 'blog-2',
  },
  {
    title: 'What I learned from my first year of freelancing',
    description:
      'A look back at my first year of freelancing and what I learned',
    link: '/blog/exploring-the-intersection-of-design-ai-and-design-engineering',
    uid: 'blog-3',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Github',
    link: 'https://github.com/maci-kb24',
  },
  {
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/marjan-stojanovski/',
  },
]

export const EMAIL = 'marjankb24@gmail.com'
