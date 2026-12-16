
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Github } from "./SocialIcons";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-gray-50 dark:bg-neutral-900/40 text-gray-900 dark:text-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-200 dark:border-neutral-800 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm sm:text-base mb-3">
            GET IN TOUCH
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Contact Me
          </h2>
          <p className="text-gray-600 dark:text-neutral-400 text-sm sm:text-base mt-4">
            Have a project in mind? Let's work together!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
          {/* Contact Information */}
          <div className="space-y-6 sm:space-y-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                Let's Talk
              </h3>
              <p className="text-gray-600 dark:text-neutral-400 text-sm sm:text-base leading-relaxed">
                I'm always open to discussing new projects,
                creative ideas, or opportunities to be part
                of your vision.
              </p>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="text-blue-600 dark:text-blue-400 shrink-0 mt-1" size={24} />
              <div className="min-w-0">
                <p className="text-gray-500 dark:text-neutral-400 text-sm">Email</p>
                <a
                  href="mailto:tamannaroherian@gmail.com"
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all sm:break-normal"
                >
                  tamannaroherian@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="text-blue-600 dark:text-blue-400 shrink-0 mt-1" size={24} />
              <div>
                <p className="text-gray-500 dark:text-neutral-400 text-sm">Phone</p>
                <a
                  href="tel:+919896395972"
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  +91 9896395972
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="text-blue-600 dark:text-blue-400 shrink-0 mt-1" size={24} />
              <div>
                <p className="text-gray-500 dark:text-neutral-400 text-sm">Location</p>
                <p>V.P.O Roherian, District Kaithal, Haryana, India</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Github className="text-blue-600 dark:text-blue-400 shrink-0 mt-1" size={24} />
              <div>
                <p className="text-gray-500 dark:text-neutral-400 text-sm">GitHub</p>
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  github.com
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            action="https://formsubmit.co/tamannaroherian@gmail.com"
            method="POST"
            className="space-y-4 sm:space-y-5"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full p-3.5 sm:p-4 rounded-xl bg-white dark:bg-neutral-900 border border-gray-300 dark:border-neutral-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-neutral-500 outline-none focus:border-blue-600 dark:focus:border-blue-400 transition-colors"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full p-3.5 sm:p-4 rounded-xl bg-white dark:bg-neutral-900 border border-gray-300 dark:border-neutral-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-neutral-500 outline-none focus:border-blue-600 dark:focus:border-blue-400 transition-colors"
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              className="w-full p-3.5 sm:p-4 rounded-xl bg-white dark:bg-neutral-900 border border-gray-300 dark:border-neutral-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-neutral-500 outline-none focus:border-blue-600 dark:focus:border-blue-400 transition-colors"
            />

            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              required
              className="w-full p-3.5 sm:p-4 rounded-xl bg-white dark:bg-neutral-900 border border-gray-300 dark:border-neutral-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-neutral-500 outline-none focus:border-blue-600 dark:focus:border-blue-400 transition-colors resize-y"
            />

            <button
              type="submit"
              className="primary-btn w-full sm:w-auto inline-flex items-center justify-center gap-2"
            >
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
