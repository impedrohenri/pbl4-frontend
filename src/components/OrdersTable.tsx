import { Order } from "@/types/order";

interface Props {
  orders: Order[];
}

export default function OrdersTable({
  orders,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b p-6">
        <h2 className="text-xl font-bold">
          Pedidos Registrados
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Total de pedidos: {orders.length}
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50">
              <th className="px-6 py-4 text-left">
                ID
              </th>

              <th className="px-6 py-4 text-left">
                Cliente
              </th>

              <th className="px-6 py-4 text-left">
                Produto
              </th>

              <th className="px-6 py-4 text-left">
                Quantidade
              </th>

              <th className="px-6 py-4 text-left">
                Total
              </th>

              <th className="px-6 py-4 text-left">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-t hover:bg-slate-50"
              >
                <td className="px-6 py-4">
                  #{order.id}
                </td>

                <td className="px-6 py-4 font-medium">
                  {order.customer_name}
                </td>

                <td className="px-6 py-4">
                  {order.product_name}
                </td>

                <td className="px-6 py-4">
                  {order.quantity}
                </td>

                <td className="px-6 py-4">
                  R$
                  {order.total_price.toFixed(
                    2
                  )}
                </td>

                <td className="px-6 py-4">
                  <span
                    className="
                    rounded-full
                    bg-emerald-100
                    px-3 py-1
                    text-xs font-semibold
                    text-emerald-700
                  "
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}