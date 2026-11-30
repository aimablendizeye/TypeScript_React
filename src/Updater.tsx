



// import { useState, type ChangeEvent } from "react"
// type CarProps = {
//     year : string;
//     make : string;
//     modal : string;

// }




// export default function Updater () {

//     const [car, setCar] = useState<CarProps>({
//                                year : "2025",
//                                make : "ford",
//                                modal : "Mustang"
//     })

//     function changing (event:ChangeEvent<HTMLInputElement>) {
//         setCar(car =>({...car,year : event.target.value}))
//     }

//     return (
//         <div className="flex flex-col gap-3">
//             <p className="font-bold text-2xl"> My favolite car : {car.year}, {car.make}, {car.modal}</p>
//             <input type="number" value={car.year} onChange={changing} className="w-40 border border-black rounded" />
//             <input type="text" value={car.make} className="w-40 border border-black rounded" />
//             <input type="text" value={car.modal} className="w-40 border border-black rounded" />
         
//         </div>
//     )
// }



import {useState,type ChangeEvent}  from "react"

export default function Updater () {
    const [foods,setFoods] = useState<string[]> (["banana, mango,carrot"])


    return (
        <div>
            <ul className="flex flex-col gap-2">
                {foods.map((food,index) =>  (
                    <li key={index} className="">{food}</li>
                )
                )}
            </ul>
        </div>
    )
}

