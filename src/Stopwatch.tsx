
import {useState,useEffect, useRef} from "react";

export default function Stopwatch () {
      const[isRunning , setIsRunning ] = useState<boolean>(false)
      const[elpasedTime, isElpsedTime] = useState<number>(0)
      const intervalIdRef = useRef(null)
      const startTimeRef = useRef<number>(0)


      useEffect (() => {


      },[isRunning])

      function start() {

      }

      function stop () {

      }

      function reset () {

      }

      function formatTime ():string {
        return "00:00:00"
      }

    return (
        <div className="flex flex-col gap-5 bg-gray-200 shadow-sm w-fit p-3 rounded ">
            <p className="text-4xl ml-16 font-bold">{formatTime ()}</p>

            <div className="flex gap-2 ">
                <button onClick={() => start()} className="text-3xl font-bold bg-green-500 rounded px-2 py-1">Start</button>

                <button  onClick={() => stop()} className="text-3xl font-bold bg-red-500 rounded px-2 py-1">Stop</button>

                <button  onClick={() => reset()} className="text-3xl font-bold bg-blue-500 rounded px-2 py-1">Reset </button>
            </div>

        </div>
    )
}