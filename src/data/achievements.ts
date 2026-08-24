export interface Achievement {
  number: string;
  category: string;
  title: string;
  description: string;
}

export const achievements: Achievement[] = [
  {
    number: "01",
    category: "ACADEMIC",
    title: "MBA - FINANCE",
    description:
      "Continuing academic development in finance and business through postgraduate study.",
  },
  {
    number: "02",
    category: "EDUCATION",
    title: "TEACHING EXPERIENCE",
    description:
      "Practical experience explaining accounting and business concepts clearly to students.",
  },
  {
    number: "03",
    category: "RESEARCH",
    title: "RESEARCH & PROJECTS",
    description:
      "Academic and practical research work developed through commerce, finance, and business studies.",
  },
  {
    number: "04",
    category: "PRACTICE",
    title: "OPERATIONS",
    description:
      "Hands-on experience involving inventory verification, accuracy, and practical business operations.",
  },
];