import React from 'react'
import { CiClock1 } from "react-icons/ci";

const Employeeshiftcard = ({ time1, time2, time3, desc, duration, amount, bgcolor, textcolor1 }) => {
    return (
        <>
            <div className={` h-13 rounded-lg ${bgcolor} `}>

                <div className='flex flex-col gap-2 px-2'>

                    {time2 ? (
                        <div className={` ${textcolor1} text-xs flex items-center mt-1 font-bold `}>
                            <h1>{time1}</h1>
                            <div>-</div>
                            <h1>{time2}</h1>
                        </div>
                    ) : (
                        <div className={` mt-1 font-bold text-xs ${textcolor1} `}>{desc}</div>
                    )}

                    <div className='flex items-center justify-between text-xs'>
                        <div className='flex items-center gap-0.5'>
                            <div className={`${textcolor1}`}><CiClock1 /></div>
                            {desc ? (
                                <div className={` ${textcolor1} flex items-center gap-0.5 text-xs `}>
                                    <h1>{time1}</h1>
                                    <div>-</div>
                                    <h1>{time3}</h1>
                                </div>
                            ) : (
                                <h1>{duration}</h1>
                            )}
                            
                        </div>
                        {time2 && (<h1>{amount}</h1>)}
                    </div>

                </div>

            </div>
        </>
    )
}

export default Employeeshiftcard