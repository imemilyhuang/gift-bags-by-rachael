import React from 'react'
import ImageCard from './ImageCard';

const ImagesGrid = () => {

  const importAll = (r) => {
    let images = {};
    r.keys().map((item, index) => { images[item.replace('./', '')] = r(item); });
    return images;
  };
  
  const images = importAll(require.context('./images', false, /\.(png|jpe?g|svg|webp)$/))

  return (
    <div className='grid3 sectionSpacing'>
      {Object.keys(images).map((imageName, index) => (
        <ImageCard key={index} imageName={imageName.split(".")[0]} source={images[imageName]} />
      ))}
    </div>
  )
}

export default ImagesGrid