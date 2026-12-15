


import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Vans from './pages/Vans'
import VanDetails from './pages/VanDetail'
import  Layout  from './components/Layout'
import DashBoard from './components/host/Dashboard'
import Income from './components/host/Income'
import Review from './components/host/Review'

export default function App () {

  return (
   <div>
  

    <Routes>

     <Route element={<Layout />}>
      <Route path='/' element = {< Home />}/>
      <Route path='/About' element = {<About/>}/>
      <Route path='/Vans' element = {<Vans/>}/>
      <Route path='/Vans/:id' element = {<VanDetails/>}/>  
      <Route path='/Host' element = {<DashBoard/>}/>  
      <Route path='/Host/Income' element = {<Income/>}/>  
      <Route path='/Host/Review' element = {<Review/>}/>  


     </Route>
      
    </Routes>
  
    
    </div>
    
  )
}