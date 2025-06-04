import React from 'react'
import "../styles/Home.css"
import "../styles/ScrollGallery.scss"
import { Link } from 'react-router-dom'
import ViralTikToks from '../components/GrammyTikTok.js'
import { FaQuoteLeft } from "react-icons/fa";

const Home = () => {
  const eventImages = ['grammys.png', 'makers.png', 'people.png', 'vox.png', 'time.png', 'essence.png', 'sagawards.jpg', 'thisisus.png']

  return (
    <div>
      <div className='hero'>
        <div className='hero-text'>
          <h3>
            <span className='bold-uppercase'>Gift Bags</span>
            <span> by Rachael</span>
          </h3>
          <p>Giving the Greatest Brands World Class Exposure</p>
        </div>
        <div className='hero-images'>
          <img src="/home/hero/smiling-with-product.png" alt="hero" className='hero-image landscape' />
          <img src="/home/hero/many-products.jpeg" alt="hero" className='hero-image portrait-1' />
          <img src="/home/hero/sunglasses.jpeg" alt="hero" className='hero-image portrait-2' />
        </div>
      </div>

      <div className='quote'>
        <div className='left-column'>
          <img src='/home/pi-logo.jpeg' />
          <p>The Philadelphia Inquirer</p>
          <p>2018</p>
        </div>
        <div className='right-column'>
          <h2 style={{color: 'gray'}}>Rachael Cosgrove is the</h2>
          <FaQuoteLeft size={50} color='gray' />
          <h2><span className='bold'>Queen</span> of red-carpet celebrity gifting.</h2>
          <button>Read More →</button>
        </div>
      </div>

      <div className='clientEvents'>
        {/* <div className='logosBox'>
          {
            eventImages.map(imgName => <img key={imgName} src={`/home/eventLogos/${imgName}`} />)
          }
        </div> */}
        {/* <img src='/home/eventLogos/collage.png' className='collage' /> */}
        <h1 className='bold'>CLIENTS</h1>
        <p>Gift Bags By Rachael is a trusted industry leader specializing in events, marketing, consulting, high profile brand and product placement, sponsorship opportunities, entertainment marketing, strategic partnerships, media exposure and more.</p>
        <div className='container'>
          <div className='gallery'>
            {
              [...eventImages, ...eventImages].map(imgName => <img alt="clients" key={imgName} src={`/home/eventLogos/${imgName}`} />)
            }
          </div>
        </div>
        <div className='link'>
          <Link className='buttonlink' to="/events">Learn More →</Link>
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
          <a rel="noopener noreferrer" className='buttonlink' target="_blank" href='https://www.tiktok.com/@giftbagsbyrachael'>Follow Me →</a>
        </div>
      </div>
      {/* TODO: space the tiktoks out more & move them up a bit */}
      <div className='section'>
        <ViralTikToks />
      </div>
    </div>
  );
}

export default Home