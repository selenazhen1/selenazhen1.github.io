/**
 * Experience timeline and skills for the home page — condensed from the published resume.
 * Keep these in sync when the resume changes.
 */

export interface TimelineEntry {
  organization: string;
  role: string;
  dates: string;
  location: string;
  /** One line. The resume PDF carries the detail. */
  summary: string;
  kind: 'education' | 'experience';
}

export const TIMELINE: TimelineEntry[] = [
  {
    organization: 'ASME at UCLA',
    role: 'Weapon & Chassis Designer, Doomscroll Combat Robot',
    dates: 'Oct 2026 – Present',
    location: 'Los Angeles, CA',
    summary:
      'Designing a 3 lb vertical spinner with a team of four. Redesigned the weapon in SolidWorks and checked it with static FEA.',
    kind: 'experience',
  },
  {
    organization: 'BYD North America',
    role: 'Engineering Intern, Energy Storage',
    dates: 'Jun – Aug 2026',
    location: 'Pasadena, CA',
    summary:
      'Researched solid-state transformer architecture for data-center power and supported battery-storage field operations.',
    kind: 'experience',
  },
  {
    organization: 'Bruin Formula Racing',
    role: 'Responsible Engineer, Rear Wing Aerodynamics (since Jun 2026)',
    dates: 'Sep 2025 – Present',
    location: 'Los Angeles, CA',
    summary:
      'Owns the rear wing — concept studies in SolidWorks and STAR‑CCM+, through to carbon-fiber manufacturing.',
    kind: 'experience',
  },
  {
    organization: 'Longo Toyota',
    role: 'Automotive Service Intern',
    dates: 'Jul – Aug 2024',
    location: 'El Monte, CA',
    summary:
      'Refinished vehicle components in the shop and presented service-workflow recommendations to leadership.',
    kind: 'experience',
  },
  {
    organization: 'University of California, Los Angeles',
    role: 'B.S. Mechanical Engineering',
    dates: 'Expected Jun 2029',
    location: 'Los Angeles, CA',
    summary: 'Mechanical engineering with a focus on aerodynamics and vehicle design.',
    kind: 'education',
  },
];

export interface SkillGroup {
  label: string;
  items: string[];
}

export const SKILLS: SkillGroup[] = [
  {
    label: 'Mechanical Design & Prototyping',
    items: [
      'SolidWorks',
      'Design for 3D printing',
      'Bearing and shaft design',
      'Belt-drive design',
      'Carbon-fiber layup',
      'Fiberglass layup',
      'Mold preparation',
    ],
  },
  {
    label: 'Analysis & Programming',
    items: ['SolidWorks Simulation', 'STAR‑CCM+ (CFD)', 'C++', 'ESP32', 'Microsoft Office'],
  },
  { label: 'Languages', items: ['English', 'Mandarin'] },
];
