import React from 'react'
import "../styles/Home.scss"
import { Link } from 'react-router-dom'

const Home = () => {
  const eventImages = ['grammys.png', 'makers.png', 'people.png', 'vox.png', 'time.png', 'essence.png', 'sagawards.jpg', 'thisisus.png']

  return (
    <div>
      <div className='hero'>
        <img src="/home/hero.jpeg" />
        {/* <img src="%PUBLIC_URL%/hero.jpeg" /> */}
        <h1>Gift Bags by</h1>
        <h1 className='spaced-out'>RACHAEL</h1>
      </div>

      <div className='quote'>
        <h3>Rachael Cosgrove is the...</h3>
        <h1>“<span className='bold'>Queen</span> of red-carpet</h1>
        <h1>celebrity gifting.”</h1>
        <h4 className='normal'>– The Philadelphia Inquirer, 2018</h4>
        {/* <button>Read More →</button> */}
      </div>

      <div className='clientEvents'>
        {/* <div className='logosBox'>
          {
            eventImages.map(imgName => <img key={imgName} src={`/home/eventLogos/${imgName}`} />)
          }
        </div> */}
        {/* <img src='/home/eventLogos/collage.png' className='collage' /> */}
        <h1 className='bold'>CLIENTS</h1>
        <div className='gallery'>
          {
            eventImages.map(imgName => <img key={imgName} src={`/home/eventLogos/${imgName}`} />)
          }
        </div>
        <div className='link'>
          <Link className='bigger' to="/events">Learn More →</Link>
        </div>
      </div>

      <div className='events'>
        <div className='event'>
          <img src="/home/featuredEventsImages/exampleEvent1.jpg" alt="Event 1" className='eventImage' />
          <h1 className='eventText'>EVENT 1</h1>
        </div>
        <div className='event'>
          <img src="/home/featuredEventsImages/exampleEvent2.jpg" alt="Event 1" className='eventImage' />
          <h1 className='eventText'>EVENT 2</h1>
        </div>
        <div className='event'>
          <img src="/home/featuredEventsImages/grammysBillieEilish.jpg" alt="Event 1" className='eventImage' />
          <h1 className='eventText'>2025 Grammys</h1>
        </div>
      </div>

      <div className='tiktok'>
        <div className='link'>
          <h1 style={{marginBottom: '1rem'}} className='bold'>TIKTOK</h1>
          <a className='bigger' target="_blank" href='https://www.tiktok.com/@giftbagsbyrachael'>Follow Me →</a>
        </div>
        <div className='videos'>
          <a className='placeholder' target="_blank" rel="noopener noreferrer" href='https://www.tiktok.com/@giftbagsbyrachael/video/7194497308183088427'>
            <h1>Viral TikTok Video 1</h1>
          </a>
          <a className='placeholder' target="_blank" rel="noopener noreferrer" href='https://www.tiktok.com/@giftbagsbyrachael/video/7079113621690731819'>
            <h1>Viral TikTok Video 2</h1>
        </a>
        </div>
      </div>
    </div>
  )
}

export default Home