const showPhone = false;

export const profile = {
  name: 'Ansh Sharma',
  initials: 'AS',
  title: 'Software Engineer | Full-Stack Developer',
  email: 'sharmaji.ansh05032005@gmail.com',
  location: 'Ghaziabad, Uttar Pradesh, India',
  showPhone,
  phone: showPhone ? '+91-8235622547' : null,
  availability: 'Available for opportunities',
  education: {
    college: 'Ajay Kumar Garg Engineering College',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    location: 'Ghaziabad, India', graduationYear: 2027, status: 'Final year',
  },
  links: {
    github: 'https://github.com/anshsharma0503',
    linkedin: 'https://www.linkedin.com/in/anshsharma0503/',
    leetcode: 'https://leetcode.com/u/sharmajiansh/',
    codechef: 'https://www.codechef.com/users/sharmajiansh',
    resume: '/resume.pdf',
    portfolio: null,
  },
  stats: { problems: '550+', projects: 3, acpcRank: 13, acpcTeams: '400+', collegeRank: 5, codechefStars: 2, codechefPeak: '1400+' },
};

export const skillGroups = [
  ['Programming languages', ['JavaScript (ES6+)', 'C++', 'SQL']],
  ['Frontend development', ['React.js', 'React Hooks', 'Context API', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design']],
  ['Backend development', ['Node.js', 'Express.js', 'RESTful APIs', 'MVC Architecture', 'WebSockets', 'Socket.IO']],
  ['Databases', ['MongoDB', 'Mongoose', 'MySQL', 'Redis']],
  ['Authentication & security', ['JWT', 'Google OAuth 2.0', 'bcrypt', 'HTTP-only cookies']],
  ['Tools & deployment', ['Git', 'GitHub', 'Postman', 'Axios', 'Fetch API', 'Docker', 'Vercel', 'Render', 'Puppeteer', 'BullMQ', 'Gemini API']],
  ['Project technologies', ['EJS', 'Multer', 'pdf-parse', 'Cloudinary', 'Playwright']],
  ['Core computer science', ['Data Structures and Algorithms', 'Object-Oriented Programming', 'Database Management Systems', 'Operating Systems']],
  ['Applied algorithms', ['Segment Trees', 'MinHeap', 'Trie', 'Graph Coloring']],
];
