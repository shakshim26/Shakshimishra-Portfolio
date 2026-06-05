import capital from "../assets/Images/finzone-img.png";
import shop from "../assets/Images/e-shop.png";
import salon from "../assets/Images/home-salon.png";
import credit from "../assets/Images/creditup.png";
import digi from "../assets/Images/dijimynd.png";
import pso from "../assets/Images/pso.png";
import github from "../assets/icons/icons8-github-30.png";
import { SquareArrowOutUpRight } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Finzone Capital",
      desc: "Finance dashboard to track expenses and budgets with a clean, simple UI.",
      image: capital,
      tags: ["HTML", "CSS", "JS"],
      gitSrc: "https://github.com/shakshim26/finzoneCapital",
    },

    {
      id: 2,
      title: "Credit-Up",
      desc: "A modern financial website helping users manage debt and achieve financial freedom.",
      image: credit,
      tags: ["HTML", "CSS", "JS"],
      gitSrc: "https://github.com/shakshim26/CreditUp-Financial",
    },
    {
      id: 3,
      title: "Pso-Digital-Solution",
      desc: "This is a simple and responsive digital marketing website.",
      image: pso,
      tags: ["HTML", "CSS", "JS"],
      gitSrc: "https://github.com/shakshim26/Pso-Digital-Solution",
    },
    {
      id: 4,
      title: "Digimynd",
      desc: "A sleek digital marketing website showcasing services, growth, and brand success.",
      image: digi,
      tags: ["HTML", "CSS", "JS"],
      gitSrc: "https://github.com/shakshim26/Digymind",
    },
    {
      id: 5,
      title: "E-shop",
      desc: "Online shopping UI with smooth navigation and responsive design.",
      image: shop,
      tags: ["HTML", "CSS"],
      gitSrc: "https://github.com/shakshim26/E-shop",
    },
    {
      id: 6,
      title: "Home-Salon",
      desc: "Service booking website for at-home salon appointments.",
      image: salon,
      tags: ["HTML", "CSS"],
      gitSrc: "https://github.com/shakshim26/home-salone",
    },
  ];
  const isDark = true;
  return (
    <section id="projects" className="relative bg-black py-15 md:py-1 ">
      <div className="container flex flex-col mx-auto px-4 project-content">
        <div data-aos="zoom-out-up" className="text-center">
          <h2 className="project-h text-3xl sm:text-4xl font-bold mb-3 text-white">
            My
            <span
              style={{
                background: "linear-gradient(to right, #f97316, #f59e0b)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Projects
            </span>
          </h2>
          <p className="max-w-xl mx-auto Project-p">
            A Showcase of my recent work
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-10 mb-12">
          {projects.map((project, index) => (
            <div
              key={project.id}
              style={{
                background: isDark
                  ? "linear-gradient(to right, #1f2937, #111827)"
                  : "linear-gradient(to right, #ffffff, #f3f4f6)",
                borderColor: "#374151",
              }}
              className="group rounded-xl border hover:border-orange-500/50 transition-all"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="h-36 overflow-hidden rounded-t-xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-4">
                <h3
                  className={`text-lg font-bold mb-2 ${
                    isDark ? "text-white" : "text-gray-900"
                  }`}
                >
                  {project.title}
                </h3>

                <p className="text-sm mb-3 text-[#d1d5db]">{project.desc}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 text-xs rounded-full bg-[#374151] text-[#d1d5db]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <a
                    href={project.gitSrc}
                    className="bg-[#374151} text-white flex-1 flex items-center justify-center border border-gray-300 rounded-lg gap-1.5 px-3 py-2 text-sm hover:opacity-90 transition-colors"
                    data-aos="zoom-in"
                    data-aos-delay="300"
                    target="_blank"
                  >
                    <img
                      src={github}
                      width={20}
                      className="text-sm bg-white  "
                    />
                    <span>Code</span>
                  </a>
                  <a
                    href=""
                    style={{
                      background: "linear-gradient(to right, #f97316, #f59e0b)",
                    }}
                    className=" text-white flex-1 flex items-center justify-center border border-gray-300 rounded-lg gap-1.5 px-3 py-2 text-sm hover:shadow-lg hover:shadow-orange-500/25 transition-all "
                    data-aos="zoom-in"
                    data-aos-delay="300"
                  >
                    <SquareArrowOutUpRight />
                    <span>Demo</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
