import React from 'react'
import '../styles/Brands.scss'
import BrandGrid from '../components/brandLogos/BrandGrid'

const Brands = () => {

  return (
    <div>
      <h2 className='heading bold marginBottom2'>BRANDS</h2>
      <BrandGrid />
      <div className='contact'>
        <div className='dark'>
          <h2>Interested in becoming a brand partner?</h2>
        </div>
        <div>
          <h2>CONTACT</h2>
          <p className='bigger'>info@giftbagsbyRachael.com</p>
        </div>
      </div>
    </div>
  )
}

export default Brands