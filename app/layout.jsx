import React from 'react'
import '@/styles/globals.css'
const layout = ({children}) => {
  return (
        <React.Fragment>
          
                <html>
                    <body>
                        {children}
                    </body>
                </html>
        </React.Fragment>
  )
}

export default layout