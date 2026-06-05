import React from "react";

const Footer = () => {
  return (
    <div className=" footer-section flex flex-wrap bg-black items-center justify-between pt-5 px-5 pb-5">
      <button className="footer-btn">Shakshi.</button>
      <p className="text-sm text-gray-400 text-center">
        © {new Date().getFullYear()} Shakshi Mishra. Mumbai, India
      </p>
      <div className="flex gap-10 footer-logo">
        <a
          href="https://www.linkedin.com/in/sakshi-mishra-7sh26b/"
          target="_blank"
        >
          Linkedin
        </a>
        <a href="https://github.com/shakshim26" target="_blank">
          Github
        </a>
      </div>
    </div>
  );
};

export default Footer;
