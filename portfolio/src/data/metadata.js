import { profile } from './profile.js';
import { projects, projectPath } from './projects.js';

export const homeTitle = 'Ansh Sharma | Software Engineer & Full-Stack Developer';
export const homeDescription = 'Ansh Sharma is a final-year Computer Science undergraduate and full-stack developer building algorithm-driven applications using React, Node.js, MongoDB, Redis and C++.';

export function metadata(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const project = projects.find(p => projectPath(p) === path);
  const exists = path === '/' || Boolean(project);
  const origin = profile.links.portfolio ? new URL(profile.links.portfolio).origin : null;
  return {
    title: project ? project.name + ' | Engineering Case Study · Ansh Sharma' : exists ? homeTitle : 'Page not found | Ansh Sharma',
    description: project?.summary || homeDescription,
    canonical: exists && origin ? origin + path : null,
    image: (origin || '') + '/images/social-preview.jpg',
    type: project ? 'article' : 'website',
    index: exists,
  };
}

export const person = {
  '@context': 'https://schema.org', '@type': 'Person', name: profile.name,
  jobTitle: 'Full-Stack Developer', email: 'mailto:' + profile.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Ghaziabad', addressRegion: 'Uttar Pradesh', addressCountry: 'IN' },
  affiliation: { '@type': 'CollegeOrUniversity', name: profile.education.college },
  sameAs: ['github','linkedin','leetcode','codechef'].map(key => profile.links[key]),
  ...(profile.links.portfolio ? { url: profile.links.portfolio } : {}),
};
