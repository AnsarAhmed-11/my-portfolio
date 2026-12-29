export const skills = [
  ["Frontend", "HTML5 · CSS3 · JavaScript · TypeScript · React.js · Next.js · Tailwind CSS · shadcn/ui"],
  ["Backend", "Node.js · Express.js · REST APIs · Auth.js · Authentication & authorization"],
  ["Database", "MongoDB · MySQL · Database design"],
  ["Tools", "Git & GitHub · Vercel · ImageKit · Postman"]
] as const;

export const projects = [
  { number: "01", title: "Ahmed Wardrobe", type: "E-commerce experience", description: "A refined fashion storefront concept built to make product discovery feel effortless.", tags: ["Next.js", "TypeScript", "E-commerce"], tone: "plum", accent: "AW" },
  { number: "02", title: "Merciful Tools", type: "Business platform", description: "A business website direction with clear product storytelling and a flexible admin foundation.", tags: ["React", "Node.js", "Dashboard"], tone: "amber", accent: "MT" },
  { number: "03", title: "OCAI Awards", type: "Awards platform", description: "A considered awards and nomination platform for organizing recognition at every step.", tags: ["Next.js", "MongoDB", "Auth"], tone: "blue", accent: "OA" }
] as const;

export const services = ["Full Stack Web Development", "Business Website Development", "E-commerce Development", "Next.js Development", "Website Optimization", "Admin Dashboard Development", "API Integration"] as const;
