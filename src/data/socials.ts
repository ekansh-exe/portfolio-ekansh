export type Social = {
  name: string;
  href: string;
  icon: {
    light: string;
    dark: string;
  };
};

export const socials: Social[] = [
  {
    name: "Email",
    href: "mailto:ekanshdubey08@gmail.com",
    icon: {
      light: "/socials/email-dark.png",
      dark: "/socials/email-light.png",
    },
  },
  {
    name: "GitHub",
    href: "https://github.com/ekansh-exe/",
    icon: {
      light: "/socials/github-dark.png",
      dark: "/socials/github-light.png",
    },
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/ekansh-dubey-0b2808227/",
    icon: {
      light: "/socials/linkedin-dark.png",
      dark: "/socials/linkedin-light.png",
    },
  },
];
