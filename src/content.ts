import type { Portfolio } from "./types";

export const content: Portfolio = {
      name: "Christian Ferrer",
      role: "Software Engineer",
      valueStatement: "I build ERP modules for payroll, CRM, billing, finance, and operations reports—and turn client requirements into working software.",
      shortValueStatement: "I built an ERP system that brings PAYROLL, CRM, FINANCE, BILLING, and OPERATIONS together.",
      proofPoints: [
        { number: "[X]", label: "[ERP modules delivered]" },
        { number: "[X]", label: "[client accounts supported]" },
        { number: "[X]", label: "[key result, e.g. processing time]" }
      ],

      projects: [
        {
          name: "HRMS",
          problem: "[The operational problem this project solved]",
          role: "Employee records, attendance, leave and staff workflows.",
          stack: "ERP workflows · employee data · approvals",
          result: "[Measured result, e.g. 12-hour reports in 20 minutes]"
        },
        {
          name: "Payroll",
          problem: "[The operational problem this project solved]",
          role: "Salary processing, deductions, payslips and approvals.",
          stack: "Payroll rules · salary data · approval flow",
          result: "[Measured result, e.g. 99.9% payroll run completion]"
        },
        {
          name: "AIMS",
          problem: "[The operational problem this project solved]",
          role: "Asset and inventory records, stock tracking and reporting.",
          stack: "Asset records · inventory workflows · reports",
          result: "[Measured result, e.g. 40% fewer manual entries]"
        },
        {
          name: "MOMS",
          problem: "[The operational problem this project solved]",
          role: "Maintenance requests, work tracking and operations workflows.",
          stack: "Maintenance workflows · work orders · status tracking",
          result: "[Measured result]"
        },
        {
          name: "CRM",
          problem: "[The operational problem this project solved]",
          role: "Customer records, sales activity and billing workflows.",
          stack: "Customer data · sales workflows · billing",
          result: "[Measured result]"
        },
        {
          name: "Finance",
          problem: "[The operational problem this project solved]",
          role: "Ledger entries, budgets, financial records and reports.",
          stack: "Ledger workflows · budget records · finance reports",
          result: "[Measured result]"
        },
        {
          name: "Weekly Reports",
          problem: "[The operational problem this project solved]",
          role: "Weekly staff summaries and operational reporting.",
          stack: "Staff data · report generation · exports",
          result: "[Measured result]"
        },
        {
          name: "Reports",
          problem: "[The operational problem this project solved]",
          role: "Company-wide operational and finance reporting.",
          stack: "ERP data · reporting workflows · summaries",
          result: "[Measured result]"
        }
      ],

      experience: [
        {
          date: "2025—Present",
          title: "Software Engineer",
          company: "NextGen Technology Limited",
          achievement: "Programmer for the ERP system; currently working on the new RTA Website Platform."
        }
      ],

      skills: [
        {
          title: "Build",
          items: [
            { name: "PHP / Laravel", context: "ERP, RTA" },
            { name: "React + TanStack Query", context: "ERP" },
            { name: "TypeScript", context: "RTA" },
            { name: "MySQL", context: "ERP, per-tenant databases" },
            { name: "PostgreSQL", context: "RTA" }
          ]
        },
        {
          title: "Ship",
          items: [
            { name: "Docker", context: "RTA" },
            { name: "Cloudflare", context: "RTA" },
            { name: "AWS", context: "RTA" },
            { name: "cPanel + Git deploys", context: "ERP, live" }
          ]
        },
        {
          title: "Design",
          items: [
            { name: "Figma", context: "wireframes and prototypes" },
            { name: "WordPress", context: "websites" }
          ]
        },
        {
          title: "Deliver",
          items: [
            { name: "Requirements and client calls" },
            { name: "Proposals" },
            { name: "Code review and testing" }
          ]
        }
      ],

      education: [
        {
          date: "2025",
          title: "Bachelor of Science in Information Technology",
          company: "Perpetual Help College of Pangasinan, Philippines",
          achievement: "Graduated in 2025."
        }
      ],

      links: {
        email: "christianbauzonferrer03@gmail.com",
        linkedin: "[LinkedIn URL]",
        github: "[GitHub URL]",
        cv: "[CV file path, e.g. Christian-Ferrer-CV.pdf]"
      }
    };
