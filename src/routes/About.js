import React from 'react'
import '../styles/About.css'

const About = () => {
  return (
    <div className='about-page'>
      <div className='hero-section'>
        <h2 className='pagetitle'>ABOUT</h2>
        <div className='hero-content'>
          <div className='hero-image-container'>
            <img src='/headshot.jpg' className='hero-image' alt="Rachael Honowitz" />
            <div className='hero-overlay'></div>
          </div>
          <div className='about-hero-text'>
            <h3 className='about-hero-subtitle hero-subtitle'>Premier Brand Connector</h3>
            <p className='hero-description'>
              Gift Bags by Rachael is a "brand connector" and trusted industry leader with 20+ years of experience in marketing, events, consulting, product placement, sponsorship opportunities, and more. Rachael started her career at PEOPLE Magazine in 2002, in New York City, where she learned from the best in the business and worked on major events like the SAG Awards, Grammys, Sundance, Super Bowl, Emmys, Fashion Week, Country Music Awards, White House Correspondents' Weekend and more.
            </p>
            <div className='cta-section'>
              <button className='about-cta-button btn-primary'>Contact Rachael</button>
              <p className='cta-text'>Get your brand in front of the elite!</p>
            </div>
          </div>
        </div>
        
        <div className='hero-extended-section'>
          <div className='hero-extended-content'>
            <p className='hero-description'>
              She established many relationships in the magazine, media and entertainment landscape and quickly learned the power that celebrities have to influence consumers. Rachael gets products into the hands of these celebrities, managers, agents and VIPS through her relationships and access to various tastemakers in film, music, tv, health and wellness experts and the overall entertainment industry- and in turn, increases her clients brand awareness while creating lasting impressions. Her work has been featured on CNN, Food & Wine, Money Magazine, ESSENCE, Harper's Bazaar, People Magazine, Fortune Magazine, TIME, Politico, KTLA, Extra! People Style Watch, and more.
            </p>
          </div>
        </div>
      </div>

      <div className='stats-section'>
        <div className='stats-container'>
          <div className='stat-card'>
            <div className='about-stat-number stat-number'>500+</div>
            <div className='about-stat-label stat-label'>Brand Partners</div>
          </div>
          <div className='stat-card'>
            <div className='about-stat-number stat-number'>20+</div>
            <div className='about-stat-label stat-label'>Years Experience</div>
          </div>
          <div className='stat-card'>
            <div className='about-stat-number stat-number'>1000+</div>
            <div className='about-stat-label stat-label'>Events Served</div>
          </div>
        </div>
        <div className='tagline-section'>
          <h3 className='tagline'>
            Giving the Greatest <span className='highlight'>BRANDS</span> World Class <span className='highlight'>EXPOSURE</span>
          </h3>
        </div>
      </div>

      <div className='services-section'>
        <div className='section-container'>
          <h2 className='about-section-title section-title'>SERVICES</h2>
          <div className='services-grid'>
            <div className='service-card'>
              <div className='service-image-container'>
                <img src='/services/gift-bags.jpg' alt="Celebrity Gift Bags" className='service-image' />
                <div className='service-overlay'>
                  <div className='service-content'>
                    <h3 className='service-title'>Celebrity Gift Bags</h3>
                    <p className='service-description'>Curated luxury gift bags for A-list events and celebrities</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className='service-card'>
              <div className='service-image-container'>
                <img src='/services/gift-lounge.jpg' alt="Gift Lounges" className='service-image' />
                <div className='service-overlay'>
                  <div className='service-content'>
                    <h3 className='service-title'>Gift Lounges</h3>
                    <p className='service-description'>Exclusive gifting experiences at premier events</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className='service-card'>
              <div className='service-image-container'>
                <img src='/services/branded-integrations.jpg' alt="Branded Integrations" className='service-image' />
                <div className='service-overlay'>
                  <div className='service-content'>
                    <h3 className='service-title'>Branded Integrations</h3>
                    <p className='service-description'>Strategic brand placement and partnership opportunities</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className='service-card'>
              <div className='service-image-container'>
                <img src='/services/influencer-content.jpg' alt="Influencer Content" className='service-image' />
                <div className='service-overlay'>
                  <div className='service-content'>
                    <h3 className='service-title'>Influencer Content</h3>
                    <p className='service-description'>Celebrity endorsements and social media amplification</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className='service-card'>
              <div className='service-image-container'>
                <img src='/services/event-sponsorship.jpg' alt="Event Sponsorship" className='service-image' />
                <div className='service-overlay'>
                  <div className='service-content'>
                    <h3 className='service-title'>Event Sponsorship</h3>
                    <p className='service-description'>Strategic sponsorship opportunities at major entertainment events</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className='service-card'>
              <div className='service-image-container'>
                <img src='/services/book-launch.jpg' alt="Book Launch Gift Bags" className='service-image' />
                <div className='service-overlay'>
                  <div className='service-content'>
                    <h3 className='service-title'>Book Launch Gift Bags</h3>
                    <p className='service-description'>Specialized gifting for author events and book launches</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className='service-card'>
              <div className='service-image-container'>
                <img src='/services/premiere-gifts.jpg' alt="Premiere Gift Bags" className='service-image' />
                <div className='service-overlay'>
                  <div className='service-content'>
                    <h3 className='service-title'>Premiere Gift Bags</h3>
                    <p className='service-description'>VIP gift experiences for movie and TV premieres</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='honors-section'>
        <div className='section-container'>
          <h2 className='about-section-title section-title'>HONORS & RECOGNITION</h2>
          <div className='wash-u-honor'>
            <div className='honor-content'>
              <div className='honor-image'>
                <img src='/honors/wash-u-power-women.jpg' alt="Washington University Olin Power of Women" />
              </div>
              <div className='honor-text'>
                <h3 className='honor-title'>Washington University Olin School of Business</h3>
                <h4 className='honor-subtitle'>Power of Women in Business</h4>
                <p className='honor-description'>
                  An inspiring evening of connection, stories, and celebration that brought together female business leaders to share stories of impact and success with one another.
                </p>
                <a 
                  href='https://www.linkedin.com/posts/wustl-olin-business-school_washuolin-alumnae-womeninbusiness-ugcPost-7242288249165996032-jmV5' 
                  target='_blank' 
                  rel='noopener noreferrer'
                  className='honor-link btn-primary'
                >
                  Learn More →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About