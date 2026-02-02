import axios from "axios";
import React, { useEffect, useState } from "react";

const About = () => {
  // const [Name, setName] = useState("pampam");
  const [Products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    console.log("use effect ran");
    const makeRequest = async () => {
      try {
        let response = await axios.get("https://fakestoreapi.com/products");
        setProducts(response.data);
        console.log(response);
      } catch (error) {
        console.log(error);
      }
    };
    makeRequest();
  }, []);

  const filteredProducts = Products.filter((product) =>
    product.category.includes(search.toLowerCase()),
  );

  return (
    <div>
      {
        <input
          type="text"
          className="form-control mb-4"
          placeholder="search products...."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      }

      <div className="row">
        {filteredProducts.map((product) => (
          <div className="col-md-4 mb-4" key={product.id}>
            <div className="card h-100">
              <img
                src={product.image}
                className="card-img-top p-3"
                alt={product.title}
                style={{ height: "250px", objectFit: "contain" }}
              />

              <div className="card-body">
                <h5 className="card-title">{product.title}</h5>
                <p className="card-text">{product.category}</p>

                <p className="fw-bold">${product.price}</p>

                <button className="btn btn-primary">View Product</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
