import { User, UserProfile, Career, Job, Application, Assessment, Skill, NotificationItem, AuditLog } from '../types';

export const mockCurrentUser: User = {
  id: 1,
  email: 'bhumika@student.edu',
  role: 'USER',
  status: 'APPROVED',
  is_active: true,
  full_name: 'Bhumika Nalla',
  profile: {
    id: 101,
    full_name: 'Bhumika Nalla',
    phone: '+91 98765 43210',
    college: 'Institute of Technology & Engineering',
    degree: 'B.Tech',
    branch: 'Computer Science & Engineering',
    graduation_year: 2026,
    cgpa: 8.9,
    bio: 'Passionate student software engineer focusing on React, TypeScript, and modern Cloud Architectures. Eager to solve real-world problems.',
    linkedin_url: 'https://linkedin.com/in/bhumikanalla',
    github_url: 'https://github.com/bhumikanalla',
    resume_url: 'https://example.com/resumes/bhumika_resume.pdf',
    target_career_id: 1,
    target_career_name: 'Software Engineer',
    readiness_score: 86,
    completion_percentage: 92
  }
};

export const mockHRUser: User = {
  id: 2,
  email: 'hr@techcorp.com',
  role: 'HR',
  status: 'APPROVED',
  is_active: true,
  full_name: 'Sarah Jenkins',
  hr_profile: {
    full_name: 'Sarah Jenkins',
    company_name: 'TechCorp Innovations',
    company_website: 'https://techcorp.example.com',
    designation: 'Senior Talent Acquisition Lead',
    company_size: '500-1000 employees',
    location: 'Bangalore / Remote'
  }
};

export const mockAdminUser: User = {
  id: 3,
  email: 'admin@careerpath.com',
  role: 'ADMIN',
  status: 'APPROVED',
  is_active: true,
  full_name: 'Alex Rivera (System Administrator)'
};

export const mockUserSkills: Skill[] = [
  { id: 1, name: 'Java', category: 'Backend', proficiency_level: 'Advanced', user_level: '90%', required_level: '90%' },
  { id: 2, name: 'Python', category: 'Backend', proficiency_level: 'Advanced', user_level: '85%', required_level: '80%' },
  { id: 3, name: 'React', category: 'Frontend', proficiency_level: 'Intermediate', user_level: '75%', required_level: '85%' },
  { id: 4, name: 'TypeScript', category: 'Frontend', proficiency_level: 'Intermediate', user_level: '70%', required_level: '80%' },
  { id: 5, name: 'SQL & PostgreSQL', category: 'Database', proficiency_level: 'Advanced', user_level: '88%', required_level: '85%' },
  { id: 6, name: 'Docker & Containers', category: 'DevOps', proficiency_level: 'Beginner', user_level: '45%', required_level: '70%' },
  { id: 7, name: 'AWS Cloud Fundamentals', category: 'DevOps', proficiency_level: 'Beginner', user_level: '35%', required_level: '65%' },
  { id: 8, name: 'Data Structures & Algorithms', category: 'Core CS', proficiency_level: 'Advanced', user_level: '92%', required_level: '90%' }
];

export const mockCareers: Career[] = [
  {
    id: 1,
    title: 'Software Engineer',
    category: 'Engineering',
    description: 'Design, build, test, and maintain robust software systems and cloud-scale services.',
    salary_range: '₹8 - 18 LPA',
    outlook: 'High Demand (+24% growth)',
    match_percentage: 94,
    required_skills: ['Java', 'Python', 'React', 'SQL', 'Data Structures & Algorithms', 'Docker']
  },
  {
    id: 2,
    title: 'Full Stack Web Developer',
    category: 'Engineering',
    description: 'Build complete web applications from interactive modern UI to high-performance APIs and databases.',
    salary_range: '₹7 - 16 LPA',
    outlook: 'Very High Growth',
    match_percentage: 89,
    required_skills: ['React', 'TypeScript', 'Node.js', 'SQL', 'CSS/Tailwind']
  },
  {
    id: 3,
    title: 'Backend Systems Engineer',
    category: 'Engineering',
    description: 'Architect scalable microservices, optimize database queries, and ensure backend system resilience.',
    salary_range: '₹9 - 20 LPA',
    outlook: 'Steady High Demand',
    match_percentage: 87,
    required_skills: ['Java', 'Python', 'SQL', 'Docker', 'Distributed Systems']
  },
  {
    id: 4,
    title: 'AI / Machine Learning Engineer',
    category: 'Data Science',
    description: 'Train machine learning models, implement NLP pipelines, and integrate AI capabilities into production applications.',
    salary_range: '₹10 - 24 LPA',
    outlook: 'Explosive Growth (+38%)',
    match_percentage: 78,
    required_skills: ['Python', 'TensorFlow/PyTorch', 'Data Structures', 'SQL', 'Mathematics']
  },
  {
    id: 5,
    title: 'Cloud & DevOps Engineer',
    category: 'Infrastructure',
    description: 'Automate CI/CD pipelines, manage Kubernetes clusters, and optimize cloud infrastructure security and cost.',
    salary_range: '₹8 - 18 LPA',
    outlook: 'Rapid Growth',
    match_percentage: 64,
    required_skills: ['Docker', 'Kubernetes', 'AWS', 'Linux', 'Python']
  },
  {
    id: 6,
    title: 'UI/UX Product Designer',
    category: 'Design',
    description: 'Create intuitive user interfaces, design wireframes, perform user research, and build design systems.',
    salary_range: '₹6 - 15 LPA',
    outlook: 'High Demand',
    match_percentage: 60,
    required_skills: ['Figma', 'User Research', 'Prototyping', 'CSS/Tailwind']
  }
];

export const mockJobs: Job[] = [
  {
    id: 101,
    title: 'Associate Software Engineer',
    company: 'TechCorp Innovations',
    location: 'Bangalore / Remote',
    employment_type: 'Full-Time',
    experience_required: '0-2 Years',
    qualification: 'B.Tech / M.Tech in CS/IT',
    salary_range: '₹9 - 12 LPA',
    description: 'Looking for enthusiastic engineers to join our core SaaS platform development team. Work with React, TypeScript, and Java microservices.',
    skills: [
      { id: 1, name: 'Java', category: 'Backend' },
      { id: 3, name: 'React', category: 'Frontend' },
      { id: 5, name: 'SQL', category: 'Database' }
    ],
    is_active: true,
    created_at: '2026-08-10'
  },
  {
    id: 102,
    title: 'Frontend React Developer',
    company: 'Nexus Digital',
    location: 'Hyderabad / Hybrid',
    employment_type: 'Full-Time',
    experience_required: '1-3 Years',
    qualification: 'Bachelor degree in Engineering or relevant',
    salary_range: '₹8 - 11 LPA',
    description: 'Join our dynamic web product team to create responsive, high-performance web applications using modern React ecosystems.',
    skills: [
      { id: 3, name: 'React', category: 'Frontend' },
      { id: 4, name: 'TypeScript', category: 'Frontend' }
    ],
    is_active: true,
    created_at: '2026-08-12'
  },
  {
    id: 103,
    title: 'Junior Backend Engineer',
    company: 'CloudPulse Labs',
    location: 'Pune / Remote',
    employment_type: 'Full-Time',
    experience_required: '0-1 Years',
    qualification: 'B.E / B.Tech',
    salary_range: '₹7.5 - 10 LPA',
    description: 'Build fast REST APIs, optimize database schema design, and deploy microservices on AWS cloud.',
    skills: [
      { id: 1, name: 'Java', category: 'Backend' },
      { id: 2, name: 'Python', category: 'Backend' },
      { id: 6, name: 'Docker', category: 'DevOps' }
    ],
    is_active: true,
    created_at: '2026-08-08'
  },
  {
    id: 104,
    title: 'Software Development Intern (Graduate 2026)',
    company: 'Acme Systems',
    location: 'Remote',
    employment_type: 'Internship (6 Months)',
    experience_required: 'Fresher',
    qualification: 'Currently pursuing B.Tech in CSE / IT',
    salary_range: '₹35,000 / month stipend',
    description: 'Paid internship for final year students with direct conversion opportunity to full-time Associate Engineer role.',
    skills: [
      { id: 8, name: 'Data Structures & Algorithms', category: 'Core CS' },
      { id: 1, name: 'Java', category: 'Backend' }
    ],
    is_active: true,
    created_at: '2026-08-13'
  }
];

export const mockApplications: Application[] = [
  {
    id: 501,
    job_id: 101,
    job_title: 'Associate Software Engineer',
    company: 'TechCorp Innovations',
    location: 'Bangalore / Remote',
    salary_range: '₹9 - 12 LPA',
    user_id: 1,
    candidate_name: 'Bhumika Nalla',
    candidate_profile: mockCurrentUser.profile,
    status: 'Interview',
    match_score: 92,
    cover_note: 'Strong background in React and Java microservices.',
    applied_at: '2026-08-11',
    updated_at: '2026-08-13'
  },
  {
    id: 502,
    job_id: 102,
    job_title: 'Frontend React Developer',
    company: 'Nexus Digital',
    location: 'Hyderabad / Hybrid',
    salary_range: '₹8 - 11 LPA',
    user_id: 1,
    candidate_name: 'Bhumika Nalla',
    candidate_profile: mockCurrentUser.profile,
    status: 'Shortlisted',
    match_score: 88,
    applied_at: '2026-08-12',
    updated_at: '2026-08-13'
  },
  {
    id: 503,
    job_id: 104,
    job_title: 'Software Development Intern (Graduate 2026)',
    company: 'Acme Systems',
    location: 'Remote',
    salary_range: '₹35,000 / month',
    user_id: 1,
    candidate_name: 'Bhumika Nalla',
    candidate_profile: mockCurrentUser.profile,
    status: 'Applied',
    match_score: 95,
    applied_at: '2026-08-14',
    updated_at: '2026-08-14'
  }
];

export const mockAssessments: Assessment[] = [
  {
    id: 1,
    title: 'Core Java & Data Structures Assessment',
    category: 'Technical',
    duration_minutes: 25,
    target_career_id: 1,
    target_career_title: 'Software Engineer',
    passing_score: 75,
    question_count: 5,
    questions: [
      {
        id: 1,
        question_text: 'Which data structure offers average O(1) time complexity for lookup operations?',
        option_a: 'Binary Search Tree',
        option_b: 'HashMap / Hash Table',
        option_c: 'LinkedList',
        option_d: 'Min Heap'
      },
      {
        id: 2,
        question_text: 'In Java, which keyword prevents a class from being subclassed?',
        option_a: 'static',
        option_b: 'abstract',
        option_c: 'final',
        option_d: 'protected'
      },
      {
        id: 3,
        question_text: 'What is the worst-case time complexity of QuickSort?',
        option_a: 'O(n log n)',
        option_b: 'O(n)',
        option_c: 'O(n²)',
        option_d: 'O(log n)'
      },
      {
        id: 4,
        question_text: 'Which principle states that objects of a superclass should be replaceable with objects of its subclasses without breaking the application?',
        option_a: 'Single Responsibility',
        option_b: 'Liskov Substitution Principle',
        option_c: 'Interface Segregation',
        option_d: 'Dependency Inversion'
      },
      {
        id: 5,
        question_text: 'Which mechanism is used by Garbage Collector in JVM to identify unreachable objects?',
        option_a: 'Reference Counting alone',
        option_b: 'Mark and Sweep / Tracing',
        option_c: 'Manual free() calls',
        option_d: 'Stack frame pop'
      }
    ]
  },
  {
    id: 2,
    title: 'React & Frontend Architecture Readiness Test',
    category: 'Technical',
    duration_minutes: 20,
    target_career_id: 2,
    target_career_title: 'Full Stack Web Developer',
    passing_score: 70,
    question_count: 5,
    questions: [
      {
        id: 1,
        question_text: 'In React 19 / 18, what hook is recommended for side-effects like fetching data when state changes?',
        option_a: 'useMemo',
        option_b: 'useEffect',
        option_c: 'useCallback',
        option_d: 'useLayoutEffect'
      },
      {
        id: 2,
        question_text: 'What is the primary benefit of virtual DOM in modern frameworks?',
        option_a: 'Bypasses browser JavaScript execution',
        option_b: 'Minimizes costly real DOM reflows and repaints by batching updates',
        option_c: 'Directly executes CSS shaders',
        option_d: 'Replaces HTML elements with canvas objects'
      },
      {
        id: 3,
        question_text: 'Which hook memoizes a callback function between re-renders?',
        option_a: 'useState',
        option_b: 'useCallback',
        option_c: 'useRef',
        option_d: 'useContext'
      },
      {
        id: 4,
        question_text: 'How do you pass data deeply down component trees without manually passing props at every level?',
        option_a: 'Global Window Object',
        option_b: 'React Context API',
        option_c: 'HTML Data Attributes',
        option_d: 'Local Storage events'
      },
      {
        id: 5,
        question_text: 'What is the function of key prop in dynamic lists in React?',
        option_a: 'Provides unique CSS styling',
        option_b: 'Helps React identify which items have changed, added, or removed for efficient reconciliation',
        option_c: 'Sets tab index for accessibility',
        option_d: 'Stores item index in database'
      }
    ]
  },
  {
    id: 3,
    title: 'SQL & Database Optimization Challenge',
    category: 'Database',
    duration_minutes: 15,
    target_career_id: 3,
    target_career_title: 'Backend Systems Engineer',
    passing_score: 80,
    question_count: 5,
    questions: [
      {
        id: 1,
        question_text: 'Which SQL clause is used to filter aggregated results after a GROUP BY?',
        option_a: 'WHERE',
        option_b: 'HAVING',
        option_c: 'ORDER BY',
        option_d: 'LIMIT'
      },
      {
        id: 2,
        question_text: 'What type of index is most effective for range queries on numerical columns?',
        option_a: 'B-Tree Index',
        option_b: 'Hash Index',
        option_c: 'Full-Text Index',
        option_d: 'Bitmap Index'
      },
      {
        id: 3,
        question_text: 'What does ACID stand for in transaction processing?',
        option_a: 'Array, Class, Instance, Data',
        option_b: 'Atomicity, Consistency, Isolation, Durability',
        option_c: 'Access, Control, Index, Distribution',
        option_d: 'Authentication, Cipher, Integrity, Defense'
      },
      {
        id: 4,
        question_text: 'Which JOIN returns all records from the left table and matched records from the right table?',
        option_a: 'INNER JOIN',
        option_b: 'LEFT JOIN',
        option_c: 'RIGHT JOIN',
        option_d: 'FULL OUTER JOIN'
      },
      {
        id: 5,
        question_text: 'How can you analyze the execution plan of a SQL query in PostgreSQL or MySQL?',
        option_a: 'RUN QUERY',
        option_b: 'EXPLAIN / EXPLAIN ANALYZE',
        option_c: 'SHOW DETAILS',
        option_d: 'DEBUG SQL'
      }
    ]
  }
];

export const mockNotifications: NotificationItem[] = [
  {
    id: 1,
    title: 'Interview Scheduled',
    message: 'TechCorp Innovations scheduled an interview for Associate Software Engineer on Aug 18 at 2:00 PM IST.',
    type: 'success',
    is_read: false,
    created_at: '2 hours ago'
  },
  {
    id: 2,
    title: 'Assessment Score Updated',
    message: 'You scored 86% in Core Java & Data Structures Assessment! Your readiness index increased by +4%.',
    type: 'info',
    is_read: false,
    created_at: '1 day ago'
  },
  {
    id: 3,
    title: 'New Matched Job Posted',
    message: 'Acme Systems posted a new Software Engineer Intern position matching 95% of your skill profile.',
    type: 'warning',
    is_read: true,
    created_at: '2 days ago'
  }
];

export const mockAuditLogs: AuditLog[] = [
  {
    id: 9001,
    action: 'USER_LOGIN',
    target_entity: 'User Session',
    details: 'User authenticated successfully via Web Client.',
    timestamp: '2026-08-14 07:45:12',
    user_email: 'bhumika@student.edu'
  },
  {
    id: 9002,
    action: 'HR_VERIFICATION_APPROVED',
    target_entity: 'HR Account: Sarah Jenkins',
    details: 'Admin verified company credentials for TechCorp Innovations.',
    timestamp: '2026-08-13 14:20:00',
    user_email: 'admin@careerpath.com'
  },
  {
    id: 9003,
    action: 'JOB_POSTED',
    target_entity: 'Job #104: SDET Intern',
    details: 'New job posting created by HR Recruiter.',
    timestamp: '2026-08-13 11:10:05',
    user_email: 'hr@techcorp.com'
  },
  {
    id: 9004,
    action: 'ASSESSMENT_COMPLETED',
    target_entity: 'Assessment #1',
    details: 'Student completed Java test with 86% score.',
    timestamp: '2026-08-12 16:30:45',
    user_email: 'bhumika@student.edu'
  }
];

export const mockHRApplicantsList = [
  {
    id: 1,
    name: 'Bhumika Nalla',
    email: 'bhumika@student.edu',
    target_role: 'Software Engineer',
    match_score: 94,
    readiness: 86,
    college: 'Institute of Technology & Engineering',
    degree: 'B.Tech CSE (2026)',
    top_skills: ['Java', 'Python', 'React', 'SQL'],
    applied_job: 'Associate Software Engineer',
    status: 'Interview',
    resume_url: '#'
  },
  {
    id: 2,
    name: 'Rohan Verma',
    email: 'rohan.v@gmail.com',
    target_role: 'Full Stack Web Developer',
    match_score: 88,
    readiness: 81,
    college: 'National Tech University',
    degree: 'B.Tech IT (2025)',
    top_skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    applied_job: 'Frontend React Developer',
    status: 'Shortlisted',
    resume_url: '#'
  },
  {
    id: 3,
    name: 'Ananya Roy',
    email: 'ananya.roy@outlook.com',
    target_role: 'Backend Systems Engineer',
    match_score: 82,
    readiness: 76,
    college: 'State Technical College',
    degree: 'M.Tech Computer Science',
    top_skills: ['Java', 'Spring Boot', 'Docker', 'AWS'],
    applied_job: 'Junior Backend Engineer',
    status: 'Applied',
    resume_url: '#'
  },
  {
    id: 4,
    name: 'Karthik Raja',
    email: 'karthik.raja@dev.in',
    target_role: 'Cloud & DevOps Engineer',
    match_score: 79,
    readiness: 72,
    college: 'Apex Academy of Technology',
    degree: 'B.Tech ECE (2025)',
    top_skills: ['Docker', 'Kubernetes', 'Linux', 'Python'],
    applied_job: 'Junior Backend Engineer',
    status: 'Applied',
    resume_url: '#'
  }
];

export const mockHRPendingApprovals = [
  {
    id: 201,
    full_name: 'Vikram Mehta',
    email: 'vikram@innovatesolutions.com',
    company_name: 'Innovate Solutions Inc.',
    company_website: 'https://innovatesolutions.com',
    designation: 'Talent Acquisition Manager',
    applied_date: '2026-08-13',
    status: 'PENDING'
  },
  {
    id: 202,
    full_name: 'Priya Sharma',
    email: 'priya@techfusion.io',
    company_name: 'TechFusion Labs',
    company_website: 'https://techfusion.io',
    designation: 'Lead Technical Recruiter',
    applied_date: '2026-08-14',
    status: 'PENDING'
  }
];
