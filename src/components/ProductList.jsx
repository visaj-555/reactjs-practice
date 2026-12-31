export const ProductList = () => {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 999,
    },
    {
      id: 2,
      name: "Phone",
      price: 777,
    },
    {
      id: 3,
      name: "PC",
      price: 222,
    },
  ];

  // Using Map
  return (
    <div>
      <h2> Our Products</h2>
      {products.map((product) => {
        return (
          <div>
            <h3> {product.name} </h3>
            <p> Price : ${product.price}</p>
          </div>
        );
      })}
    </div>
  );

  // Using Filter

  return (
    <div>
      <h2>Products Under $800</h2>
      {products
        .filter((product) => product.price < 800)
        .map((product) => (
          <div key={product.id}>
            <h3>{product.name}</h3>
            <p>Price: ${product.price}</p>
          </div>
        ))}
    </div>
  );

  // Using reduce

  return (
    <div>
      <h2>Our Products</h2>
      <h3>
        Total Price: $
        {products.reduce((total, product) => total + product.price, 0)}
      </h3>
    </div>
  );
};
