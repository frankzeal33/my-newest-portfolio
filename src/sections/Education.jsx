import { Award, BookOpen, GraduationCap } from "lucide-react";

const education = [
  {
    icon: GraduationCap,
    period: "2016 - 2022",
    qualification: "B.Eng in Computer Engineering",
    institution: "Michael Okpara University of Agriculture, Umudike, Abia State, Nigeria",
    description:
      "Graduated with First class honours. Studied software engineering, data structures, algorithms, and web development.",
  },
  {
    icon: BookOpen,
    period: "Ongoing",
    qualification: "Professional Development",
    institution: "Continuous Learning",
    description:
      "Continuously expanding my knowledge across frontend, backend, mobile development, Artificial Intelligence, cloud infrastructure, and software architecture.",
  },
  // {
  //   icon: Award,
  //   period: "Add completion year",
  //   qualification: "Add a certification",
  //   institution: "Add the issuing organization",
  //   description:
  //     "Add a relevant certification, technical programme, or professional course that supports your software engineering expertise.",
  // },
];

export const Education = () => {
  return (
    <section id="education" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Education
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Knowledge that{" "}
            <span className="font-serif italic font-normal text-white">
              drives my work.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            My academic foundation and commitment to continuous learning help
            me build thoughtful, reliable products across the full stack.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {education.map((item, index) => (
            <article
              key={item.qualification}
              className="glass rounded-2xl p-6 border border-primary/20 hover:border-primary/50 transition-all duration-500 animate-fade-in"
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <span className="text-sm font-medium text-primary">
                {item.period}
              </span>
              <h3 className="text-xl font-semibold mt-2">
                {item.qualification}
              </h3>
              <p className="text-muted-foreground mt-1">{item.institution}</p>
              <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
