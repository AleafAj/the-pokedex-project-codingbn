import { Route, Routes } from "react-router";
import { RouterProvider } from "react-router/dom";
import App from "./App.jsx";
import About from "./About.jsx";
import Roster from "./Roster.jsx";
import NotFound from "./NotFound.jsx";


const router = createBrowserRouter([
    { path: "/", element: <App /> },
    { path: "/about", element: <About /> },
    { path: "/pokemon", element: <Roster /> },
    { path: "*", element: <NotFound /> },
]);

export default function AppRouter() {
    return <RouterProvider router={router} />;
}