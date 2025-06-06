import React from 'react'
import '../styles/Events.css'

const Events = () => {
  const events2025 = {
    'MAY': [
      {
        logo: '/eventLogos/amas.png', 
        title: "AMERICAN MUSIC AWARDS GIFT BAG",
        description: "Exclusive gift bags for music's biggest stars"
      },
      {
        logo: '/eventLogos/mothers-day.png', 
        title: "MOTHER'S DAY IN HOLLYWOOD GIFT BAG",
        description: "Celebrity gifting and brand partnerships for Mother's Day events"
      },
      {
        logo: '/eventLogos/thewrap.png', 
        title: "THE WRAP HONORS HOLLYWOOD'S TOP 25 SHOWRUNNERS",
        description: "Gift bags for Emmy Season's top showrunners celebration"
      }
    ],
    'JULY': [
      {
        logo: '/eventLogos/espys.png', 
        title: "ESPYS ATHLETE LOUNGE",
        description: "Exclusive gifting lounge for top athletes and sports personalities"
      }
    ],
    'SEPTEMBER': [
      {
        logo: '/eventLogos/emmys.png', 
        title: "OFFICIAL EMMY AWARDS GIFT BAG",
        description: "Television industry's premier awards show gift experiences"
      }
    ],
    'DECEMBER': [
      {
        logo: '/eventLogos/dwts.png', 
        title: "DANCING WITH THE STARS FINALISTS",
        description: "Gift bags going to the finalists on Dancing with the Stars"
      }
    ]
  }

  const events2026 = {
    'FEBRUARY': [
      {
        logo: '/eventLogos/grammys.png', 
        title: "OFFICIAL GRAMMY AWARDS GIFT BAG",
        description: "Gift bag and lounge for music's biggest night"
      },
      {
        logo: '/eventLogos/superbowl.png', 
        title: "ON LOCATION'S SUPER BOWL GIFT LOUNGE",
        description: "Official hospitality partner of the NFL gift experience"
      }
    ],
    'MARCH': [
      {
        logo: '/eventLogos/oscars.png', 
        title: "OSCAR NOMINEES GIFT BAG",
        description: "Gift bags going to the top Oscar nominees"
      }
    ]
  }

  const clients = [
    {name: 'THE GRAMMYS', logo: '/eventLogos/grammys.png'},
    {name: 'SAG AWARDS', logo: '/eventLogos/sagawards.jpg'},
    {name: 'PEOPLE MAGAZINE', logo: '/eventLogos/people.png'},
    {name: 'FORTUNE 40 UNDER 40', logo: '/eventLogos/fortune.png'},
    {name: 'TIME 100', logo: '/eventLogos/time.png'},
    {name: 'ESPN', logo: '/eventLogos/espys.png'},
    {name: 'IMDB', logo: '/eventLogos/imdb.png'},
    {name: 'WALL STREET JOURNAL', logo: '/eventLogos/wsj.png'},
    {name: 'INTERNATIONAL EMMYS', logo: '/eventLogos/emmys.png'},
    {name: 'RFK HUMAN RIGHTS FOUNDATION', logo: '/eventLogos/rfk.png'},
    {name: 'WESTWOOD ONE', logo: '/eventLogos/westwood.png'},
    {name: 'ESSENCE', logo: '/eventLogos/essence.png'},
    {name: 'MAKERS', logo: '/eventLogos/makers.png'},
    {name: 'VOX MEDIA', logo: '/eventLogos/vox.png'},
    {name: 'SUNDANCE FILM FESTIVAL', logo: '/eventLogos/sundance.png'},
    {name: 'THIS IS US', logo: '/eventLogos/thisisus.png'}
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
                      <div key={index} className='event-card'>
                        <div className='event-content'>
                          <div className='event-logo'>
                            <img src={event.logo} alt={event.title} />
                          </div>
                          <div className='event-details'>
                            <h4 className='event-title'>{event.title}</h4>
                            <p className='event-description'>{event.description}</p>
                          </div>
                        </div>
                        <div className='event-overlay'></div>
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
                      <div key={index} className='event-card'>
                        <div className='event-content'>
                          <div className='event-logo'>
                            <img src={event.logo} alt={event.title} />
                          </div>
                          <div className='event-details'>
                            <h4 className='event-title'>{event.title}</h4>
                            <p className='event-description'>{event.description}</p>
                          </div>
                        </div>
                        <div className='event-overlay'></div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
          </div>
        </div>
      </div>

      <div className='clients-section'>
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
      </div>

      <div className='talent-section'>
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
      </div>
    </div>
  )
}

export default Events