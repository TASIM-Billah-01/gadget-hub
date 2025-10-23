import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout/MainLayout";
import Home from "../pages/Home/Home";
import ViewDetails from "../pages/ViewDetails/ViewDetails";
import Dashboard from "../pages/Dashboard/Dashboard";
import Cart from "../components/Cart/Cart";
import WishList from "../components/WishList/WishList";
import Statistics from "../components/Statistics/Statistics";

export const routes = createBrowserRouter([
    {
        path : '/',
        element : <MainLayout></MainLayout>,
        children : [
            {
                path : '/',
                element : <Home></Home>,
                loader : () => fetch('../categories.json')
            },
            {
                path : '/gadgetCards/:cats',
                element : <Home></Home>,
                loader : () => fetch('../categories.json')
            },{
              path : '/gadget/:ids',
              element : <ViewDetails></ViewDetails>,
              loader : () => fetch('../products.json')  
            },{
                path : '/dashboard',
                element : <Dashboard></Dashboard>,
                children : [
                    {
                        path : '/dashboard/cart',
                        element : <Cart></Cart>
                    },{
                        path : '/dashboard/wishlist',
                        element : <WishList></WishList>
                    }
                ]
            },
            {
                path : '/statistics',
                element : <Statistics></Statistics>
            }
        ]
    }
])
