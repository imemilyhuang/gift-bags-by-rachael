import React from 'react'
import '../styles/Brands.css'
import BrandGrid from '../components/brandLogos/BrandGrid'

const Brands = () => {

  return (
    <div className='brands-page'>
      <div className='hero-section'>
        <h2 className='pagetitle'>BRAND PARTNERS</h2>
        <div className='brands-intro'>
          <p className='intro-text'>
            From luxury fashion to cutting-edge technology, wellness products to gourmet foods, 
            our diverse portfolio represents the best brands across every industry seeking authentic celebrity endorsement.
            I've had the pleasure of working with these amazing brands below — and I'm always excited to connect with new ones!
          </p>
        </div>
      </div>

      <div className='brands-section'>
        <div className='section-container'>
          <BrandGrid />
        </div>
      </div>

      <div className='partnership-section'>
        <div className='section-container'>
          <div className='partnership-content'>
            <div className='partnership-card'>
              <div className='card-icon'>
                <div className='icon-circle'>
                  <span>💼</span>
                </div>
              </div>
              <h3 className='card-title'>Strategic Placement</h3>
              <p className='card-description'>
                Your products in the hands of A-list celebrities at major entertainment events, 
                creating authentic moments and organic social media buzz.
              </p>
            </div>
            
            <div className='partnership-card'>
              <div className='card-icon'>
                <div className='icon-circle'>
                  <span>📱</span>
                </div>
              </div>
              <h3 className='card-title'>Social Amplification</h3>
              <p className='card-description'>
                Celebrities naturally share their favorite products on social media, 
                giving your brand millions of impressions and authentic endorsements.
              </p>
            </div>
            
            <div className='partnership-card'>
              <div className='card-icon'>
                <div className='icon-circle'>
                  <span>🎯</span>
                </div>
              </div>
              <h3 className='card-title'>Targeted Exposure</h3>
              <p className='card-description'>
                Access to specific demographics and audiences through carefully curated 
                celebrity partnerships and premium event placements.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className='contact-section'>
        <div className='section-container'>
          <div className='contact-grid'>
            <div className='contact-card cta-card'>
              <div className='cta-content'>
                <h2 className='cta-title'>Ready to Partner?</h2>
                <p className='cta-description'>
                  Join hundreds of brands that have gained world-class exposure through our celebrity gifting experiences.
                </p>
                <p className='cta-description'>
                  Let's discuss how we can elevate your brand's presence.
                </p>
              </div>
            </div>
            
            <div className='contact-card info-card'>
              <div className='info-content'>
                <h2 className='info-title'>CONTACT</h2>
                <div className='contact-details'>
                  <div className='contact-item'>
                    <span className='contact-label'>Email</span>
                    <a href="mailto:info@giftbagsbyrachael.com" className='contact-value'>
                      info@giftbagsbyrachael.com
                    </a>
                  </div>
                  <div className='contact-item'>
                    <span className='contact-label'>Location</span>
                    <span className='contact-value'>Los Angeles, CA</span>
                    <span className='contact-value'>New York, NY</span>
                  </div>
                </div>
                <p className='contact-note'>
                  If you have a product you would like considered for inclusion in an upcoming event, or if you have an upcoming red carpet that is in need of my services, please feel free to get in touch!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Brands