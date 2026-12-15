

import { useState, useEffect } from "react"
import { Link } from "react-router-dom";

interface vanInf {
    id: string;
    name : string;
    price? : number;
    description ? : string;
    imageUrl : string;
    type? : string;
}

export default function Vans () {

    const [vansData , setVansData] = useState<vanInf[]> ([])

useEffect (() =>{
                 fetch ("/api/vans")
                 .then (res => res.json())
                 .then (data => setVansData (data.vans))
},[])

  const vanElements = vansData.map (van => (
          <div key={van.id} >
            <Link to={`/vans/${van.id}`}>

             <img className="w-30  rounded " src={van.imageUrl}  />
                  <div className=" text-2xl">
                    <p className="font-bold">{van.name}</p>
                    <h1 className="">${van.price}/Day</h1>

                  </div>

                  <p className={`w-fit rounded px-2 py-1 mb-2 ${van.type==='simple' ? 'bg-red-300' : 'bg-orange-500' } `}>{van.type}</p>

            </Link>
           
          </div>
  ))
    return (
        
       <div>
        <p className="text-3xl font-bold pl-20">Explore Our van Options</p>

           <div className="max-w-xl mx-auto grid grid-cols-2 pt-10 p-2">
                    {vanElements}

           </div>
       </div>
             
    )
}