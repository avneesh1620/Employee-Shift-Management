

import React from 'react'
import { MdOutlineArrowRightAlt } from "react-icons/md";
import { WeekList } from '../assets/assets';


const Datechart = ({onThemeToggle, isTheme}) => {
  return (
    <>
        <div className={` datechart w-full h-30 border-b-1 ${isTheme ? 'border-gray-600' : 'border-black'} `}>
                
                <div className='grid grid-cols-[1.7fr_repeat(7,_1fr)] bg-gray-200 h-full'>

                        <div className={`flex flex-col gap-2 items-start p-2 ${isTheme ? 'bg-gray-700' : 'bg-gray-400'} border-r-1 ${isTheme ? 'border-gray-500' : 'border-black'}`}>
                            <h1 className={`font-bold max-md:text-xs ${isTheme ? 'text-gray-400' : ''}`}>W33</h1>
                            <h1 className={`max-md:text-xs ${isTheme ? 'text-white' : ''} `}>$16.5 k</h1>
                            <div className={`flex items-center gap-2 ${isTheme ? 'text-emerald-400' : 'text-emerald-700'} text-sm max-md:text-xs `}>
                                <h1>Weekly Budget</h1>
                                <div><MdOutlineArrowRightAlt /></div>
                            </div>
                        </div> 

                        {WeekList.map((days, index) => (

                            <div key={index} className={`flex flex-col gap-2 p-2 border-r-1 ${isTheme ? 'border-gray-500' : 'border-black'} ${index===1 && (isTheme ? 'bg-gray-600' : 'bg-gray-400')} ${index!==1 && (isTheme ? 'bg-[#2F283B]' : '')}  ${index===6 ? 'border-none' : ''} `}>
                                <h1 className={` font-bold max-md:text-xs ${isTheme ? 'text-gray-400' : ''} `}>{days}</h1>
                                <h1 className={`max-md:text-xs max-md:font-bold ${isTheme ? 'text-white' : ''} `}>{22 + index}</h1>
                                <div className={` flex items-center text-xs ${isTheme ? 'text-gray-400' : ''} `}>
                                    <h1>12ht</h1>
                                    <span>-</span>
                                    <h1>$1.2k</h1>
                                </div>
                            </div>
                        ))}            

                </div>

        </div>
    </>
  )
}

export default Datechart


