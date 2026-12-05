

import memeImage from './assets/memeImage.png'
export default function MemeMain() {

    return (
        <div className='flex gap-3'>
            <p>One doesn't simply</p>
            <img src={memeImage} alt="" />
            <p>Walk into Moerdor</p>
        </div>
    )
}