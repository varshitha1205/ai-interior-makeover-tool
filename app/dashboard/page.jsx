import React from 'react'
import Listing from './_components/Listing'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Plus, Image, Settings } from 'lucide-react'

function Dashboard() {
  return (
    <div className="min-h-screen">
      <Listing/>
      
      {/* Quick Actions - Always Visible */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-8 mb-20">
        <Link href="/dashboard/create-new">
          <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer border border-purple-100 dark:border-gray-700 text-center">
            <div className="mb-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900 dark:to-blue-900 rounded-lg flex items-center justify-center">
                <Plus className="h-8 sm:h-10 w-8 sm:w-10 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <h3 className="font-semibold text-base sm:text-lg mb-2 dark:text-white">Create New AI Interior Design for your room</h3>
          </div>
        </Link>
        
        <Link href="/dashboard/designs">
          <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer border border-purple-100 dark:border-gray-700">
            <Image className="h-8 sm:h-12 w-8 sm:w-12 text-purple-600 dark:text-purple-400 mb-3 sm:mb-4" />
            <h3 className="font-semibold text-base sm:text-lg mb-2 dark:text-white">My Designs</h3>
            <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm">View all your AI-generated room designs</p>
          </div>
        </Link>
        
        <Link href="/dashboard/settings">
          <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer border border-purple-100 dark:border-gray-700">
            <Settings className="h-8 sm:h-12 w-8 sm:w-12 text-purple-600 dark:text-purple-400 mb-3 sm:mb-4" />
            <h3 className="font-semibold text-base sm:text-lg mb-2 dark:text-white">Settings</h3>
            <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm">Manage your account and preferences</p>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default Dashboard