
import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaRegCopyright,
  FaGithub,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-10/12 mx-auto text-gray-300 py-12 px-6">
      {/* Top Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Logo & About */}
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <Image src="/assets/logo.svg" alt="logo" width={45} height={45} />
            <h2 className="text-xl font-bold text-white">Car Doctor</h2>
          </div>
          <p className="text-sm leading-relaxed">
            Full-stack web developer passionate about building modern web apps.  
            Turning ideas into scalable solutions 🚀.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-[#ff3811] transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-[#ff3811] transition">
                Projects
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#ff3811] transition">
                About Me
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#ff3811] transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Services / Skills */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">Expertise</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-[#ff3811] transition cursor-pointer">
              Web Development
            </li>
            <li className="hover:text-[#ff3811] transition cursor-pointer">
              API Integration
            </li>
            <li className="hover:text-[#ff3811] transition cursor-pointer">
              UI/UX Design
            </li>
            <li className="hover:text-[#ff3811] transition cursor-pointer">
              Database Management
            </li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">Follow Me</h4>
          <div className="flex gap-5 text-xl">
            <a
              href="https://facebook.com/md.nur.alom.882377"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#ff3811] transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://github.com/mdnur3330"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#ff3811] transition"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/nur-alom1/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#ff3811] transition"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#ff3811] transition"
            >
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm">
        <div className="flex flex-col sm:flex-row justify-center items-center gap-2 text-gray-400">
          <FaRegCopyright className="text-xs" />
          <span>
            {new Date().getFullYear()} Nur Alom — All Rights Reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
