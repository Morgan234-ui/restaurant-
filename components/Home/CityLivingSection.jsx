import React from 'react'

const CityLivingSection = () => {
  return (
        <React.Fragment>
            <main>
                {/* City Living Section */}
                <section className="citySection">
                    <div className="cityContent">
                        <div className="cityText">
                            <p className='citySubtitle'>A charming restuarant tucked into a vibrant neighborhood</p>
                            <h2>Satisfy Your Appetite in the Heart of the City</h2>
                            <p>wake up to the sounds of City life, explore nearby local restaurants,
                                walk to local markets, and experience the authentic culture of vibrant local living.
                            </p>
                        </div>
                        <div className="cityImage">
                            <div className="apartmentInterior">
                                <img src="assets/images/properties/food7.jpg" alt="" />
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </React.Fragment>
  )
}

export default CityLivingSection