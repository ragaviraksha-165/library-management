import { useEffect, useState } from "react";
import api from "../services/api";

function Borrow() {
    const [users, setUsers] = useState([]);
    const [books, setBooks] = useState([]);
    const [borrowed, setBorrowed] = useState([]);

    const [userId, setUserId] = useState("");
    const [bookId, setBookId] = useState("");
    const [qty, setQty] = useState(1);

    // Load initial data
    useEffect(() => {
        loadUsers();
        loadBooks();
        loadBorrowed();
    }, []);

    const loadUsers = () => {
        api.get("/users").then(res => setUsers(res.data));
    };

    const loadBooks = () => {
        api.get("/books").then(res => setBooks(res.data));
    };

    const loadBorrowed = () => {
        api.get("/borrow").then(res => setBorrowed(res.data));
    };

    const handleBorrow = (e) => {
        e.preventDefault();

        api.post(`/borrow?userId=${userId}&bookId=${bookId}&qty=${qty}`)
            .then(() => {
                alert("Book borrowed successfully");
                loadBooks();
                loadBorrowed();
            })
            .catch(err => alert(err.response?.data || "Error"));
    };

    const generateInvoice = () => {
        api.get("/borrow/invoice")
            .then(res => alert(res.data));
    };

    return (
        <div className="container">
            <h2>Borrow Book</h2>

            {/* Borrow Form */}
            <form onSubmit={handleBorrow}>
                <select onChange={e => setUserId(e.target.value)} required>
                    <option value="">Select User</option>
                    {users.map(u => (
                        <option key={u.id} value={u.id}>{u.name}</option>
                    ))}
                </select><br />

                <select onChange={e => setBookId(e.target.value)} required>
                    <option value="">Select Book</option>
                    {books.map(b => (
                        <option key={b.id} value={b.id}>
                            {b.title} (Qty: {b.quantity})
                        </option>
                    ))}
                </select><br />

                <input
                    type="number"
                    min="1"
                    value={qty}
                    onChange={e => setQty(e.target.value)}
                    required
                /><br />

                <button type="submit">Borrow</button>
            </form>

            <hr />

            {/* Borrowed List */}
            <h3>Borrowed Books</h3>

            {borrowed.length === 0 && <p>No borrowed books</p>}

            <ul>
                {borrowed.map(b => (
                    <li key={b.id}>
                        {b.user.name} → {b.book.title} (Qty: {b.borrowedQuantity})
                    </li>
                ))}
            </ul>

            <button onClick={generateInvoice}>Generate Invoice</button>
        </div>
    );
}

export default Borrow;
