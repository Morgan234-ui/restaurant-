
import Header from '@/components/Header'
import React from 'react'
import Hero from '@/components/Home/Hero'
import FeaturesGrid from '@/components/Home/FeaturesGrid'
import AmenitiesSecton from '@/components/Home/AmenitiesSecton'
import CityLivingSection from '@/components/Home/CityLivingSection'
import BookingSection from '@/components/Booking/BookingSection'


const page = () => {
  return (
       <React.Fragment>
       
         <Header />
        <main>
          <Hero />
          <FeaturesGrid />
          {/* <AmenitiesSecton /> */}
          {/* <CityLivingSection /> */}
          {/* <BookingSection /> */}
        </main>
      
       </React.Fragment>
  )
}

export default page