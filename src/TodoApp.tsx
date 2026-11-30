
import {Plus,Trash} from 'lucide-react'
import {useState} from 'react'
import type{ ChangeEvent } from 'react'

type Task = {
    text : string;
    complete : boolean;
}

export default function TodoApp () {

    const [tasks,setTasks] = useState <Task[]>([])
    const [text,setText] = useState <string> ("")
    //const [checked , setChecked] = useState<boolean>(false)
    
    function handleInput (event:ChangeEvent<HTMLInputElement>) {
        setText(event.target.value)
    }

    function adding () {
        if (text.trim()== "") return;
        setTasks ([...tasks,{
              text: text,
              complete: false
        }]);
        setText("");
    }
    
    function deleting (index:number) {
            setTasks(tasks.filter((_, taskIndex) => taskIndex !== index))
    }

    function toggleTasks (index:number) {
         setTasks(tasks.map ((task,i) => i == index ?
                                         {...task,complete:!task.complete}

                                         : task) )
    }

  




    return (
        <div>
            <h1 className='text-7xl ml-24 mb-12 text-[#EDEDED]'>todos</h1>
        <div className='flex relative'>
            <input 
            type="text"
             placeholder="Add todo..." 
             className="bg-gray-50  shadow-sm  rounded-full py-3 w-100 px-2"
             value={text} 
             onChange={handleInput}/>
             
            <Plus onClick={adding}  className=' w-5 h-5 absolute left-90 top-4 bg-[#3BAEA7] text-white rounded-full '/>

            </div>

            <div className='mt-6'>
                <ul>
                  {tasks.map((task,index) => (

                    <li key={index} className=' flex items-center gap-3 w-full '>
                        <input  type="checkbox"
                                checked = {task.complete}
                                onChange={() => toggleTasks(index)} />

                        <span className={`flex-1 min-w-0 wrap-break-words ${task.complete ? "line-through text-black" : "text-black"}
                            `}>
                                {task.text}
                        </span>
                        
                        <button className='bg-[#c7d0d4] rounded-full p-1  absolute right-145 mb-2'>
                                <Trash onClick={() => deleting(index)} className=' shrink-0 w-4 h-4 text-[#FE2500] cursor-pointer     '/>
                        </button>
                       
                    </li>
                  ))}
                </ul>
            </div>
          
        </div>

    )
}