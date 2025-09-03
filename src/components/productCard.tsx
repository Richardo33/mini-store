import { useNavigate } from "react-router-dom";
import "../styles/productCard.css";

type ProductCardProps = {
  name: string;
  price: number;
  image: string;
  inCart: boolean;
  toggleCart: () => void;

  showDetailButton?: boolean;
  onViewDetail?: () => void;
};

function ProductCard({
  name,
  price,
  image,
  inCart,
  toggleCart,
}: ProductCardProps) {
  const navigate = useNavigate();

  return (
    <div className={`product-card ${inCart ? "disabled" : ""}`}>
      <img
        src={image}
        alt={name}
        className="product-image cursor-pointer"
        onClick={() => navigate(name)} // navigasi ke nested route
      />
      <h2>{name}</h2>
      <p className="product-price">Rp {price.toLocaleString()}</p>

      <div className="switch-container">
        <p className="switch-label">{inCart ? "In Cart" : "Add to Cart"}</p>
        <label className="switch">
          <input type="checkbox" checked={inCart} onChange={toggleCart} />
          <span className="slider" />
        </label>
      </div>
    </div>
  );
}

export default ProductCard;
