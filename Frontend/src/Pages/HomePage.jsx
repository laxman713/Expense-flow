import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {

    const navigate = useNavigate();

    function handleGetStarted() {
        navigate("/signin");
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
                className="py-3 text-white"
                style={{ backgroundColor: "#1E293B" }}
            >
                <div className="container">
                    <h2 className="fw-bold m-0">
                        <i
                            className="bi bi-wallet2 me-2"
                            style={{ color: "#38BDF8" }}
                        ></i>
                        ExpenseFlow
                    </h2>
                </div>
            </header>


            {/* Hero Section */}

            <section className="container text-center py-5">

                <div className="row justify-content-center py-4">

                    <div className="col-12 col-lg-8">

                        <p
                            className="fw-semibold mb-3"
                            style={{ color: "#0284C7" }}
                        >
                            SMART EXPENSE MANAGEMENT
                        </p>

                        <h1 className="display-4 fw-bold mb-4">
                            Track Smarter. Spend Better.
                        </h1>

                        <p className="fs-5 text-secondary mb-4">
                            ExpenseFlow is a smart expense management
                            platform that helps you track your daily
                            expenses, automatically categorize your
                            spending and understand your financial
                            habits through detailed reports.
                        </p>

                        <button
                            className="btn btn-lg text-white px-5 py-3 fw-semibold"
                            style={{ backgroundColor: "#0284C7" }}
                            onClick={handleGetStarted}
                        >
                            Get Started
                            <i className="bi bi-arrow-right ms-2"></i>
                        </button>

                    </div>

                </div>

            </section>


            {/* Features Section */}

            <section className="container py-5 flex-grow-1">

                <h2 className="text-center fw-bold mb-3">
                    Explore Our Features
                </h2>

                <p className="text-center text-secondary mb-5">
                    Everything you need to manage your daily
                    expenses in one place.
                </p>

                <div className="row g-4">


                    {/* Track Expenses */}

                    <div className="col-12 col-md-6 col-lg-4">

                        <div className="card h-100 border-0 shadow-sm rounded-4">

                            <div className="card-body text-center p-4">

                                <i
                                    className="bi bi-wallet2 display-5"
                                    style={{ color: "#0284C7" }}
                                ></i>

                                <h4 className="fw-semibold mt-3 mb-3">
                                    Track Expenses
                                </h4>

                                <p className="text-secondary mb-0">
                                    Record and manage your daily
                                    expenses easily in one place.
                                </p>

                            </div>

                        </div>

                    </div>


                    {/* AI Categorization */}

                    <div className="col-12 col-md-6 col-lg-4">

                        <div className="card h-100 border-0 shadow-sm rounded-4">

                            <div className="card-body text-center p-4">

                                <i
                                    className="bi bi-stars display-5"
                                    style={{ color: "#0284C7" }}
                                ></i>

                                <h4 className="fw-semibold mt-3 mb-3">
                                    AI Categorization
                                </h4>

                                <p className="text-secondary mb-0">
                                    Automatically categorize your
                                    expenses using artificial
                                    intelligence.
                                </p>

                            </div>

                        </div>

                    </div>


                    {/* Smart Reports */}

                    <div className="col-12 col-md-6 col-lg-4">

                        <div className="card h-100 border-0 shadow-sm rounded-4">

                            <div className="card-body text-center p-4">

                                <i
                                    className="bi bi-bar-chart-line display-5"
                                    style={{ color: "#0284C7" }}
                                ></i>

                                <h4 className="fw-semibold mt-3 mb-3">
                                    Smart Reports
                                </h4>

                                <p className="text-secondary mb-0">
                                    Analyze your spending through
                                    detailed monthly and yearly
                                    expense reports.
                                </p>

                            </div>

                        </div>

                    </div>


                    {/* Download Reports */}

                    <div className="col-12 col-md-6 col-lg-4">

                        <div className="card h-100 border-0 shadow-sm rounded-4">

                            <div className="card-body text-center p-4">

                                <i
                                    className="bi bi-file-earmark-arrow-down display-5"
                                    style={{ color: "#0284C7" }}
                                ></i>

                                <h4 className="fw-semibold mt-3 mb-3">
                                    Download Reports
                                </h4>

                                <p className="text-secondary mb-0">
                                    Export and download your expense
                                    reports with premium membership.
                                </p>

                            </div>

                        </div>

                    </div>


                    {/* Leaderboard */}

                    <div className="col-12 col-md-6 col-lg-4">

                        <div className="card h-100 border-0 shadow-sm rounded-4">

                            <div className="card-body text-center p-4">

                                <i
                                    className="bi bi-trophy display-5"
                                    style={{ color: "#0284C7" }}
                                ></i>

                                <h4 className="fw-semibold mt-3 mb-3">
                                    Leaderboard
                                </h4>

                                <p className="text-secondary mb-0">
                                    Explore expense rankings and
                                    compare spending totals with
                                    premium access.
                                </p>

                            </div>

                        </div>

                    </div>


                    {/* Secure Access */}

                    <div className="col-12 col-md-6 col-lg-4">

                        <div className="card h-100 border-0 shadow-sm rounded-4">

                            <div className="card-body text-center p-4">

                                <i
                                    className="bi bi-shield-check display-5"
                                    style={{ color: "#0284C7" }}
                                ></i>

                                <h4 className="fw-semibold mt-3 mb-3">
                                    Secure Access
                                </h4>

                                <p className="text-secondary mb-0">
                                    Keep your personal expense data
                                    protected with secure user
                                    authentication.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* Footer */}

            <footer
                className="text-center text-white py-4 mt-4"
                style={{ backgroundColor: "#1E293B" }}
            >
                <p className="mb-0">
                    &copy; {new Date().getFullYear()} ExpenseFlow.
                    All rights reserved.
                </p>
            </footer>

        </div>
    );
}

export default Home;