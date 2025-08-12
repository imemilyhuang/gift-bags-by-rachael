import React from 'react'
import "../styles/Home.css"
import "../styles/ScrollGallery.scss"
import { Link } from 'react-router-dom'
import ViralTikToks from '../components/GrammyTikTok.js'
import { FaQuoteLeft, FaLinkedin, FaInstagram, FaTiktok } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Home = () => {
  const eventImages = ['grammys.png', 'makers.png', 'people.png', 'vox.png', 'time.png', 'essence.png', 'sagawards.jpg', 'thisisus.png']

  return (
    <div className='home-page'>
      <div className='hero'>
        <div className='hero-text'>
          <h3>
            <span>Gift Bags</span>
            <span> by Rachael</span>
          </h3>
          <p>Giving the greatest brands world-class exposure.</p>
        </div>
        <div className='hero-images'>
          <img src="/home/hero/smiling-with-product.png" alt="hero" className='hero-image landscape' />
          <img src="/home/hero/superbowl-smiling.jpg" alt="hero" className='hero-image portrait-1' />
          <img src="/home/hero/otterbox-smiling.jpg" alt="hero" className='hero-image portrait-2' />
        </div>
      </div>

      {/* <div className='quote'>
        <div className='left-column'>
          <img src='/home/pi-logo.jpeg' />
          <p>The Philadelphia Inquirer</p>
          <p>2018</p>
        </div>
        <div className='right-column'>
          <h2 style={{color: 'gray'}}>Rachael Cosgrove is the</h2>
          <FaQuoteLeft size={50} color='gray' />
          <h2><span className='bold'>Queen</span> of red-carpet celebrity gifting.</h2>
          <a 
            href="https://www.inquirer.com/philly/columnists/elizabeth_wellington/oscar-gift-bags-rachael-honowitz-cosgrove-academy-awards-lafayette-hill-20180228.html" 
            target="_blank" 
            rel="noopener noreferrer"
            className="read-more-button"
          >
            Read More →
          </a>
        </div>
      </div> */}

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

      <div className='featured-events-section'>
        <div className='section-container'>
          <h2 className='section-title'>FEATURED EVENTS</h2>
          <div className='events-intro'>
            <p className='intro-text'>
              Exclusive behind-the-scenes moments from our most prestigious celebrity gifting events and red carpet experiences
            </p>
          </div>
          <div className='events-grid'>
            <div className='event-card'>
              <div className='event-image-container'>
                <img src="/home/featuredEventsImages/exampleEvent1.jpg" alt="Featured Event 1" className='event-image' />
                <div className='event-overlay'>
                  <h3 className='event-title-home'>EXCLUSIVE EVENT</h3>
                  <p className='event-description-home'>Behind-the-scenes celebrity gifting experience</p>
                </div>
              </div>
            </div>
            <div className='event-card'>
              <div className='event-image-container'>
                <img src="/home/featuredEventsImages/exampleEvent2.jpg" alt="Featured Event 2" className='event-image' />
                <div className='event-overlay'>
                  <h3 className='event-title'>VIP EXPERIENCE</h3>
                  <p className='event-description'>Premium brand partnerships and celebrity connections</p>
                </div>
              </div>
            </div>
            <div className='event-card'>
              <div className='event-image-container'>
                <img src="/home/featuredEventsImages/grammysBillieEilish.jpg" alt="2025 Grammys" className='event-image' />
                <div className='event-overlay'>
                  <h3 className='event-title'>2025 GRAMMYS</h3>
                  <p className='event-description'>Music's biggest night featuring A-list talent</p>
                </div>
              </div>
            </div>
          </div>
          <div className='events-cta'>
            <Link className='btn-primary' to="/events">View All Events →</Link>
          </div>
        </div>
      </div>

      <div className='social-media-section'>
        <div className='section-container'>
          <div className='tiktok-header'>
            <div className='tiktok-info'>
              <h2 className='section-title'>TIKTOK</h2>
              <div className='tiktok-description'>
                <p className='intro-text'>
                  Follow Gift Bags by Rachael on TikTok for exclusive behind-the-scenes content, 
                  celebrity interactions, and the latest from Hollywood's most prestigious events.
                </p>
                <a rel="noopener noreferrer" className='btn-secondary' target="_blank" href='https://www.tiktok.com/@giftbagsbyrachael'>
                  Follow Me →
                </a>
              </div>
            </div>
          </div>
          <div className='tiktok-content-wrapper'>
            <ViralTikToks />
          </div>
        </div>
      </div>

      <div className='social-links-section'>
        <div className='section-container'>
          <h2 className='section-title'>CONNECT WITH US</h2>
          <div className='social-links-grid'>
            <a 
              href="https://www.tiktok.com/@giftbagsbyrachael" 
              target="_blank" 
              rel="noopener noreferrer"
              className='social-link'
            >
              <div className='social-icon'><FaTiktok /></div>
              <span>@GiftBagsByRachael</span>
              <small>TikTok</small>
            </a>
            <a 
              href="https://www.instagram.com/giftbagsbyrachael" 
              target="_blank" 
              rel="noopener noreferrer"
              className='social-link'
            >
              <div className='social-icon'><FaInstagram /></div>
              <span>@GiftBagsByRachael</span>
              <small>Instagram</small>
            </a>
            <a 
              href="https://www.linkedin.com/in/rachaelhonowitz/" 
              target="_blank" 
              rel="noopener noreferrer"
              className='social-link'
            >
              <div className='social-icon'><FaLinkedin /></div>
              <span>Rachael Honowitz</span>
              <small>LinkedIn</small>
            </a>
            <a 
              href="mailto:info@giftbagsbyrachael.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className='social-link'
            >
              <div className='social-icon'><MdEmail /></div>
              <span>info@giftbagsbyrachael.com</span>
              <small>Email</small>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home