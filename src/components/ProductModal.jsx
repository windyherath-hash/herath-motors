import { useEffect } from "react";

import "../styles/productModal.css";


function ProductModal({

    selectedProduct,

    closeModal,

    addToCart

}) {



    // ESC key close feature

    useEffect(()=>{


        function handleEscape(event){


            if(event.key === "Escape"){

                closeModal();

            }


        }



        document.addEventListener(
            "keydown",
            handleEscape
        );



        // cleanup

        return ()=>{


            document.removeEventListener(
                "keydown",
                handleEscape
            );


        };


    },[closeModal]);







    // No product selected

    if(!selectedProduct){

        return null;

    }






    function handleAddToCart(){


        addToCart();


        closeModal();


    }







    return (


        <div className="modal-overlay">



            <div className="product-modal">





                <button

                    className="close-btn"

                    onClick={closeModal}

                >

                    ×

                </button>







                <img

                    src={selectedProduct.image}

                    alt={selectedProduct.name}

                />







                <h2>

                    {selectedProduct.name}

                </h2>







                <p>

                    Price: {selectedProduct.price}

                </p>







                <button

                    className="add-btn"

                    onClick={handleAddToCart}

                >

                    Add To Cart

                </button>







            </div>




        </div>


    );


}



export default ProductModal;