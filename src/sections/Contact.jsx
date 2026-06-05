import linkedin from "../assets/icons/icons8-linkedin-48.png";
import github from "../assets/icons/icons8-github-30.png";

const Contact = () => {
  return (
    <section id="contact" className=" text-white  bg-black contact-section">
      <div className="py-8 lg:py-16 px-4 mx-auto max-w-screen-md contact-head">
        <div data-aos="zoom-out-up">
          <h2 className="mb-4 text-4xl font-extrabold text-center text-gray-900 dark:text-white">
            Have a Project in Mind?
          </h2>

          <p className="mb-8 text-center text-gray-500 dark:text-gray-400 sm:text-xl contact-para">
            Need a clean, responsive website? Let’s build it together.
          </p>
        </div>

        <div className="flex items-center justify-center mb-10">
          <a
            href="https://wa.me/919876543210?text=Hi%20I%20want%20to%20build%20a%20website"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 text-white px-6 py-3 rounded-full flex items-center gap-2
  border border-transparent
  hover:border-green-400
  hover:shadow-[0_0_12px_rgba(34,197,94,0.7)]
  transition-all duration-300"
          >
            Chat on WhatsApp
          </a>
        </div>

        <form className="space-y-6 contact-form">
          <div>
            <label
              htmlFor="email"
              className="block mb-2 text-sm dark:text-gray-300"
            >
              Your Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full p-2.5 rounded-lg border dark:bg-gray-700 
      focus:outline-none focus:ring-2 
      focus:ring-cyan-400 focus:border-cyan-400 
      transition-all duration-200"
              placeholder="your@email.com"
              required
            />
          </div>

          <div>
            <label
              htmlFor="subject"
              className="block mb-2 text-sm dark:text-gray-300"
            >
              Project Type
            </label>
            <input
              type="text"
              id="subject"
              className="w-full p-2.5 rounded-lg border dark:bg-gray-700 
      focus:outline-none focus:ring-2 
      focus:ring-cyan-400 focus:border-cyan-400 
      transition-all duration-200"
              placeholder="Portfolio / Website / E-commerce"
              required
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block mb-2 text-sm dark:text-gray-300"
            >
              Tell me what you want to build
            </label>
            <textarea
              id="message"
              rows="5"
              className="w-full p-2.5 rounded-lg border dark:bg-gray-700 
      focus:outline-none focus:ring-2 
      focus:ring-cyan-400 focus:border-cyan-400 
      transition-all duration-200"
              placeholder="Describe your project..."
            ></textarea>
          </div>

          <button
            data-aos="fade-down-left"
            type="submit"
            className="contact-btn px-5 py-3 w-full text-white 
    bg-gradient-to-r from-cyan-500 to-blue-500 
    rounded-lg hover:from-cyan-600 hover:to-blue-600 
    transition-all duration-200"
          >
            Let’s Get Started →
          </button>
        </form>
        <div className="flex flex-row flex-wrap gap-5 items-center justify-center pt-10 contact-logo ">
          <a
            href="https://www.linkedin.com/in/sakshi-mishra-7sh26b/"
            target="_blank"
            rel="noopener noreferrer"
            className=" logo "
          >
            <img src={linkedin} width={35} /> LinkedIn
          </a>

          <a
            href="https://github.com/shakshim26"
            target="_blank"
            rel="noopener noreferrer"
            className=" logo"
          >
            <img src={github} className="bg-white rounded-[10px]" width={35} />
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
