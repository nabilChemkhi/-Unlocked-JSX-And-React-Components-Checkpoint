// src/components/Image.jsx
import product from "../product";
import { CardImg } from "react-bootstrap";

export default function Image() {
  return <CardImg variant="top" src={product.image} alt={product.name} />;
}
