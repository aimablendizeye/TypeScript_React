 
 import { useParams } from "react-router-dom"
 import {useState, useEffect} from 'react' 
 interface VanType {
    id? : string;
    imageUrl : string;
    price : number
    type? : string;
    name? : string;
    description? : string;
 }
export default function VanDetails () {
   const params = useParams()
   const [van,setVan] =  useState<VanType | null> (null)


   useEffect (() => {
      fetch (`/api/vans/${params.id}`)
                      .then(res => res.json())
                      .then(data => setVan(data.vans))

   },[params.id])
 
    return (
        <div>
           {van ? (
            <div className=" pt-10 flex flex-col gap-3 pl-12">
                <img src={van.imageUrl} className="w-50 rounded"/>
                <p className={` w-fit rounded px-2 py-1 text-2xl ${van.type == "simple" ? "bg-[#0F544F]":"bg-orange-500"}`}>{van.type}</p>
                <p className="font-bold text-2xl">{van.name}</p>
                <p>${van.price}/Day</p>
                

                <p className="w-100 font-semibold text-lg">{van.description}</p>
                <button className="bg-orange-500 w-fit rounded px-3 py-1 text-2xl">Rent this Van </button>
            </div>
            ) : <h2>Loading...</h2>}
        </div>
    )
}