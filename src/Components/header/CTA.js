import React from "react";
import './header.css';
import resume from "../../Assets/Viswanand_Full Stack Developer_Resume.pdf";

const CTA = () => {
  return (
    <div className="cta" >
      <a href={resume} download className="btn">
        Download CV
      </a>
      <a href="#contact" className="btn btn-primary gap">
        Let's Talk
      </a>
    </div>
  );
};

export default CTA;
