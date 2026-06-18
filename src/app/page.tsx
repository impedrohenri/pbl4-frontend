"use client";

import { useEffect, useState } from "react";

import HealthCard from "@/components/HealthCard";
import CreateOrderForm from "@/components/CreateOrderForm";
import OrdersTable from "@/components/OrdersTable";
import { API_URL } from "./services/api";

export default function Home() {
  const [health, setHealth] = useState<any>();
  const [orders, setOrders] = useState([]);

  async function load() {
    const [
      healthResponse,
      ordersResponse,
    ] = await Promise.all([
      fetch(API_URL + "/health")
        .then((r) => r.json()),

      fetch(API_URL +"/orders")
        .then((r) => r.json()),
    ]);

    setHealth(healthResponse);
    setOrders(ordersResponse);
  }

  useEffect(() => {
    load();

    const interval = setInterval(
      load,
      3000
    );

    return () =>
      clearInterval(interval);
  }, []);

  if (!health)
    return <div>Carregando...</div>;

  return (
  <main
    className="
      min-h-screen
      bg-slate-100
      p-8
    "
  >
    <div className="mx-auto max-w-7xl">
      <div className="mb-8">
        <h1
          className="
            text-4xl
            font-bold
            text-slate-900
          "
        >
          Fault-Tolerant E-Commerce
        </h1>

        <p className="mt-2 text-slate-600">
          Plataforma distribuída com
          balanceamento de carga,
          replicação e tolerância
          a falhas.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <HealthCard
            health={health}
          />

          <div className="mt-6">
            <CreateOrderForm
              onCreate={load}
            />
          </div>
        </div>

        <div className="lg:col-span-2">
          <OrdersTable
            orders={orders}
          />
        </div>
      </div>
    </div>
  </main>
);
}