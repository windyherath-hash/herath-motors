import { useState } from "react";

import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import About from "./components/About";


function App(){

    const [cartCount, setCartCount] = useState(0);

    


    // Cart update function
    function addToCart(){

        setCartCount(prev => prev + 1);

    }

    



    return(

        <div>


            <Navbar 
                cartCount={cartCount}
            />



            <Hero />



            <Products 
                addToCart={addToCart}
            />



            <About />


        </div>

    )

}


export default App;