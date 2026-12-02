import React from 'react'
import '../styles/Events.css'

const Events = () => {
  const seasons = [
    {
      year: '2026',
      months: {
        'FEBRUARY': [
          {
            title: "Mraz Foundation DREAM Event",
            description: "Gift bags for Jason Mraz Foundation's community concert event",
            link: 'https://artcenter.org/event/jmf_dream1/'
          },
        ],
        'SEPTEMBER': [
          {
            title: "Emmys Gift Bag and Backstage Giving Suite",
            description: "Television industry's premier awards show gift experiences"
          },
          {
            title: "Football WAGS event (LA Rams, San Francisco 49ers, NY Jets)",
            description: "Gift bags for the wives and girlfriends (WAGs)"
          },
          {
            title: "Baseball WAGS (Yankees, Denver Nuggets, Arizona Cardinals)",
            description: "Gift bags for the wives and girlfriends (WAGs)"
          },
        ],
        'OCTOBER': [
          {
            title: "Masters of Scale Summit",
            description: "WaitWhat's Masters of Scale podcast, hosted by LinkedIn co-founder Reid Hoffman."
          },
          {
            title: "The Information's WTF Summit",
            description: "Gift bags for a gathering of bold women leaders in tech, media, and finance",
            link: 'https://www.theinformation.com/events/wtf-summit-2026'
          },
          {
            title: "FEME's Annual Event",
            description: "Gift bags for an event connecting top female executives in media and entertainment (FEME) while mentoring emerging talent",
            link: 'https://www.femelosangeles.com/'
          },
        ],
        'DECEMBER': [
          {
            title: "Dancing with the Stars Finalists",
            description: "Gift bags going to the finalists on Dancing with the Stars"
          },
        ],
      }
    },
    {
      year: '2027',
      months: {
        'JANUARY': [
          {
            title: "Golden Globes Gift Bag",
            description: "Celebrating Golden Globes Weekend at The Beverly Hilton"
          },
        ],
        'FEBRUARY': [
          {
            title: "Official GRAMMY Awards® Gift Bag",
            description: "Gift bag and lounge for music's biggest night"
          },
          {
            title: "On Location's Super Bowl Gift Lounge",
            description: "Official hospitality partner of the NFL gift experience"
          },
        ],
        'MARCH': [
          {
            title: "Everyone Wins Gift Bag",
            description: "Independent gift bag going to the top 25 Oscar nominees"
          },
        ],
        'MAY': [
          {
            title: "Mother's Day in Hollywood Gift Bag",
            description: "Celebrity gifting and brand partnerships for Mother's Day events"
          },
        ],
        'SEPTEMBER': [
          {
            title: "Emmys Gift Bag and Backstage Giving Suite",
            description: "Television industry's premier awards show gift experiences"
          },
        ],
        'NOVEMBER': [
          {
            title: "Latin GRAMMY Awards®",
            description: "The Official Backstage Presenter & Performer Gift Lounge for the Latin GRAMMY Awards®"
          },
        ],
      }
    },
  ]

  return (
    <div className='minHeight100'>
      <div className='events-hero-section hero-section'>
        <h2 className='pagetitle'>CALENDAR OF EVENTS</h2>
      </div>

      <div className='events-section'>
        <div className='section-container'>
          <div className='timeline-container'>
            
            {seasons.map(({ year, months }) => (
              <div key={year} className='year-section'>
                <div className='year-header'>
                  <h2 className='year-title'>{year}</h2>
                  <div className='year-line'></div>
                </div>

                {Object.entries(months).map(([month, monthEvents]) => (
                  <div key={month} className='month-section'>
                    <div className='month-header'>
                      <h3 className='month-title'>{month}</h3>
                    </div>
                    <div className='month-events'>
                      {monthEvents.map((event, index) => (
                        <div key={index} className='calendar-event-card'>
                          <div className='calendar-event-content'>
                            <div className='calendar-event-details'>
                              <h4 className='calendar-event-title'>{event.title}</h4>
                              <p className='calendar-event-description'>{event.description}</p>
                              {
                                event.link &&
                                <div className='calendar-event-description-link'>
                                  <a target="_blank" rel="noopener noreferrer" href={event.link}>Learn more</a>
                                </div>
                              }
                            </div>
                          </div>
                          <div className='calendar-event-overlay'></div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Events