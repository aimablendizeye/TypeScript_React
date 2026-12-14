

import { useState, useEffect } from "react"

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
            <img className="w-30  rounded " src={van.imageUrl}  />
                  <div>
                    <p>{van.name}</p>
                    <h1>{van.price}</h1>

                  </div>

                  <p className={`w-fit ${van.type==='simple' ? 'bg-red-300' : 'bg-orange-500' } `}>{van.type}</p>


          </div>
  ))

    return (
     
                <div className="max-w-xl mx-auto grid grid-cols-2 pt-10">
                    {vanElements}

                </div>
    
    )
}