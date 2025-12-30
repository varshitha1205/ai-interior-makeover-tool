"use client"
import { UserDetailContext } from '@/app/_context/UserDetailContext'
import { Button } from '@/components/ui/button'
import { UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import Link from 'next/link'
import React, { useContext } from 'react'

function Header() {
    const {userDetail,setUserDetail}=useContext(UserDetailContext);
  return (
    <div className='fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-b dark:border-gray-700 p-3 sm:p-5 shadow-sm'>
      <div className='max-w-7xl mx-auto flex justify-between items-center'>
        <Link href="/" className='flex gap-2 items-center cursor-pointer'>
            <Image src={'/logo.svg'} width={32} height={32} className="sm:w-10 sm:h-10" alt=""/>
            <h2 className='font-bold text-base sm:text-lg text-purple-800'>AI Room Design</h2>
        </Link>

        <div className='flex gap-2 sm:gap-4 items-center'>
            <Link href="/dashboard">
                <Button variant="ghost" className="text-purple-700 hover:text-purple-800 hover:bg-purple-50">
                    Dashboard
                </Button>
            </Link>
            <UserButton afterSignOutUrl="/" />
        </div>
      </div>
    </div>
  )
}

export default Header