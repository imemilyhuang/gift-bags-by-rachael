import React from 'react'
import '../styles/About.scss'

const About = () => {
  return (
    <div>
      <div className='grid2 sectionSpacing'>
        <div className='placeHolderImage'>placeholder image</div>
        <div>
          <h2 className='bold marginBottom2'>ABOUT</h2>
          <p>Lorem ipsum odor amet, consectetuer adipiscing elit. Semper nisl suspendisse accumsan ridiculus lectus cubilia justo ac. Nam justo amet sodales nullam augue sit. Aenean et quis conubia viverra nunc posuere.
          <br /><br />Enim himenaeos tincidunt sit metus arcu morbi. Mollis cursus laoreet nascetur class condimentum tortor augue nisl. Nec dignissim cubilia nullam praesent rhoncus efficitur. Sociosqu litora odio lobortis volutpat vel fermentum ipsum ante ligula.
          <br /><br />Mi tortor pulvinar dictum cras neque tempus. Pellentesque penatibus aenean risus dis pretium. Tempor adipiscing tristique vehicula nibh commodo massa. 
          <br /><br />Est nulla ligula dis porttitor aliquet laoreet. Vestibulum libero finibus phasellus etiam faucibus malesuada; duis proin. Purus magnis imperdiet ligula vel etiam. 
          <br /></p>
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