import React from 'react'
import '../styles/About.scss'

const About = () => {
  return (
    <div>
      <div className='grid2 sectionSpacing'>
        <img src='/headshot.jpg' className='placeHolderImage' />
        <div>
          <h2 className='bold marginBottom2'>ABOUT</h2>
          <p>
          Gift Bags by Rachael is a premier "brand connector" with 15+ years in marketing, events, and celebrity product placement. After launching her career at PEOPLE Magazine working major events like the Grammys and SAG Awards, Rachael built unparalleled access to tastemakers across film, music, TV, health/wellness, and the entertainment industry.

<br/>
<br/>
Through strategic relationships with celebrities, agents, and VIPs, she creates powerful brand impressions that have been featured in CNN, Fortune, ESSENCE, and more. Whether placing products at awards shows or securing media coverage, Rachael delivers exceptional visibility. Contact her to get your brand in front of Hollywood's elite!

          </p>
        </div>
      </div>
      <div className='grid2 sectionSpacingBig'>
        <div className='flexCol alignCenter marginTB3'>
          <h1 className='bold'>XXX</h1>
          <h3 className='marginBottom2'>BRAND PARTNERS</h3>
          <h1 className='bold'>XXX</h1>
          <h3>CLIENTS SERVED</h3>
        </div>
        <div className='flexCol alignCenter justifyCenter placeHolderImage'>
          <h3>GIVING THE GREATEST<br/><b>BRANDS</b> WORLD CLASS <b>EXPOSURE.</b></h3>
        </div>
      </div>
      <div className='section sectionSpacingBig'>
        <h2 className='bold marginBottom2'>OFFERINGS/SERVICES</h2>
        <div className='grid2'>
          <div className='flexCol alignCenter justifyCenter placeHolderImage'>
            <h3>GIFT BAGS</h3>
          </div>
          <div className='flexCol alignCenter justifyCenter placeHolderImage'>
            <h3>GIFT LOUNGES</h3>
          </div>
          <div className='flexCol alignCenter justifyCenter placeHolderImage'>
            <h3>BRANDED<br/>INTEGRATIONS</h3>
          </div>
          <div className='flexCol alignCenter justifyCenter placeHolderImage'>
            <h3>INFLUENCER<br/>CONTENT</h3>
          </div>
        </div>
      </div>
      <div className='section sectionSpacingBig'>
        <h2 className='bold marginBottom2'>HONORS</h2>
        <div className='placeHolderImage'>
          Rotating slideshow goes here
        </div>
      </div>
    </div>
  )
}

export default About