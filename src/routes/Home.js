import React from 'react'
import "../styles/Home.scss"

const Home = () => {
  const clientImages = ['grammys.png', 'makers.png', 'people.png', 'vox.png', 'time.png', 'essence.png', 'sagawards.jpg', 'thisisus.png']

  return (
    <div>
      <div className='hero'>
        <img src="/home/hero.jpeg" />
        {/* <img src="%PUBLIC_URL%/hero.jpeg" /> */}
        <h1>Gift Bags by</h1>
        <h1 className='spaced-out'>RACHAEL</h1>
      </div>

      <div className='quote'>
        <h2>Rachael Cosgrove is the...</h2>
        <h1>“<span className='underline'>Queen</span> of red-carpet</h1>
        <h1>celebrity gifting.”</h1>
        <h3 className='normal'>– The Philadelphia Inquirer, 2018</h3>
        {/* <button>Read More →</button> */}
      </div>

      <div className='clients'>
        {/* <div className='logosBox'>
          {
            clientImages.map(imgName => <img key={imgName} src={`/home/clientLogos/${imgName}`} />)
          }
        </div> */}
        {/* <img src='/home/clientLogos/collage.png' /> */}
        <h1>CLIENTS</h1>
        <div className='gallery'>
          {
            clientImages.map(imgName => <img key={imgName} src={`/home/clientLogos/${imgName}`} />)
          }
        </div>
      </div>
    </div>
  )
}

export default Home