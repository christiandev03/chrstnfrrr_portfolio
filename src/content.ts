import type { Portfolio } from "./types";

export const content: Portfolio = {
      name: "Christian B. Ferrer",
      role: "Software Developer",
      valueStatement: "I build ERP modules for payroll, CRM, billing, finance, and operations reports—and turn client requirements into working software.",
      proofPoints: [
        { number: "[X]", label: "[ERP modules delivered]" },
        { number: "[X]", label: "[client accounts supported]" },
        { number: "[X]", label: "[key result, e.g. processing time]" }
      ],

      projects: [
        {
          name: "[Project 1 name]",
          problem: "[The operational problem this project solved]",
          role: "[What you personally built or owned]",
          stack: "[Framework / language / database / tools]",
          result: "[Measured result, e.g. 30% faster processing]"
        },
        {
          name: "[Project 2 name]",
          problem: "[The operational problem this project solved]",
          role: "[What you personally built or owned]",
          stack: "[Framework / language / database / tools]",
          result: "[Measured result, e.g. 12-hour reports in 20 minutes]"
        },
        {
          name: "[Project 3 name]",
          problem: "[The operational problem this project solved]",
          role: "[What you personally built or owned]",
          stack: "[Framework / language / database / tools]",
          result: "[Measured result, e.g. 99.9% payroll run completion]"
        },
        {
          name: "[Project 4 name]",
          problem: "[The operational problem this project solved]",
          role: "[What you personally built or owned]",
          stack: "[Framework / language / database / tools]",
          result: "[Measured result, e.g. 40% fewer manual entries]"
        }
      ],

      experience: [
        {
          date: "[Start year]—Present",
          title: "Software Developer",
          company: "NextGen Technology Limited",
          achievement: "[One-line achievement: what changed because of your work]"
        },
        {
          date: "[Previous dates]",
          title: "[Previous role]",
          company: "[Company name]",
          achievement: "[One-line achievement]"
        }
      ],

      skills: [
        {
          title: "Build",
          items: ["[Primary language]", "[Framework]", "[Database]", "[API / integration]"]
        },
        {
          title: "Design",
          items: ["[Requirements analysis]", "[Data modelling]", "[UI / form design]", "[Workflow design]"]
        },
        {
          title: "Deliver",
          items: ["[Git / review]", "[Testing]", "[Client calls]", "[Proposals]"]
        }
      ],

      education: [
        {
          date: "[Year]",
          title: "[Degree]",
          company: "[School]",
          achievement: "[Relevant detail or distinction]"
        }
      ],

      links: {
        email: "[email]",
        linkedin: "[LinkedIn URL]",
        github: "[GitHub URL]",
        cv: "[CV file path, e.g. Christian-Ferrer-CV.pdf]"
      }
    };
