import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Award, Binary, Check, ChevronDown, GraduationCap, Hand, Layers3, MapPin, Medal, Network, Server, Sparkles, Trophy } from 'lucide-react';
import { profile, skillGroups } from '../data/profile';
import { projects, projectPath } from '../data/projects';
import { BrandIcon } from '../components/Icons';
import { Contact, CVLink, ExternalProjectLinks, Label } from '../components/Layout';
import { Gallery } from '../components/ProjectMedia';

const stack = ['React', 'Node.js', 'Express', 'MongoDB', 'Redis', 'JavaScript', 'C++', 'GitHub'];
const expertise = [
  [Layers3, 'Full-stack development', 'Building responsive applications with React, Express and MongoDB, from the first interaction through the REST API.', 'React · JavaScript · Tailwind CSS'],
  [Server, 'Backend engineering', 'Designing services, database schemas and authentication for applications that need to stay in sync.', 'Node.js · MongoDB · Redis · Socket.IO'],
  [Network, 'Algorithmic problem solving', 'Applying data structures to scheduling, search, ranking and resource allocation.', 'C++ · Segment trees · Heaps · Tries'],
  [Sparkles, 'AI and automation', 'Connecting AI interpretation, validation and background processing to practical application workflows.', 'Gemini API · BullMQ · Puppeteer'],
];
function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-center">
      <div className="portrait-cluster">
        <div className="portrait"><img src="/images/ansh-160.webp" srcSet="/images/ansh-160.webp 160w, /images/ansh-320.webp 320w, /images/ansh-400.webp 400w" sizes="(max-width: 600px) 96px, 118px" width="118" height="118" alt="Ansh Sharma on campus" fetchPriority="high" /></div>
        <span className="hello"><Hand size={14} strokeWidth={1.6} /> Hey, I'm Ansh!</span>
      </div>
      <h1 id="hero-title"><span>Building reliable software.</span>{' '}<span>Solving complex problems.</span></h1>
      <p>I'm Ansh Sharma, a final-year Computer Science undergraduate and full-stack developer focused on building reliable applications, solving algorithmic problems and creating meaningful software experiences.</p>
      <div className="actions"><a className="btn primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><CVLink /></div>
    </div>
    <div className="hero-bottom"><span className="location"><MapPin size={14} />Ghaziabad, India</span><a className="scroll-link" href="#about" aria-label="Scroll to about Ansh"><ArrowDown size={15}/></a><span className="availability"><i />{profile.availability}</span></div>
  </section>;
}

function TechnologyStrip() {
  return <section className="tech-strip" aria-label="Technology stack">{stack.map(name =>
    <div key={name}><BrandIcon name={name} size={24} /><span>{name}</span></div>)}</section>;
}

function About() {
  return <section id="about" className="about section">
    <div><Label>01 / About me</Label><h2>Turning ideas into practical, well-engineered applications.</h2><div className="about-meta"><MapPin size={15}/>Based in Ghaziabad, India</div></div>
    <div className="about-copy"><p>I'm a final-year B.Tech Computer Science and Engineering student at Ajay Kumar Garg Engineering College, Ghaziabad, and a full-stack developer who enjoys building applications from the ground up.</p>
    <p>My work focuses on combining clean user experiences with reliable backend systems, efficient algorithms and thoughtful engineering decisions.</p>
    <p>I have built three deployed projects involving intelligent scheduling, AI-powered interview preparation and server-rendered content management.</p>
    <details><summary>More about me <ChevronDown size={16}/></summary><div>
      <p>I work primarily with JavaScript, React.js, Node.js, Express.js, MongoDB and C++. My technical interests include REST API design, authentication, databases, real-time communication and algorithm-driven applications.</p>
      <p>Alongside development, I have solved more than 550 data structures and algorithms problems in C++ and actively participated in competitive programming.</p>
      <p>I'm currently seeking entry-level software engineering opportunities where I can contribute, learn from experienced engineers and grow into a stronger software developer.</p>
    </div></details><div className="about-tags"><span>B.Tech CSE · 2027</span><span>Open to opportunities</span></div></div>
  </section>;
}

function Expertise() {
  return <section className="expertise section">
    <div className="divider-label"><span>Expertise</span></div>
    <h2>Building software with purpose, precision and curiosity.</h2>
    <div className="expertise-grid">{expertise.map(([Icon, name, description, tools]) =>
      <article key={name}><Icon size={26} strokeWidth={1.5}/><h3>{name}</h3><p>{description}</p><small>{tools}</small></article>)}</div>
  </section>;
}

function ProjectCard({ project, featured }) {
  return <article className={'project-card' + (featured ? ' flagship' : '')} data-project={project.id}>
    <div className="card-cover"><Gallery project={project} placement="card" /></div>
    <div className="project-info">
      <div className="project-index"><span>Project {project.number}</span><span>{project.timeline}</span></div>
      <h3><Link to={projectPath(project)}>{project.name}</Link></h3>
      <div className="category">{project.category}</div><p>{project.summary}</p>
      <ul className="tags" aria-label="Core technologies">{project.tags.map(t => <li key={t}>{t}</li>)}</ul>
      <div className="card-metrics">{project.metrics.slice(0,2).map(([n,label]) => <span key={label}><b>{n}</b> {label}</span>)}</div>
      <ul className="feature-list">{project.features.map(f => <li key={f}><Check size={13} />{f}</li>)}</ul>
      <div className="card-links"><Link className="btn primary" to={projectPath(project)}>View case study <ArrowUpRight size={15}/></Link><ExternalProjectLinks project={project} /></div>
    </div>
  </article>;
}

function Work() {
  return <section id="projects" className="work section"><Label>02 / Selected work</Label>
    <div className="section-intro"><h2>Projects built around real problems.</h2><p>A selection of full-stack applications demonstrating my approach to software engineering, algorithmic problem solving and practical product development.</p></div>
    <div className="project-list">{projects.map((project,i) => <ProjectCard key={project.id} project={project} featured={i === 0}/>)}</div>
  </section>;
}

function Numbers() {
  const cf = projects[0];
  const metrics = [[profile.stats.problems, 'DSA problems solved in C++'], [profile.stats.projects, 'Deployed full-stack projects'], [cf.metrics[1][0], 'Automated tests in ConflictFree'], [cf.metrics[0][0], 'REST APIs in ConflictFree']];
  return <section className="numbers section"><Label>03 / Engineering in numbers</Label><h2>Engineering by the numbers.</h2>
    <div className="numbers-grid">{metrics.map(([n,label]) => <div key={label}><strong>{n}</strong><span>{label}</span></div>)}
    <div className="benchmark-stat"><strong>{cf.benchmark.value}</strong><span>Common availability for <b>500 participants</b><br/>Local benchmark</span></div></div>
  </section>;
}

function Achievements() {
  const stats = profile.stats;
  const items = [
    [Binary, stats.problems + ' DSA problems solved', 'Solved in C++ across multiple coding platforms.', 'leetcode', 'View LeetCode profile'],
    [Trophy, '13th rank at ACPC', 'Placed 13th among 400+ teams in the ACPC team competition.'],
    [Medal, '5th in a college coding contest', 'Secured fifth position in a college-level competitive programming contest.'],
    [Award, '2-Star CodeChef', 'Reached a peak CodeChef rating of ' + stats.codechefPeak + '.', 'codechef', 'View CodeChef profile'],
  ];
  return <section className="achievements section"><div><Label>04 / Problem solving</Label><h2>Curiosity, consistency and competitive problem solving.</h2></div>
    <div className="achievements-list">{items.map(([Icon, title, description, social, action]) =>
    <article key={title}><span className="achievement-icon"><Icon size={21} strokeWidth={1.6}/></span><div><h3>{title}</h3><p>{description}</p>{social && <a className="inline-link" href={profile.links[social]} target="_blank" rel="noreferrer"><BrandIcon name={social} size={15}/>{action}<ArrowUpRight size={14}/></a>}</div></article>)}</div>
  </section>;
}

function Skills() {
  return <section className="skills section"><Label>05 / Technologies</Label><h2>The tools and technologies behind my work.</h2>
    <div className="skills-grid">{skillGroups.map(([name, skills]) => <div key={name}><h3>{name}</h3><ul className="tags">{skills.map(s => <li key={s}>{s}</li>)}</ul></div>)}</div>
  </section>;
}

function Education() {
  const ed = profile.education;
  return <section className="education section"><div><Label>06 / Education</Label><h2>Learning the fundamentals. Building beyond them.</h2></div>
    <article><GraduationCap size={30} strokeWidth={1.5}/><span className="edu-year">Expected {ed.graduationYear}</span>
    <h3>{ed.college}</h3><p>{ed.degree}</p><div className="edu-location"><MapPin size={15}/>{ed.location} · {ed.status}</div>
    <div className="edu-subjects"><strong>Relevant coursework</strong><p>{skillGroups[7][1].join(' · ')}</p></div></article>
  </section>;
}

export default function Home() {
  return <><Hero/><TechnologyStrip/><About/><Expertise/><Work/><Numbers/><Achievements/><Skills/><Education/><Contact/></>;
}
