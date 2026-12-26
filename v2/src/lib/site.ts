export const siteUrl = "https://www.danravekeh.com";
export const siteTitle = "Danrave C. Keh | Full-Stack & Cloud Developer in Cebu";
export const hayahai = { name: "Hayahai Solutions", url: "https://www.hayahai.com/" };
export const siteDescription = "Full-stack developer in Cebu City working on ferry bookings, the Moodle platform, and tools for Philippine businesses. Explore my work or email me about a project.";
export const moodle = { name: "Moodle HQ", url: "https://moodle.com/" };
export const contactEmail = "danravekeh123@gmail.com";
export const messengerUrl = "https://m.me/ez.danrave";
export const resumePath = "/danrave-keh-resume.pdf";

export function projectSlug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** Home page sections in reading order, with the names used on /stats. */
export const homeSections = [
  { id: "home", name: "First screen" },
  { id: "experience", name: "What I do at work" },
  { id: "services", name: "What I can build for you" },
  { id: "projects", name: "Projects" },
  { id: "about", name: "About" },
  { id: "capabilities", name: "Technical skills" },
  { id: "achievements", name: "Achievements" },
  { id: "contact", name: "Get in touch" },
];
