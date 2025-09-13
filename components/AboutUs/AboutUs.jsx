import React from 'react'

const AboutUs = () => {
  return (
        <React.Fragment>
          <main>
            <section className='user-info'>
              <div className="info-content">
                <div className="info-image">
                  <img src="assets/images/properties/food5.jpg" alt="" />
                </div>
                <div className="info-text">
                  <div className="info-text-column">
                      <h2>ADDRESS <br /> AND HOURS</h2>
                    <p>660 S Hope Street, Los Angeles, CA, 90071</p>
                    <p>Sunday 5pm-9pm <br />
                    Monday 4pm-9pm <br />
                    Tuesday-Thursday 11:30am-2:30pm & 4pm-9pm <br />
                    Friday 4pm-10pm <br />
                    Saturday 5pm-9pm <br />
                    </p>
                    <p>Image from freepak</p>
                  </div>
                  
                  <div className="info-sub-image">
                    <img src="assets/images/properties/food2.jpg" alt="" />
                  </div>
                </div>
                
              </div>
            </section>
          </main>
        </React.Fragment>
  )
}

export default AboutUs