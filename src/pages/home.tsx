import React, { useState } from "react";
import ProductCard from "../components/productCard";
import { Relaxa, Kiss, Kopiko, Bimoli, Yupi } from "../assets";

function Home() {
  const [cartState, setCartState] = useState<{ [key: string]: boolean }>({
    Relaxa: false,
    Kiss: false,
    Kopiko: false,
  });

  const toggleCart = (name: string) => {
    setCartState((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const activeCount = Object.values(cartState).filter(Boolean).length;

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "40px",
        // backgroundColor: "aqua",
      }}
    >
      <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
        <ProductCard
          name="Relaxa"
          price={1500}
          image={Relaxa}
          inCart={cartState.Relaxa}
          toggleCart={() => toggleCart("Relaxa")}
        />
        <ProductCard
          name="Kiss"
          price={500}
          image={Kiss}
          inCart={cartState.Kiss}
          toggleCart={() => toggleCart("Kiss")}
        />
        <ProductCard
          name="Kopiko"
          price={2500}
          image={Kopiko}
          inCart={cartState.Kopiko}
          toggleCart={() => toggleCart("Kopiko")}
        />
        <ProductCard
          name="Bimoli"
          price={15000}
          image={Bimoli}
          inCart={cartState.Bimoli}
          toggleCart={() => toggleCart("Bimoli")}
        />
        <ProductCard
          name="Yupi"
          price={15000}
          image={Yupi}
          inCart={cartState.Yupi}
          toggleCart={() => toggleCart("Yupi")}
        />
      </div>
      <h3 style={{ marginTop: "20px" }}>Total Produk di Cart: {activeCount}</h3>
    </div>
  );
}

export default Home;
