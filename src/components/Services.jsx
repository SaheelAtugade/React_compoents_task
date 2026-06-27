import React from "react";
import Capsule from "./Capsule";
import service1 from '../assets/image/service1.png'
import service2 from '../assets/image/service2.png'
import ServiceCard from "./ServiceCard";

const Services = () => {
  return (
    <div className="services">
      <div className="heading">
        <Capsule content="Services" />
        <p>Explore our full range of coaching,<br /> training, and tennis experiences. From <br /> first serve to match point - we've <br />  got the right program for you.</p>
        <div className="btn">Explore More</div>
      </div>
      <ServiceCard image={service1}/>
      <ServiceCard image={service2}/>
    </div>
  );
};

export default Services;
