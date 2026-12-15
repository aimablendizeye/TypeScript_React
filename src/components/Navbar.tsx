 import { Link } from "react-router-dom";

export default function Navbar () {
  
    return (
        <nav className="flex justify-between items-center gap-10 bg-[#FEF6EA]  mt-10 pl-20 w-full">
            <Link to="/" className="font-bold text-5xl">#Vanlife</Link>
            <Link to="Host" className="text-3xl  ">Host</Link>
            <Link to="About" className="text-3xl  ">About</Link>
            <Link to="Vans" className="text-3xl pr-20">Vans</Link>
        </nav>
    )

}