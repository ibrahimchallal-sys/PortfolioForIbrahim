import { IProject } from '@/types';

const vercelUrl =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelUrl ? `https://${vercelUrl}` : 'http://localhost:3000');

export const GENERAL_INFO = {
    name: 'Ibrahim Challal',
    title: 'Full Stack Developer | Engineering Student (IIR)',
    location: 'Mediouna, Casablanca, Morocco',
    email: 'i.challal970@gmail.com',
    phone: '+212 600001716',
    phoneHref: '+212600001716',

    emailSubject: "Let's work together",
    emailBody:
        'Hi Ibrahim, I came across your portfolio and would like to talk about...',
};

export const SOCIAL_LINKS = [
    { name: 'github', url: 'https://github.com/ibrahimchallal-sys' },
    {
        name: 'linkedin',
        url: 'https://www.linkedin.com/in/ibrahim-challal-fullstack-digital',
    },
    { name: 'instagram', url: 'https://www.instagram.com/heey_ibrahim/' },
];

export type StackFallbackIcon = 'brain' | 'chart' | 'sheet';

export interface StackItem {
    name: string;
    icon?: string;
    fallbackIcon?: StackFallbackIcon;
}

export interface StackCategory {
    title: string;
    items: StackItem[];
}

export const MY_STACK: StackCategory[] = [
    {
        title: 'Frontend',
        items: [
            { name: 'React', icon: '/logo/react.png' },
            { name: 'HTML5', icon: '/logo/html5.svg' },
            { name: 'CSS3', icon: '/logo/css3.svg' },
            { name: 'Tailwind CSS', icon: '/logo/tailwind.png' },
            { name: 'Bootstrap', icon: '/logo/bootstrap.svg' },
        ],
    },
    {
        title: 'Backend',
        items: [
            { name: 'PHP', icon: '/logo/php.svg' },
            { name: 'Laravel', icon: '/logo/laravel.svg' },
            { name: 'Symfony', icon: '/logo/symfony.svg' },
            { name: 'Python', icon: '/logo/python.svg' },
            { name: 'Node.js', icon: '/logo/node.png' },
        ],
    },
    {
        title: 'Databases',
        items: [
            { name: 'MySQL', icon: '/logo/mysql.svg' },
            { name: 'MongoDB', icon: '/logo/mongodb.svg' },
            { name: 'PostgreSQL', icon: '/logo/postgreSQL.png' },
        ],
    },
    {
        title: 'AI & Machine Learning',
        items: [
            { name: 'PyTorch', icon: '/logo/pytorch.svg' },
            { name: 'YOLO', icon: '/logo/ultralytics.svg' },
            { name: 'Machine Learning', fallbackIcon: 'brain' },
            { name: 'Data Analysis', fallbackIcon: 'chart' },
        ],
    },
    {
        title: 'Tools',
        items: [
            { name: 'Git', icon: '/logo/git.png' },
            { name: 'GitHub', icon: '/logo/github.png' },
            { name: 'Docker', icon: '/logo/docker.svg' },
            { name: 'Microsoft Office', fallbackIcon: 'sheet' },
        ],
    },
];

export const PROJECTS: IProject[] = [
    {
        title: 'EduTech',
        slug: 'edutech',
        category: 'Educational Platform',
        liveUrl: 'https://edu-tech-ma.vercel.app/',
        description: `
            <p>EduTech is an educational platform built to help learners find structured resources, practise what they learn and keep improving their skills.</p>
            <p>The platform brings lessons, practical exercises, video tutorials and expert guidance together in one place, with an administration dashboard for managing and publishing content.</p>

            <h3>What the platform offers</h3>
            <ul>
                <li>Structured educational lessons</li>
                <li>Downloadable practical exercises</li>
                <li>Video tutorials</li>
                <li>Expert advice and educational guidance</li>
                <li>Comments and feedback</li>
                <li>Category-based resource navigation</li>
                <li>An administration dashboard to manage and publish content</li>
            </ul>
        `,
        techStack: [],
        thumbnail: '/projects/thumbnail/edutech.png',
        longThumbnail: '/projects/long/edutech.png',
        images: ['/projects/images/edutech.png'],
    },
    {
        title: 'CSSBattle Platform',
        slug: 'cssbattle',
        category: 'Web Development / Competitive Platform',
        liveUrl: 'https://cssbattle-isfo.vercel.app/',
        description: `
            <p>An interactive platform developed collaboratively for an OFPPT training center, designed to manage a CSS Battle championship.</p>

            <h3>Main features</h3>
            <ul>
                <li>Player management</li>
                <li>User authentication</li>
                <li>Dynamic leaderboard</li>
                <li>Automatic score synchronization</li>
                <li>Player profiles and statistics</li>
                <li>Ranking and competition management</li>
                <li>Secure administration dashboard</li>
            </ul>

            <p>The platform uses CSSBattle data to track player performance and update rankings automatically. It was built as a team effort — I contributed to the design and development of the platform.</p>
        `,
        role: 'Collaborative project developed with a team for an OFPPT training center.',
        techStack: [
            'React',
            'TypeScript',
            'Tailwind CSS',
            'Supabase',
            'React Query',
            'Python',
            'Playwright',
            'asyncio',
            'HTTPX',
        ],
        thumbnail: '/projects/thumbnail/cssbattle.png',
        longThumbnail: '/projects/long/cssbattle.png',
        images: ['/projects/images/cssbattle.png'],
    },
    {
        title: 'Machine Learning at Marsa Maroc',
        slug: 'marsa-maroc-ml',
        category: 'Artificial Intelligence / Machine Learning',
        year: 2026,
        description: `
            <p>A Machine Learning project developed during my internship at Marsa Maroc, involving data analysis, predictive modeling and Artificial Intelligence.</p>
            <p>The project allowed me to explore practical applications of Machine Learning, work with real-world data, and contribute to model development and result interpretation.</p>
        `,
        role: 'Machine Learning / AI Intern at Marsa Maroc.',
        techStack: ['Python', 'PyTorch', 'YOLO'],
        images: [],
    },
    {
        title: 'Chess.ma',
        slug: 'chess-ma',
        category: 'Web Development',
        liveUrl: 'https://chess-isfo.vercel.app/',
        description: `
            <p>Chess.ma is an online chess platform designed to connect players of all levels — whether casual beginners or experienced competitors — with flexible options for playing and improving their game.</p>
        `,
        techStack: [],
        thumbnail: '/projects/thumbnail/chess.png',
        longThumbnail: '/projects/long/chess.png',
        images: ['/projects/images/chess.png'],
    },
];

export const MY_EXPERIENCE = [
    {
        company: 'Marsa Maroc',
        title: 'Machine Learning / AI Intern',
        duration: 'March 1, 2026 – April 1, 2026',
        description:
            'During my one-month internship at Marsa Maroc, I participated in a real-world project involving Artificial Intelligence, data analysis and Machine Learning. This experience strengthened my technical knowledge and introduced me to applying Artificial Intelligence to real professional challenges.',
        highlights: [
            'Analyzed real-world datasets.',
            'Contributed to the development of predictive Machine Learning models.',
            'Worked with Python and PyTorch.',
            'Explored YOLO and AI-based approaches.',
            'Interpreted model results and understood their practical applications.',
        ],
        tech: ['Python', 'PyTorch', 'YOLO'],
    },
];

export const EDUCATION = [
    {
        institution: "EMSI — École Marocaine des Sciences de l'Ingénieur",
        degree: 'Engineering Studies — IIR (Infrastructure, Information and Networks)',
        period: 'Oct 2026 – Present',
        location: 'Casablanca, Morocco',
        note: 'Third-year engineering student',
    },
    {
        institution: "Institut Spécialisé de Formation de l'Offshoring",
        degree: 'Specialized Technician in Digital Development — Web Full Stack',
        period: '2024 – 2026',
        location: 'Casablanca, Morocco',
    },
    {
        institution: 'Baccalaureate',
        degree: 'Physical Sciences — French Option',
        period: '2023 – 2024',
    },
];

export const CERTIFICATIONS = [
    {
        title: 'Develop a RAG-based Solution with Your Own Data Using Microsoft Foundry',
        issuer: 'Microsoft',
    },
    {
        title: "From Relational Model (SQL) to MongoDB's Document Model",
        issuer: 'MongoDB',
    },
    {
        title: 'Introduction to Modern AI',
        issuer: 'Cisco Networking Academy',
    },
    {
        title: 'JavaScript Essentials 1',
        issuer: 'Cisco',
    },
];

export const ACTIVITIES = [
    {
        title: 'Ambassador — Offshoring',
        description:
            'I contributed to representing the organization at various events and promoting its initiatives to students and young talents. This experience helped me develop communication, teamwork, leadership and collaboration skills while interacting with people from different backgrounds.',
        skills: ['Communication', 'Teamwork', 'Leadership', 'Collaboration'],
    },
];

export const LANGUAGES = [
    { name: 'Arabic', level: 'Native', dots: 3 },
    { name: 'French', level: 'B2 · Upper intermediate', dots: 2 },
    { name: 'English', level: 'B2 · Upper intermediate', dots: 2 },
];
