import { useState } from "react";
import { useNavigate } from "react-router-dom";
import adminBanner from "../assets/hero-ship.jpg";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const generateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;

    return {
      question: `${num1} + ${num2}`,
      answer: num1 + num2,
    };
  };

  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState("");

  const navigate = useNavigate();

  const BACKEND_URL = "https://ims-backend-zlsi.onrender.com";

  const handleLogin = async () => {
    try {
      if (Number(captchaInput) !== captcha.answer) {
        alert("Invalid CAPTCHA");

        setCaptcha(generateCaptcha());
        setCaptchaInput("");

        return;
      }

      const res = await fetch(
        `${BACKEND_URL}/api/auth/admin/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username,
            password,
          }),
        }
      );

      const data = await res.json();

      if (!data.success) {
        alert(data.message);

        setCaptcha(generateCaptcha());
        setCaptchaInput("");

        return;
      }

      localStorage.setItem("adminToken", data.token);

      navigate("/admin/dashboard");
    } catch (error) {
      console.error(error);
      alert("Login failed");
    }
  };

  return (
    <div
  className="min-h-screen flex items-center justify-center px-4 relative bg-cover bg-center"
  style={{
    backgroundImage: `url(${adminBanner})`,
  }}
>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleLogin();
        }}
        className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-8"
      >
        <h1 className="text-3xl font-bold text-white mb-6">
          Admin Login
        </h1>

        <input
          className="w-full mb-4 p-3 rounded-lg bg-slate-800 text-white border border-slate-700"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="w-full mb-4 p-3 rounded-lg bg-slate-800 text-white border border-slate-700"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* CAPTCHA */}
        <div className="mb-2">
          <label className="block text-sm text-slate-300 mb-2">
            CAPTCHA
          </label>

          <div className="flex items-center gap-3 mb-3">
            <div className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-lg text-white font-semibold">
              {captcha.question} = ?
            </div>

            <button
              type="button"
              onClick={() => {
                setCaptcha(generateCaptcha());
                setCaptchaInput("");
              }}
              className="text-xs bg-slate-700 hover:bg-slate-600 px-3 py-2 rounded"
            >
              Refresh
            </button>
          </div>

          <input
            type="number"
            placeholder="Enter answer"
            value={captchaInput}
            onChange={(e) => setCaptchaInput(e.target.value)}
            className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-700"
          />
        </div>

        <button
          type="submit"
          className="w-full mt-5 bg-cyan-500 hover:bg-cyan-400 text-black py-3 rounded-lg font-semibold transition-colors"
        >
          Login
        </button>
      </form>
    </div>
  );
}