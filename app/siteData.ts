import { challenges, projects, project } from "@/utils";

export const email = "01davp@gmail.com";
export const mailto = `mailto:${email}?subject=Hello%20Diomedes`;
export const socials = [
  { href: "https://www.linkedin.com/in/diomedes-alexander-vallejo-perez/", label: "LinkedIn" },
  { href: "https://github.com/24Alex28", label: "GitHub" },
];

export const shortTitle = (p: project) => p.title.split(" | ")[0];
export const storyFor = (p: project) => challenges.find(c => c.id && c.id === p.id);

export const ordered = [...projects.filter(p => p.featured), ...projects.filter(p => !p.featured)];

export const principles = [
  { title: "Ready for real users", text: "I ship web and mobile software that is ready for real users from day one." },
  { title: "Current, not trendy", text: "I keep up with the industry and pick proven tools that fit the problem." },
  { title: "Your idea, my deadline", text: "Every project comes with a dream and a due date. I take ownership of both." },
];
