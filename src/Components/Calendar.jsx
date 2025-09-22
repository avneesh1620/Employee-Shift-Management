import React from 'react'
import { CiFilter } from "react-icons/ci";
import { IoCloseOutline } from "react-icons/io5";


const Calendar = ({ onToggle, isToggle }) => {
    return (
        <>
            <div className='bg-white rounded-t-2xl min-h-screen max-lg:text-xs w-full'>

                <div className='flex flex-col'>

                    {/* Heading */}
                    <div className='flex items-center justify-between px-3 mt-3'>
                        <div className='text-2xl'><CiFilter /></div>
                        <h1 className='text-xl -tracking-tight'>Advance Filter</h1>
                        <button onClick={onToggle} className={` cursor-pointer w-8 h-8 bg-gray-300 text-lg flex items-center justify-center rounded-xl`}><IoCloseOutline /></button>
                    </div>

                    <hr className='mt-2.5' />

                    {/* Calendar */}
                    <div className='flex justify-center px-5 mt-7'>
                        <div className='grid grid-cols-7 gap-7 text-center'>
                            <div>SUN</div>
                            <div>MON</div>
                            <div>TUE</div>
                            <div>WED</div>
                            <div>THU</div>
                            <div>FRI</div>
                            <div>SAT</div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>1</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>2</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>3</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>4</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>5</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>6</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>7</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>18</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>9</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>10</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>11</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>12</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>13</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>14</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>15</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>16</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>17</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>18</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>19</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>20</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>21</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>22</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>23</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>24</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>25</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>26</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>27</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>28</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>29</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>30</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>
                            <div className='flex flex-col gap-2 items-center'>
                                <div>31</div>
                                <div className='flex gap-1'>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                    <span className='w-1.5 h-1.5 rounded-full inline-block bg-green-500'></span>
                                </div>
                            </div>

                        </div>

                    </div>


                    {/* Buttons */}
                    <div className='mt-15 flex justify-between gap-2 w-full px-2'>
                        <button className='w-[50%] bg-red-500 p-3 rounded-3xl cursor-pointer'>Filter</button>
                        <button className='w-[50%] bg-green-500 rounded-3xl cursor-pointer'>Apply</button>
                    </div>


                </div>

            </div>
        </>
    )
}

export default Calendar