import "../styles/productCard.css";


function ProductCard({

    product,

    addToCart,

    openModal

}) {


    return (

        <div className="product-card">



            <img

                src={product.image}

                alt={product.name}

                onClick={()=>openModal(product)}

            />



            <h3>
                {product.name}
            </h3>



            <p>
                {product.price}
            </p>




            <button

                className="add-btn"

                onClick={addToCart}

            >

                Add to Cart

            </button>




        </div>

    );


}


export default ProductCard;