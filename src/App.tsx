import { BrowserRouter, Routes, Route} from "react-router-dom";
//all the pages
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import AddTransaction from "./pages/AddTransaction";
import Transactions from "./pages/Transactions";
import SavingsGoals from "./pages/SavingsGoals";

function App() {
  return (
    <BrowserRouter>
      <main className="min-h-screen bg-blue-400 pb-8">
        <Header />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add-transaction" element={<AddTransaction />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/savings-goals" element={<SavingsGoals />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;