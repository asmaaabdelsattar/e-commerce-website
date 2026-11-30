import './footer.css'
import { Link } from 'react-router-dom'
import { FaGlobe, FaInstagram, FaMessage, FaX } from "react-icons/fa6";
import { FaInstagramSquare } from 'react-icons/fa';

export function Footer(){
    return(
        <>
        <div className='footer'>
            <h3>ShopStream</h3>
            <p>A premium e-commerce experience dedicated to delivering the world's most innoviate electronics right to your doorstep</p>
            <div className='links'>
                <Link to={''}><FaInstagramSquare/></Link>
                <Link to={''}><FaGlobe/></Link>
                <Link to={''}><FaMessage></FaMessage></Link>
            </div>
            <p>&copy; ShopStream . all rights reserved</p>
        </div>
        
        </>
    )
}