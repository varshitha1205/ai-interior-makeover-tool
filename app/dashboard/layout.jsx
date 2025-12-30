import React from 'react'
import Header from './_components/Header'

function DashboardLayout({children}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <Header/>
        <div className='pt-16 sm:pt-20 px-4 sm:px-6 md:px-10 lg:px-20 xl:px-40 max-w-7xl mx-auto'> 
          {children}
        </div>
    </div>
  )
}

export default DashboardLayout