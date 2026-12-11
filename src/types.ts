export interface Portfolio {
  name: string;
  role: string;
  valueStatement: string;
  proofPoints: Array<{ number: string; label: string }>;
  projects: Array<{ name: string; problem: string; role: string; stack: string; result: string }>;
  experience: Array<{ date: string; title: string; company: string; achievement: string }>;
  skills: Array<{ title: string; items: string[] }>;
  education: Array<{ date: string; title: string; company: string; achievement: string }>;
  links: { email: string; linkedin: string; github: string; cv: string };
}
