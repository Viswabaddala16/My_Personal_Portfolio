// Experience.js
import React from "react";
import "./experience.css";
import { BsPatchCheckFill } from "react-icons/bs";

const Experience = () => {
  return (
    <section id="experience">
      <h5>Skills I Have</h5>
      <h2>Experience</h2>

      <div className="container experience__container">
        <div className="frontend__experience">
          {/* <h3>Frontend Development</h3> */}

          <div className="experience__content">
            {[
              ["HTML", "Advanced"],
              ["CSS", "Intermediate"],
              ["JavaScript", "Intermediate"],
              ["React JS", "Intermediate"],
              ["Node JS", "Intermediate"],
              ["Java", "Intermediate"],
              ["MongoDB", "Beginner"],
              ["Tailwind CSS", "Beginner"],
              ["Express.js", "Beginner"],
            ].map(([skill, level]) => (
              <article className="experience__details">
                <BsPatchCheckFill className="experience__icon" />
                <div>
                  <h4>{skill}</h4>
                  <small>{level}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
