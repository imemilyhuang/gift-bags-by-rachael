import React from 'react'
import ImageCard from './ImageCard';
import captions from './captions';
import { trackWindowScroll } from 'react-lazy-load-image-component';

const ImagesGrid = ({ scrollPosition }) => {
  const importAll = (r) => {
    let images = {};
    r.keys().forEach((item, index) => { images[item.replace('./', '')] = r(item); });
    return images;
  };
  
  const images = importAll(require.context('./images', false, /\.(png|jpe?g|svg|webp)$/))

  // Captioned (newest) images first, then the rest alphabetically
  const featured = Object.keys(captions).filter(name => images[name])
  const imageNames = [...featured, ...Object.keys(images).filter(name => !captions[name])]

  return (
    <div className='grid3 sectionSpacing'>
      {imageNames.map((imageName) => (
        <ImageCard scrollPosition={scrollPosition} key={imageName} imageName={imageName} caption={captions[imageName]} source={images[imageName]} />
      ))}
    </div>
  )
}

export default trackWindowScroll(ImagesGrid)