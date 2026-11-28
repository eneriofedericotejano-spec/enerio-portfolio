import fureverImg from '../images/furever.jpg'
import luxorImg from '../images/luxor.jpg'
import qcuImg from '../images/qcu.jpg'
import repforgeImg from '../images/repforge.jpg'
import umiramenImg from '../images/umiramen.jpg'

export const projectsOverview =
  "A collection of web applications and systems I've built while sharpening my frontend and backend skills. Click any card to view the full project preview, description, and tech stack."

export const projects = [
  {
    id: 'one-luxor',
    name: 'One Luxor Travel & Tours',
    status: 'Completed',
    image: luxorImg,
    description:
      "One Luxor is a superadmin panel designed to give administrators full control over how a platform's accounts are managed, including analytics, role-based access, and audit logs.",
    fullDescription:
      "One Luxor is a superadmin panel designed to give administrators full control over how a platform's accounts are managed. From a central dashboard, the superadmin can review analytics such as total users, pending sign-ups, and growth over time. They can approve new user and admin sign-ups, activate or deactivate accounts, and see the feedback coming in from users. Access is role-based, so the superadmin decides which features each admin can use, and every admin action is recorded in audit logs for full accountability.",
    techStack: ['React', 'Vite', 'Tailwind', 'MySQL Workbench', 'Python', 'Django'],
  },
  {
    id: 'umi-ramen',
    name: 'Umi Ramen',
    status: 'Completed',
    image: umiramenImg,
    description:
      'Umi Ramen is a website for a ramen restaurant, designed to give visitors a warm first impression with featured dishes, full menu, and instant page transitions.',
    fullDescription:
      "Umi Ramen is a website for a ramen restaurant, designed to give visitors a warm first impression of the shop. The home page showcases featured dishes that highlight the house favorites. From there, visitors can explore the full menu, read the story behind the restaurant on the About page, and find the shop's details on the Contact page. Moving between pages is instant, so browsing feels smooth and seamless.",
    techStack: ['Webpack', 'HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 'fur-ever-care',
    name: 'Fur-Ever Care',
    status: 'Completed',
    image: fureverImg,
    description:
      'Fur-Ever Care Veterinary Services Marketing and Promotion is a modern digital platform that lets clinic staff create, update, and manage promotions through a simple dashboard.',
    fullDescription:
      'Fur-Ever Care Veterinary Services Marketing and Promotion is a modern, user-friendly digital platform that lets clinic staff easily create, update, and manage promotions such as discounts, pet care packages, and seasonal offers through a simple dashboard. This boosts visibility, strengthens client connections, and encourages loyalty, using modern customer engagement and technology to ensure clinics succeed in a digital world.',
    techStack: ['React', 'Vite', 'Node.js', 'Express.js', 'Tailwind', 'PostgreSQL'],
  },
  {
    id: 'qcu-student-portal',
    name: 'QCU Online Student Portal',
    status: 'Completed',
    image: qcuImg,
    imageFit: 'contain',
    description:
      'A web-based University Management Portal designed to streamline and centralize academic and administrative processes at Quezon City University.',
    fullDescription:
      'A web-based University Management Portal designed to streamline and centralize academic and administrative processes at Quezon City University. The system integrates student information management, enrollment processing, grade viewing, announcements, and user account management into a single, unified platform. By providing real-time access to academic records, automated workflows, and an intuitive dashboard, the portal enhances operational efficiency, improves data accuracy, ensures transparency, and supports better decision-making for students, faculty, and administrators.',
    techStack: ['HTML5', 'CSS3', 'PHP', 'MySQL'],
  },
  {
    id: 'repforge',
    name: 'RepForge',
    status: 'In Progress',
    image: repforgeImg,
    description:
      'RepForge is a workout planner and tracker designed to help lifters build routines, log sets and weights in active workout mode, and track consistency with analytics.',
    fullDescription:
      "RepForge is a workout planner and tracker designed to help lifters stay organized and consistent with their training. Users can create an account, build their own routines, and follow them with an active workout mode that logs every set, rep, and weight as they lift. Each finished session is saved to a workout history, so looking back on past progress is easy. An analytics section, including a heatmap, shows how consistently they've been training over time.",
    techStack: ['React', 'Vite', 'Tailwind', 'PHP', 'Laravel', 'PostgreSQL'],
  },
]
