export async function getProducts() {
  const res = await fetch("https://homework-api.noevchanmakara.site/api/v1/products");
  const data = await res.json();

  return data.payload;
}
