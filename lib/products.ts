export const products = [
  {
    uniqueId: "fjsdn545",
    slug: "product-1gfdgdfmgkdfg",
    name: "Product 1",
    price: "$10",
  },
  {
    uniqueId: "jnsjksdf",
    slug: "product-2fdndnglkdklgdfl",
    name: "Product 2",
    price: "$20",
  },
  {
    uniqueId: "sdfsdjfnjsd",
    slug: "product-3",
    name: "Product 3",
    price: "$30",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProducts() {
  return products;
}

export function createProduct(data: { name: string; price: string }) {
  const newProduct = {
    uniqueId: Math.random().toString(36).substring(2, 15),
    slug:
      data.name.toLowerCase().replace(/\s+/g, "-") +
      "-" +
      Math.random().toString(36).substring(2, 5),
    name: data.name,
    price: data.price,
  };
  products.push(newProduct);
  return newProduct;
}
