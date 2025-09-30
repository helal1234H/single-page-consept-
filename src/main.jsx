import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, } from 'react-router'
import Root from './components/Nevber/root/Root.jsx'
import Home from './Home/Home.jsx'
import Mobile from './components/Mobile/Mobile.jsx'
import { RouterProvider } from "react-router/dom";
import Loptop from './components/laptop/Loptop.jsx'
import DataFrech from './components/DataFrech/DataFrech.jsx'
import { Space, SpaceIcon, User2 } from 'lucide-react'
import Looddata from './components/looddata.jsx'
import UserInformation from './components/userInformation/UserInformation.jsx'
import UserPhotos from './components/userPhotos/UserPhotos.jsx'
import PhotoInformation from './components/photoinformation/photoInformation.jsx'



const promiseData = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json());



const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      {
        index: true, Component: Home,
      },
      { path: 'mobails', Component: Mobile },
      {
        path: 'laptops', Component: Loptop
      },
      {
        path: 'users',
        loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
        Component: DataFrech,
      },
      {
        path: 'lood',
        element: <Suspense fallback={<h1>data is looding</h1>}>
          <Looddata promiseData={promiseData} ></Looddata>
        </Suspense>
      },
      {
        path: "users/:userId",
        loader: ({ params }) => fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
        Component: UserInformation
      },
      {
        path: 'photo',
        loader: () => fetch('https://jsonplaceholder.typicode.com/posts'),
        Component: UserPhotos
      },
      {
        path: 'photo/:photoid',
        loader: ({ params }) => fetch(`https://jsonplaceholder.typicode.com/posts/${params.photoid}`),

        Component: PhotoInformation,
      }

    ]
  },
  {
    path: "App",
    Component: App
  },
  {
    path: 'App2',
    element: <App></App>
  }
])



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
