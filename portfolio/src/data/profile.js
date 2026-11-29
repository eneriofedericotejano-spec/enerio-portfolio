import avatarImg from '../images/feders.jpg'

export const profile = {
  name: 'Federico Tejano Enerio Jr.',
  role: 'Full-Stack Web Developer',
  availability: 'Available for new projects',
  location: 'Philippines',
  intro:
    "Hello, I'm Federico. I write the code you see and the code you don't.\nFull-stack web developer based in the Philippines.",
  avatar: avatarImg,
  highlights: [
    {
      value: '1',
      label: 'Year Experience',
      sublabel: 'Modern web applications',
      icon: 'calendar',
    },
    {
      value: '3',
      label: 'Projects Delivered',
      sublabel: 'Frontend & backend systems',
      icon: 'check-circle',
    },
    {
      value: '100%',
      label: 'Client Satisfaction',
      sublabel: 'Dedicated collaboration',
      icon: 'smile',
    },
    {
      value: 'Fast',
      label: 'Clean Architecture',
      sublabel: 'Scalable & maintainable code',
      icon: 'zap',
    },
  ],
  aboutOverview:
    'A closer look at how I got into web development, how I approach learning and building, and where I want to grow next. Every step has shaped how I write clean code, design thoughtful interfaces, and collaborate with a team.',
  about: [
    {
      number: '01',
      title: 'Background in web development',
      content:
        'My journey into web development started with a simple curiosity: how do the websites and apps I use every day actually get built? That question led me to The Odin Project, where I began learning the fundamentals of HTML, CSS, and JavaScript. At first, everything felt new and sometimes overwhelming, but building small projects step by step made the concepts finally click. Each project taught me something different, from structuring a page properly to making it interactive and organizing my code so it stays readable. As my confidence grew, I moved on to modern tools like React, which changed the way I think about building interfaces. What keeps me motivated is the moment an idea in my head becomes something real that people can see, click, and use.',
    },
    {
      number: '02',
      title: 'How I learn and build',
      content:
        "I care more about understanding why my code works than memorizing syntax. When I learn something new, I like to start with the purpose behind it, why it exists and when it's used in a real application, before I jump into writing code. I learn best by building, so I try to apply every concept in an actual project right away. I also make mistakes often, and I treat them as part of the process: I keep track of the bugs I run into and review them regularly so I don't repeat them. On top of that, I follow a structured daily study routine, which helps me stay consistent and keep improving even on days when progress feels slow. I'm also very visual, so I pay attention to how an interface looks and feels, not just whether it works, because I believe good design and good code should go together.",
    },
    {
      number: '03',
      title: 'Career goal as a developer',
      content:
        "My goal is to land a role as a full-stack developer where I can keep growing alongside an experienced team. I want to be someone who can take a feature from start to finish: designing the interface the user sees, building the logic behind it, and connecting it to a database where the data lives. Right now my strength is on the frontend, and my next step is to build the same confidence on the backend by learning Node.js, Express, and PostgreSQL. Beyond the technical side, I want to learn how real teams work, including reading other people's code, collaborating on features, and receiving feedback. I see those experiences as the fastest way to grow into a better developer. I'm not just looking for a job title; I'm looking for a place where I can contribute to real products that people use, take responsibility for my work, and write code that is clean, readable, and easy for others to maintain. In the long run, I want to become a developer that a team can trust with bigger and more important parts of a product.",
    },
  ],
  contactOverview:
    "Have a project in mind, a question about my work, or want to explore collaboration opportunities? Feel free to drop a message below, and I'll get back to you as soon as possible.",
  email: 'enerio.federico.tejano@gmail.com',
  socials: [
    {
      label: 'GitHub',
      eyebrow: 'Source & Repos',
      url: 'https://github.com/eneriofedericotejano-spec',
    },
    {
      label: 'LinkedIn',
      eyebrow: 'Professional',
      url: 'https://www.linkedin.com/in/federico-enerio-397b1342b/',
    },
    {
      label: 'Facebook',
      eyebrow: 'Social Network',
      url: 'https://www.facebook.com/federico.enerio.9',
    },
  ],
}

export function getEmailComposeUrl(subject = '', body = '') {
  if (!profile.email) return ''
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: profile.email,
  })
  if (subject) params.set('su', subject)
  if (body) params.set('body', body)
  return `https://mail.google.com/mail/?${params.toString()}`
}
