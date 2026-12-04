import "bootstrap-icons/font/bootstrap-icons.css";
import { Link } from "react-router-dom";
import "../Styles/sidebar.css";

function Sidebar() {
  return (
    <>
      <div className="sidebar col-5 col-md-3">
        <ul className="list-unstyled">

          <li>
            <i className="bi bi-house-door me-2"></i>
            Home
          </li>

          <li>
            <i className="bi bi-speedometer2 me-2"></i>
            Dashboard
          </li>

          <li>
            <i className="bi bi-arrow-left-right me-2"></i>
            Transactions
          </li>

          <li>
            <Link
              to="/view-reports"
              className="text-decoration-none text-reset d-block"
            >
              <i className="bi bi-bar-chart-line me-2"></i>
              Reports
            </Link>
          </li>

          <li>
            <Link
              to="/addExpense"
              className="text-decoration-none text-reset d-block"
            >
              <i className="bi bi-plus-circle me-2"></i>
              Add Expense
            </Link>
          </li>

        </ul>
      </div>
    </>
  );
}

export default Sidebar;