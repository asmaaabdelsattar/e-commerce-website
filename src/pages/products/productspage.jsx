import { Footer } from "../../components/footer";
import { Header } from "../../components/header";
import { HeroSection } from "../../components/herosection";
import { Products } from "./products";

export function ProductsPage(){
    return(
        <>
        <Header/>
        <main>
            <Products/>
        </main>
        <Footer/>
        </>
    )
}