export const API_URL = "https://ecommerce.istros.app";

export async function getHealth() {
  const res = await fetch(`${API_URL}/health`, {
    cache: "no-store",
  });

  return res.json();
}

export async function getOrders() {
  const res = await fetch(`${API_URL}/orders`, {
    cache: "no-store",
  });

  return res.json();
}

export async function createOrder(data: any) {
  const res = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
}   