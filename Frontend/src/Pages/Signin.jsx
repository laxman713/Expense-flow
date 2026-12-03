
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import expenseImage from "../assets/Expense_tracker.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import signInuser from "../services/signinService";
import axios from "axios";

function Signin() {

    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleEmail(e) {
        setEmail(e.target.value);
    }

    function handlePass(e) {
        setPassword(e.target.value);
    }

    async function handleForm(e) {

        e.preventDefault();

        if (!email.trim() || !password.trim()) {
            alert("Please fill in all fields");
            return;
        }

        try {

            const result = await signInuser(email, password);

            console.log("Login successful:", result.message);
            console.log("Token received:", !!result.token);

            sessionStorage.setItem("token", result.token);
            navigate("/addExpense");
            console.log(
                "Token stored:",
                !!sessionStorage.getItem("token")
            );

            console.log(result.message);

        } catch (err) {

            if (err.response?.status === 404) {
                alert("Email doesn't exist");
            }

            else if (err.response?.status === 401) {
                alert("Password mismatch");
            }

            else {
                alert("Unable to sign in. Please try again.");
            }
        }
    }

    async function handleForgotPassword() {

        if (!email.trim()) {
            alert("Please enter your email address");
            return;
        }

        try {

            const response = await axios.post(
                "http://localhost:3000/expenses/users/forgot-password",
                {
                    email: email
                }
            );

            alert(response.data.message);

        } catch (err) {

            console.log(err.response?.data);
            alert("Unable to process the request");

        }
    }

    return (

        <div
            className="min-vh-100 d-flex flex-column"
            style={{
                backgroundColor: "#F1F5F9",
                color: "#1E293B"
            }}
        >

            {/* Header */}

            <header
                className="py-3 px-4 shadow-sm"
                style={{ backgroundColor: "#1E293B" }}
            >
                <div className="container d-flex flex-wrap align-items-center justify-content-between">

                    <a
                        href="/"
                        className="text-decoration-none d-flex align-items-center"
                    >
                        <i
                            className="bi bi-wallet2 fs-3 me-2"
                            style={{ color: "#38BDF8" }}
                        ></i>

                        <h3 className="text-white fw-bold mb-0">
                            ExpenseFlow
                        </h3>
                    </a>

                    <span
                        className="small"
                        style={{ color: "#CBD5E1" }}
                    >
                        Track • Manage • Grow
                    </span>

                </div>
            </header>


            {/* Main Content */}

            <main className="container flex-grow-1 d-flex align-items-center py-5">

                <div className="row align-items-center justify-content-center g-5 w-100 mx-auto">


                    {/* Left Section */}

                    <div className="col-12 col-lg-6">

                        <div className="card border-0 bg-transparent">

                            <img
                                src={expenseImage}
                                alt="ExpenseFlow Expense Tracker"
                                className="card-img-top img-fluid rounded-4 mx-auto"
                                style={{
                                    maxWidth: "450px",
                                    maxHeight: "320px",
                                    objectFit: "contain"
                                }}
                            />

                            <div className="card-body px-0">

                                <h2 className="fw-bold mb-3">
                                    Take control of your expenses.
                                </h2>

                                <p
                                    className="fs-6 mb-4"
                                    style={{ color: "#64748B" }}
                                >
                                    Track your spending, automatically
                                    categorize your expenses and make
                                    smarter financial decisions with
                                    ExpenseFlow.
                                </p>

                                <div className="d-flex align-items-center mb-3">

                                    <i
                                        className="bi bi-check-circle-fill me-3"
                                        style={{ color: "#0284C7" }}
                                    ></i>

                                    <span>Easy expense tracking</span>

                                </div>

                                <div className="d-flex align-items-center mb-3">

                                    <i
                                        className="bi bi-check-circle-fill me-3"
                                        style={{ color: "#0284C7" }}
                                    ></i>

                                    <span>AI-powered categorization</span>

                                </div>

                                <div className="d-flex align-items-center">

                                    <i
                                        className="bi bi-check-circle-fill me-3"
                                        style={{ color: "#0284C7" }}
                                    ></i>

                                    <span>Smart financial reports</span>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* Right Section - Signin Form */}

                    <div className="col-12 col-md-10 col-lg-6 d-flex justify-content-center">

                        <div
                            className="card border-0 shadow-sm rounded-4 w-100"
                            style={{ maxWidth: "480px" }}
                        >

                            <div className="card-body p-4 p-md-5">


                                {/* Form Heading */}

                                <div className="text-center mb-4">

                                    <div
                                        className="d-inline-flex align-items-center justify-content-center rounded-3 mb-3"
                                        style={{
                                            backgroundColor: "#E0F2FE",
                                            width: "65px",
                                            height: "65px"
                                        }}
                                    >

                                        <i
                                            className="bi bi-person-circle fs-2"
                                            style={{ color: "#0284C7" }}
                                        ></i>

                                    </div>

                                    <h2
                                        className="fw-bold"
                                        style={{ color: "#1E293B" }}
                                    >
                                        Welcome back!
                                    </h2>

                                    <p
                                        className="small mb-0"
                                        style={{ color: "#64748B" }}
                                    >
                                        Sign in to your ExpenseFlow account
                                    </p>

                                </div>


                                {/* Signin Form */}

                                <form onSubmit={handleForm}>


                                    {/* Email */}

                                    <div className="mb-3">

                                        <label
                                            htmlFor="email"
                                            className="form-label fw-semibold"
                                        >
                                            Email address
                                        </label>

                                        <div className="input-group">

                                            <span
                                                className="input-group-text bg-white"
                                                style={{ color: "#0284C7" }}
                                            >
                                                <i className="bi bi-envelope"></i>
                                            </span>

                                            <input
                                                id="email"
                                                type="email"
                                                className="form-control py-2"
                                                placeholder="Enter your email"
                                                value={email}
                                                onChange={handleEmail}
                                                autoComplete="email"
                                                required
                                            />

                                        </div>

                                    </div>


                                    {/* Password */}

                                    <div className="mb-2">

                                        <label
                                            htmlFor="password"
                                            className="form-label fw-semibold"
                                        >
                                            Password
                                        </label>

                                        <div className="input-group">

                                            <span
                                                className="input-group-text bg-white"
                                                style={{ color: "#0284C7" }}
                                            >
                                                <i className="bi bi-lock"></i>
                                            </span>

                                            <input
                                                id="password"
                                                type="password"
                                                className="form-control py-2"
                                                placeholder="Enter your password"
                                                value={password}
                                                onChange={handlePass}
                                                autoComplete="current-password"
                                                required
                                            />

                                        </div>

                                    </div>


                                    {/* Forgot Password */}

                                    <div className="text-end mb-4">

                                        <button
                                            type="button"
                                            onClick={handleForgotPassword}
                                            className="btn btn-link text-decoration-none small fw-semibold p-0"
                                            style={{ color: "#0284C7" }}
                                        >
                                            Forgot Password?
                                        </button>

                                    </div>


                                    {/* Signin Button */}

                                    <button
                                        type="submit"
                                        className="btn text-white fw-semibold w-100 py-2 rounded-3"
                                        style={{
                                            backgroundColor: "#0284C7"
                                        }}
                                    >

                                        <i className="bi bi-box-arrow-in-right me-2"></i>

                                        Sign In

                                    </button>


                                    {/* Divider */}

                                    <div className="d-flex align-items-center my-4">

                                        <hr className="flex-grow-1" />

                                        <span className="text-muted small mx-3">
                                            OR
                                        </span>

                                        <hr className="flex-grow-1" />

                                    </div>


                                    {/* Signup Navigation */}

                                    <p className="text-center text-muted small">

                                        Don't have an account?

                                    </p>

                                    <a
                                        href="/signup"
                                        className="btn w-100 py-2 rounded-3 fw-semibold"
                                        style={{
                                            color: "#0284C7",
                                            border: "1px solid #0284C7"
                                        }}
                                    >

                                        <i className="bi bi-person-plus me-2"></i>

                                        Create Account

                                    </a>

                                </form>

                            </div>

                        </div>

                    </div>

                </div>

            </main>


            {/* Footer */}

            <footer
                className="text-center py-3 small"
                style={{ color: "#64748B" }}
            >
                © {new Date().getFullYear()} ExpenseFlow.
                Manage your money smarter.
            </footer>

        </div>

    );
}

export default Signin;
