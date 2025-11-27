import {
    FaHome,
    FaUser,
    FaFolderOpen,
    FaEnvelopeOpen,
    FaBriefcase,
    FaGraduationCap,
    FaCode,
} from 'react-icons/fa';
import {FiFileText, FiUser, FiExternalLink} from 'react-icons/fi';

import Work1 from './assets/proje-1.jpeg';
import Work2 from './assets/proje-2.jpeg';
import Work3 from './assets/proje-3.jpeg';
import Work4 from './assets/proje-4.jpeg';
import Work5 from './assets/proje-5.jpeg';
import Work6 from './assets/proje-6.jpeg';

import Theme1 from './assets/purple.png';
import Theme2 from './assets/red.png';
import Theme3 from './assets/blueviolet.png';
import Theme4 from './assets/blue.png';
import Theme5 from './assets/goldenrod.png';
import Theme6 from './assets/magenta.png';
import Theme7 from './assets/yellowgreen.png';
import Theme8 from './assets/orange.png';
import Theme9 from './assets/green.png';
import Theme10 from './assets/yellow.png';

export const links = [
    {
        id: 1,
        name: 'Home',
        icon: <FaHome className='nav__icon'/>,
        path: '/',
    },

    {
        id: 2,
        name: 'About',
        icon: <FaUser className='nav__icon'/>,
        path: '/about',
    },

    {
        id: 3,
        name: 'Projects',
        icon: <FaFolderOpen className='nav__icon'/>,
        path: '/portfolio',
    },

    {
        id: 4,
        name: 'Contact',
        icon: <FaEnvelopeOpen className='nav__icon'/>,
        path: '/contact',
    },
];

export const personalInfo = [
    {
        id: 1,
        title: 'First Name : ',
        description: 'Yash',
    },

    {
        id: 2,
        title: 'Last Name : ',
        description: 'Zaveri',
    },
    {
        id: 6,
        title: 'Address : ',
        description: 'Boston, MA, USA',
    },

    {
        id: 7,
        title: 'Phone : ',
        description: '+1 (857)-395-8903',
    },

    {
        id: 8,
        title: 'Email : ',
        description: 'zaveri.y@northeastern.edu',
    },
];

export const stats = [
    {
        id: 1,
        no: '1.5',
        title: 'Years of <br /> Experience',
    },

    {
        id: 2,
        no: '10+',
        title: 'Completed <br /> Projects',
    },

    {
        id: 3,
        no: '35+',
        title: 'Acquired <br /> Skills',
    },
    {
        id: 4,
        no: '4',
        title: 'Experience <br /> (Co-op/internship/full Time)',
    },
];

export const resume = [
    {
        id: 1,
        category: 'experience',
        icon: <FaBriefcase/>,
        year: 'May 2025 - Present',
        title: 'Lead Graduate Teaching Assistant <span><br/>Northeastern University </span><span><br/>      Boston, MA</span>',
        desc: 'Mentored 50+ students in Java, OOP, and Design Patterns; led debugging labs, designed hands-on assignments and code reviews to improve student outcomes and reinforce clean coding and testing best practices.',
      },
    {
      id: 2,
      
      category: 'experience',
      icon: <FaBriefcase/>,
      year: 'Jan 2025 - May 2025',
      title: 'Software Engineering Intern<span><br/>Healthful Telehealth Inc. </span><span><br/>  Boston, MA</span>',
      desc: 'Tech Stack: Java, Spring Boot, Node.js, REST APIs, OpenAI API, LangChain, MongoDB, MySQL, AWS (Lambda, RDS, S3), Docker, Jenkins, CI/CD; focused on secure backend development, API reliability, query optimizations and retrieval workflows.',
    },
    {
      id: 3,
      category: 'experience',
      icon: <FaBriefcase/>,
      year: 'Feb 2023 - Jun 2023',
      title: 'Software Engineer<span><br/>AxisRay </span><span><br/>  Gujarat, IN</span>',
      desc: 'Tech Stack: Java, Spring Boot, MySQL, Kafka, AWS (Lambda, EC2), Docker, Kubernetes, REST APIs, monitoring and logging; built event-driven voice intelligence backend services, implemented failover and reliability improvements, and optimized request handling.',
    },
    {
      id: 4,
      category: 'experience',
      icon: <FaBriefcase/>,
      year: 'Jun 2021 - May 2022',
      title: 'Software Engineer Co-op <span><br/>Softvan Pvt. Ltd. </span><span><br/>  Gujarat, IN</span>',
      desc: 'Tech Stack: Java, Spring Boot, Hibernate, RabbitMQ, MySQL, Docker, Jenkins, Mockito (TDD), CI/CD; developed backend modules, designed APIs, tuned queries and indexes, and reduced defects through automated tests and pipelines.',
    },
    
    {
      id: 5,
      category: 'education',
      icon: <FaGraduationCap/>,
      year: 'Sep 2023 - Dec 2025',
      title: 'Master of Science in Computer Software Engineering<span><br/>Northeastern University</span><span><br/> Boston, MA, USA</span><span><br/>GPA: 3.8 / 4.0</spam>',
      desc: 'Relevant coursework: Object-Oriented Programming (Java), Design Patterns, Cloud Computing, Data Structures and Algorithms.',
    },
    {
      id: 6,
      category: 'education',
      icon: <FaGraduationCap/>,
      year: 'Aug 2019 - Dec 2023',
      title: 'Bachelor of Engineering in Computer Engineering<span><br/>Gujarat Technological University </span><span><br/> Ahmedabad, Gujarat, India</span><span><br/>GPA: 9.2 / 10.0</spam>',
      desc: 'Relevant coursework: Object Oriented Programming, Data Structures and Algorithms, Computer Architecture, Computer Networks, Database Design and Management.',
    },
  ];
  

export const skills = [
    {
        id: 1,
        title: 'Java',
        percentage: '98',
    },

    {
        id: 2,
        title: 'Spring / SpingBoot',
        percentage: '89',
    },

    {
        id: 3,
        title: 'Javascript',
        percentage: '70',
    },

    {
        id: 4,
        title: 'SQL',
        percentage: '66',
    },

    {
        id: 5,
        title: 'HTML',
        percentage: '95',
    },


    {
        id: 6,
        title: 'Python',
        percentage: '50',
    },

    {
        id: 7,
        title: 'CSS3',
        percentage: '35',
    },

    {
        id: 8,
        title: 'React',
        percentage: '65',
    },

    {
        id: 9,
        title: 'Angular',
        percentage: '70',
    },
    {
        id: 10,
        title: 'Bootstrap',
        percentage: '45',
    },
    {
        id: 11,
        title: 'Tailwind CSS',
        percentage: '45',
    },
    {
        id: 12,
        title: 'MongoDB',
        percentage: '75',
    },
    {
        id: 13,
        title: 'Node.js',
        percentage: '90',
    },
    {
        id: 14,
        title: 'Express.js',
        percentage: '90',
    },
    {
        id: 15,
        title: 'Leadership Role',
        percentage: '25',
    },
    {
        id: 13,
        title: 'Distributed Systems',
        percentage: '85',
    },
    {
        id: 14,
        title: 'GraphQL',
        percentage: '65',
    },
    {
        id: 15,
        title: 'Vue',
        percentage: '65',
    },
    {
        id: 16,
        title: 'Azure Cloud',
        percentage: '65',
    },
    {
        id: 17,
        title: 'Amazon Web Services (AWS)',
        percentage: '65',
    },
    {
        id: 18,
        title: 'AWS S3',
        percentage: '65',
    },
    {
        id: 19,
        title: 'AWS EC2',
        percentage: '65',
    },
    {
        id: 20,
        title: 'AWS Lambda',
        percentage: '65',
    },
    {
        id: 21,
        title: 'C/C++',
        percentage: '65',
    },
    {
        id: 22,
        title: 'Material UI',
        percentage: '65',
    },
    {
        id: 23,
        title: 'TypeScript',
        percentage: '65',
    },

];

export const portfolio = [
    {
        id: 1,
        img: Work1,
        title: 'AI Job Application Assistant',
        details: [
            {
                icon: <FiFileText/>,
                title: 'Project : ',
                desc: 'Built an AI-powered job assistant with scalable backend APIs and real-time retrieval so users can quickly search and track roles with stable, responsive performance',
            },
            {
                icon: <FiUser/>,
                title: 'Date :  ',
                desc: 'Jun 2025 to Aug 2025',
            },
            {
                icon: <FaCode/>,
                title: 'Language : ',
                desc: 'React JS, Node JS, MongoDB',
            },
            {
                icon: <FiExternalLink/>,
                title: 'Preview : ',
                desc: 'https://github.com/YashZ2002',
                link: 'https://github.com/YashZ2002',
            },
        ],
    },

    {
        id: 2,
        img: Work2,
        title: 'Cloud-Native Web Application with AWS Infra Automation',
        details: [
            {
                icon: <FiFileText/>,
                title: 'Project : ',
                desc: 'Designed a cloud-native web app with secure Node.js REST APIs and MySQL, plus automated CI/CD and infra deployment for reliable distributed operations.',
            },
            {
                icon: <FiUser/>,
                title: 'Date : ',
                desc: 'Jan 2025 to Apr 2025',
            },
            {
                icon: <FaCode/>,
                title: 'Language : ',
                desc: 'Node JS, MySQL, AWS, Jenkins, GitHub Actions.',
            },
            {
                icon: <FiExternalLink/>,
                title: 'Preview : ',
                desc: 'https://github.com/YashZ2002',
                link: 'https://github.com/YashZ2002',
            },

        ],
    },

    {
        id: 3,
        img: Work3,
        title: 'Financial Transaction Processing System',
        details: [
            {
                icon: <FiFileText/>,
                title: 'Project : ',
                desc: 'Built Java microservices with Kafka for real-time transaction processing, focusing on consistency, observability, and predictable system behavior.',
            },
            {
                icon: <FiUser/>,
                title: 'Date : ',
                desc: 'Sept 2024 to Dec 2024',
            },
            {
                icon: <FaCode/>,
                title: 'Language : ',
                desc: 'Java, Apache Kafka, Docker, Kubernetes, Jenkins',
            },
            {
                icon: <FiExternalLink/>,
                title: 'Preview : ',
                desc: 'https://github.com/YashZ2002',
                link: 'https://github.com/YashZ2002',
            },

        ],
    },

    {
        id: 4,
        img: Work4,
        title: 'Inventory Management System',
        details: [
            {
                icon: <FiFileText/>,
                title: 'Project : ',
                desc: 'Developed a full-stack inventory platform using Spring, React, MySQL, and Hibernate, automating alerts and purchase workflows for efficient operations.',
            },
            {
                icon: <FiUser/>,
                title: 'Date : ',
                desc: 'Jan 2025 to May 2025 ',
            },
            {
                icon: <FaCode/>,
                title: 'Language : ',
                desc: 'Java EE, Spring Framework, React JS, MySQL, Hibernate',
            },
            {
                icon: <FiExternalLink/>,
                title: 'Preview : ',
                desc: 'https://github.com/YashZ2002',
                link: 'https://github.com/YashZ2002',
            },
        ],
    },

    {
        id: 5,
        img: Work5,
        title: 'Voice Intelligence Project using Alexa',
        details: [
            {
                icon: <FiFileText/>,
                title: 'Project : ',
                desc: 'Built an Alexa-based voice intelligence system using AWS (Route 53, RDS, Lambda) and J2EE to evaluate user skills and deliver real-time spoken feedback.',
            },
            {
                icon: <FiUser/>,
                title: 'Date : ',
                desc: 'Feb 2023 to Jun 2023',
            },
            {
                icon: <FaCode/>,
                title: 'Language : ',
                desc: 'Alexa Skills Kit, AWS Lambda, AWS RDS, Route 53, J2EE',
            },

        ],
    },

    {
        id: 6,
        img: Work6,
        title: 'AI Copilot for Certified Dietitians',
        details: [
            {
                icon: <FiFileText/>,
                title: 'Project : ',
                desc: 'Built an AI Copilot for certified dietitians that automates patient-specific recommendations using OpenAI, LangChain, and RAG pipelines.',
            },
            {
                icon: <FiUser/>,
                title: 'Date : ',
                desc: 'Jan 2025 to May 2025',
            },
            {
                icon: <FaCode/>,
                title: 'Language : ',
                desc: 'React, Java, Node.js, MongoDB, OpenAI API, LangChain, Retrieval-Augmented Generation (RAG),',
            },

        ],
    },
];

export const themes = [
    {
        id: 1,
        img: Theme4,
        color: 'hsl(225, 73%, 57%)',
    },

    {
        id: 2,
        img: Theme2,
        color: 'hsl(4, 93%, 54%)',
    },

    {
        id: 3,
        img: Theme3,
        color: 'hsl(271, 76%, 53%)',
    },

    {
        id: 4,
        img: Theme1,
        color: 'hsl(252, 35%, 51%)',
    },

    {
        id: 5,
        img: Theme5,
        color: 'hsl(43, 74%, 49%)',
    },

    {
        id: 6,
        img: Theme6,
        color: 'hsl(339, 81%, 66%)',
    },

    {
        id: 7,
        img: Theme7,
        color: 'hsl(80, 61%, 50%)',
    },

    {
        id: 8,
        img: Theme8,
        color: 'hsl(19, 96%, 52%)',
    },

    {
        id: 9,
        img: Theme9,
        color: 'hsl(88, 65%, 43%)',
    },

    {
        id: 10,
        img: Theme10,
        color: 'hsl(42, 100%, 50%)',
    },
];
