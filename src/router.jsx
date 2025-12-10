import About from "./pages/About";
import Catalog from "./pages/Catalog";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Home from "./pages/Home";
import News from "./pages/News";
import Team from "./pages/Team";
import Layout from "./layout/Layout";
import { createBrowserRouter } from "react-router-dom";

export const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout/>,
        children: [
            {
                path: "/",
                element: <Home/>
            },
            {
                path: "/about",
                element: <About/>
            },
            {
                path: "/contact",
                element: <Contact/>
            },
            {
                path: "/gallery",
                element: <Gallery/>
            },
            {
                path: "/team",
                element: <Team/>
            },
            {
                path: "/catalog",
                element: <Catalog/>
            },
            {
                path: "/news",
                element: <News/>
            },
        ]
    }
])