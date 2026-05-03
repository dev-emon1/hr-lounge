import { useState } from "react";

const EmployeeList = ({ employees, onSelectEmployee }) => {
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const employeesPerPage = 5; // 👈 FIXED: Declare the variable

    const filteredEmployees = employees.filter((item) =>
        `${item.first_name} ${item.last_name}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    const totalPages = Math.ceil(filteredEmployees.length / employeesPerPage);
    const startIndex = (currentPage - 1) * employeesPerPage;
    const paginatedEmployees = filteredEmployees.slice(
        startIndex,
        startIndex + employeesPerPage
    );

    return (
        <div className="card-body">
            <input
                type="text"
                className="form-control mb-2"
                placeholder="Search Employee..."
                value={search}
                onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1); // Reset page on search
                }}
            />

            {paginatedEmployees.length > 0 ? (
                paginatedEmployees.map((item) => (
                    <div key={item.id} className="d-flex align-items-center gap-2 mb-2">
                        <img
                            src={
                                item.image
                                    ? `/images/employee/profile/${item.image}`
                                    : "/assets/images/profile.jpg"
                            }
                            alt=""
                            width={30}
                            className="rounded-circle"
                        />
                        <button
                            type="button"
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => onSelectEmployee(item.id)}
                        >
                            {item.first_name} {item.last_name} - {item.employee_id}
                        </button>
                    </div>
                ))
            ) : (
                <p>No employees found</p>
            )}

            {totalPages > 1 && (
                <div className="d-flex justify-content-center mt-3">
                    <button
                        className="btn btn-primary mx-1"
                        onClick={() => setCurrentPage(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        Previous
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => (
                        <button
                            key={i}
                            className={`btn mx-1 ${currentPage === i + 1 ? "btn-secondary" : "btn-outline-primary"}`}
                            onClick={() => setCurrentPage(i + 1)}
                        >
                            {i + 1}
                        </button>
                    ))}

                    <button
                        className="btn btn-primary mx-1"
                        onClick={() => setCurrentPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
};

export default EmployeeList;
