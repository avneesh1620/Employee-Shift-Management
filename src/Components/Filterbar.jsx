import React from 'react'
import { useState } from 'react'
import { CiClock2 } from "react-icons/ci";
import { MdOutlineGroup } from "react-icons/md";
import { CiFilter } from "react-icons/ci";
import { MdDarkMode } from "react-icons/md";
import { FaCaretDown } from "react-icons/fa";
import { IoMdMenu } from "react-icons/io";
import { MdOutlineLightMode } from "react-icons/md";

const Filterbar = ({ onToggle, isToggle, onThemeToggle, isTheme }) => {


    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleMenuToggle = () => {
        setIsMenuOpen(prev => !prev);
    };


    return (
        <>
            <div className={`${isTheme ? 'bg-[#2F283B]' : 'bg-gray-200'} w-full rounded-t-2xl border-b-1 ${isTheme ? 'border-gray-400' : 'border-black'} `}>

                <div className='max-lg:flex max-lg:justify-end max-lg:mr-2 lg:hidden p-3'>
                    <button onClick={handleMenuToggle} className={` ${isTheme ? 'text-white' : ''} text-2xl cursor-pointer `}><IoMdMenu /></button>
                </div>

                {/* Main div */}
                <div className='max-lg:hidden flex items-center justify-between p-1.5 max-lg:p-0.5 relative '>

                    {/* Box 1 */}
                    <div className='flex items-center justify-center gap-3 max-lg:gap-1'>

                        {/* Staff View and Shift View */}
                        <div className={`${isTheme ? 'bg-gray-900' : 'bg-gray-300'} flex gap-1 items-center justify-center p-1 max-lg:p-0.5 rounded-2xl`}>
                            <div className='flex items-center gap-1 text-xs'>
                                <div className={`${isTheme ? 'text-white' : ''}`}><CiClock2 /></div>
                                <h1 className={`${isTheme ? 'text-white' : ''}`}>Shift View</h1>
                            </div>
                            <div className={`flex items-center gap-1 text-xs ${isTheme ? 'bg-gray-600' : 'bg-white'} rounded-3xl p-2 max-lg:p-1 ${isTheme ? 'text-white' : ''} `}>
                                <div><MdOutlineGroup /></div>
                                <h1>Staff View</h1>
                            </div>
                        </div>

                        {/* Filter Status All */}
                        <div className={`${isToggle ? 'hidden' : 'text-xs flex items-center gap-1 p-3 max-lg:p-1.5 rounded-2xl'} ${isTheme ? 'bg-gray-900' : 'bg-gray-300'}`}>
                            <div className={`${isTheme ? 'text-white' : ''}`}><CiFilter /></div>
                            <h1 className={`${isTheme ? 'text-white' : ''}`}>Status</h1>
                            <h1 className={`${isTheme ? 'text-white' : ''} font-bold`}>All</h1>
                        </div>

                        {/* Filter Team All */}
                        <div className={`${isToggle ? 'hidden' : 'text-xs flex items-center gap-1 p-3 max-lg:p-1.5 rounded-2xl'} ${isTheme ? 'bg-gray-900' : 'bg-gray-300'}`}>
                            <div className={`${isTheme ? 'text-white' : ''}`}><CiFilter /></div>
                            <h1 className={`${isTheme ? 'text-white' : ''}`}>Team</h1>
                            <h1 className={`${isTheme ? 'text-white' : ''} font-bold`}>All</h1>
                        </div>

                        {/* Advance Filter */}
                        <button onClick={onToggle} className={`text-xs ${isTheme ? 'text-emerald-300' : 'text-emerald-600'} underline cursor-pointer`}>+ Advance Filter</button>

                    </div>

                    {/* Box2 */}
                    <div>
                        <button onClick={onThemeToggle} className={`flex items-center gap-1.5 p-3 max-lg:p-0.5 max-lg:px-0.5 ${isTheme ? 'bg-white' : 'bg-black'} rounded-2xl cursor-pointer`}>
                            <div className={` ${isTheme ? 'text-black' : 'text-white'}`}>{isTheme ? <MdOutlineLightMode /> : <MdDarkMode />}</div>
                            <h1 className={`text-xs ${isTheme ? 'text-black' : 'text-white'} mb-0.5`}>{isTheme ? 'Light Mode' : 'Dark Mode'}</h1>
                        </button>
                    </div>

                    {/* Box 3 */}
                    <div className='flex gap-2'>
                        <div className={`flex items-center justify-center p-1 max-lg:py-1 gap-2 ${isTheme ? 'bg-gray-900' : 'bg-gray-300'} rounded-2xl text-xs`}>
                            <div className={`${isTheme ? 'text-white' : ''}`}>Week</div>
                            <div className={` ${isTheme ? 'bg-gray-600' : 'bg-white'} ${isTheme ? 'text-white' : ''} rounded-3xl p-2 max-lg:py-0.5 `}>Month</div>
                        </div>

                        <div className={`flex items-center justify-center gap-1 text-xs p-2 max-lg:px-1 ${isTheme ? 'bg-gray-900' : 'bg-gray-300'} rounded-2xl`}>
                            <h1 className={`${isTheme ? 'text-white' : ''} font-bold`}>Current Week</h1>
                            <div className={`${isTheme ? 'text-white' : ''}`}><FaCaretDown /></div>
                        </div>
                    </div>

                </div>

            </div>


            {/* Mobile Slider View */}
            {isMenuOpen && (
                <div className=' lg:hidden absolute right-0 w-1/2 z-9 h-200 bg-gray-700 overflow-x-auto transform -translate-x-1 transition-transform duration-700 ease-in-out '>

                    <div className='flex flex-col p-4 gap-8'>

                        {/* Shift View and Staff View */}
                        <div className={`${isTheme ? 'bg-gray-900' : 'bg-gray-300'} flex gap-3 items-center justify-center p-2 rounded-2xl`}>
                            <div className='flex items-center gap-1 text-sm'>
                                <div className={`${isTheme ? 'text-white' : ''}`}><CiClock2 /></div>
                                <h1 className={`${isTheme ? 'text-white' : ''}`}>Shift View</h1>
                            </div>
                            <div className={`flex items-center gap-1 text-sm ${isTheme ? 'bg-gray-600' : 'bg-white'} rounded-xl p-2 ${isTheme ? 'text-white' : ''} `}>
                                <div><MdOutlineGroup /></div>
                                <h1>Staff View</h1>
                            </div>
                        </div>


                        {/* Filter Status All */}
                        <div className={`${isToggle ? 'hidden' : 'text-sm flex items-center justify-center gap-1 p-2 rounded-2xl'} ${isTheme ? 'bg-gray-900' : 'bg-gray-300'}`}>
                            <div className={`${isTheme ? 'text-white' : ''} mt-1 p-2`}><CiFilter /></div>
                            <h1 className={`${isTheme ? 'text-white' : ''} p-2`}>Status</h1>
                            <h1 className={`${isTheme ? 'text-white' : ''} font-bold p-2`}>All</h1>
                        </div>


                        {/* Filter Team All */}
                        <div className={`${isToggle ? 'hidden' : 'text-sm flex items-center justify-center gap-1 p-2 rounded-2xl'} ${isTheme ? 'bg-gray-900' : 'bg-gray-300'}`}>
                            <div className={`${isTheme ? 'text-white' : ''} mt-1 p-2`}><CiFilter /></div>
                            <h1 className={`${isTheme ? 'text-white' : ''} p-2`}>Team</h1>
                            <h1 className={`${isTheme ? 'text-white' : ''} font-bold p-2`}>All</h1>
                        </div>

                        {/* Advance Filter */}
                        <button onClick={onToggle} className={`text-sm ${isTheme ? 'text-emerald-700' : 'text-black'} cursor-pointer bg-gray-300 p-4 rounded-2xl`}> Advance Filter</button>

                        {/* Dark Mode Button */}
                        <button onClick={onThemeToggle} className={`flex items-center justify-center gap-1.5 p-4 ${isTheme ? 'bg-white' : 'bg-black'} rounded-2xl cursor-pointer`}>
                            <div className={` ${isTheme ? 'text-black' : 'text-white'}`}>{isTheme ? <MdOutlineLightMode /> : <MdDarkMode />}</div>
                            <h1 className={`text-sm ${isTheme ? 'text-black' : 'text-white'} mb-0.5`}>{isTheme ? 'Light Mode' : 'Dark Mode'}</h1>
                        </button>

                        {/* Week and Month */}
                        <div className={`flex items-center justify-center p-2 gap-2 ${isTheme ? 'bg-gray-900' : 'bg-gray-300'} rounded-2xl text-sm`}>
                            <div className={`${isTheme ? 'text-white' : ''}`}>Week</div>
                            <div className={` ${isTheme ? 'bg-gray-600' : 'bg-white'} ${isTheme ? 'text-white' : ''} rounded-xl p-2 `}>Month</div>
                        </div>

                        {/* Current Week */}
                        <div className={`flex items-center justify-center gap-1 text-sm p-4 ${isTheme ? 'bg-gray-900' : 'bg-gray-300'} rounded-2xl`}>
                            <h1 className={`${isTheme ? 'text-white' : ''}`}>Current Week</h1>
                            <div className={`${isTheme ? 'text-white' : ''}`}><FaCaretDown /></div>
                        </div>

                    </div>

                </div>
            )}

        </>
    )
}

export default Filterbar














