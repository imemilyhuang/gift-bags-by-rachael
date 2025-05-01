import React from 'react'
import ImagesGrid from '../components/gallery/ImagesGrid';
import GalleryCarousel from '../components/gallery/GalleryCarousel';

const Gallery = () => {
  return (
    <div>
      <div className='section sectionSpacing'>
        <h2 className='bold'>GALLERY</h2>
      </div>
      <GalleryCarousel />

      <ImagesGrid />
    </div>
  )
}

export default Gallery