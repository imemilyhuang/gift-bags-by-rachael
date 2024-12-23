import React from 'react'
import '../styles/Brands.scss'

const Brands = () => {
  const brandLogos = ['essentia.png', 'bulletproof.png', 'keys.png', 'ptroth.png', 'shave.png', 'rpco.png', 'chuao.png', 'bombas.png', 'philosophy.png', 'garnier.png', 'lesportsac.png', 'sambasol.png', 'postmates.png', 'nike.png', 'herschel.png', 'foreo.png', 'corkcicle.png', 'rxbar.png']
  return (
    <div>
      <h1 className='heading bold'>BRANDS</h1>
      <div className='brandGrid'>
        {
          brandLogos.map(imgName => <img key={imgName} src={`/brandLogos/${imgName}`} />)
        }
      </div>
      <div className='contact'>
        <div className='dark'>
          <h2>Interested in becoming a brand partner?</h2>
        </div>
        <div>
          <h2>CONTACT</h2>
          <p className='bigger'>email@gmail.com</p>
        </div>
      </div>
    </div>
  )
}

export default Brands