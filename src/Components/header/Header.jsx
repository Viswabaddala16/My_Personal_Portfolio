import React from "react";
import "./header.css";
import CTA from "./CTA";
import HeaderSocials from "./HeaderSocials";
import ME from "../../Assets/profile photo.jpeg";

const Header = () => {

  const scrollToFooter = (e) => {
    e.preventDefault();
    const footer = document.getElementById("footer");
    if (footer) {
      footer.scrollIntoView({ behavior: "smooth", block: "end" });
    } else {
      // fallback: scroll to bottom of page
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    }
  };
  return (
    <header>
      <div className="container header__container">
        <div className="Info">
          <h5>Hello, I’m</h5>
          <h1>Viswanand</h1>
          <h4 className="text-light">Full Stack Developer</h4><br/>
          <CTA />
        </div>

        <HeaderSocials />

        <div className="me">
          <img src={ME} alt="profile" />
        </div>
        {/* top-right arrow */}
        <a
          href="#footer"
          className="scroll__down"
          aria-label="Scroll to footer"
          onClick={scrollToFooter}
        >
          &#x21E3;
        </a>

      </div>
    </header>
  );
};

export default Header;
