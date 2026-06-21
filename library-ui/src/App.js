import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import Books from "./components/Books";
import Users from "./components/Users";
import Borrow from "./components/Borrow";

function App() {
    return (
        <BrowserRouter>
            <h1>Library Management System</h1>

            <nav>
                <Link to="/">Home</Link> |{" "}
                <Link to="/books">Books</Link> |{" "}
                <Link to="/users">Users</Link> |{" "}
                <Link to="/borrow">Borrow</Link>
            </nav>

            <hr />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/books" element={<Books />} />
                <Route path="/users" element={<Users />} />
                <Route path="/borrow" element={<Borrow />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
