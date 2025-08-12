import React from 'react'
import '../styles/Events.css'

const Events = () => {
  const events2025 = {
    'MAY': [
      {
        logo: '/events/amas.jpg', 
        title: "American Music Awards Gift Bag",
        description: "Exclusive gift bags for music's biggest stars"
      },
      {
        logo: '/events/mothers-day.jpg', 
        title: "Mother's Day In Hollywood Gift Bag",
        description: "Celebrity gifting and brand partnerships for Mother's Day events"
      }
    ],
    'SEPTEMBER': [
      {
        logo: '/events/emmys.webp', 
        title: "Official Emmy Awards Gift Bag",
        description: "Television industry's premier awards show gift experiences"
      }
    ],
    'DECEMBER': [
      {
        logo: '/events/dwts.jpg', 
        title: "Dancing with the Stars Finalists",
        description: "Gift bags going to the finalists on Dancing with the Stars"
      }
    ]
  }

  const events2026 = {
    'FEBRUARY': [
      {
        logo: '/events/grammys.webp', 
        title: "Official Grammy Awards Gift Bag",
        description: "Gift bag and lounge for music's biggest night"
      },
      {
        logo: '/events/ole.png', 
        title: "On Location's Super Bowl Gift Lounge",
        description: "Official hospitality partner of the NFL gift experience"
      }
    ],
    'MARCH': [
      {
        logo: '/events/oscars.png', 
        title: "Oscar Nominees Gift Bag",
        description: "Gift bags going to the top Oscar nominees"
      }
    ]
  }

  const clients = [
    {name: 'THE GRAMMYS', logo: '/home/eventLogos/grammys.png'},
    {name: 'SAG AWARDS', logo: '/home/eventLogos/sagawards.jpg'},
    {name: 'PEOPLE MAGAZINE', logo: '/home/eventLogos/people.png'},
    {name: 'ESPN', logo: '/events/espys.svg'},
    {name: 'INTERNATIONAL EMMYS', logo: '/home/eventLogos/emmys.png'},
    {name: 'ESSENCE', logo: '/home/eventLogos/essence.png'},
    {name: 'MAKERS', logo: '/home/eventLogos/makers.png'},
    {name: 'VOX MEDIA', logo: '/home/eventLogos/vox.png'},
    {name: 'THIS IS US', logo: '/home/eventLogos/thisisus.png'},
    {name: 'SUPER BOWL LVIII', logo: '/home/eventLogos/superbowl_LVIII.png'}
  ]

  const talent = [
    {name: 'JASON MRAZ', category: 'Artist'},
    {name: 'CHANDLER KINNEY', category: 'Actor'},
    {name: 'DANIELLA KARAGACH', category: 'Dancer'},
    {name: 'BO NIX', category: 'Athlete'},
    {name: 'ALIZA PRESSMAN', category: 'Author'},
    {name: 'TAMSEN FADAL', category: 'Author'}
  ]

  return (
    <div className='events-page'>
      <div className='events-hero-section hero-section'>
        <h2 className='pagetitle'>CALENDAR OF EVENTS</h2>
      </div>

      <div className='events-section'>
        <div className='section-container'>
          <div className='timeline-container'>
            
            {/* 2025 Events */}
            <div className='year-section'>
              <div className='year-header'>
                <h2 className='year-title'>2025</h2>
                <div className='year-line'></div>
              </div>
              
              {Object.entries(events2025).map(([month, monthEvents]) => (
                <div key={month} className='month-section'>
                  <div className='month-header'>
                    <h3 className='month-title'>{month}</h3>
                  </div>
                  <div className='month-events'>
                    {monthEvents.map((event, index) => (
                      <div key={index} className='calendar-event-card'>
                        <div className='calendar-event-content'>
                          <div className='calendar-event-logo'>
                            <img src={event.logo} alt={event.title} />
                          </div>
                          <div className='calendar-event-details'>
                            <h4 className='calendar-event-title'>{event.title}</h4>
                            <p className='calendar-event-description'>{event.description}</p>
                          </div>
                        </div>
                        <div className='calendar-event-overlay'></div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* 2026 Events */}
            <div className='year-section'>
              <div className='year-header'>
                <h2 className='year-title'>2026</h2>
                <div className='year-line'></div>
              </div>
              
              {Object.entries(events2026).map(([month, monthEvents]) => (
                <div key={month} className='month-section'>
                  <div className='month-header'>
                    <h3 className='month-title'>{month}</h3>
                  </div>
                  <div className='month-events'>
                    {monthEvents.map((event, index) => (
                      <div key={index} className='calendar-event-card'>
                        <div className='calendar-event-content'>
                          <div className='calendar-event-logo'>
                            <img src={event.logo} alt={event.title} />
                          </div>
                          <div className='calendar-event-details'>
                            <h4 className='calendar-event-title'>{event.title}</h4>
                            <p className='calendar-event-description'>{event.description}</p>
                          </div>
                        </div>
                        <div className='calendar-event-overlay'></div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
          </div>
        </div>
      </div>

      {/* <div className='clients-section'>
        <div className='section-container'>
          <h2 className='section-title'>CLIENTS WE SERVE</h2>
          <div className='clients-intro'>
            <div className='intro-content'>
              <p className='intro-text'>
                Rachael has worked with hundreds of clients across entertainment, media, technology, and lifestyle brands. 
                From major networks to emerging startups, she creates memorable experiences that connect brands with Hollywood's elite.
              </p>
            </div>
          </div>
          
          <div className='clients-grid'>
            {clients.map((client, index) => (
              <div key={index} className='client-card'>
                <div className='client-logo'>
                  <img src={client.logo} alt={client.name} />
                </div>
                <div className='client-name'>
                  <h4>{client.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div> */}

      {/* <div className='talent-section'>
        <div className='section-container'>
          <h2 className='section-title'>FEATURED TALENT</h2>
          <div className='talent-intro'>
            <div className='intro-content'>
              <p className='intro-text'>
                Gift Bags by Rachael has worked with some of entertainment's most influential talent, 
                from Grammy-winning artists to Dancing with the Stars champions, award-winning authors, and professional athletes.
              </p>
            </div>
          </div>
          
          <div className='talent-grid'>
            {talent.map((person, index) => (
              <div key={index} className='talent-card'>
                <div className='talent-content'>
                  <h4 className='talent-name'>{person.name}</h4>
                  <span className='talent-category'>{person.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div> */}
    </div>
  )
}

export default Events