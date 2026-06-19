import { transactions } from "../data/transactions";

function Transactions() {
  const formatCurrency = (amount: number) => {
    return amount.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });
  };

  return (
    <section className="mx-8 mt-5 max-w-4xl rounded-xl bg-white p-8 shadow">
      <h2 className="text-2xl font-bold text-gray-700">Transactions</h2>

      <div className="mt-4 space-y-3">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="rounded-lg border border-gray-200 p-4"
          >
            <p className="font-semibold text-gray-700">
              {transaction.description}
            </p>

            <p className="text-sm text-gray-500">
              {transaction.category} • {transaction.date}
            </p>

            <p
              className={
                transaction.type === "income"
                  ? "mt-1 font-semibold text-green-600"
                  : "mt-1 font-semibold text-red-600"
              }
            >
              {transaction.type === "income" ? "+" : "-"}
              {formatCurrency(transaction.amount)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Transactions;