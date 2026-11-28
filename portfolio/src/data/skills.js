export function getSkillIconName(label) {
  const key = String(label || '').trim().toLowerCase()
  const map = {
    html5: 'html5',
    html: 'html5',
    css3: 'css3',
    css: 'css3',
    javascript: 'javascript',
    js: 'javascript',
    react: 'react',
    tailwind: 'tailwind',
    'tailwind css': 'tailwind',
    bootstrap: 'bootstrap',
    daisyui: 'daisyui',
    gsap: 'gsap',
    php: 'php',
    'node.js': 'nodejs',
    nodejs: 'nodejs',
    'express.js': 'express',
    express: 'express',
    mysql: 'mysql',
    oracle: 'oracle',
    vite: 'vite',
    git: 'git',
    github: 'github',
    'mysql workbench': 'workbench',
    phpmyadmin: 'phpmyadmin',
    python: 'python',
    django: 'django',
    webpack: 'webpack',
    postgresql: 'postgresql',
    postgres: 'postgresql',
    laravel: 'laravel',
    antigravity: 'antigravity',
    claude: 'claude',
    chatgpt: 'chatgpt',
    'github copilot': 'copilot',
    copilot: 'copilot',
  }

  return map[key] || 'code'
}

export const skillsOverview =
  'I combine core frontend technologies, backend frameworks, and modern AI developer tools to build clean, functional web applications. Alongside my technical stack, I rely on structured problem-solving and steady collaboration to deliver reliable work.'

export const techStack = [
  { name: 'HTML5', icon: 'html5' },
  { name: 'CSS3', icon: 'css3' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'React', icon: 'react' },
  { name: 'Tailwind CSS', icon: 'tailwind' },
  { name: 'Bootstrap', icon: 'bootstrap' },
  { name: 'daisyUI', icon: 'daisyui' },
  { name: 'GSAP', icon: 'gsap' },
  { name: 'PHP', icon: 'php' },
  { name: 'Node.js', icon: 'nodejs' },
  { name: 'Express.js', icon: 'express' },
  { name: 'MySQL', icon: 'mysql' },
  { name: 'Oracle', icon: 'oracle' },
  { name: 'Vite', icon: 'vite' },
  { name: 'Git', icon: 'git' },
  { name: 'GitHub', icon: 'github' },
  { name: 'MySQL Workbench', icon: 'workbench' },
  { name: 'phpMyAdmin', icon: 'phpmyadmin' },
  { name: 'Antigravity', icon: 'antigravity' },
  { name: 'Claude', icon: 'claude' },
  { name: 'ChatGPT', icon: 'chatgpt' },
  { name: 'GitHub Copilot', icon: 'copilot' },
]

export const softSkills = [
  {
    name: 'Problem Solving',
    description:
      "I break complex bugs into smaller steps and track root causes so I don't repeat mistakes.",
    icon: 'lightbulb',
  },
  {
    name: 'Team Collaboration',
    description:
      "I'm comfortable reading shared codebases, pairing on features, and learning from code reviews.",
    icon: 'users',
  },
  {
    name: 'Communication',
    description:
      'I explain technical ideas clearly and keep teammates updated on progress and blockers.',
    icon: 'message-circle',
  },
  {
    name: 'Time Management',
    description:
      'I stick to a structured daily routine to stay consistent and deliver tasks on schedule.',
    icon: 'clock',
  },
  {
    name: 'Adaptability',
    description:
      'I pick up new tools quickly by focusing on why a technology exists before writing code.',
    icon: 'refresh',
  },
]
