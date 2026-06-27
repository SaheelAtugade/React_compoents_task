import React from "react";
import heroImg from "../assets/image/hero.png";

const Hero = () => {
  return (
    <div className="hero">
      <img src={heroImg}></img>
      <div className="content">
        <h1>Unleash your inner champion today.
        <br />
        All in one place.</h1>
        <p>
          Jion the ultimate tennis experience - where passion meets performance,<br />
          and every swing brings you closer to victory.
        </p>
        <div className="btn">Start your own journey</div>
      </div>
    </div>
  );
};

export default Hero;
