export const profile = {
  name: "Prabhat Singh",
  firstName: "Prabhat",
  role: "Frontend Developer",
  education: "BCA · Ranchi University",
  availability: "Open to opportunities",
  email: "prabhatsingh99290@gmail.com",
  phone: "6200992980",
  intro:
    "I’m a frontend developer and BCA graduate building web projects with React and JavaScript.",
  about:
    "I’m Prabhat Singh, a BCA graduate from Ranchi University. I build web projects with HTML, CSS, JavaScript, and React, including food delivery and real-estate projects, Snake and Cricket games, and this portfolio.",
  projectsCompleted: "05",
  social: {
    github: "https://github.com/prabhatsingh8578-cyber",
    linkedin: "https://www.linkedin.com/in/prabhatsingh-dev",
  },
  skills: [
    { name: "HTML", group: "Frontend" },
    { name: "CSS", group: "Frontend" },
    { name: "JavaScript", group: "Frontend" },
    { name: "React", group: "Frontend" },
    { name: "REST APIs", group: "Backend" },
    { name: "PostgreSQL", group: "Backend" },
    { name: "Git", group: "Tools" },
    { name: "GitHub", group: "Tools" },
  ],
  projects: [
    {
      number: "01",
      title: "Food Delivery",
      type: "Frontend · React",
      description:
        "A food delivery project built with React.",
      tags: ["React", "JavaScript"],
      color: "lavender",
      mark: "FD",
    },
    {
      number: "02",
      title: "Real Estate",
      type: "Frontend · React",
      description:
        "A real-estate project built with React.js.",
      tags: ["React.js", "JavaScript"],
      color: "peach",
      mark: "RE",
    },
    {
      number: "03",
      title: "Snake Game",
      type: "Game · JavaScript",
      description:
        "A classic Snake game built with JavaScript.",
      tags: ["JavaScript", "HTML", "CSS"],
      color: "mint",
      mark: "S",
    },
    {
      number: "04",
      title: "AI Portfolio",
      type: "Frontend · React",
      description:
        "A personal portfolio built with React.js, with an AI chat guide about my background and projects.",
      tags: ["React.js", "Generative AI"],
      color: "lavender",
      mark: "AI",
    },
    {
      number: "05",
      title: "Cricket Game",
      type: "Game · JavaScript",
      description:
        "A cricket game built with JavaScript.",
      tags: ["JavaScript", "HTML", "CSS"],
      color: "peach",
      mark: "C",
    },
  ],
};

export const profileKnowledge = `
Name: ${profile.name}
Role: ${profile.role}
Education: ${profile.education}
Availability: ${profile.availability}
Introduction: ${profile.intro}
About: ${profile.about}
Projects completed: ${profile.projectsCompleted}
Skills: ${profile.skills.map((skill) => skill.name).join(", ")}
Projects: ${profile.projects
  .map(
    (project) =>
      `${project.title} (${project.type}): ${project.description}. Technologies/topics: ${project.tags.join(", ")}.`,
  )
  .join("\n")}
Contact: ${profile.email}
Phone: ${profile.phone}
`;
