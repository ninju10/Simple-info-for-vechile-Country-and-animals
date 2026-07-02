import { Router,Link} from "react-router-dom"

export default function Nav(){
    return(
        <>
            <nav>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/Animal">Animal</Link></li>
                    <li><Link to="/Vechile">Vechile</Link></li>
                    <li><Link to="/Countries">Countries</Link></li>
                </ul>
            </nav>
        </>
    )
}