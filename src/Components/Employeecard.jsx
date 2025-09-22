import React from 'react'

const Employeecard = ({ profile, name, designation, time, amount, bgColor, textColor, dotColor }) => {
    return (
        <>
            <div className={` ${bgColor} rounded-lg h-30 max-md:h-35 `}>
                <div className='flex flex-col gap-4 ml-0.5'>

                    <div className='flex max-md:flex-col items-center gap-3 mt-2'>
                        <img src={profile} className='w-10 h-10 rounded-full' alt="" />
                        <h1 className={` ${textColor} font-bold text-xs `}>{name}</h1>
                    </div>

                    <div className='flex max-md:flex-col max-md:gap-1 justify-between items-center px-1'>
                        <div className='flex items-center gap-1.5 text-xs'>
                            <h1 className={` ${textColor} `}>{designation}</h1>
                            <div className={` w-1 h-1 mt-1 rounded-full ${dotColor} inline-block `}></div>
                            <h1 className={` ${textColor} `}>{time}</h1>
                        </div>
                        <h1 className={` ${textColor} text-xs `}>{amount}</h1>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Employeecard