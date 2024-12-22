import React from 'react'
import "../styles/Home.scss"

const Home = () => {
  return (
    <div>
      <div className='hero'>
        <img src="/hero.jpeg" />
        {/* <img src="%PUBLIC_URL%/hero.jpeg" /> */}
        <h1>Gift Bags by</h1>
        <h1 className='spaced-out'>RACHEL</h1>
      </div>
      <div>
        <h3>Rachel Cosgrove is the...</h3>
        <h2><span className='quote'>“</span><span className='underline'>Queen</span> of red-carpet</h2>
        <h2>celebrity gifting.<span className='quote'>”</span></h2>
        <h3>– The Philadelphia Inquirer, 2018</h3>
      </div>
      <button>Read More →</button>
    </div>
  )
}

export default Home