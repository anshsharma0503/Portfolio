import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Clock3, Images, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects, projectPath } from '../data/projects';
import { profile } from '../data/profile';
import { ExternalProjectLinks, Label } from '../components/Layout';
import { Gallery } from '../components/ProjectMedia';

export default function CaseStudy({ project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return <article className="case-page" data-project={project.id}>
    <section className="case-hero section">
      <a className="back-link" href="/#projects"><ArrowLeft size={16}/>Back to projects</a>
      <div className="case-lead">
        <div className="case-intro">
          <Label>Project {project.number} / Case study</Label>
          <div className="case-heading"><h1>{project.name}</h1><h2>{project.subtitle}</h2></div>
          <p className="case-summary">{project.summary}</p>
          <div className="case-metadata"><span>{project.category}</span><span>{project.timeline}</span><span className="deployment">Deployed</span></div>
          <div className="case-actions"><a className="btn primary" href="#screenshots"><Images size={16}/>View gallery</a><ExternalProjectLinks project={project}/></div>
        </div>
        <Gallery project={project} placement="hero"/>
      </div>
    </section>
    <div className="case-content section"><aside><span className="kicker">In this case study</span><nav aria-label="Case study sections">
      {[['overview','Overview'],['architecture','Architecture'],['implementation','Implementation'],['results','Results & benchmarks'],['screenshots','Screenshots']].map(([id,label]) =>
        <a key={id} href={'#'+id}>{label}<ChevronRight size={13}/></a>)}</nav></aside>
    <div className="case-body">
      <section id="overview"><Label>Overview</Label><h2>The problem</h2><p>{project.problem}</p><h3>The solution</h3><p>{project.solution}</p><h3>Technology stack</h3><ul className="tags">{project.stack.map(t=><li key={t}>{t}</li>)}</ul></section>
      <section id="architecture"><Label>Architecture</Label><h2>How it fits together.</h2>
        <figure className="architecture"><figcaption>Conceptual application workflow</figcaption><ol>{project.flow.map(([name,desc],i) =>
          <li key={name}><div><strong>{name}</strong><span>{desc}</span></div>{i<project.flow.length-1 && <ArrowRight size={16}/>}</li>)}</ol></figure><p>{project.flowNote}</p>
        {project.id === 'conflictfree' && <figure className="architecture"><figcaption>Real-time synchronization</figcaption><ol>{['Booking change','Socket.IO update','Connected calendars'].map((s,i)=><li key={s}><div><strong>{s}</strong></div>{i<2 && <ArrowRight size={16}/>}</li>)}</ol></figure>}
      </section>
      <section id="implementation"><Label>Implementation</Label><h2>Engineering decisions.</h2>{project.sections.map(([name,body])=><div className="decision" key={name}><h3>{name}</h3><p>{body}</p></div>)}</section>
      <section id="results"><Label>Results</Label><h2>Metrics and local benchmarks.</h2>
        <div className="case-metrics">{project.metrics.map(([n,label])=><div key={label}><strong>{n}</strong><span>{label}</span></div>)}</div>
        <div className="benchmark-box"><Clock3 size={20}/><strong>{project.benchmark.value}</strong><h3>{project.benchmark.label}</h3><p>{project.benchmark.context}</p></div>
      </section>
      <div className="case-sources"><h3>Explore the project</h3><ExternalProjectLinks project={project}/></div>
    </div></div>
    <section id="screenshots" className="case-gallery section"><Label>Application screenshots</Label>
      <div className="gallery-heading"><h2>Inside {project.name}.</h2><span>{project.screenshots.length} screenshots</span></div>
      <Gallery project={project}/>
    </section>
    <div className="case-ending section"><div><span className="kicker">Next project</span><Link to={projectPath(next)}>{next.name}<ArrowUpRight/></Link></div><a className="btn secondary" href={'mailto:'+profile.email}><Mail size={16}/>Get in touch</a></div>
  </article>;
}
