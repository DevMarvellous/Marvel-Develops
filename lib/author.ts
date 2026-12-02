export interface Author {
  name: string
  role: string
  avatar: string
  linkedin?: string
  x?: string
}

export const defaultAuthor: Author = {
  name: 'Marvellous Adepoju',
  role: 'Software Developer & System Architect · Marvel Develops',
  avatar: '/founder.jpg',
  linkedin: 'https://www.linkedin.com/in/marveldevelops',
  x: 'https://x.com/marveldevelops_',
}
