
import meme from './assets/meme.png'
export default function MemeHead() {

    return (
        <div className='flex gap-3'>
            <img src={meme} alt="" />
            <p>Meme Generator</p>
        </div>
    )
}