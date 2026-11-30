import { Footer } from "../../components/footer";
import { Header } from "../../components/header";
import { HeroSection } from "../../components/herosection";
import { Products } from "../products/products";

export function Home(){
    return(
        <>
        <Header/>
        <main>
            <HeroSection/>
            <Products/>
        </main>
        <Footer/>
        </>
    )
}