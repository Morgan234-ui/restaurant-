import React from 'react'

const Hero = () => {
  return (
        <React.Fragment>
            <main>
           <section className="hero">
                <div className="heroContent">
                    <div className="heroText">
                        <p className='subtitle'>Unique taste aroma to light up your appetite for more</p>
                        <h1 className='heroTitle'>
                            Find Your Next <br />
                            Kitchen Away From <br />
                            Home
                        </h1>
                        <div className="rating">
                            <span className='stars'>⭐⭐⭐⭐⭐</span>
                            <span>4.8 rated in Nigeria </span>
                        </div>
                        <p className='heroDescription'>discover the true taste of an
                             african meal outside your home</p>
                             <button className="ctaBtn">View Menu</button>
                    </div>
                </div>
                <div className="heroImage">
                    <div className="modernHouse">
                        <img src="assets/images/properties/food11.jpg" alt="" />
                        <div className="poolArea">
                            <img src="assets/images/properties/food1.jpg" alt="" />
                        </div>
                    </div>
                </div>
           </section>
           </main>
        </React.Fragment>
  )
}

export default Hero