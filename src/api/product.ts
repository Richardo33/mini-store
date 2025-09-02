import { products } from "../components/dummy/productDummy";

export async function fetchProducts(query: string) {
  return new Promise<typeof products>((resolve) => {
    setTimeout(() => {
      const filtered = products.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase())
      );
      resolve(filtered);
    }, 800);
  });
}
