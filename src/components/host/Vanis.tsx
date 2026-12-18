

import {useEffect,useState} from 'react' 

interface VanListed {
    id : string;
    imageUrl : string;
    name : string;
    price : number;
}

export default function Vanis () {
    const [vanis,setVanis] = useState<VanListed[]> ([]) 

    useEffect (() => {
            fetch ("/api/host/vans")
            .then (res => res.json())
            .then (data => setVanis(data.vans))
    },[])

    const vaniList = vanis.map(vanis => (
           <div key={vanis.id} className='flex gap-2 ml-20 mb-3 bg-white shadow-sm w-100 px-4 py-2'>

            <img src={vanis.imageUrl} className='w-28 rounded pb-2'  />
            <div className='pt-8  flex flex-col gap-2'>
                <p className='text-2xl font-bold'>{vanis.name}</p>
                <p className='text-lg font-semibold'>${vanis.price}/Day</p>
            </div>

           </div>
    ))

    return (
        <div >
            <p className='pl-20 pt-4 pb-6 text-4xl font-bold'>Your listed vans are here </p>

            <div className=''>
                <p>{vaniList}</p>
            </div>
        </div>
    ) 

    }
