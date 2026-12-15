


import {Routes , Route} from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import Navbar from './components/Navbar'
import Vans from './pages/Vans'
import VanDetails from './pages/VanDetail'

export default function App () {

  return (
   <div>
    <Navbar/>

    <Routes>
      <Route path='/' element = {< Home />}/>
      <Route path='About' element = {<About/>}/>
      <Route path='Vans' element = {<Vans/>}/>
      <Route path='Vans/:id' element = {<VanDetails/>}/>

      
    </Routes>
  
    
    </div>
    
  )
}