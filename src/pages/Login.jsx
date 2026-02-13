import { useState } from "react";
import { loginUser } from "../API/auth";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        try {
            const res = await loginUser({ email, password });

            // Save token
            localStorage.setItem("token", res.token);
            window.location.href = "/dashboard";


            alert("Login Successful 🚀");
            console.log(res.data);
        } catch (err) {
            alert("Login Failed");
            console.error(err);
        }
    };

    return (
        <div style={{ padding: "40px" }}>
            <h2>Login</h2>

            <input
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
            />
            <br /><br />

            <input
                type="password"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
            />
            <br /><br />

            <button onClick={handleLogin}>Login</button>
        </div>
    );
}
