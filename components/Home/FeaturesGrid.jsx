import React from 'react'

const FeaturesGrid = () => {
  return (
        <React.Fragment>
            <main>
               {/* { Features Grid } */}
               <section className='featureSection'>
                <div className="featureGrid">
                    <div className="featureCard">
                        <h3>Everything you need for a comfortable and mouth watering meal</h3>
                        <p>Carefully curated delicacies to enhance your appetite</p>
                        <div className="featureImages">
                            <div className="featureImg1">
                                <img src="assets/images/properties/ibo11.jpg" alt="" />
                            </div>
                            <div className="featureImg2">
                                <img src="assets/images/properties/ibo17.jpg" alt="" />
                            </div>
                            <div className="featureImg3">
                                <img src="assets/images/properties/ibo5.jpg" alt="" />
                            </div>
                            <div className="featureImg4">
                                <img src="assets/images/properties/ibo6.jpg" alt="" />
                            </div>
                        </div>
                        <div className="featureLabels">
                            <span>Thoughtful Menu</span>
                            <span>Prime Location</span>
                            <span>Fast, Reliable WiFi</span>
                        </div>
                    </div>
                </div>
               </section>
            </main>
        </React.Fragment>
  )
}

export default FeaturesGrid