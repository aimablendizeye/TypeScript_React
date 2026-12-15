 import { Link } from "react-router";

export default function Navbar () {
  
    return (
        <nav className="flex  gap-10   bg-[#FEF6EA]  mt-10 pl-20 w-full">
            <Link to="/" className="font-bold text-5xl">#Vanlife</Link>
            <Link to="About" className="text-3xl absolute right-60">About</Link>
            <Link to="Vans" className="text-3xl absolute right-36">Vans</Link>
        </nav>
    )

}