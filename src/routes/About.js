import React from 'react'
import '../styles/About.css'
import { Link } from 'react-router-dom'

const About = () => {
  return (
    <div className='minHeight100'>
      <div className='hero-section'>
        <h2 className='pagetitle'>ABOUT</h2>
        <div className='hero-content'>
          <div className='hero-image-container'>
            <img src='/headshot.jpg' className='hero-image-about' alt="Rachael Honowitz" />
            <div className='hero-overlay'></div>
          </div>
          <div className='about-hero-text'>
            <h3 className='hero-subtitle'>Founder & CGO</h3>
            <p className='founder-title'>Chief Gifting Officer</p>
            <p className='intro-text'>
              Rachael Cosgrove is the founder of Gift Bags by Rachael, a boutique gifting and brand partnership agency specializing in highly curated gifting experiences for some of the most high-profile events across entertainment, sports, business and philanthropy.
            </p>
            <p className='intro-text'>
              With over 20 years of experience in marketing, events, celebrity gifting, product placement and strategic brand partnerships, Rachael has established herself as a trusted industry expert and connector with an extensive network of relationships across the media and entertainment landscape.
            </p>
            <div className='cta-section'>
              <Link className='about-cta-button btn-primary' to="/contact">Contact Rachael</Link>
              <p className='cta-text small'>Get your brand in front of the elite!</p>
            </div>
          </div>
        </div>
        
        <div className='hero-extended-section'>
          <p className='intro-text'>
            Rachael began her career at PEOPLE Magazine in New York City in 2002, where she worked on some of the industry's most prestigious events, including the GRAMMYs, Emmy Awards, SAG Awards, Super Bowl, Sundance Film Festival, Fashion Week and White House Correspondents' Weekend. It was there that she discovered the power of connecting brands with influential audiences and developed the relationships that would become the foundation of her business.
          </p>
          <p className='intro-text'>
            Today, Rachael partners with both globally recognized and emerging brands, connecting them with celebrities, professional athletes, industry leaders, tastemakers and influential consumers through thoughtfully curated gifting experiences. Her work spans major awards shows, professional sporting events, exclusive VIP lounges, executive summits, charitable galas and bespoke gifting initiatives.
          </p>
          <p className='intro-text'>
            Known for her personalized approach, discerning eye and ability to bring the right brands and audiences together, Rachael goes beyond traditional gifting to create meaningful brand moments that drive awareness, foster authentic connections and leave lasting impressions.
          </p>
          <p className='intro-text'>
            Her work has been featured in and on PEOPLE, CNN, Food & Wine, Fortune, TIME, Harper's BAZAAR, ESSENCE, Money, Politico, The Hollywood Reporter, Page Six, BuzzFeed, KTLA, Extra and more.
          </p>
        </div>
      </div>

      <div className='stats-section'>
        <div className='tagline-section'>
          <h3>
            Giving the greatest brands world-class exposure.
          </h3>
        </div>
        <div className='stats-container'>
          <div className='stat-card'>
            <h1 className='stat-number'>50+</h1>
            <div className='stat-label'>Brand Partners</div>
          </div>
          <div className='stat-card'>
            <h1 className='stat-number'>20+</h1>
            <div className='stat-label'>Years Experience</div>
          </div>
          <div className='stat-card'>
            <h1 className='stat-number'>100+</h1>
            <div className='stat-label'>Events Served</div>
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
                  className='btn-primary'
                >
                  Learn More →
                </a>
              </div>
            </div>
          </div>

          <div className='charity-section'>
            <h3 className='charity-heading'>Charitable Involvement</h3>
            <div className='charity-grid'>
              <a className='charity-card' href='https://wish.org/la' target='_blank' rel='noopener noreferrer'>
                <h4 className='charity-name'>Make-A-Wish Foundation</h4>
                <p className='charity-role'>Gala Committee</p>
                <span className='charity-link'>Learn More →</span>
              </a>
              <a className='charity-card' href='https://www.socialmediasafety.org/' target='_blank' rel='noopener noreferrer'>
                <h4 className='charity-name'>Organization for Social Media Safety</h4>
                <span className='charity-link'>Learn More →</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About