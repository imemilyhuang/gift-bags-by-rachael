import React from 'react'
import '../styles/Events.scss'

const Events = () => {
  const eventData = [
    {month: 'MAY', logo: 'logos go here', title: ["DANCING WITH THE STARS"]},
    {month: "JUL", logo: 'logos go here', title: ["GRAMMY'S", "SUPER BOWL GIFT LOUNGE"]},
    {month: "SEP", logo: 'logos go here', title: ["GIFT BAGS FOR TOP OSCAR NOMINEES", ""]},
    {month: "DEC", logo: 'logos go here', title: ["MOTHER'S DAY IN HOLLYWOOD", ""]},
    {month: "JUL", logo: 'logos go here', title: ["ESPY'S ATHLETE LOUNGE", ""]},
  ]

  const clients = [
    {name: 'THE GRAMMYS', logo: 'grammys.png'},
    {name: 'MAKERS', logo: 'makers.png'},
    {name: 'PEOPLE', logo: 'people.png'},
    {name: 'VOX', logo: 'vox.png'},
    {name: 'TIME', logo: 'time.png'},
    {name: 'ESSENCE', logo: 'essence.png'},
    {name: 'SCREEN ACTORS GUILD', logo: 'sagawards.jpg'},
    {name: 'THIS IS US', logo: 'thisisus.png'}
  ]

  return (
    <div>
      <div className='section sectionSpacing'>
        <h2 className='bold marginBottom2'>CALENDAR OF EVENTS</h2>
        <h2>2025</h2>
        <div className='eventGrid'>
          {
            eventData.map(item => <>
            <div className='blackBox flexCol alignCenter justifyCenter'><h2>{item.month}</h2></div>
            <div className='grayBox'>{item.logo}</div>
            <div className='flexCol titles justifyCenter'>{item.title.map(eventTitle => <h3>{eventTitle}</h3>)}</div>
          </>)
          }
        </div>
      </div>
      <div className='section sectionSpacing flexCol gap2'>
        <h2 className='bold'>CLIENTS WE SERVE</h2>
        <div className='placeHolderImage'></div>
        <p className='lighter'>RACHEL HAS WORKED WITH HUNDREDS OF CLIENTS IN A VARIETY OF CATEGORIES. THEY INCLUDE:</p>
        <div className='grid3'>
          {
            clients.map(client =>
              <div className='grayBox flexCol alignCenter justifyCenter'>
                <h3 className='lighter textCenter'>{client.name}</h3>
              </div>)
          }
        </div>
      </div>
    </div>
  )
}

export default Events