import React from 'react'
import Carousel from 'react-bootstrap/Carousel';

const Gallery = () => {
  return (
    <div>
      <div className='section sectionSpacing'>
        <h2 className='bold'>GALLERY</h2>
      </div>
      <div className='section sectionSpacing'>
        <Carousel className='caroselHolder' fade={true} wrap={true}>
          <Carousel.Item>
            <div className='wideImgPlacehold red'>this is image 1</div>
            <Carousel.Caption className='imgCaption' bsPrefix='blub'>
              <p>an image caption for #1 goes here</p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <div className='wideImgPlacehold blue'>this is image 2</div>
            <Carousel.Caption className='imgCaption' bsPrefix='blub'>
              <p>an image caption for #2 goes here</p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <div className='wideImgPlacehold green'>this is image 3</div>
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
    </div>
  )
}

export default Gallery