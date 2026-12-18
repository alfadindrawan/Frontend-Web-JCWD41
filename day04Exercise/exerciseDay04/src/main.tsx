import ToDO from './pages/ToDos/landing-page.tsx'
import DropDown from './App.tsx'
import './index.css'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import StatePage from './pages/state/useState.tsx'
import RefPage from './pages/ref/useRef.tsx'
import SideEffectPage from './pages/side-effect/side_Effect.tsx'
// import { StrictMode } from 'react'
// import ToDo from "./pages/landing-page.tsx";
// import Fix from "./App.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <ToDO />,
  },
  {
    path: "/ToDO",
    element: <DropDown />,
  },
  {
    path: "/useState",
    element: <StatePage/>
  },
  {
    path: "/useRef",
    element: <RefPage/>
  },
  {
    path: "/useEffect",
    element: <SideEffectPage/>
  }
]);

createRoot(document.getElementById('root')!).render(
    <RouterProvider router={router} />,
)