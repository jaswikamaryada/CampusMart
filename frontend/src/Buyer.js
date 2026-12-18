import { useState, useEffect } from "react";
import "./Buyer.css";
import { useNavigate } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";

function Buyer() {
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [username, setUsername] = useState("");

  const handleback = () => {
    navigate("/sorb");
  };

  // Get logged-in user
  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/api/auth/me`, {
      credentials: "include"
    })
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(data => {
        setUsername(data.name);
      })
      .catch(() => {
        navigate("/");
      });
  }, [navigate]);

  // Get items
  useEffect(() => {
    const url =
      search === ""
        ? `${process.env.REACT_APP_API_URL}/api/items/allitems`
        : `${process.env.REACT_APP_API_URL}/api/searchItem/search?q=${search}`;

    fetch(url, {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setItems(data);
        } else {
          setItems([]);
        }
      })
      .catch(err => {
        console.log(err);
        setItems([]);
      });

  }, [search]);

  const handleLogout = async () => {

    await fetch(`${process.env.REACT_APP_API_URL}/api/auth/logout`, {
      method: "POST",
      credentials: "include"
    });

    navigate("/");
  };

  return (
    <div className="seller-container">

      <div className="seller-header">
        <p>Welcome, {username}!</p>

        <div className="seller-header-right">

          <input
            type="text"
            placeholder="Search items..."
            className="seller-header-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            className="seller-header-btn"
            onClick={handleback}
          >
            &lt; Go Back
          </button>

          <button
            className="seller-header-btn"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>
      </div>

      <div className="buyer-wrapper">
        <h2>Available Items</h2>

        <div className="buyer-grid">

          {items.map((item) => (

            <div key={item._id} className="buyer-container">

              <h3>{item.itemName}</h3>

              <p><b>Person Name:</b> {item.personName}</p>

              <p><b>Description:</b> {item.description}</p>

              <p><b>Price:</b> ₹{item.price}</p>

              <p><b>Contact:</b> {item.contactNumber}</p>

              <a
                href={`https://wa.me/91${item.contactNumber}`}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: "none" }}
              >
                <FaWhatsapp size={20} color="green" />

                <span
                  style={{
                    color: "green",
                    fontWeight: "bold",
                    fontSize: "15px",
                    marginLeft: "5px"
                  }}
                >
                  Chat on WhatsApp
                </span>

              </a>

              <img
                src={item.image}
                alt={item.itemName}
              />

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Buyer;