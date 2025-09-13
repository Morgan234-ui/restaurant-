import AmenitiesSecton from '@/components/Home/AmenitiesSecton'
import CityLivingSection from '@/components/Home/CityLivingSection'
import HeaderRest from '@/components/HeaderRest'
import React from 'react'

const page = () => {
  return (
        <React.Fragment>
          <HeaderRest />
          <main>
            <CityLivingSection />
            <AmenitiesSecton />
          </main>
            
        </React.Fragment>
  )
}

export default page