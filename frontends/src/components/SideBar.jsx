import React from 'react'
import { SideBarData } from '../data/SIDEbarData'

const SideBar = ({show,setShow}) => {
  return (
    <>
        <div className={`min-h-screen ${show ? 'translate-x-0' : "-translate-x-full"} transition-all bg-white fixed w-full top-0 z-50`}>
            <ul className="unstyled flex mt-15 flex-col">
                {SideBarData?.map((items ,index) => {
                     return       <li key={items.id} className="flex py-7 p-5 justify-between">
                            {items.name}
                     </li> 
                })}
               

            </ul>

        </div>
    
    </>
  )
}

export default SideBar