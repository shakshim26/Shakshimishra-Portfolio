import { Download } from "lucide-react";
import html from "../assets/icons/icons8-html5-48.png";
import css from "../assets/icons/icons8-css-100.png";
import js from "../assets/icons/icons8-javascript-48.png";
import react from "../assets/icons/icons8-react-80.png";
import tailwind from "../assets/icons/icons8-tailwind-css-48.png";
import bootstrap from "../assets/icons/icons8-bootstrap-48.png";
import sql from "../assets/icons/icons8-sql-48.png";
import bi from "../assets/icons/icons8-power-bi-48.png";
import profile from "../assets/Images/about-profile.png";
const About = () => {
  return (
    <div
      id="about"
      className="about-section flex flex-wrap justify-center items-center bg-black text-white gap-25  px-10 "
    >
      <div>
        <img
          src={profile}
          // width={500}
          alt="Portfolio"
          className="w-[35rem] max-w-full h-auto object-cover rounded-2xl shadow-lg border border-gray-200 
  hover:shadow-2xl hover:scale-105 
  hover:border-blue-400
  transition-all duration-300 ease-in-out"
        />
      </div>
      <div className="about-content flex  flex-col gap-5 w-120">
        <div className=" span ">About Me</div>
        <h1>
          Frontend Devloper. <br />
          Learner.
        </h1>
        <p className="text-justify">
          I'm Shakshi, a Mumbai-based frontend developer with 6 months of
          internship experience at Digimynd Infotech, where I worked on building
          responsive and user-friendly web applications. I enjoy creating clean
          and modern interfaces using HTML, CSS, JavaScript, and React, and I’m
          continuously improving my skills by working on real-world projects.
          Along with frontend development, I also have basic knowledge of Power
          BI and SQL.
        </p>
        <p className="text-justify leading-relaxed tracking-wide">
          I like exploring data, creating simple dashboards, and understanding
          how data works behind the scenes. I'm someone who is always learning,
          experimenting, and growing step by step, with a strong interest in
          building better user experiences and developing practical, real-world
          solutions.
        </p>
        <div className="flex  flex-wrap gap-3">
          <div className="flex   border items-center px-2 pt-1 pb-1  rounded-2xl ">
            <img src={html} width={24} height={10} />
            <span>Html 5</span>
          </div>
          <div className="flex gap-2  border items-center px-2 pt-1 pb-1 rounded-2xl ">
            <img src={css} width={24} height={10} />
            <span>Css</span>
          </div>
          <div className="flex  gap-2    border items-center px-2 pt-1 pb-1 rounded-2xl ">
            <img src={js} width={24} height={10} />
            <span>Js</span>
          </div>
          <div className="flex   gap-2  border items-center px-2 pt-1 pb-1 rounded-2xl ">
            <img src={react} width={24} height={10} />
            <span>React</span>
          </div>
          <div className="flex   gap-2  border items-center px-2 pt-1 pb-1 rounded-2xl ">
            <img src={tailwind} width={24} height={10} />
            <span>Tailwind</span>
          </div>
          <div className="flex  gap-2   border items-center px-2 pt-1 pb-1  rounded-2xl ">
            <img src={bootstrap} width={24} height={10} />
            <span>Bootstrap</span>
          </div>
          <div className="flex gap-2  border items-center px-2 px-2 pt-1 pb-1  rounded-2xl ">
            <img src={sql} width={24} height={10} />
            <span>Sql</span>
          </div>
          <div className="flex  gap-2 border items-center px-2 px-2 pt-1 pb-1  rounded-2xl ">
            <img src={bi} width={24} height={10} />
            <span>Power Bi</span>
          </div>
        </div>
        <button className="flex about-btn gap-3 border w-48 rounded-2xl pt-2 pb-1 px-3">
          <Download />
          <a href="/public/Shakshi_Mishra_CV.pdf" download>
            Download My CV
          </a>
        </button>
      </div>
    </div>
  );
};

export default About;
