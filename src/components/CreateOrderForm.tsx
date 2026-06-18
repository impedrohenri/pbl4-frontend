"use client";

import { API_URL } from "@/app/services/api";
import { useState } from "react";

interface Props {
  onCreate: () => void;
}

export default function CreateOrderForm({
  onCreate,
}: Props) {
  const [loading, setLoading] = useState(false);

  async function submit(e: any) {
    e.preventDefault();

    setLoading(true);

    const form = e.target;

    await fetch(
      API_URL +
        "/orders",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          customer_name:
            form.customer.value,
          product_name:
            form.product.value,
          quantity:
            Number(form.quantity.value),
          total_price:
            Number(form.price.value),
        }),
      }
    );

    form.reset();

    setLoading(false);

    onCreate();
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-bold text-slate-900">
        Novo Pedido
      </h2>

      <form
        onSubmit={submit}
        className="space-y-4"
      >
        <input
          name="customer"
          placeholder="Nome do Cliente"
          required
          className="
            w-full rounded-xl border border-slate-300
            px-4 py-3 outline-none
            focus:border-indigo-500
          "
        />

        <input
          name="product"
          placeholder="Produto"
          required
          className="
            w-full rounded-xl border border-slate-300
            px-4 py-3 outline-none
            focus:border-indigo-500
          "
        />

        <div className="grid gap-4 md:grid-cols-2">
          <input
            type="number"
            name="quantity"
            placeholder="Quantidade"
            required
            className="
              rounded-xl border border-slate-300
              px-4 py-3 outline-none
              focus:border-indigo-500
            "
          />

          <input
            type="number"
            step="0.01"
            name="price"
            placeholder="Preço"
            required
            className="
              rounded-xl border border-slate-300
              px-4 py-3 outline-none
              focus:border-indigo-500
            "
          />
        </div>

        <button
          disabled={loading}
          className="
            w-full rounded-xl
            bg-indigo-600 py-3
            font-medium text-white
            transition
            hover:bg-indigo-700
            disabled:opacity-50
          "
        >
          {loading
            ? "Criando Pedido..."
            : "Criar Pedido"}
        </button>
      </form>
    </div>
  );
}