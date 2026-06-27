import React from 'react'


const AboutStats = (props) => {
  return (
    <div className='aboutStats'>
      <h6>A few more facts about us in numbers</h6>
      <div className="stats">
        <div className="stat">
          <h1>12,000+</h1>
          <p>Hours of play annually</p>
        </div>
        <div className="stat">
          <h1>89%</h1>
          <p>Player Retention Rate</p>
        </div>
        <div className="stat">
          <h1>1,200+</h1>
          <p>Active Members</p>
        </div>
        <div className="stat">
          <h1>125+</h1>
          <p>Annual Tournaments</p>
        </div>
      </div>
      <hr/>
    </div>
  )
}

export default AboutStats