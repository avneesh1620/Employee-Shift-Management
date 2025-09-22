

import React from 'react'
import { IoMenu } from "react-icons/io5";
import { GoArrowLeft } from "react-icons/go";
import { SidebarItems } from '../assets/assets.js'



const Sidebar = () => {
  return (
    <>
        <div className='w-full'>

            <div className='relative text-gray-200'>

                    <div className='flex items-center text-gray-300 absolute gap-2 right-0 max-sm:hidden'>
                        <h1 className='text-sm'>Minimize</h1>
                        <div className='text-sm'><GoArrowLeft /></div>
                    </div>

                    <div className='sm:hidden max-sm:static max-sm:text-2xl max-sm:flex max-sm:justify-center max-sm:mt-3'><IoMenu /></div>

                    {/* Sidebar List */}

                    <div className='absolute top-10 right-2 left-0.5 max-sm:left-1.5 max-sm:right-1.5'>
                      {SidebarItems.map(({name, icon : Icons}, index) => (
                          <div key={index} className={`flex rounded-2xl max-sm:justify-center items-center p-3 gap-1.5 ${index===1 ? 'bg-gray-500' : ''}`}>
                              <div className='text-sm max-sm:text-xl'><Icons /></div>
                              <h1 className='text-sm max-sm:hidden'>{name}</h1>
                          </div>
                      ))}
                    </div>


                    {/* User logo and name */}
                    <div className='absolute top-130 flex items-center max-sm:static max-sm:justify-center max-sm:mt-125'>
                        <div><img src="pixel_person.png" className='w-15 h-15' alt="User Profile Pic" /></div>
                        <h1 className='text-sm max-sm:hidden'>Avneesh</h1>
                    </div>

            </div>

        </div>
    </>
  )
}

export default Sidebar