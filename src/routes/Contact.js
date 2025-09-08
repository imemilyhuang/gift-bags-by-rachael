import React from 'react'

const Contact = () => {
  return (
    <div className='minHeight100'>
      <div className='hero-section'>
        <h2 className='pagetitle'>CONTACT</h2>
      </div>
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
              <div className='contact-details'>
                <div className='contact-item'>
                  <span className='contact-label'>Email</span>
                  <a href="mailto:info@giftbagsbyrachael.com" className='contact-value'>
                    info@giftbagsbyrachael.com
                  </a>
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
  )
}

export default Contact