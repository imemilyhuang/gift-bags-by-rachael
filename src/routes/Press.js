import React from 'react'
import '../styles/Press.scss'
import Carousel from 'react-bootstrap/Carousel';
import InstagramWidget from '../components/InstagramWidget';

const Press = () => {
  return (
    <div>
      <div className='grid2 sectionSpacing'>
        <div className='textBox'>
          <h2 className='bold marginBottom2'>PRESS</h2>
          <p className='lighter marginBottom1'>Lorem ipsum odor amet, consectetuer adipiscing elit. Semper nisl suspendisse accumsan ridiculus lectus cubilia justo ac. Nam justo amet sodales nullam augue sit. Aenean et quis conubia viverra nunc posuere.</p>
          <p className='lighter'>Enim himenaeos tincidunt sit metus arcu morbi. Mollis cursus laoreet nascetur class condimentum tortor augue nisl. Nec dignissim cubilia nullam praesent rhoncus efficitur. Sociosqu litora odio lobortis volutpat vel fermentum ipsum ante ligula.</p>
        </div>
        <Carousel className='caroselHolder' fade={true} wrap={true}>
          <Carousel.Item>
            <div className='imgPlacehold red'>this is image 1</div>
            <Carousel.Caption className='imgCaption' bsPrefix='blub'>
              <p>an image caption for #1 goes here</p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <div className='imgPlacehold blue'>this is image 2</div>
            <Carousel.Caption className='imgCaption' bsPrefix='blub'>
              <p>an image caption for #2 goes here</p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <div className='imgPlacehold green'>this is image 3</div>
            <Carousel.Caption className='imgCaption' bsPrefix='blub'>
              <p>an image caption for #3 goes here</p>
            </Carousel.Caption>
          </Carousel.Item>

        </Carousel>
      </div>

      <div className='grid3 sectionSpacing'>
        <div>
          <div className='smallerImg'>img 1</div>
          <div className='smallerImgCaption'>
            title 1
          </div>
        </div>
        
        <div>
          <div className='smallerImg'>img 2</div>
          <div className='smallerImgCaption'>
            title 2
          </div>
        </div>
        <div>
          <div className='smallerImg'>img 3</div>
          <div className='smallerImgCaption'>
            title 3
          </div>
        </div>
        <div>
          <div className='smallerImg'>img 4</div>
          <div className='smallerImgCaption'>
            title 4
          </div>
        </div>
        <div>
          <div className='smallerImg'>img 5</div>
          <div className='smallerImgCaption'>
            title 5
          </div>
        </div>
        <div>
          <div className='smallerImg'>img 6</div>
          <div className='smallerImgCaption'>
            title 6
          </div>
        </div>
      </div>

      <div className='sectionSpacing flexCol alignCenter'>
        <h2 className='bold margin1'>SOCIAL MEDIA</h2>
        <p>LightWidget feed below, must upgrade one-time $15 to run on actual website, unlimited views and refreshes every 30 minutes</p>
        {/* LightWidget WIDGET */}
        <script src="https://cdn.lightwidget.com/widgets/lightwidget.js"></script>
        <iframe src="//lightwidget.com/widgets/bdfd9bc1bf3e5671ab80d8297cbc9132.html" 
          allowtransparency="true" className='lightwidget-widget widgetBox'></iframe>

        <p>EmbedSocial feed below, refreshes every day, 5000 views/month</p>
        <p>Free plan doesn't have custom CSS (but can remove most text elements to keep style as consistent as possible)</p>
        <p>upgrade is $29/month for unlimited views & custom CSS</p>
        <InstagramWidget />
      </div>

      <div className='sectionSpacing grid2'>
        <div className='flexCol alignCenter' style={{alignSelf: 'center'}}>
          <h1 className='bold'>XXK</h1>
          <h3>FOLLOWERS</h3>

          <h1 className='bold marginTop3'>XXK</h1>
          <h3>LIKES</h3>
        </div>
        <div className='videoBox'>
          tiktok carousel
        </div>
      </div>
    </div>
  )
}

export default Press