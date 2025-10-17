import Headder from "../component/Headder.jsx";
import {useContext} from "react";
import {Context} from "../../context/Context.jsx";
import {Button} from "react-bootstrap";

const Auth = () => {

    const {Login , logout} = useContext(Context);

    return(
        <div>
            <Headder />
            <p/>
            <Button onClick={Login} className="container"> вход</Button>
            <p/>
            <Button onClick={logout} className="container"> выход</Button>
        </div>
    )
}
export default Auth