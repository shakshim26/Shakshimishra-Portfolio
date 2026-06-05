import img from "../assets/Images/experience-img.png";

const Experience = () => {
  return (
    <section className="exp-section bg-black text-white py-10" id="experience">
      <div className="experience-content container flex flex-col flex-wrap items-center justify-center">
        <div className=" ex-head text-center mb-2" data-aos="zoom-out-up">
          <h1 className="ex-h1 sm:text-4xl text-3xl flex items-center justify-center gap-1.5 font-bold ">
            My
            <span
              style={{
                background: "linear-gradient(to right, #f97316, #f59e0b)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Experience
            </span>
          </h1>
        </div>

        <div className=" exp-cont  flex flex-wrap justify-center gap-20 items-center">
          <div data-aos="zoom-in-right">
            <img src={img} className="w-120 " />
          </div>

          <div
            className=" exp-about flex flex-col gap-4 "
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div className="exper-head flex flex-col ">
              <h3 className="text-xl font-bold">Frontend Developer Intern</h3>

              <p className="text-orange-400">DigiMynd Company • 6 Months</p>
            </div>

            <ul className="exp-list mt-3 text-gray-300 list-disc pl-5 space-y-2">
              <li>Developed responsive web pages using HTML, CSS, and React</li>
              <li>Worked on UI improvements and bug fixing</li>
              <li>Collaborated with team on real-world projects</li>
            </ul>

            <div className="mt-4 flex gap-4 flex-wrap exp-btn">
              <span className=" px-2 py-1 rounded text-sm">React</span>
              <span className=" px-2 py-1 rounded text-sm">JavaScript</span>
              <span className=" px-2 py-1 rounded text-sm">CSS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
