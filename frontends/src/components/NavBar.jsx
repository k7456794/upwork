import React, { useState } from 'react'
import { BsListNested } from 'react-icons/bs'
import SideBar from './SideBar'
import { CiSearch } from 'react-icons/ci'
import { Link } from 'react-router-dom'

const NavBar = () => {
    // Function to handle sidebar toggle
    const [showSidebar, setShowSidebar] = useState(false)

  return (
    <>
            <SideBar show={showSidebar} setShow={setShowSidebar} />
        <nav className="flex relative z-100 items-center p-4 justify-between">
            <div className="flex items-center gap-4">
           <div className="flex items-center gap-1 flex-col cursor-pointer lg:hidden" onClick={() => setShowSidebar(!showSidebar)}>
            <div className={`line w-[20px] h-[2px] bg-black transition-transform duration-300 ${showSidebar ? 'rotate-45 translate-y-[6px] ' : ''}`}></div>
            <div className={`line w-[20px] h-[2px] bg-black transition-opacity duration-300 ${showSidebar ? 'opacity-0' : ''}`}></div>
            <div className={`line w-[20px] h-[2px] bg-black transition-transform duration-300 ${showSidebar ? '-rotate-45 -translate-y-[6px] ' : ''}`}></div>
           </div>

                {/* <BsListNested onClick={()=>setShowSidebar(true)} size={30} cursor={'pointer'} className='block lg:hidden'/> */}
                <img width={100} src="/svgs/logo.svg" alt="Logo"  />
                <ul className="hidden lg:flex unstyled items-center text-sm font-semibold gap-4">
                    <li>Find Talent</li>
                    <li>Find Work</li>
                    <li>Why UpWork</li>
                    <li>what's New</li>
                    <li>Enterprise</li>
                    <li>Pricing</li>
                </ul>
            </div>
            <div className="flex gap-4">
                <button className="bg-transparent hidden lg:block rounded-xl px-4 py-2 cursor-pointer">Log In</button>

                {showSidebar ? <CiSearch size={30} cursor={'pointer'} /> : <Link to={'/sign-up'}> <button className="lg:bg-green-700 bg-transparent lg:text-white text-black rounded-xl px-4 py-2 cursor-pointer">
                     Sign Up 

                </button> </Link>}
                
            </div>
        </nav>
    
    </>
  )
}

export default NavBar