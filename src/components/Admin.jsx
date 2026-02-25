import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function Admin(){
   
     const[product,setproduct]=useState([]);
    const navigate=useNavigate();
    
    useEffect(()=>{
        axios.get("https://dummyjson.com/products")
        .then((res)=>{
              setproduct(res.data.products);
        })
    },[])
    
    const handleAddToProduct=(p)=>{
           
         const isloggedin = localStorage.getItem("isLoggedIn");

    if (isloggedin === "true") {
      const cartData = JSON.parse(localStorage.getItem("products1")) || [];
      cartData.push(p);
      localStorage.setItem("products1", JSON.stringify(cartData));

      alert("Product added successfully");

    } else {
      alert("Please login first");
      navigate("/login");
    }
        }
        const handleDeleteProduct = (id) => {

  const existing = JSON.parse(localStorage.getItem("products1")) || [];
  const updated = existing.filter((item) => item.id !== id);
  localStorage.setItem("products1", JSON.stringify(updated));

  alert("Product deleted successfully");
};

    return(
        <>
     <Header />

      <section className="products">
        {product.map((p) => (
          <div className="product" key={p.id}>
            <img src={p.thumbnail} alt={p.title} />
            <h3>{p.title}</h3>
            <p>Category: {p.category}</p>
            <p>Price: ${p.price}</p>
            <button onClick={()=>handleAddToProduct(p)}>Add Product</button>
            <button onClick={() => handleDeleteProduct(p.id)}>Delete</button>
          </div>
        ))}
      </section>

      <Footer />
        

        </>
    )
}

export default Admin