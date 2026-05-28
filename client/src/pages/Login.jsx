import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password
        }
      );

      localStorage.setItem("token", res.data.token);

      alert("Login Successful");

      navigate("/dashboard");

    } catch (error) {

      alert("Invalid Credentials");

    }

  };

  return (

    <div className="min-h-screen bg-black flex items-center justify-center">

      <div className="bg-zinc-900 p-10 rounded-2xl w-full max-w-md">

        <h1 className="text-4xl text-white font-bold mb-8 text-center">
          TaskFlow Pro
        </h1>

        <form
          className="space-y-6"
          onSubmit={handleLogin}
        >

          <input
            type="email"
            placeholder="Email"
            className="w-full p-4 rounded-xl bg-zinc-800 text-white"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-4 rounded-xl bg-zinc-800 text-white"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="w-full bg-white text-black py-4 rounded-xl font-semibold"
          >

            Login

          </button>
          <p className="text-gray-400 text-center">

  Don't have an account?

  <span
    className="text-white cursor-pointer ml-2"
    onClick={() => navigate("/register")}
  >
    Register
  </span>

</p>

        </form>

      </div>

    </div>

  );

}

export default Login;