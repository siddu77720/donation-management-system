import React, { useState, useEffect } from "react";

function App() {
  const [donorName, setDonorName] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [purpose, setPurpose] = useState("");
  const [donations, setDonations] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Load data from LocalStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("donations")) || [];
    setDonations(stored);

    // SessionStorage usage
    sessionStorage.setItem("user", "admin");
  }, []);

  // Save data to LocalStorage
  useEffect(() => {
    localStorage.setItem("donations", JSON.stringify(donations));
  }, [donations]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const donation = {
      donorName,
      amount,
      date,
      purpose,
    };

    if (editIndex === null) {
      setDonations([...donations, donation]);
    } else {
      const updated = [...donations];
      updated[editIndex] = donation;
      setDonations(updated);
      setEditIndex(null);
    }

    setDonorName("");
    setAmount("");
    setDate("");
    setPurpose("");
  };

  const handleEdit = (index) => {
    const d = donations[index];
    setDonorName(d.donorName);
    setAmount(d.amount);
    setDate(d.date);
    setPurpose(d.purpose);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updated = donations.filter((_, i) => i !== index);
    setDonations(updated);
  };

  const totalAmount = donations.reduce(
    (sum, d) => sum + Number(d.amount),
    0
  );

  return (
    <div className="container">
      <h1>Donation Management System</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Donor Name"
          value={donorName}
          onChange={(e) => setDonorName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Donation Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Purpose"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          required
        />
        <button type="submit">
          {editIndex === null ? "Add Donation" : "Update Donation"}
        </button>
      </form>

      <h2>Donation History</h2>

      <table>
        <thead>
          <tr>
            <th>Donor Name</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Purpose</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {donations.map((d, index) => (
            <tr key={index}>
              <td>{d.donorName}</td>
              <td>{d.amount}</td>
              <td>{d.date}</td>
              <td>{d.purpose}</td>
              <td>
                <button className="edit" onClick={() => handleEdit(index)}>
                  Edit
                </button>
                <button className="delete" onClick={() => handleDelete(index)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Total Donation Amount: ₹{totalAmount}</h3>
    </div>
  );
}

export default App;
