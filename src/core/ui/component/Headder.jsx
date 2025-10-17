import {CardText} from "react-bootstrap";
import {Link} from "react-router-dom";

const Headder = () =>{
    return (
        <div className=" navbar" style={{backgroundColor: '#8081db'}}>
            <CardText style={{color: "white"}}> profi 2026 </CardText>
            <Link to="/" style={{color: "white"}} className="btn"> авторизация </Link>
            <Link to="/func" style={{color: "white"}} className="btn"> функции </Link>
        </div>
    )
}

export default Headder;