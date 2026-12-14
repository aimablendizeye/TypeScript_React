 import { Link } from "react-router";

export default function Navbar () {
  
    return (
        <nav className="flex  gap-10  text-3xl bg-[#FEF6EA] mt-10 pl-20 w-full">
            <Link to="/" className="font-bold">#Vanlife</Link>
            <Link to="About" className="">About</Link>
            <Link to="Vans" className="">Vans</Link>
        </nav>
    )

}