import { useState } from "react";
import { registerUser } from "../api/auth";

export default function Register() {
    const [form, setForm] = useState({ name: "", email: "", password: "" });

    const handleSubmit = async () => {
        try {
            await registerUser(form);
            alert("Registered Successfully ✅");
        } catch (err) {
            alert("Register Failed");
        }
    };

    return (
        <div style={{ padding: 40 }}>
            <h2>Register</h2>

            <input placeholder="Name"
                onChange={(e) => setForm({ ...form, name: e.target.value })} /><br /><br />

            <input placeholder="Email"
                onChange={(e) => setForm({ ...form, email: e.target.value })} /><br /><br />

            <input type="password" placeholder="Password"
                onChange={(e) => setForm({ ...form, password: e.target.value })} /><br /><br />

            <button onClick={handleSubmit}>Register</button>
        </div>
    );
}
