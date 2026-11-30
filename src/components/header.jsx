import {FaCartShopping , FaUser} from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import './header.css'
import SearchBar from './searchbar';
import { useAuth } from "../context/AuthContext";

export function Header() {
  const { user } = useAuth();
    return(
        <header>
            <div className='left-part'>
                <h2>ShopStream</h2>
                <Link to={'/home'}>Home</Link>
                <Link to={'/productspage'}>Products</Link>
                <Link to={'/categories'}>Categories</Link>
            </div>
                        
            <div className='right-part'>
                <SearchBar onSearch={(query) => {
                console.log("Searching for:", query);
                // Filter products or navigate to search results here
                }}/>

                <Link to={user ? "/profile" : "/login"} aria-label={user ? "Profile" : "Sign in"}><FaUser /></Link>
            </div>
        </header>
    )
}