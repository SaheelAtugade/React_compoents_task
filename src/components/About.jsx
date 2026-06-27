import React from "react";
import Capsule from "./Capsule";
import stat1 from "../assets/image/aboutStat-1.png";
import stat2 from "../assets/image/aboutStat-2.png";
import stat3 from "../assets/image/aboutStat-3.png";

const About = () => {
  return (
    <div className="about">
      <div className="heading">
        <Capsule content="About Horizon" />
        <p>
          At Horizon, we don't just play tennis - we live it. Since 2021, our
          club has been a home for players of all levels, from eager beginners
          to seasoned pros.
        </p>
      </div>
      <div className="cards">
        <div className="Card">
          <img src={stat1} alt="" />
        </div>
        <div className="Card">
          <img src={stat2} alt="" />
        </div>
        <div className="Card">
          <img src={stat3} alt="" />
        </div>
        
      </div>
    </div>
  );
};

export default About;
