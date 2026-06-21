import { useEffect, useState } from "react";
import api from "../services/api";


function Books() {
    const [books, setBooks] = useState([]);

    useEffect(() => {
        api.get("/books")
            .then(response => {
                setBooks(response.data);
            })
            .catch(error => {
                console.error("Error fetching books:", error);
            });
    }, []);

    return (
        <div className="container">
            <h2>Books List</h2>

            {books.length === 0 && <p>No books found</p>}

            <ul>
                {books.map(book => (
                    <li key={book.id}>
                        {book.title} — Qty: {book.quantity}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Books;
