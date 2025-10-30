
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import AppMain from './Component/Pages/Main/AppMain';
import Layout from './Component/Pages/Layout/Layout';
import AppAbout from './Component/Pages/About/AppAbout';

function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <AppMain />
        },
        {
          path: "/about",
          element: <AppAbout />
        },
        // {
        //   path: "/userInfo/:userId",
        //   element: <UserInfoPage />
        // },
      ]
    }
  ])

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App