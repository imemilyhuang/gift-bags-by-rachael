import React from 'react'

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
        <div key={index}>
          <img className='smallerImg' src={images[imageName]} alt={imageName} />
          <div className='smallerImgCaption'>
            {imageName.split(".")[0]}
          </div>
        </div>
      ))}
    </div>
  )
}

export default ImagesGrid