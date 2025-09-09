import React, { useState } from "react";
import "./App.css";
import logo from "./assets/logo.png";

export default function App() {
	const [formData, setFormData] = useState({ email: "", password: "" });
	const [errors, setErrors] = useState({});
	const [loading, setLoading] = useState(false);
	const [googleLoading, setGoogleLoading] = useState(false);

	const validate = () => {
		let newErrors = {};
		if (!formData.email.trim()) {
			newErrors.email = "Email is required";
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
			newErrors.email = "Invalid email address";
		}
		if (!formData.password.trim()) {
			newErrors.password = "Password is required";
		} else if (formData.password.length < 6) {
			newErrors.password = "Password must be at least 6 characters";
		}
		return newErrors;
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		const validationErrors = validate();
		setErrors(validationErrors);
		if (Object.keys(validationErrors).length > 0) return;

		setLoading(true);
		setTimeout(() => {
			alert(`Welcome back, ${formData.email}!`);
			setLoading(false);
		}, 1500);
	};

	const handleGoogleSignIn = () => {
		setGoogleLoading(true);
		setTimeout(() => {
			alert("Google Sign-In clicked (OAuth not implemented).");
			setGoogleLoading(false);
		}, 1000);
	};

	return (
		<div className="app">
			<div className="card">
				{/* Logo */}
				<div className="logo">
					<img src={logo} alt="PocketYatra Logo" />
					<span>PocketYatra</span>
				</div>

				{/* Header */}
				<h1>Welcome to PocketYatra</h1>
				<p>Sign in to continue</p>

				{/* Google Button */}
				<button
					className="google-btn"
					onClick={handleGoogleSignIn}
					disabled={googleLoading}
				>
					{googleLoading ? "Loading..." : "Continue with Google"}
				</button>

				<div className="divider">OR</div>

				{/* Form */}
				<form onSubmit={handleSubmit}>
					<label>Email</label>
					<input
						type="email"
						value={formData.email}
						onChange={(e) =>
							setFormData({ ...formData, email: e.target.value })
						}
						placeholder="you@example.com"
						className={errors.email ? "error" : ""}
					/>
					{errors.email && <span className="error-text">{errors.email}</span>}

					<label>Password</label>
					<input
						type="password"
						value={formData.password}
						onChange={(e) =>
							setFormData({ ...formData, password: e.target.value })
						}
						placeholder="••••••••"
						className={errors.password ? "error" : ""}
					/>
					{errors.password && (
						<span className="error-text">{errors.password}</span>
					)}

					<button type="submit" className="signin-btn" disabled={loading}>
						{loading ? "Signing in..." : "Sign in"}
					</button>
				</form>

				{/* Footer Links */}
				<div className="footer-links">
					<button onClick={() => alert("Forgot Password flow coming soon!")}>
						Forgot password?
					</button>
					<span>
						Need an account?{" "}
						<button onClick={() => alert("Sign up flow coming soon!")}>
							Sign up
						</button>
					</span>
				</div>
			</div>
		</div>
	);
}
