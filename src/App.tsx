import Navbar from "./components/ui/Navbar";
import HeroSection from "./components/section/HeroSection";
import ProfileSection from "./components/section/ProfileSection";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router";
import "./App.css";
import About from "./pages";

function Layout() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <>
            <HeroSection />
            <ProfileSection />
          </>
        ),
      },
      {
        path: "profile",
        element: <ProfileSection />,
      },
    ],
  },
  {
    path: "about",
    element: <About />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
