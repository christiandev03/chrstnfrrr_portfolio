export interface Portfolio {
  name: string;
  role: string;
  valueStatement: string;
  shortValueStatement?: string;
  proofPoints: Array<{ number: string; label: string }>;
  projects: Array<{ name: string; problem: string; role: string; stack: string; result: string }>;
  experience: Array<{ date: string; title: string; company: string; achievement: string }>;
  skills: SkillGroup[];
  education: Array<{ date: string; title: string; company: string; achievement: string }>;
  links: { email: string; linkedin: string; github: string; cv: string };
}

export interface SkillGroup {
  title: string;
  items: Array<{ name: string; context?: string }>;
}
