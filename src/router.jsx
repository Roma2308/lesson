import { createBrowserRouter } from "react-router-dom";
import Layout from "./layout/Layout";
import About from "./pages/About";
import Catalog from "./pages/Catalog";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Home from "./pages/Home";
import News from "./pages/News";
import Team from "./pages/Team";
import Flower from "./pages/Flower";
import Favorite from "./pages/Favorite";
import Basket from "./pages/Basket";
// export const myRouter = createBrowserRouter([
//     {
//         path:"/",
//         element:<Layout/>,
//         children:[
//             {
//                 path:"/",
//                 element:<Home/>
//             },
//             {
//                 path:"/about",
//                 element:<About/>
//             },
//             {
//                 path:"/catalog",
//                 element:<Catalog/>
//             },
//             {
//                 path:"/gallery",
//                 element:<Gallery/>
//             },
//             {
//                 path:"/team",
//                 element:<Team/>
//             },
//             {
//                 path:"/news",
//                 element:<News/>
//             },
//             {
//                 path:"/contact",
//                 element:<Contact/>
//             },
//             {
//                 path:"/flower/:id",
//                 element:<Flower/>
//             },
//              {
//                 path:"/favorite",
//                 element:<Favorite/>
//             },
//              {
//                 path:"/basket",
//                 element:<Basket/>
//             },
//         ]
//     }
// ])

export const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,   
                element: <Home />
            },
            {
                path: "about",
                element: <About />
            },
            {
                path: "catalog",
                element: <Catalog />
            },
            {
                path: "gallery",
                element: <Gallery />
            },
            {
                path: "team",
                element: <Team />
            },
            {
                path: "news",
                element: <News />
            },
            {
                path: "contact",
                element: <Contact />
            },
            {
                path: "flower/:id",
                element: <Flower />
            },
            {
                path: "favorite",
                element: <Favorite />
            },
            {
                path: "basket",
                element: <Basket />
            }
        ]
    }
])
