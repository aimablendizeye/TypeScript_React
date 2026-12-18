


import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Vans from './pages/Vans'
import VanDetails from './pages/VanDetail'
import Layout  from './Layout'
import Dashboard from './components/host/Dashboard'
import Income from './components/host/Income'
import Review from './components/host/Review'
import HostLayout from './components/host/HostLayout'
import Vanis from './components/host/Vanis'
import Footer from './Footer'


export default function App () {

  return (
   <div className='bg-[#FEF6EA] '>
  

    <Routes>

    <Route element={<Layout />}>
      <Route path='/' element = {< Home />}/>
      <Route path='About' element = {<About/>}/>
      <Route path='Vans' element = {<Vans/>}/>
      <Route path='Vans/:id' element = {<VanDetails/>}/> 

     
      <Route path='Host' element = {<HostLayout/>}>
        <Route path='Host' element = {<Dashboard/>}/>  
        <Route path='Income' element = {<Income/>}/>  
        <Route path='Review' element = {<Review/>}/> 
        <Route path='Vanis' element = {<Vanis/>}/> 
      </Route> 
      
      
     </Route>
      
    </Routes>

    <Footer/>
      
  
  
    
    </div>
    
  )
}