import React from 'react'
import Datechart from './Datechart'
import Barstaff from './Barstaff'
import Janitors from './Janitors'


const Shiftchart = ({onThemeToggle, isTheme}) => {
    return (
        <>
            <div className='min-h-screen z-5 w-full relative '>
                <div className='flex flex-col w-full absolute overflow-x-auto'>     
                    <div className='w-full'><Datechart onThemeToggle={onThemeToggle} isTheme={isTheme} /></div>
                    <div><Barstaff onThemeToggle={onThemeToggle} isTheme={isTheme} /></div>
                    <div><Janitors onThemeToggle={onThemeToggle} isTheme={isTheme} /></div>
                </div>
            </div>
        </>
    )
}

export default Shiftchart