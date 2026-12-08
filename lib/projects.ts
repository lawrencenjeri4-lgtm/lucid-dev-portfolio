
export type Project = {
  number: string;
  name: string;
  type: string;
  description: string;
  tags: string[];
  href: string;
  accent: string;
  symbol: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    number: "01",
    name: "Kenya Ultra",
    type: "WhatsApp Automation",
    description:
      "A WhatsApp automation project focused on bot connectivity, commands and a web-based experience for users.",
    tags: ["Node.js", "Baileys", "JavaScript", "Automation"],
    href: "https://github.com/lawrencenjeri4-lgtm/Kenya-ultra",
    accent: "accent-blue",
    symbol: "KU",
    featured: true,
  },
  {
    number: "02",
    name: "DuoTask Pro",
    type: "Productivity Platform",
    description:
      "A productivity platform exploring task management, organisation and a more engaging workflow.",
    tags: ["Web Development", "JavaScript", "Productivity"],
    href: "https://github.com/lawrencenjeri4-lgtm/duotask-pro",
    accent: "accent-purple",
    symbol: "DT",
    featured: true,
  },
  {
    number: "03",
    name: "NodeHost Platform",
    type: "Hosting Platform",
    description:
      "A project exploring web-based tools and workflows for managing hosted applications and bots.",
    tags: ["Node.js", "Web Development", "Hosting"],
    href: "https://github.com/lawrencenjeri4-lgtm/nodehost-platform",
    accent: "accent-green",
    symbol: "NH",
    featured: true,
  },
  {
    number: "04",
    name: "Lucid XMD Bot",
    type: "Telegram Automation",
    description:
      "A Telegram bot project exploring automation, useful commands and interactive bot features.",
    tags: ["JavaScript", "Telegram API", "Bots"],
    href: "https://github.com/lawrencenjeri4-lgtm/lucid-xmd-bot",
    accent: "accent-orange",
    symbol: "LX",
  },
  {
    number: "05",
    name: "Vortex XMD",
    type: "Messaging Automation",
    description:
      "A multi-device WhatsApp bot project focused on messaging automation and command-based interactions.",
    tags: ["Node.js", "Baileys", "WhatsApp"],
    href: "https://github.com/lawrencenjeri4-lgtm/vortex-xmd",
    accent: "accent-pink",
    symbol: "VX",
  },
  {
    number: "06",
    name: "Machine Learning Experiments",
    type: "Machine Learning",
    description:
      "Practical experiments exploring prediction and regression using agricultural and housing-related datasets.",
    tags: ["Python", "Machine Learning", "Regression"],
    href: "https://github.com/lawrencenjeri4-lgtm/maize-yield-regression",
    accent: "accent-green",
    symbol: "ML",
  },
  {
    number: "07",
    name: "Data Shield Academy",
    type: "Cybersecurity Education",
    description:
      "An educational project focused on cybersecurity awareness and helping people understand digital safety.",
    tags: ["Cybersecurity", "Web Development", "Education"],
    href: "https://github.com/lawrencenjeri4-lgtm/data-shield-academy",
    accent: "accent-blue",
    symbol: "DS",
  },
  {
    number: "08",
    name: "NovaX Bot",
    type: "WhatsApp Automation",
    description:
      "A messaging bot project exploring automated commands and practical WhatsApp bot functionality.",
    tags: ["JavaScript", "Node.js", "Automation"],
    href: "https://github.com/lawrencenjeri4-lgtm/novaX-bot",
    accent: "accent-purple",
    symbol: "NX",
  },
];
