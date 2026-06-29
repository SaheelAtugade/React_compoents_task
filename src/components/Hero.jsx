import React from "react";
import heroImg from "../assets/image/hero.png";
import Button from "./Button";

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
        <Button>Start your own journey</Button>
      </div>
    </div>
  );
};

export default Hero;
