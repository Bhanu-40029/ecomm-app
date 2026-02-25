import { Link, useNavigate } from "react-router-dom";
import "./style.css"
function Header(){
    const Name=localStorage.getItem("username");
    const navigate=useNavigate();

    // const handleLogout=()=>{
    //      localStorage.clear();
    //      navigate("/");
    // }
    const handleLogout=()=>{
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("username");
        localStorage.removeItem("cart");
         navigate("/");
    }
   
    return(
        <>
          <header>
                 <h1>🛍 KL University Shop</h1>
                 <nav>
                    <Link to="/">Home</Link>
                    <Link to="/products1">Products</Link>
                    <Link to="/cart">Cart</Link>
                    <Link to="/admin">Admin</Link>
                    {Name ? <button onClick={handleLogout}>Logout</button> : null}
                     
                </nav>
                 {/* <div id="user-display">Welcome, user</div> */}
                  <div id="user-display">
                    {Name ?`Welcome,${Name}`:""}
                  </div>
                 </header>
        </>
    )
}
export default Header;