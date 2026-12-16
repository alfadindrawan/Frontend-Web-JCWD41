import Navbar from "./components/ui/Navbar";
import HeroSection from "./components/section/HeroSection";
import ProfileSection from "./components/section/ProfileSection";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router";
import "./App.css";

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
]);

export default function App() {
  return <RouterProvider router={router} />;
}