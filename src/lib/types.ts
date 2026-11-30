export type Diagram = 'intrusion' | 'learning' | 'assistant' | 'deploy' | '';
export interface Project {
  id: string; title: string; category: string; year: string; summary: string; role: string;
  tools: string[]; image: string; imageAlt: string; visual: Diagram;
  problem: string; approach: string; outcome: string; lessons: string; link: string; linkLabel: string;
}
export interface TimelineEntry { period: string; title: string; place: string; details: string }
export interface Content {
  identity: { name: string; shortName: string; initials: string; role: string; location: string; availability: string; email: string; resumeFile: string; photo: string };
  hero: { headline: string[]; summary: string; primaryButton: string; secondaryButton: string };
  dossier: { statement: string; story: string; facts: { label: string; value: string }[] };
  capabilities: { title: string; description: string; tools: string[] }[];
  projects: Project[];
  about: { heading: string; paragraphs: string[]; ethics: string };
  experience: TimelineEntry[];
  education: TimelineEntry[];
  activities: TimelineEntry[];
  strengths: string[];
  certifications: { name: string; issuer: string; status: string; verifyUrl: string }[];
  writeups: { title: string; type: string; date: string; summary: string; url: string }[];
  contact: { heading: string; intro: string; formEndpoint: string; pgpFingerprint: string; socials: { label: string; url: string }[]; faq: { question: string; answer: string }[] };
  settings: { bootSequence: boolean };
}
