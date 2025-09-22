import React from 'react'
import { IoMdArrowDropdown } from "react-icons/io";
import { IoMdSettings } from "react-icons/io";
import Employeecard from './Employeecard';
import Employeeshiftcard from './Employeeshiftcard';

const Barstaff = ({onThemeToggle, isTheme}) => {
    return (
        <>
            <div className={` barstaff h-74 max-md:h-84 ${isTheme ? 'bg-[#2F283B]' : 'bg-gray-400'} `}>

                <div className='flex flex-col'>

                    {/* Bar Staff Heading */}
                    <div className={` h-10 ${isTheme ? 'bg-gray-900' : 'bg-white'} flex justify-between items-center px-2 `}>
                        <div className={`flex items-center gap-1 ${isTheme ? 'text-white' : ''} `}>
                            <div className='text-lg mt-1'><IoMdArrowDropdown /></div>
                            <h1>Bar Staff</h1>
                            <h1>(2)</h1>
                        </div>
                        <div className={` ${isTheme ? 'text-white' : ''} ${isTheme ? 'bg-gray-700' : ''} p-1.5 rounded-lg `}>
                            <IoMdSettings />
                        </div>
                    </div>


                    {/* Employee Card 1 Carol Saragosa */}
                    <div className={` mt-1 grid grid-cols-[1.7fr_repeat(7,_1fr)] border-b-1 border-gray-700 `}>

                        {/* Row 1 */}
                        <div className={` p-0.5 border-r-1 border-gray-700 `}><Employeecard profile={'carol.jpg'} name={'Carol Saragosa'} designation={'Waitress'} time={'16h'} amount={'$800'} bgColor={isTheme ? 'bg-gray-600' : 'bg-white'} textColor={isTheme ? 'text-white' : 'text-black'} dotColor={isTheme ? 'bg-white' : 'bg-gray-500'} /></div>

                        {/* Row 2 */}
                        <div className={`p-0.5 border-r-1 border-gray-700 `}><Employeeshiftcard time1={'08:00'} time2={'12:00'} duration={'3.5h'} amount={'$80'} bgcolor={isTheme ? 'bg-[#45A9A0]' : 'bg-emerald-200'} textcolor1={isTheme ? 'text-white' : ''} /></div>

                        {/* Row 3 */}
                        <div className='p-0.5 opacity-0 border-r-1 border-gray-700'><Employeeshiftcard time1={'08:00'} time2={'12:00'} duration={'3.5h'} amount={'$80'} bgcolor={isTheme ? 'bg-[#45A9A0]' : 'bg-emerald-200'} /></div>

                        {/* Row 4 */}
                        <div className='p-0.5 border-r-1 border-l-1 border-gray-700'><Employeeshiftcard time1={'08:00'} time2={'12:00'} duration={'3.5h'} amount={'$80'} bgcolor={isTheme ? 'bg-[#45A9A0]' : 'bg-emerald-200'} textcolor1={isTheme ? 'text-white' : ''} /></div>

                        {/* Row 5 */}
                        <div className='p-0.5 flex justify-between flex-col border-r-1 border-gray-700'>

                            <div><Employeeshiftcard desc={'On Leave'} time1={'08:00'} time3={'16:00'} bgcolor={isTheme ? 'bg-gray-900' : 'bg-pink-200'} textcolor1={isTheme ? 'text-white' : ''} /></div>

                            <div><Employeeshiftcard time1={'08:00'} time2={'12:00'} duration={'3.5h'} amount={'$80'} bgcolor={isTheme ? 'bg-[#45A9A0]' : 'bg-emerald-200'} textcolor1={isTheme ? 'text-white' : ''} /></div>

                        </div>

                        {/* Row 6 */}
                        <div className='p-0.5 flex justify-between flex-col gap-2 border-r-1 border-gray-700'>

                            <div><Employeeshiftcard time1={'08:00'} time2={'12:00'} duration={'3.5h'} amount={'$80'} bgcolor={isTheme ? 'bg-[#B07C48]' : 'bg-yellow-100'} textcolor1={isTheme ? 'text-white' : ''} /></div>

                            <div><Employeeshiftcard time1={'08:00'} time2={'12:00'} duration={'3.5h'} amount={'$80'} bgcolor={isTheme ? 'bg-[#B07C48]' : 'bg-yellow-100'} textcolor1={isTheme ? 'text-white' : ''} /></div>

                        </div>

                        {/* Row 7 */} 
                        <div className='p-0.5 flex justify-between flex-col gap-2 border-r-1 border-gray-700'>

                            <div><Employeeshiftcard time1={'08:00'} time2={'12:00'} duration={'3.5h'} amount={'$80'} bgcolor={isTheme ? 'bg-[#45A9A0]' : 'bg-emerald-200'} textcolor1={isTheme ? 'text-white' : ''} /></div>

                            <div><Employeeshiftcard time1={'08:00'} time2={'12:00'} duration={'3.5h'} amount={'$80'} bgcolor={isTheme ? 'bg-[#B07C48]' : 'bg-yellow-100'} textcolor1={isTheme ? 'text-white' : ''} /></div>

                        </div>

                        {/* Row 8 */}
                        <div className='p-0.5 border-r-1 border-gray-700'><Employeeshiftcard time1={'08:00'} time2={'12:00'} duration={'3.5h'} amount={'$80'} bgcolor={isTheme ? 'bg-[#B07C48]' : 'bg-yellow-100'} textcolor1={isTheme ? 'text-white' : ''} /></div>


                    </div>


                    {/* Employee Card 2 John Smith */}
                    <div className='grid grid-cols-[1.7fr_repeat(7,_1fr)]'>

                        {/* Row 1 */}
                        <div className='p-0.5 border-r-1 border-gray-700'><Employeecard profile={'john.webp'} name={'John Smith'} designation={'Waiter'} time={'16h'} amount={'$800'} bgColor={isTheme ? 'bg-gray-600' : 'bg-white'} textColor={isTheme ? 'text-white' : 'text-black'} dotColor={isTheme ? 'bg-white' : 'bg-gray-500'}  /></div>

                        {/* Row 2 */}
                        <div className='p-0.5 border-r-1 border-gray-700'><Employeeshiftcard time1={'08:00'} time2={'12:00'} duration={'3.5h'} amount={'$80'} bgcolor={isTheme ? 'bg-[#45A9A0]' : 'bg-emerald-200'} textcolor1={isTheme ? 'text-white' : ''} /></div>

                        {/* Row 3 */}
                        <div className='p-0.5 opacity-0 border-r-1 border-gray-700'><Employeeshiftcard time1={'08:00'} time2={'12:00'} duration={'3.5h'} amount={'$80'} bgcolor={isTheme ? 'bg-[#45A9A0]' : 'bg-emerald-200'} textcolor1={isTheme ? 'text-white' : ''} /></div>

                        {/* Row 4 */}
                        <div className='p-0.5 border-r-1 border-l-1 border-gray-700'><Employeeshiftcard time1={'08:00'} time2={'12:00'} duration={'3.5h'} amount={'$80'} bgcolor={isTheme ? 'bg-[#45A9A0]' : 'bg-emerald-200'} textcolor1={isTheme ? 'text-white' : ''}  /></div>

                        {/* Row 5 */}
                        <div className='p-0.5 flex justify-between flex-col gap-2 border-r-1 border-gray-700'>

                            <div><Employeeshiftcard desc={'On Leave'} time1={'08:00'} time3={'16:00'} bgcolor={isTheme ? 'bg-gray-900' : 'bg-pink-200'} textcolor1={isTheme ? 'text-white' : ''} /></div>

                            <div><Employeeshiftcard time1={'08:00'} time2={'12:00'} duration={'3.5h'} amount={'$80'} bgcolor={isTheme ? 'bg-[#45A9A0]' : 'bg-emerald-200'} textcolor1={isTheme ? 'text-white' : ''} /></div>

                        </div>

                        {/* Row 6 */}
                        <div className='p-0.5 flex justify-between flex-col gap-2 border-r-1 border-gray-700'>

                            <div><Employeeshiftcard time1={'08:00'} time2={'12:00'} duration={'3.5h'} amount={'$80'} bgcolor={isTheme ? 'bg-[#B07C48]' : 'bg-yellow-100'} textcolor1={isTheme ? 'text-white' : ''}/></div>

                            <div><Employeeshiftcard time1={'08:00'} time2={'12:00'} duration={'3.5h'} amount={'$80'} bgcolor={isTheme ? 'bg-[#B07C48]' : 'bg-yellow-100'} textcolor1={isTheme ? 'text-white' : ''} /></div>

                        </div>

                        {/* Row 7 */}
                        <div className='p-0.5 flex justify-between flex-col gap-2 border-r-1 border-gray-700'>

                            <div><Employeeshiftcard time1={'08:00'} time2={'12:00'} duration={'3.5h'} amount={'$80'} bgcolor={isTheme ? 'bg-[#45A9A0]' : 'bg-emerald-200'} textcolor1={isTheme ? 'text-white' : ''}/></div>

                            <div><Employeeshiftcard time1={'08:00'} time2={'12:00'} duration={'3.5h'} amount={'$80'} bgcolor={isTheme ? 'bg-[#B07C48]' : 'bg-yellow-100'} textcolor1={isTheme ? 'text-white' : ''} /></div>

                        </div>

                        {/* Row 8 */}
                        <div className='p-0.5 border-r-1 border-gray-700'><Employeeshiftcard time1={'08:00'} time2={'12:00'} duration={'3.5h'} amount={'$80'} bgcolor={isTheme ? 'bg-[#B07C48]' : 'bg-yellow-100'} textcolor1={isTheme ? 'text-white' : ''} /></div>


                    </div>

                </div>

            </div>
        </>
    )
}

export default Barstaff