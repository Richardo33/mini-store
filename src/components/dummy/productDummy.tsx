// src/data/products.ts
import {
  Relaxa,
  Kiss,
  Kopiko,
  Bimoli,
  Yupi,
  Motor,
  Plane,
  Toaster,
} from "../../assets";

export type Product = {
  name: string;
  price: number;
  image: string;
};

export const products: Product[] = [
  { name: "Relaxa", price: 1500, image: Relaxa },
  { name: "Kiss", price: 500, image: Kiss },
  { name: "Kopiko", price: 2500, image: Kopiko },
  { name: "Bimoli", price: 15000, image: Bimoli },
  { name: "Yupi", price: 1000, image: Yupi },
  { name: "Motor", price: 10000, image: Motor },
  { name: "Plane", price: 20000, image: Plane },
  { name: "Toaster", price: 100000, image: Toaster },
];
