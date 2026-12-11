import { useState } from "react";
import { useNavigate } from "react-router-dom";
import expenseImage from "../assets/Expense_tracker.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import createUser from "../services/postService";

function Signup() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleName(e) {
        setName(e.target.value);
    }

    function handleEmail(e) {
        setEmail(e.target.value);
    }

    function handlePassword(e) {
        setPassword(e.target.value);
    }

    async function handleSubmit(e) {

        e.preventDefault();

        if (!email.trim() || !password.trim() || !name.trim()) {
            alert("Please fill in all fields");
            return;
        }

        try {

            const result = await createUser(name, email, password);

            console.log(result.message);

            alert("Account created successfully. Please sign in.");

            navigate("/signin");

        } catch (err) {

            if (err.response?.status === 409) {

                alert(
                    err.response?.data?.message ||
                    "Email already exists"
                );

            } else {

                alert(
                    err.response?.data?.message ||
                    "Signup failed. Please try again."
                );

            }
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


                    {/* Right Section - Signup Form */}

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
                                            className="bi bi-person-plus fs-2"
                                            style={{ color: "#0284C7" }}
                                        ></i>

                                    </div>

                                    <h2
                                        className="fw-bold"
                                        style={{ color: "#1E293B" }}
                                    >
                                        Create Your Account
                                    </h2>

                                    <p
                                        className="small mb-0"
                                        style={{ color: "#64748B" }}
                                    >
                                        Start tracking your expenses today
                                    </p>

                                </div>


                                {/* Signup Form */}

                                <form onSubmit={handleSubmit}>


                                    {/* Full Name */}

                                    <div className="mb-3">

                                        <label
                                            htmlFor="name"
                                            className="form-label fw-semibold"
                                        >
                                            Full name
                                        </label>

                                        <div className="input-group">

                                            <span
                                                className="input-group-text bg-white"
                                                style={{ color: "#0284C7" }}
                                            >
                                                <i className="bi bi-person"></i>
                                            </span>

                                            <input
                                                id="name"
                                                type="text"
                                                className="form-control py-2"
                                                placeholder="Enter your full name"
                                                value={name}
                                                onChange={handleName}
                                                autoComplete="name"
                                                required
                                            />

                                        </div>

                                    </div>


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

                                    <div className="mb-4">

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
                                                onChange={handlePassword}
                                                autoComplete="new-password"
                                                required
                                            />

                                        </div>

                                    </div>


                                    {/* Signup Button */}

                                    <button
                                        type="submit"
                                        className="btn text-white fw-semibold w-100 py-2 rounded-3"
                                        style={{
                                            backgroundColor: "#0284C7"
                                        }}
                                    >

                                        <i className="bi bi-person-plus me-2"></i>

                                        Create Account

                                    </button>


                                    {/* Divider */}

                                    <div className="d-flex align-items-center my-4">

                                        <hr className="flex-grow-1" />

                                        <span className="text-muted small mx-3">
                                            OR
                                        </span>

                                        <hr className="flex-grow-1" />

                                    </div>


                                    {/* Signin Navigation */}

                                    <p className="text-center text-muted small">

                                        Already have an account?

                                    </p>

                                    <a
                                        href="/signin"
                                        className="btn w-100 py-2 rounded-3 fw-semibold"
                                        style={{
                                            color: "#0284C7",
                                            border: "1px solid #0284C7"
                                        }}
                                    >

                                        <i className="bi bi-box-arrow-in-right me-2"></i>

                                        Sign In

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

export default Signup;