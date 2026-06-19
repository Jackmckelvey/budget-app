import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="sticky top-0 z-10 bg-gray-200 shadow">
      <div className="p-4">
        <h1 className="text-3xl font-bold text-gray-700">Budget App</h1>
        <p className="mt-2 text-gray-600">
          Track your income, expenses, and savings.
        </p>
      </div>

      <nav className="flex w-full">
        <NavLink
          to="/"
          className="flex-1 border border-gray-900 px-4 py-3 text-center text-sm font-semibold text-gray-700 hover:bg-gray-300"
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/add-transaction"
          className="flex-1 border border-gray-900 px-4 py-3 text-center text-sm font-semibold text-gray-700 hover:bg-gray-300"
        >
          Add Transaction
        </NavLink>

        <NavLink
          to="/transactions"
          className="flex-1 border border-gray-900 px-4 py-3 text-center text-sm font-semibold text-gray-700 hover:bg-gray-300"
        >
          Transactions
        </NavLink>

        <NavLink
          to="/savings-goals"
          className="flex-1 border border-gray-900 px-4 py-3 text-center text-sm font-semibold text-gray-700 hover:bg-gray-300"
        >
          Savings Goals
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;