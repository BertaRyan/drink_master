import {createBrowserRouter, RouterProvider } from "react-router-dom"
import{Landing, Error, Cocktail, NewsLetter, Home, About} from "./Pages"
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import {action as newsletterAction} from "./Pages/NewsLetter"
import { ToastContainer, toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css";
export const queryClient = new QueryClient()

const App = () => {

  const router = createBrowserRouter([
    {path:"/", 
      element: <Home />,
      children:[
        { index:true, element: <Landing /> },
        { path: "/about", element: <About /> },
        { path: "/cocktail/:cocktailId", element: <Cocktail /> },
        { path: "/error", element: <Error /> },
        { path: "/newsletter", element: <NewsLetter />, action: newsletterAction },
      ]
    },
  
  ])
  return <QueryClientProvider client={queryClient}>
    <ReactQueryDevtools/>
    <ToastContainer  />
   <RouterProvider router={router} />
  </QueryClientProvider>

};

export default App;
