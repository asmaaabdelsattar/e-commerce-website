import './herosection.css'
import { useNavigate } from "react-router-dom";


export function HeroSection(){
      const navigate = useNavigate();

    return(
        <>
        <div className="hero">
            <div className="txt-side">
                <h1>Experience the Future of Innovation</h1>
                <p>Explore our curated selection of premium electronics designed to elevate your daily stream of life. Precision engineering meets minimalist design.</p>
                <button style={{backgroundColor: "darkblue"}} onClick={() => navigate("/productspage")}>Shop Electronics</button>
                <button style={{backgroundColor: "#6c7a91"}} onClick={() => navigate("/categories")}>View Collections</button>
            </div>
            <div className='image'><img src="src\assets\px7s2e-2-col-update-4.26.webp"/></div>
            
        </div>
        </>
    )
}