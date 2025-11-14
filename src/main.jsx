import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './store/store.js'
import { AddPost, AllPost, EditPost, Home, Login, Post, SignUp } from './pages/index.js'
import { Route,  createBrowserRouter, createRoutesFromElements, RouterProvider} from 'react-router'
import { AuthLayout } from './components/index.js'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />} >
      <Route path="" element={<AuthLayout authentication={false}><Home/></AuthLayout>} />
      <Route path="/login" element={ <AuthLayout authentication={false}><Login /></AuthLayout>} />
      <Route path="/signup" element={ <AuthLayout authentication={false}><SignUp /></AuthLayout>} />
      <Route path="/all-posts" element={ <AuthLayout authentication><AllPost /></AuthLayout>}/>
      <Route path="/add-post" element={ <AuthLayout authentication><AddPost /></AuthLayout>}/>
      <Route path="/edit-post/:slug" element={ <AuthLayout authentication><EditPost /></AuthLayout>}/>
      <Route path="/post/:slug" element={ <AuthLayout authentication><Post /></AuthLayout>}/>       
      
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
