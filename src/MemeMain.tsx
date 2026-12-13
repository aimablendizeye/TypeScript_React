

//import memeImage from './assets/memeImage.png'
import {useEffect, useState, type ChangeEvent} from 'react'


type Meme = {
    topText : string,
    bottomText : string,
    imageUrl : string
}
export default function MemeMain() {
const [text,setText] = useState<Meme>(
                                      {topText :"one does not simply", 
                                       bottomText :"walk into Mordor",
                                       imageUrl : "http://i.imgflip.com/1bij.jpg" 
                                       })


    function handleChange (e :ChangeEvent<HTMLInputElement>)  {
        const {value,name} = e.currentTarget;
        setText (t => ( {
                   ...t, 
                   [name] :value}))
    }  

    const [allMemes,setAllMemes] = useState<{url: string}[]>([])
    

   
    useEffect (() => {
       fetch ("https://api.imgflip.com/get_memes")
                                 .then (res => res.json())
                                 .then (data => setAllMemes(data.data.memes))
                                },[])


     function getMemeImage () {
        if (allMemes.length === 0) return;

        const num : number = Math.floor(Math.random() * allMemes.length);
        setText(t => ({...t, imageUrl: allMemes[num].url}));
    }
    
     return (
        <div className='flex flex-col gap-3 '>
            <div className='flex gap-20 pl-10'>

                  <label className='flex flex-col gap-2 text-lg'>Top text 

                    <input type="text"
                     placeholder="One doesn't simply" 
                      name = 'topText'
                     value={text.topText} 
                     onChange={handleChange} 
                     className='border-2 border-gray-500 w-fit p-2 rounded'/>
                  </label> 

                 <label className='flex flex-col gap-2 text-lg'>Bottom  text

                    <input
                     type="text"
                      placeholder="Walk Mordor" 
                      name = 'bottomText'
                      value={text.bottomText} 
                      onChange={handleChange} 
                      className='border-2 border-gray-500 w-fit p-2 rounded'/>

                </label> 


            </div>

           <div className='flex gap-3 bg-[#9025B6] ml-33 mt-3  text-white  rounded w-80 h-10'>
            {/* <img src={meme} alt="" className='w-8 h-8 absolute left-0' /> */}
            <button onClick={getMemeImage} className='font-bold text-2xl pl-6'>Get a new meme image</button>
        </div>

            <div className='relative overflow-hidden text-black'>
                  <p className='absolute top-3 left-31 font-bold text-4xl'>{text.topText}</p>
                  <img src={text.imageUrl} alt="" className='rounded block w-fit'/>
            <p className='absolute bottom-3 left-34 line-clamp-3 font-bold text-4xl'>{text.bottomText}</p>

            </div>

           
        
          
        </div>
    )
}