import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);

  // State for the new expense form
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  // Load data on startup
  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = () => {
    axios
      .get("http://localhost:8080/api/expenses")
      .then((response) => setExpenses(response.data))
      .catch((error) => console.error("Error:", error));
  };

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const newExpense = { description, amount, category, date };

    // Send data to Spring Boot
    axios
      .post("http://localhost:8080/api/expenses", newExpense)
      .then(() => {
        alert("Expense Added!");
        fetchExpenses(); // Refresh the list instantly
        // Clear the form
        setDescription("");
        setAmount("");
        setCategory("");
        setDate("");
      })
      .catch((error) => console.error("Error adding expense:", error));
  };

  return (
    <div className="container">
      <h1>My Finance Dashboard</h1>

      {/* NEW: The Add Expense Form */}
      <div className="form-container">
        <h3>Add New Expense</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Description (e.g. Lunch)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
          <button type="submit">Add Expense</button>
        </form>
      </div>

      <div className="card-container">
        {expenses.map((expense) => (
          <div key={expense.id} className="card">
            <h2>{expense.description}</h2>
            <p>
              <strong>Amount:</strong> ${expense.amount}
            </p>
            <p>
              <strong>Category:</strong> {expense.category}
            </p>
            <p>
              <strong>Date:</strong> {expense.date}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
