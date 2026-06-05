import html from "../assets/icons/icons8-html5-48.png";
import css from "../assets/icons/icons8-css-100.png";
import js from "../assets/icons/icons8-javascript-48.png";
import react from "../assets/icons/icons8-react-80.png";
import tailwind from "../assets/icons/icons8-tailwind-css-48.png";
import bootstrap from "../assets/icons/icons8-bootstrap-48.png";
import sql from "../assets/icons/icons8-sql-48.png";
import bi from "../assets/icons/icons8-power-bi-48.png";
import React from "react";

const Skills = () => {
  const skills = [
    {
      name: "Html",
      icon: html,
      // level: 95,
      color: "from-orange-500 to-amber-500",
    },
    { name: "Css", icon: css, color: "from-blue-500 to-cyan-500" },
    {
      name: "Javascript",
      icon: js,
      // level: 95,
      color: "from-yellow-500 to-amber-500",
    },
    {
      name: "React",
      icon: react,
      // level: 95,
      color: "from-cyan-500 to-blue-500",
    },
    {
      name: "Tailwind",
      icon: tailwind,
      // level: 95,
      color: "from-teal-500 to-cyan-500",
    },
    {
      name: "Bootstrap",
      icon: bootstrap,
      // level: 95,
      color: "from-green-500 to-emerald-500",
    },
    { name: "Sql", icon: sql, color: "from-blue-500 to-indigo-500" },
    {
      name: "Power Bi",
      icon: bi,
      // level: 80,
      color: "from-red-500 to-orange-500",
    },
  ];
  const isDark = true;
  return (
    <section id="skills" className=" bg-black py-10  relative overflow-hidden">
      <div className="py-14 relative overflow-hidden">
        <div className="container skill-content flex flex-col px-5 py-5 mx-auto">
          <div className="text-center mb-10" data-aos="zoom-out-up">
            <h1 className=" skill-h1  sm:text-4xl text-3xl flex items-center justify-center gap-1.5 font-bold mb-4">
              My
              <span
                style={{
                  background: "linear-gradient(to right, #f97316, #f59e0b)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                Skills
              </span>
            </h1>
            <p className=" skill-para text-lg max-w-2xl mx-auto leading-relaxed">
              Technologies I Work With —
            </p>
          </div>
          <div
            data-aos="fade-up"
            data-aos-duration="3000"
            className="flex  flex-wrap "
          >
            {skills.map((skill, index) => (
              <div key={index} className="p-4 lg:w-1/4 md:w-1/2 w-full">
                <div
                  style={{
                    background: isDark
                      ? "linear-gradient(to bottom right, #1f2937, #111827)"
                      : "linear-gradient(to bottom right, #ffffff, #f3f4f6)",
                    borderColor: isDark ? "#374151" : "#e5e7eb",
                    // borderWidth: "1px",
                    // padding: "20px",
                    // borderRadius: "12px",
                  }}
                  className="h-full p-6 rounded-2xl border hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-2 group hover:shadow-[0_0_30px_rgb(255, 165,0,0,0.15)]"
                >
                  <div className="flex items-center mb-6">
                    <div
                      style={{
                        background: isDark
                          ? "linear-gradient(to bottom right , #374151, #1f2937)"
                          : "linear-gradient(to bottom right, #f3f4f6, #e5e7eb)",
                      }}
                      className="w-16 h-16 rounded-xl p-3 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                    >
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <h3 className="text-2xl font-bold ml-4 text-white">
                      {skill.name}
                    </h3>
                  </div>
                  <div className="mb-2 flex justify-between items-center">
                    <span className="font-medium text-white">Proficiency</span>
                    <span
                      style={{
                        background:
                          "linear-gradient(to right, #f97316, #f59e0b)",
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        color: "transparent",
                      }}
                      className="font-bold"
                    >
                      {skill.level}
                    </span>
                  </div>
                  <div
                    className="w-full rounded-full h-3 overflow-hidden"
                    style={{ backgroundColor: isDark ? "#374151" : "#e5e7eb" }}
                  >
                    <div
                      className={`h-full rounded-full bg-linear-to-r ${skill.color} transition-all duration-1000 ease-out`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  <div
                    className={`mt-6 pt-4 border-t $(isDark?'border-gray-700': 'border-gray-300)`}
                  >
                    <div
                      className="h-1 rounded-full opacity-70 group-hover:w-full transition-all duration-500 w-1/3"
                      style={{
                        background:
                          "linear-gradient(to right, #f97316, #f59e0b",
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

// : 'bg-linear-to-br from-gray-900 via-[#0d182e] to-gray-900 min-h-screen min-h-screen'
