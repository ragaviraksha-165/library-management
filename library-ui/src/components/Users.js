import { useEffect, useState } from "react";
import api from "../services/api";

function Users() {
    const [users, setUsers] = useState([]);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [file, setFile] = useState(null);

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");

    // Load users
    const loadUsers = () => {
        api.get("/users")
            .then(res => setUsers(res.data))
            .catch(err => console.error(err));
    };

    useEffect(() => {
        loadUsers();
    }, []);

    // ✅ Validation function
    const validate = () => {
        const newErrors = {};

        if (!name.trim()) {
            newErrors.name = "Name is required";
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            newErrors.email = "Invalid email format";
        }

        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(phone)) {
            newErrors.phone = "Phone number must be 10 digits";
        }

        if (!file) {
            newErrors.file = "Profile image is required";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Submit user
    const handleSubmit = (e) => {
        e.preventDefault();
        setSuccess("");

        if (!validate()) return;

        const formData = new FormData();
        formData.append("name", name);
        formData.append("email", email);
        formData.append("phone", phone);
        formData.append("file", file);

        api.post("/users", formData)
            .then(() => {
                setSuccess("User added successfully");
                loadUsers();
                setName("");
                setEmail("");
                setPhone("");
                setFile(null);
                setErrors({});
            })
            .catch(() => {
                setErrors({ api: "Failed to add user" });
            });
    };

    return (
        <div className="container">
            <h2>User Management</h2>

            {errors.api && <div className="error">{errors.api}</div>}
            {success && <div className="success">{success}</div>}

            {/* Add User Form */}
            <form onSubmit={handleSubmit}>
                <input
                    placeholder="Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                />
                {errors.name && <div className="error">{errors.name}</div>}

                <input
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />
                {errors.email && <div className="error">{errors.email}</div>}

                <input
                    placeholder="Phone"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                />
                {errors.phone && <div className="error">{errors.phone}</div>}

                <input
                    type="file"
                    onChange={e => setFile(e.target.files[0])}
                />
                {errors.file && <div className="error">{errors.file}</div>}

                <button type="submit">Add User</button>
            </form>

            <hr />

            {/* Users List */}
            <h3>Users List</h3>

            {users.length === 0 && <p>No users found</p>}

            {users.map(user => (
                <div key={user.id} style={{ marginBottom: "20px" }}>
                    <p>
                        <b>{user.name}</b><br />
                        {user.email}<br />
                        {user.phone}
                    </p>

                    <img
                        src={`http://localhost:9090/api/users/${user.id}/pic`}
                        alt="profile"
                        width="100"
                    />
                </div>
            ))}
        </div>
    );
}

export default Users;

