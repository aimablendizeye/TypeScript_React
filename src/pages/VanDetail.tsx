 
 import { useParams } from "react-router"

export default function VanDetails () {
   const params = useParams()
   console.log(params)
    return (
        <div>
            <p>Van details goes here</p>
        </div>
    )
}