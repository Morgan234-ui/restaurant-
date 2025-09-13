import AboutUs from '@/components/AboutUs/AboutUs'
import Header from '@/components/Header'
import React from 'react'

const page = () => {
  return (
        <React.Fragment>
            <Header />
            <main>
              <AboutUs />
            </main>
        </React.Fragment>
  )
}

export default page