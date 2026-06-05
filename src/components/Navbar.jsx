import { Menu, Download } from "lucide-react";
import { useState, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const container = useRef();

  useGSAP(
    () => {
      gsap.from(".logo", {
        y: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".nav-btn", {
        scale: 0,
        opacity: 0,
        stagger: 0.2,
        delay: 0.5,
        ease: "back.out(1.7)",
      });
    },
    { scope: container },
  );

  return (
    <nav
      ref={container}
      className="bg-black text-white px-10 py-4 flex justify-between items-center relative navbar"
    >
      {/* LOGO */}
      <div className=" logo flex items-center gap-1 tracking-wider">
        <div className="px-3 py-1 rounded-xl bg-purple-600">
          <span className="font-bold text-xl">S</span>
        </div>
        <span className="text-xl">hakshi</span>
        <span className="text-xl font-bold">.</span>
      </div>

      {/* MENU ICON */}
      <div
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden cursor-pointer"
      >
        <Menu />
      </div>

      {/* NAV */}
      <ul
        className={`
          ${menuOpen ? "flex" : "hidden"}
          flex-col absolute top-16 left-0 w-full bg-black text-center py-6 gap-6 z-50
          md:flex md:flex-row md:static md:w-auto md:py-0 md:gap-6 nav-ul
        `}
      >
        <li>
          <a href="#about" className="nav-link">
            About
          </a>
        </li>
        <li>
          <a href="#skills" className="nav-link">
            Skills
          </a>
        </li>
        <li>
          <a href="#projects" className="nav-link">
            Projects
          </a>
        </li>
        <li>
          <a href="#experience" className="nav-link">
            Experience
          </a>
        </li>
        <li>
          <a href="#contact" className="nav-link">
            Contact Us
          </a>
        </li>
        <li>
          <a
            href="/public/Shakshi_Mishra_CV.pdf"
            download
            className="nav-btn flex items-center gap-2 border px-3 py-1 text-sm rounded-2xl transform"
          >
            <Download size={15} /> CV
          </a>
        </li>

        <li>
          <a
            href="#contact"
            className="nav-btn hire border px-3 py-1 text-sm rounded-2xl transform"
          >
            HIRE ME
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
