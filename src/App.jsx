import {ContextProvider} from "./core/context/Context.jsx";
import {RouterProvider} from "react-router-dom";
import routing from "./core/routing/Router.jsx";


const App = () => {

  return (
      <ContextProvider>
          <RouterProvider router={routing}/>
      </ContextProvider>
  )
}

export default App

