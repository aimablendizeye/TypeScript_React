 import { NavLink } from "react-router-dom";

export default function Navbar () {
  
    return (
        <nav className="flex justify-between items-center gap-10  mt-10 pl-20 w-full">
            <NavLink 
            to="/" 
            className= {({isActive}) => isActive? "" : ""}           
            >#Vanlife
            </NavLink>

            <NavLink 
            to="Host"
             className= {({isActive}) => isActive? "bg-blue-600 text-white px-4 py-2 rounded-lg" : "text-gray-600 hover:bg-gray-100 px-4 py-2 rounded-lg"}
            >Host
            </NavLink>

            <NavLink
             to="About" 
              className= {({isActive}) => isActive? "bg-blue-600 text-white px-4 py-2 rounded-lg" : "text-gray-600 hover:bg-gray-100 px-4 py-2 rounded-lg"}   
             >About
             </NavLink>

            <NavLink 
            to="Vans"  
            className= {({isActive}) => isActive? "bg-blue-600 text-white px-4 py-2 rounded-lg" : "text-gray-600 hover:bg-gray-100 px-4 py-2 rounded-lg"}   
            >Vans
            </NavLink>
        </nav>
    )

}