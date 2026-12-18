
import {Link,Outlet} from 'react-router-dom'

export default function HostLayout ()  {

    return (

        <>
          <div className='flex gap-3 pt-10 pl-20'>

            <Link to="/Host" className='bg-gray-300 w-fit rounded px-2 py-1'>Dashboard</Link>
            <Link to="/Host/Income" className='bg-gray-300 w-fit rounded px-2 py-1'>Income</Link>
            <Link to="/Host/Vanis" className='bg-gray-300 w-fit rounded px-2 py-1'>Vans</Link>
            <Link to="/Host/Review" className='bg-gray-300 w-fit rounded px-2 py-1'>Review</Link>

        </div>

        <Outlet/>

        </>
      
    )
}

