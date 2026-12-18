import type { PortfolioData } from '../types/portfolio.types'

import techTribeIllustration from '../assets/images/decorative/project-techtribe-network.webp'
import nextStayIllustration from '../assets/images/decorative/project-nextstay-hotel.webp'

import jainUniversityIllustration from '../assets/images/decorative/education-jain-university.webp'
import sreeKrishnaIllustration from '../assets/images/decorative/education-sree-krishna.webp'
import nilgiriSchoolIllustration from '../assets/images/decorative/education-nilgiri-school.webp'
import aboutStudyIllustration from '../assets/images/decorative/about-late-night-study.webp'
import aboutCareerIllustration from '../assets/images/decorative/about-career-transition.webp'
import aboutPurposeIllustration from '../assets/images/decorative/about-what-drives-me.webp'

// Eager Vite URL imports keep these production assets fingerprinted in dev and production builds.
// The approved files should resolve here once present in the workspace.
const productionProfileImages = import.meta.glob<string>(
  '../assets/images/profiles/{myImgBlack,myImgWhite}.webp',
  { eager: true, import: 'default', query: '?url' },
)

const socialUrls = {
  github: 'https://github.com/Aswin9630',
  linkedin: 'https://www.linkedin.com/in/aswinkrishna005',
  leetcode: 'https://leetcode.com/u/Aswin_Krishna',
  namastedev: 'https://namastedev.com/aswinkrishna005',
}
const contactEmail = 'aswinkrishna005@gmail.com'

export const portfolioData: PortfolioData = {
  personal: {
    name: 'Aswin Krishna',
    designation: 'Software Developer',
    experienceYears: 2,
    location: 'India',
    heroIntroduction:
      '2+ years of startup experience, building products from 0 to 1 and solving real-world business problems.',
    profileImages: {
      dark: productionProfileImages['../assets/images/profiles/myImgBlack.webp'] ?? null,
      light: productionProfileImages['../assets/images/profiles/myImgWhite.webp'] ?? null,
    },
    resumeUrl: `${import.meta.env.BASE_URL}resume/AswinKrishna_Resume.pdf`,
    resumeFilename: 'AswinKrishna_Resume.pdf',
    resumeLabel: 'Download Resume',
    resumeMobileLabel: 'Download Resume',
    socialLinks: [
      { label: 'GitHub', href: socialUrls.github, icon: 'github', isTemporary: false },
      { label: 'LinkedIn', href: socialUrls.linkedin, icon: 'linkedin', isTemporary: false },
      { label: 'LeetCode', href: socialUrls.leetcode, icon: 'leetcode', isTemporary: false },
      { label: 'NamasteDev', href: socialUrls.namastedev, icon: 'namastedev', isTemporary: false },
      { label: 'Email', href: `mailto:${contactEmail}`, icon: 'email', isTemporary: false },
    ],
  },
  navigation: [
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  experience: [
    {
      company: 'CargoFirst',
      role: 'Software Developer',
      duration: '2025–2026',
      location: 'Bengaluru, Karnataka',
      summary:
        'Developed a multi-role quality inspection marketplace for the import and export industry, connecting businesses with certified inspectors and inspection companies.',
      contributions: [
        'Built an inspection enquiry and competitive bidding system.',
        'Enabled customers to select inspectors based on submitted bids.',
        'Developed role-based workflows for customers, inspectors and inspection companies.',
        'Implemented real-time communication and end-to-end business workflows.',
        'Contributed to product development, deployment and maintenance.',
      ],
    },
    {
      company: 'Greenmince',
      role: 'Software Developer',
      duration: '2024–2025',
      location: 'Trivandrum, Kerala',
      summary:
        'Developed a pre-order-based e-commerce platform for fresh, cleaned and ready-to-cook vegetables, fruits and meals, enabling customers to order in advance for next-day delivery.',
      contributions: [
        'Implemented advance ordering and next-day delivery workflows.',
        'Developed product management for fresh vegetables, fruits, meals and ready-to-cook curry mixes.',
        'Built customer ordering and order management functionality.',
        'Integrated a secure online payment gateway.',
        'Transformed business requirements into a functional e-commerce application.',
      ],
    },
  ],
  skills: {
    heading: 'Skills & Technical Tools',
    mobileHeading: 'Skills & Tech Stack',
    subtitle:
      'Technologies and tools I use to build scalable, high-performance applications.',
    categories: [
      { name: 'Languages', icon: 'code', items: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3'] },
      { name: 'Frontend', icon: 'frontend', items: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'Vite'] },
      { name: 'Backend', icon: 'backend', items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'] },
      { name: 'Database & Caching', icon: 'database', items: ['PostgreSQL', 'MongoDB', 'Redis'] },
      {
        name: 'Cloud, DevOps & Version Control',
        icon: 'cloud',
        fullWidth: true,
        items: ['AWS EC2', 'AWS S3', 'Nginx', 'Cloudflare', 'PM2', 'Git', 'GitHub'],
      },
      {
        name: 'Payments & APIs',
        icon: 'payments',
        items: ['Razorpay', 'Gemini API', 'OpenAI API', 'GST API', 'PAN API', 'Aadhaar Verification API'],
      },
      {
        name: 'Testing & Developer Tools',
        icon: 'tools',
        items: ['Jest', 'React Testing Library', 'Vitest', 'Playwright', 'Postman', 'Chrome DevTools'],
      },
    ],
  },
  projects: {
    heading: 'Featured Projects',
    subtitle: "Products I've built, scaled and maintained end-to-end.",
    items: [
      {
        name: 'TechTribe',
        description:
          'A professional networking and mentorship platform for developers and technology enthusiasts to connect, collaborate, build projects together and mentor each other.',
        features: [
          'Connection requests and mutual acceptance.',
          'Professional networking.',
          'Real-time messaging using Socket.IO.',
          'Project building and team collaboration.',
          'Mentoring and seeking mentorship.',
          'Secure JWT-based authentication.',
          'Online payments using Razorpay.',
          'Automated email notifications using AWS SES.',
        ],
        metrics: [
          { value: '1,000+', label: 'users supported', icon: 'users' },
          { value: '30%', label: 'reduction in page load time', icon: 'performance' },
          { value: '99.9%', label: 'uptime', icon: 'uptime' },
        ],
        technologies: [
          'React.js', 'Node.js', 'Express.js', 'MongoDB', 'AWS EC2', 'AWS SES',
          'Socket.IO', 'Tailwind CSS', 'Razorpay', 'JWT', 'Nginx', 'PM2',
        ],
        liveUrl: { url: '', isTemporary: true },
        repositories: [
          { label: 'Frontend', url: 'https://github.com/Aswin9630/TechTribe-Frontend' },
          { label: 'Backend', url: 'https://github.com/Aswin9630/TechTribe-Backend' },
        ],
        image: techTribeIllustration,
        imageAlt: 'Decorative Platinum sculpture representing developer networking and collaboration',
        imageType: 'illustration',
        imageWidth: 1254,
        imageHeight: 1254,
        imageFallbackIcon: 'networking',
      },
      {
        name: 'NextStay.com',
        description:
          'A responsive hotel booking platform that allows users to discover hotels, make reservations, manage property listings and complete secure online payments.',
        features: [
          'User registration and secure authentication.',
          'Browse and book hotels.',
          'Add and manage hotel listings.',
          'Secure online payments using Stripe.',
          'Efficient data fetching with React Query.',
          'Form management with React Hook Form.',
          'Fully responsive user interface.',
        ],
        technologies: [
          'JavaScript', 'TypeScript', 'React.js', 'Tailwind CSS', 'Node.js',
          'Express.js', 'MongoDB', 'React Hook Form', 'React Query', 'JWT', 'Stripe', 'Render',
        ],
        liveUrl: { url: '', isTemporary: true },
        repositories: [
          { label: 'GitHub', url: 'https://github.com/Aswin9630/Booking' },
        ],
        image: nextStayIllustration,
        imageAlt: 'Decorative Platinum sculpture representing hotel discovery and reservations',
        imageType: 'illustration',
        imageWidth: 1254,
        imageHeight: 1254,
        imageFallbackIcon: 'hotel',
      },
    ],
  },
  education: [
    {
      institution: 'Jain (Deemed-to-be University)',
      icon: 'university',
      illustration: jainUniversityIllustration,
      illustrationWidth: 1254,
      illustrationHeight: 1254,
      qualification: 'Bachelor of Commerce (B.Com)',
      location: 'Bengaluru, Karnataka',
      cgpa: '8.4/10',
    },
    {
      institution: 'Sree Krishna Higher Secondary School',
      icon: 'school',
      illustration: sreeKrishnaIllustration,
      illustrationWidth: 1254,
      illustrationHeight: 1254,
      qualification: 'Plus Two',
      specialization: 'Computer Science',
      location: 'Palakkad, Kerala',
      cgpa: '7.8/10',
    },
    {
      institution: 'Nilgiri Public School (CBSE)',
      icon: 'school',
      illustration: nilgiriSchoolIllustration,
      illustrationWidth: 1254,
      illustrationHeight: 1254,
      qualification: '10th',
      location: 'Palakkad, Kerala',
      cgpa: '8.6/10',
    },
  ],
  educationSection: {
    heading: 'My Education',
    subtitle: 'Academic foundation that shaped my technical and problem-solving journey.',
  },
  about: {
    eyebrow: 'About Me',
    heading: 'Turning Ideas into Real-World Solutions',
    headingHighlight: 'Real-World Solutions',
    bioHeading: 'About Me',
    paragraphs: [
      "I'm a Software Developer with 2 years of experience working in startups, helping businesses turn their ideas into real-world digital products. I enjoy building applications from the ground up, taking businesses from 0 to 1, and solving meaningful problems through technology.",
      'Throughout my professional journey, I have contributed to building e-commerce platforms, multi-role marketplaces, AI-powered applications and scalable business solutions. From understanding business requirements and designing application architecture to development, deployment and maintenance, I have taken ownership of the complete product development lifecycle.',
      "For me, software development is more than writing code. It's about understanding problems, finding effective solutions and building products that create real value for businesses and their customers.",
    ],
    careerTransition: {
      heading: 'My Career Transition — From Curiosity to Career',
      paragraphs: [
        'My journey into software development began with a genuine interest in technology, coding and problem-solving.',
        'Between 2023 and 2024, I dedicated an entire year to self-learning programming and software development. Without following a traditional computer science degree path, I learned through YouTube tutorials, official documentation, technical blogs and hands-on practice.',
        'I built projects independently, faced challenges, learned from my mistakes and continuously improved my skills. What started as curiosity gradually became a passion, and that passion eventually became my professional career.',
        'Today, I use the skills I developed through that journey to help startups transform their ideas into functional, scalable and meaningful business applications.',
      ],
    },
    whatDrivesMe: {
      heading: 'What Drives Me',
      paragraphs: [
        'I believe that curiosity, consistency and continuous learning can open doors to new opportunities, regardless of where we begin.',
        'My goal is to keep growing as an engineer, solve challenging real-world problems and build technology that makes a meaningful difference.',
      ],
    },
    closingQuote:
      'I started by learning how to build applications. Today, I help businesses build their vision.',
    illustrations: {
      study: aboutStudyIllustration,
      studyWidth: 1536,
      studyHeight: 1024,
      careerTransition: aboutCareerIllustration,
      careerTransitionWidth: 1254,
      careerTransitionHeight: 1254,
      purpose: aboutPurposeIllustration,
      purposeWidth: 1254,
      purposeHeight: 1254,
    },
  },
  contact: {
    heading: 'Get in Touch',
    subtitle: "Let's connect and build something meaningful.",
    formHeading: 'Send a Message',
    fields: ['Name', 'Email', 'Message'],
    fieldPlaceholders: {
      name: 'Enter your name',
      email: 'Enter your email',
      message: 'Write your message here…',
    },
    sendingLabel: 'Sending...',
    reachOutLabel: 'Or reach me at',
    submitLabel: 'Send Message',
    email: contactEmail,
    linkedIn: { url: socialUrls.linkedin, isTemporary: false },
  },
}

