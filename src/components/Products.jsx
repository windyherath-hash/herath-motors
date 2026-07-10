import { useState } from "react";

import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";

import "../styles/products.css";


import delo1 from "../assets/images/delo1.jpg";
import bks1 from "../assets/images/bks1.png";
import spark1 from "../assets/images/spark1.jpg";
import abro1 from "../assets/images/abro1.jpg";
import gasket from "../assets/images/gasket.jpg";
import head1 from "../assets/images/head1.jpg";
import oring from "../assets/images/oring.jpg";
import bolt from "../assets/images/bolt.jpg";



function Products({addToCart}) {


    const [search,setSearch] = useState("");

    const [category,setCategory] = useState("All");


    const [selectedProduct,setSelectedProduct] = useState(null);



    const products = [

        {
            image:delo1,
            name:"Engine Oil",
            price:"$25",
            category:"Oils"
        },

        {
            image:bks1,
            name:"Brake Pads",
            price:"$40",
            category:"Parts"
        },

        {
            image:spark1,
            name:"Premium Spark Plugs",
            price:"$5-20",
            category:"Parts"
        },

        {
            image:abro1,
            name:"ABRO Gasket Marker",
            price:"$6",
            category:"Accessories"
        },

        {
            image:bolt,
            name:"Nut & Bolt",
            price:"$2-20",
            category:"Parts"
        },

        {
            image:head1,
            name:"Head Light",
            price:"$120-600",
            category:"Parts"
        },

        {
            image:gasket,
            name:"Engine Gasket",
            price:"$120-180",
            category:"Parts"
        },

        {
            image:oring,
            name:"Oring",
            price:"$0.5-20",
            category:"Parts"
        }

    ];



    // Open Modal

    function openModal(product){

        setSelectedProduct(product);

    }



    // Close Modal

    function closeModal(){

        setSelectedProduct(null);

    }





    const filteredProducts = products.filter((product)=>{


        const matchesSearch = 
        product.name
        .toLowerCase()
        .includes(search.toLowerCase().trim());



        const matchesCategory =
        category === "All" ||
        product.category === category;



        return matchesSearch && matchesCategory;


    });






    return (

        <section className="products">



            <h2>
                Featured Products
            </h2>



            <ProductModal

                selectedProduct={selectedProduct}

                closeModal={closeModal}

                addToCart={addToCart}

            />



            <input

                type="text"

                placeholder="Search products..."

                value={search}

                onChange={(e)=>setSearch(e.target.value)}

            />





            <div className="category-buttons">


                <button
                onClick={()=>setCategory("All")}
                className={category==="All" ? "active":""}
                >
                    All
                </button>


                <button
                onClick={()=>setCategory("Oils")}
                className={category==="Oils" ? "active":""}
                >
                    Oils
                </button>



                <button
                onClick={()=>setCategory("Parts")}
                className={category==="Parts" ? "active":""}
                >
                    Parts
                </button>



                <button
                onClick={()=>setCategory("Accessories")}
                className={category==="Accessories" ? "active":""}
                >
                    Accessories
                </button>


            </div>





            {
                filteredProducts.length === 0 && (

                    <div className="no-products">

                        <h3>
                            No Products Found
                        </h3>

                        <p>
                            Try another search.
                        </p>

                    </div>

                )
            }







            <div className="product-grid">



            {
                filteredProducts.map((product)=>(


                    <ProductCard


                        key={product.name}


                        product={product}


                        addToCart={addToCart}


                        openModal={openModal}


                    />


                ))
            }



            </div>



        </section>

    );


}


export default Products;