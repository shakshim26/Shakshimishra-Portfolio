import React from "react";

const Hero = () => {
  return (
    <section className="Hero-section pt-15 md:px-50 md:pb-35 pb-20 ">
      <div className="hero-content flex flex-col justify-center items-center">
        <div data-aos="zoom-out-down">
          <h1 className="h1 text-center">
            Shakshi <br /> Mishra
          </h1>
        </div>
        <div data-aos="fade-up">
          <h2 className="text-center text-white">Frontend Developer</h2>
        </div>
        <div data-aos="fade-up">
          <p className="w-50 text-center md:w-auto">
            “I build responsive, high-performance web apps.”
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
