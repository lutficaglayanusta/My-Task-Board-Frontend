
import { lazy, Suspense } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import PrivateRoute from './components/PrivateRoute'
import RestrictedRoute from './components/RestrictedRoute';


const LoginPage = lazy(() => import("./pages/LoginPage"));
const RegisterPage = lazy(() => import("./pages/RegisterPage"));
const HomePage = lazy(()=> import("./pages/HomePage"))


function App() {
  

  return (
    <>
      <Suspense fallback={null}>
        <Routes>
          <Route path='/home' element={<HomePage/>}></Route>
          <Route path='/login' element={<RestrictedRoute redirectTo="/home" component={<LoginPage/>} />} />
          <Route path='/register' element={<RestrictedRoute redirectTo="/home" component={<RegisterPage/>} />} />
        </Routes>
     </Suspense>
    </>
  )
}

export default App
