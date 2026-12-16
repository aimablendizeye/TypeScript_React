import { Outlet } from "react-router-dom";




export default function DashBoard () {
    
 return (
    <div className="pl-20 text-2xl font-bold pt-10">
        DashBoard goes here
        <Outlet/>
    </div>
 )
}