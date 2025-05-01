import { useState } from 'react';
import "./ImageCard.css"

const ImageCard = ({ imageName, source }) => {
  const [isFullScreen, setIsFullScreen] = useState(false)
  const [isHover, setIsHover] = useState(false)

  const toggleFullScreen = () => {
    setIsFullScreen(prev => !prev)
  }

  const toggleHover = () => {
    setIsHover(prev => !prev)
  }

  return (
    <>
      <div 
        className="image-card"
        onClick={toggleFullScreen}
      >
        <img 
          className='galleryImg' 
          src={source} 
          alt={imageName} 
          onMouseEnter={toggleHover}
          onMouseLeave={toggleHover}
        />
        {
          isHover &&
          <div className='galleryImgCaption'>
            {imageName.split(".")[0]}
          </div>
        }
      </div>

      {isFullScreen && (
        <div className="fullscreen-overlay" onClick={toggleFullScreen}>
          <div className="fullscreen-image-container">
            <img 
              src={source} 
              alt={imageName} 
              className="fullscreen-image"
            />
            <div className="fullscreen-caption">
              <h4>{imageName.split(".")[0]}</h4>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ImageCard