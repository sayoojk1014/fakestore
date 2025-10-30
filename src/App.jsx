import { Route,Routes } from 'react-router-dom'
import './App.css'
import LandingPages from './Pages/LandingPages'
import AllProducts from './Pages/AllProducts'
import ViewProducts from './Pages/ViewProducts'
import PageNotFound from './Pages/PageNotFound'
import Header from './Components/Header'
import Footer from './Components/Footer'

function App() {
  

  return (
    <>
     <Header/>
      <Routes>
        <Route path='/' element={<LandingPages/>}/>
        <Route path='/products' element={<AllProducts/>}/>
        <Route path='/view/:id' element={<ViewProducts/>}/> 
        <Route path='/*' element={<PageNotFound/>}/>
      </Routes>
      <Footer/>
       
    </>
  )
}

export default App
