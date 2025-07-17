import { FaFacebookF, FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { Link } from "react-router";
import LogoIcon from "../../../shared/LogoIcon/LogoIcon";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logo and Description */}
        <div>
          <LogoIcon></LogoIcon>
          <p className="mt-2 text-sm">
            A place to share ideas, ask questions, and grow together as a
            community.
          </p>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/terms" className="hover:text-white">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white">
                About Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Icons */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Follow Me</h3>
          <div className="flex gap-4">
            <a
              href="https://github.com/dayalchandra" // change to your GitHub
              target="_blank"
              rel="noreferrer"
              className="hover:text-white text-xl"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com/in/dayalchandra" // change to your LinkedIn
              target="_blank"
              rel="noreferrer"
              className="hover:text-white text-xl"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://facebook.com/dayal.chandra" // change to your Facebook
              target="_blank"
              rel="noreferrer"
              className="hover:text-white text-xl"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://twitter.com/dayalchandra" // optional
              target="_blank"
              rel="noreferrer"
              className="hover:text-white text-xl"
            >
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} TopicTower. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
