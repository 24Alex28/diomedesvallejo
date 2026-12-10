import Image from "next/image"

export type aboutMe = {
    icon: any,
    description: string
}

export type tech = { name: string, photo?: string }

export type project = {
    id?: string,
    companyPhoto?: string
    companyName?: string
    title: string,
    description: string,
    projectLink?: string
    featured?: boolean
    highlights?: string[]
    stack: tech[]
}

export type challenge = {
    id?: string,
    companyPhoto?: string
    companyName: string,
    challenge: string,
    solution: string,
    result: string
}

export const techStack = {
    Nextjs: { name: 'Next.js', photo: '/Nextjs.png' },
    Firebase: { name: 'Firebase', photo: '/firebase.png' },
    Neon: { name: 'Neon DB', photo: '/Neon.png' },
    Postgres: { name: 'PostgreSQL', photo: '/Postgre.png' },
    Gemini: { name: 'Google Gemini', photo: '/gemini.png' },
    Spring: { name: 'Spring Boot', photo: '/spring.svg' },
    React: { name: 'React', photo: '/react.png' },
    Oracle: { name: 'Oracle DB', photo: '/oracle.png' },
    Openshift: { name: 'OpenShift', photo: '/redhat.png' },
    SpringBatch: { name: 'Spring Batch', photo: '/spring.svg' },
    Gitlab: { name: 'GitLab', photo: '/gitlab.png' },
    Jenkins: { name: 'Jenkins', photo: '/jenkins.png' },
    Nexus: { name: 'Nexus', photo: '/nexus.png' },
    Express: { name: 'Express', photo: '/express-js.png' },
    Html: { name: 'HTML', photo: '/html.png' },
    Css: { name: 'CSS', photo: '/css.png' },
    JavaScript: { name: 'JavaScript', photo: '/js.png' },
    Vercel: { name: 'Vercel', photo: '/vercel.svg' },
    Appscripts: { name: 'Google Apps Script', photo: '/appscripts.png' },
    Supabase: { name: 'Supabase' },
    GoogleCalendar: { name: 'Google Calendar API' },
    NextAuth: { name: 'NextAuth' },
    TypeScript: { name: 'TypeScript' },
}

const iconStyle = { textAlign: "center", alignSelf: "center", justifySelf: "center" } as const

export const aboutMe: aboutMe[] = [{
    description: 'A web and mobile developer who ships high-quality software that is ready for real users from day one.',
    icon: <Image style={iconStyle} width={150} height={150} src={'/dev.svg'} alt="Developer illustration" />
},
{
    description: 'Someone with solid knowledge of established and emerging technologies who keeps up to date with the tech industry.',
    icon: <Image style={iconStyle} width={150} height={150} src={'/tech.svg'} alt="Technology illustration" />
},
{
    description: 'A person who takes ownership of your ideas and understands that every project comes with a dream and a due date.',
    icon: <Image style={iconStyle} width={150} height={150} src={'/time.svg'} alt="Deadline illustration" />
}
]

export const projects: project[] = [
    {
        id: 'milett',
        companyPhoto: '/Milett.png',
        companyName: 'Milett Nourishing Nature',
        title: 'Milett Nourishing Nature',
        description: `An e-commerce and blog web application where users can buy and learn more about Milett's products and services, managed from a custom admin panel.`,
        projectLink: 'https://milett.vercel.app/',
        featured: true,
        highlights: [
            'Fully configurable website with an admin panel built from scratch',
            'Secure sign-in with NextAuth, JWT and Google',
            'AI assistant for customer service and sales',
        ],
        stack: [techStack.Nextjs, techStack.Firebase, techStack.Neon, techStack.Postgres, techStack.Gemini],
    },
    {
        id: 'plan-mejora',
        companyName: 'MINERD',
        title: 'Teacher Improvement Plan | MINERD',
        description: 'A platform to monitor teacher training plans: teachers build their own improvement plan, mentors follow up and upload evidence, and authorities approve it.',
        featured: true,
        highlights: [
            'Role-based permissions, access auditing and Google sign-in',
            'Annual Excel import tested with 30,000 teachers and 150,000 results',
            'Secure evidence uploads with signed URLs and file verification',
        ],
        stack: [techStack.Nextjs, techStack.TypeScript, techStack.Supabase, techStack.Postgres, techStack.Vercel],
    },
    {
        id: 'claro-bounces',
        companyPhoto: '/claro.png',
        companyName: 'Claro DR',
        title: 'Prepaid Bounces | Claro DR',
        description: 'A transactional web application that handles more than 7M transactions per month.',
        featured: true,
        highlights: [
            'Collects transactions from nine microservices',
            'Failed transactions can be sent back to be reprocessed',
            'CI/CD with GitLab, Jenkins and OpenShift',
        ],
        stack: [techStack.Spring, techStack.React, techStack.Oracle, techStack.Openshift, techStack.Nexus, techStack.Gitlab, techStack.Jenkins],
    },
    {
        id: 'claro-promotions',
        companyPhoto: '/claro.png',
        companyName: 'Claro DR',
        title: 'Prepaid Promotions | Claro DR',
        description: 'A web application that gives customers bonuses based on their consumption.',
        highlights: [
            'Customer segmentation by dealer, activation date or zone',
            'Batch processing with Spring Batch',
        ],
        stack: [techStack.SpringBatch, techStack.Nextjs, techStack.Oracle, techStack.Openshift, techStack.Nexus, techStack.Gitlab, techStack.Jenkins],
    },
    {
        id: 'fem-transportation',
        companyPhoto: '/ISFODOSU.gif',
        companyName: 'ISFODOSU',
        title: 'FEM Transportation | ISFODOSU',
        description: 'A web and mobile application to manage transportation, with live tracking of buses and students.',
        highlights: [
            'Real-time driver and vehicle location',
            'Trip requests approved directly from Gmail',
            'Route and fuel monitoring',
        ],
        stack: [techStack.Nextjs, techStack.Firebase, techStack.Neon, techStack.Postgres, techStack.Appscripts],
    },
    {
        id: 'fem-calendar',
        companyPhoto: '/ISFODOSU.gif',
        companyName: 'ISFODOSU',
        title: 'Activities Calendar | ISFODOSU',
        description: 'A centralized calendar where departments book spaces and equipment for their activities, synced with the institutional Google Calendar.',
        highlights: [
            'Every change in the app is replicated to Google Calendar',
            'Statistics on most-used spaces, departments and peak hours',
            'Reports with filters, CSV export and PDF printing',
        ],
        stack: [techStack.Nextjs, techStack.Neon, techStack.Postgres, techStack.GoogleCalendar, techStack.NextAuth],
    },
    {
        id: 'maintenance',
        companyPhoto: '/ISFODOSU.gif',
        companyName: 'ISFODOSU',
        title: 'Maintenance & Inventory | ISFODOSU',
        description: 'A centralized platform that replaced scattered spreadsheets for the inventory of technology equipment.',
        highlights: [
            'Full maintenance history for each device',
            'Maintenance schedules generated from manufacturer recommendations',
        ],
        stack: [techStack.Nextjs, techStack.Neon, techStack.Postgres, techStack.NextAuth],
    },
    {
        id: 'recurring-files',
        companyPhoto: '/ISFODOSU.gif',
        companyName: 'ISFODOSU',
        title: 'Recurring Files | ISFODOSU',
        description: 'A web application that gives easy access to the shared files, documents and services each department uses regularly.',
        stack: [techStack.Nextjs, techStack.Firebase, techStack.Neon, techStack.Postgres],
    },
]

export const stack: project[] = [
    {
        companyPhoto: '/frontend.svg',
        title: 'Frontend development',
        description: `Your idea should be smooth, fast and easy to use. I can help you with that!`,
        stack: [techStack.Nextjs, techStack.React, techStack.Html, techStack.Css, techStack.JavaScript],
    },
    {
        companyPhoto: '/backend.svg',
        title: 'Backend development',
        description: `A strong backend is the foundation of a great application like yours.`,
        stack: [techStack.Spring, techStack.Express, techStack.Nextjs],
    },
    {
        companyPhoto: '/database.svg',
        title: 'Database management',
        description: 'A well-managed database is the key to a fast and successful application.',
        stack: [techStack.Oracle, techStack.Postgres, techStack.Neon, techStack.Firebase],
    },
    {
        companyPhoto: '/deployment.svg',
        title: 'Deployment and DevOps',
        description: 'Present your idea to the world with the right tools and deployment strategy.',
        stack: [techStack.Openshift, techStack.Firebase, techStack.Gitlab, techStack.Jenkins, techStack.Vercel, techStack.Nexus],
    },
]

export const challenges: challenge[] = [
    {
        id: 'milett',
        companyPhoto: '/Milett.png',
        companyName: 'Milett Nourishing Nature',
        challenge: 'The design: the website had to be modern and SEO-friendly, with an AI customer-service assistant that is always visible.',
        solution: `I made the hero section move to the background when the user scrolls down and return to the front when the user scrolls up. A floating button gives access to the AI assistant at any moment.`,
        result: 'A smooth, fast and easy-to-use web application with a score of 100 in SEO on Google Lighthouse and AI integration for customer service and sales.'
    },
    {
        id: 'plan-mejora',
        companyName: 'MINERD | Teacher Improvement Plan',
        challenge: 'Loading the yearly data of thousands of schools and teachers from Excel without leaving the database half-updated when a file has errors.',
        solution: 'The whole file is validated first without writing anything, returning an Excel with errors row by row. Only when it is clean is it applied in a single transaction, creating or updating records by ID so it can be reloaded safely.',
        result: 'Tested with 3,000 schools, 30,000 teachers and 150,000 results: validation takes about 7 seconds and the import about 12 seconds.'
    },
    {
        id: 'claro-bounces',
        companyPhoto: '/claro.png',
        companyName: 'Claro | Prepaid Bounces',
        challenge: 'Capturing all the transactions made by nine microservices and processing them quickly and reliably.',
        solution: `I added database triggers that capture each transaction made by the microservices and send it to two well-indexed tables, organized by category.`,
        result: 'The system handles more than 7M transactions per month. It runs fast, and when a transaction bounces, it can be sent back to its microservice to be reprocessed.'
    },
    {
        id: 'claro-promotions',
        companyPhoto: '/claro.png',
        companyName: 'Claro | Prepaid Promotions',
        challenge: 'Segmenting customers correctly so each one receives the right bonus.',
        solution: 'I built queries across tables from different schemas to segment customers based on events defined by the user.',
        result: 'A new bonus system that segments users by dealer, activation date or zone.'
    },
    {
        id: 'fem-transportation',
        companyPhoto: '/ISFODOSU.gif',
        companyName: 'ISFODOSU | FEM Transportation',
        challenge: 'A reliable way to track buses live and manage approval requests.',
        solution: 'I used Firebase Realtime Database to handle the live location of the drivers’ phones, and built a Google Apps Script integration that calls an endpoint when users approve requests from Gmail.',
        result: 'A fully digital transportation system.'
    },
    {
        id: 'fem-calendar',
        companyPhoto: '/ISFODOSU.gif',
        companyName: 'ISFODOSU | Activities Calendar',
        challenge: 'Keeping the app and the shared Google Calendar in sync without losing activities when Google fails.',
        solution: 'The database is the single source of truth and Google Calendar receives a copy. If the sync fails, the activity is still saved and flagged, and an administrator can retry it later.',
        result: 'One reliable calendar for the whole institution, with statistics and reports for administrators.'
    },
    {
        id: 'recurring-files',
        companyPhoto: '/ISFODOSU.gif',
        companyName: 'ISFODOSU | Recurring Files',
        challenge: 'Gathering all the required information.',
        solution: 'I met with each department leader to document their recurring files and available services.',
        result: 'A centralized platform where anyone with an institutional email can find recurring files and services organized by department.'
    },
]
