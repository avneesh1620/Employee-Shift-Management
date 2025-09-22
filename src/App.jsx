import React from 'react'
import { useState } from 'react'
import Sidebar from './Components/Sidebar'
import Filterbar from './Components/Filterbar'
import Calendar from './Components/Calendar'
import Shiftchart from './Components/Shiftchart'

const App = () => {

  const [showAdvanceFilter, setShowAdvanceFilter] = useState(false)
  const [theme, setTheme] = useState(false)

  const handleFilterToggle = () => {
    setShowAdvanceFilter(prev => !prev)
  }


  const handleThemeToggle = () => {
    setTheme(prev => !prev)
  }


  return (
    <>
        <div className={`h-200 max-md:h-215 min-h-screen ${theme ? 'bg-[#1E182A]' : 'bg-[#172554]'}`}>
             <div className='flex'>
                  <div className='w-[18%] max-sm:w-[12%] z-50'><Sidebar /></div>
                  {showAdvanceFilter && (
                    <div className='w-[25%]'><Calendar onToggle={handleFilterToggle} isToggle={showAdvanceFilter} /></div>
                  )}
                  <div className='flex-1 p-1'>
                      <Filterbar onToggle={handleFilterToggle} isToggle={showAdvanceFilter} onThemeToggle={handleThemeToggle} isTheme={theme} />
                      <Shiftchart onThemeToggle={handleThemeToggle} isTheme={theme} />
                  </div>
             </div>
        </div>
    </>
  )
}

export default App