import {createBrowserRouter} from "react-router-dom";
import Auth from "../ui/pages/Auth.jsx"
import Temp from "../ui/pages/Temp.jsx"


const routes = [
    {
        path: "/",
        element: <Auth />,
    },
    {
        path: "/func",
        element: <Temp />
    }
];
 const routing = createBrowserRouter(routes);

 export default routing;
