

import {useState, useEffect} from 'react'
export default function DigitalClock () {

    const [time, setTime] = useState<Date> (new Date())
    
    useEffect (() => {

        let intervalId = setInterval(() => {
            setTime(new Date ())
        },1000)

         return (() => {
            clearInterval(intervalId)
         })

    },[])


    function handleTimers () {
        let hour:number = time.getHours()
        let minutes:number = time.getMinutes()
        let seconds:number = time.getSeconds()
        let meridiem : string = hour >= 12? "PM" :"AM" 
        hour = hour %12 || 12;
        

        return `${hour<=9 ? "0"+ hour:hour}:${minutes<=9 ? "0"+ minutes :minutes}:${seconds<=9 ? "0" + seconds:seconds}:${meridiem}`;
        
    }

    return (
        <div>
            <p className='text-6xl font-bold bg-green-500 w-fit rounded-2xl px-3 py-4'>{handleTimers()}</p>
              
        </div>
    ) 
}