import {
  createBrowserRouter,
  RouterProvider
} from 'react-router-dom'
import './App.css'

import HomePage from './pages/HomePage'
import TestPage from './pages/TestPage'
import ErrorPage from './pages/ErrorPage'
import HallOfFamePage from './pages/HallOfFamePage'
import SchedulePage from './pages/SchedulePage'
import MerchPage from './pages/MerchPage'
import ContactUsPage from './pages/ContactUsPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage/>,
    errorElement: <ErrorPage/>
  },
  {
    path: '/hall-of-fame',
    element: <HallOfFamePage/>,
    errorElement: <ErrorPage/>
  },
  {
    path: '/schedule',
    element: <SchedulePage/>,
    errorElement: <ErrorPage/>
  },
  {
    path: '/merch',
    element: <MerchPage/>,
    errorElement: <ErrorPage/>
  },
  {
    path: '/contact-us',
    element: <ContactUsPage/>,
    errorElement: <ErrorPage/>
  },
  {
    path: '/test-page',
    element: <TestPage/>,
    errorElement: <ErrorPage/>
  }
])

function App() {
  return (
    <RouterProvider router={router}/>
  )
}

export default App
