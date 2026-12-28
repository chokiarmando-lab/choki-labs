import {
  SiExpress,
  SiFastapi,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
} from "react-icons/si";

const skills = [
  {
    group: "Backend & Database",
    items: [
      { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express", Icon: SiExpress, color: "#000000" },
      { name: "FastAPI", Icon: SiFastapi, color: "#009688" },
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
      { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
    ],
  },
  {
    group: "Data Science & Machine Learning",
    items: [
      { name: "Python", Icon: SiPython, color: "#3776AB" },
      { name: "Pandas", Icon: SiPandas, color: "#150458" },
      { name: "NumPy", Icon: SiNumpy, color: "#013243" },
      { name: "Scikit-learn", Icon: SiScikitlearn, color: "#F7931E" },
      { name: "TensorFlow", Icon: SiTensorflow, color: "#FF6F00" },
    ],
  },
  {
    group: "Frontend",
    items: [
      { name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
      { name: "React", Icon: SiReact, color: "#087EA4" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#0891B2" },
    ],
  },
];

const experiences = [
  {
    period: "Oct 2026 – Present",
    role: "Coding Teacher",
    place: "MAKER Education Group (PT Digikidz Indonesia)",
    detail:
      "Teaching programming, Roblox Studio, Python, robotics, data science, and introductory AI and machine learning to students through practical projects.",
  },
  {
    period: "Aug 2026 – Present",
    role: "Full-Stack Developer Intern",
    place: "PT Bentang Inspira Teknologi",
    detail:
      "Assigned to the Tech Lead and Backend Core team for a Recruitment Management & Assessment System. Responsible for backend architecture, database design using Prisma ORM, API development, GitLab workflow management, and technical coordination. Also contributed to frontend code reviews and cross-team integration.",
  },
  {
    period: "Jul – Aug 2026",
    role: "Freelance Data Researcher",
    place: "CESGS",
    detail:
      "Collected, extracted, and validated corporate governance data from Indonesian companies' annual reports, ensuring data consistency through cross-checking.",
  },
  {
    period: "Jun – Jul 2026",
    role: "Practicum Assistant",
    place: "Universitas Islam Nusantara",
    detail:
      "Assisted students in Database Management using MySQL and Framework-Based Application Development using Laravel through practical sessions and project guidance.",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="mx-auto max-w-5xl px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-heading text-4xl font-bold tracking-tight">
          About Me
        </h2>
        <p className="text-muted-foreground mt-4 text-lg leading-8">
          Curious about data, comfortable in the backend. I enjoy digging into
          datasets to find what matters, and building full-stack systems that
          quietly do their job well.
        </p>
      </div>

      {skills.map((skill) => (
        <div key={skill.group} className="mt-12">
          <h3 className="text-center font-heading text-lg font-semibold">
            {skill.group}
          </h3>
          <ul className="mt-6 flex flex-wrap justify-center gap-6">
            {skill.items.map(({ name, Icon, color }) => (
              <li
                key={name}
                className="group flex w-20 flex-col items-center gap-2"
              >
                <span className="flex size-16 items-center justify-center rounded-2xl bg-white shadow-sm transition-transform group-hover:-translate-y-1">
                  <Icon aria-hidden className="size-8" style={{ color }} />
                </span>
                <span className="text-muted-foreground text-center text-xs">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="mt-20">
        <h3 className="text-center font-heading text-2xl font-bold">
          Experience
        </h3>
        <ol className="mt-8">
          {experiences.map((item) => (
            <li
              key={item.role}
              className="border-border grid gap-2 border-t py-6 md:grid-cols-[12rem_1fr] md:gap-8"
            >
              <p className="text-muted-foreground text-sm">{item.period}</p>
              <div>
                <p className="font-semibold">{item.role}</p>
                <p className="text-primary text-sm">{item.place}</p>
                <p className="text-muted-foreground mt-2 text-sm leading-6">
                  {item.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default About;
