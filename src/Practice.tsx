
import { useEffect,useRef } from "react"

export function Practice () {

   // let [number, setNumber] = useState<number> (0);

   const ref = useRef(0);

   

    function increment () {
       ref.current = ref.current + 3;
    }


    
    useEffect (() => {
     console.log("re-rendering")
    },)




    return (
        <div className="flex flex-col gap-3">
            {/* <p>{text}</p>
            <p>{number}</p> */}
            <p>{ref.current}</p>
            <button onClick={() => increment()} className="bg-blue-600 rounded px-2 py-1 w-fit">add</button>
        </div>
    )
}