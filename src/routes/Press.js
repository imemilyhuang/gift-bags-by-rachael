import React from 'react'
import '../styles/Press.scss'
import Carousel from 'react-bootstrap/Carousel';
import InstagramWidget from '../components/InstagramWidget';
import PressArticle from '../components/press/PressArticle';
import pressData from '../components/press/pressData';
import { useNavigate, useNavigation } from 'react-router-dom';

const Press = () => {

  const navigate = useNavigate()

  const navToPage = data => {
    navigate('view', {state: {data:data}})
  }

  return (
    <div>
      <div className='grid2 sectionSpacing'>
        <div className='textBox'>
          <h2 className='bold marginBottom2'>PRESS</h2>
          <p className='lighter marginBottom1'>
            Rachael's luxury gift bags have been featured at top events like the Essence Black Women in Hollywood Awards, SAG Awards, and Grammys, with press coverage in People, Fortune, and LA Confidential. Her work connects A-list talent with premium brands at Sundance, the White House Correspondents' Dinner, and beyond, creating memorable branded moments.
          </p>
          <p className='lighter'>
          From Oscar Week at the Four Seasons to the TIME 100 Gala, her #giftbagsbyRachael deliver curated luxury. Whether partnering with Tinder or highlighting hometown pride at the Philadelphia Film Festival, Rachael blends high-profile gifting with strategic brand exposure.
          </p>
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
        {
          pressData.map(data =>
            data.type==="long" ?
            <button className='no-style-button press-card' onClick={() => navToPage(data)}>
              <img className='smallerImgPress' src={data.img}/>
              <div className='smallerImgCaption'>
                <h4>{data.title}</h4>
                <p className='lighter' style={{fontSize: '0.8rem'}}>{data.date}</p>
                <p className='lighter' style={{fontSize: '0.8rem'}}>{data.summary}</p>
              </div>
              <p style={{fontSize: '0.8rem'}}>Read More</p>
            </button> :

            <div className='press-card no-pad'>
              <img className='longerImg' src={data.img}/>
              <div className='smallerImgCaption card-desc-text'>
                <h4>{data.title}</h4>
                <p className='lighter' style={{fontSize: '0.8rem'}}>{data.date}</p>
                <p className='lighter' style={{fontSize: '0.8rem'}}>{data.summary}</p>
              </div>
            </div>
          )
        }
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
          <h1 className='bold'>34K</h1>
          <h3>FOLLOWERS</h3>

          <h1 className='bold marginTop3'>911K</h1>
          <h3>LIKES</h3>
        </div>
        <iframe
          src="https://www.tiktok.com/embed/7475867194690194718"
          style={{
            maxWidth: '605px',
            minWidth: '325px',
            width: '100%',
            height: '780px',
            border: 'none',
          }}
          allow="encrypted-media"
        ></iframe>
      </div>
    </div>
  )
}

export default Press