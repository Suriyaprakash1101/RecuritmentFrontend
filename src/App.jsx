import './App.css'
import CandidateSignUpForm from './components/CandidateSignUpForm'
import HRSignUpForm from './components/HRSignUpForm'
import MainPageLayout from './components/mainLayouts/MainPageLayout'
import NavBar from './components/NavBar'
import SignUp from './components/SignUp'
import {Routes,Route} from 'react-router-dom'


function App() {

  return (
    <div className='main__container'>
      <NavBar/>
      <Routes>
        <Route path='/' element={<MainPageLayout/>}/>
        <Route path = "/signup" element ={<SignUp/>}/>
        <Route path ='/candidateSignup' element={<CandidateSignUpForm/>}/>
        <Route path ='/hrSignUp' element={<HRSignUpForm/>}/>
      </Routes>
     {/* <MainPageLayout/> */}
      
    </div>
  )
}

export default App
