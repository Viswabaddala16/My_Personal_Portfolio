import React from "react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const HeaderSocials = () => {
  return (
    <div className="header__socials">
      <a
        href="https://www.linkedin.com/in/viswanand-baddala-1a382a217/"
        target="_blank"
      >
        <FaLinkedin />
      </a>

      <a href="https://github.com/Viswabaddala16" target="_blank">
        <FaGithub />
      </a>

      <a href="https://www.instagram.com/viswabaddala/" target="_blank">
        <FaInstagram />
      </a>
    </div>
  );
};

export default HeaderSocials;
