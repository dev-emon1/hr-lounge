import React, { useState } from "react";
import { Head, usePage, useForm } from "@inertiajs/react";
import Layout from "@/Layouts/Layout";
import "../../../../css/Acustom.css"; // Custom CSS
import { useEffect } from "react";
import MoveModal from "./MoveModal";
import AddEmployee from "./AddEmployee";
import SubmitButton from "@/Components/Button/SubmitButton";
import Toaster from "@/Components/Toaster";

const Roster = () => {
    const {
        flash,
        shiftGroups = [],
        employees = [],
        shift_employees = [],
    } = usePage().props;

    // Initialize the form state using useForm
    const { data, setData, post, processing, errors } = useForm({
        employee_id: [],
        shift_group_id: "",
        shift_id: "",
    });

    const [employeeSearchTerm, setEmployeeSearchTerm] = useState("");
    const [shiftGroupSearchTerm, setShiftGroupSearchTerm] = useState("");
    const [selectedRows, setSelectedRows] = useState([]);
    const [selectedEmployeeIds, setSelectedEmployeeIds] = useState([]);
    const [page, setPage] = useState(1);
    const [selectAll, setSelectAll] = useState(false);
    const [selectedShift, setSelectedShift] = useState(null);
    const [filteredEmployees, setFilteredEmployees] = useState([]);
    // Handle shift selection
    const handleShiftClick = (shift) => {
        setSelectedShift(shift);
        const employeesInShift = shift_employees.filter(
            (emp) => emp.shift_id == shift.id
        );
        // console.log(employeesInShift);
        if (!employeesInShift) {
            alert("Please select a shift before adding employees.");
            return;
        }
        setFilteredEmployees(employeesInShift);
        setData("shift_id", shift.id);
        setData("shift_group_id", shift.shift_group_id);
    };
    const assignedEmployeeIds = shift_employees.map((item) => item.employee_id);

    const unassignedEmployees = employees.filter(
        (emp) => !assignedEmployeeIds.includes(emp.id)
    );

    const searchedEmployees = filteredEmployees.filter(
        (emp) =>
            emp.employee?.first_name
                ?.toLowerCase()
                ?.includes(employeeSearchTerm.toLowerCase()) ||
            emp.employee.employee_id
                .toLowerCase()
                .toString()
                .includes(employeeSearchTerm.toLowerCase())
    );

    const searchedShiftGroup = shiftGroups.filter((group) =>
        group.name.toLowerCase().includes(shiftGroupSearchTerm.toLowerCase())
    );

    useEffect(() => {
        setPage(1);
    }, [filteredEmployees]);

    const rowsPerPage = 5;
    const paginatedData = searchedEmployees.slice(
        (page - 1) * rowsPerPage,
        page * rowsPerPage
    );

    const handleSelectAll = () => {
        if (selectAll) {
            setSelectedRows([]);
        } else {
            setSelectedRows(paginatedData.map((emp) => emp.id));
        }
        setSelectAll(!selectAll);
    };

    // Handle individual row checkbox
    const handleCheckbox = (id) => {
        const employee = paginatedData.find((emp) => emp.employee.id === id);
    
        setSelectedEmployeeIds((prev) => {
            const exists = prev.some((e) => e.employee.id === id);
            if (exists) {
                return prev.filter((e) => e.employee.id !== id);
            } else {
                return [...prev, employee];
            }
        });
        
    
        setSelectedRows((prev) =>
            prev.includes(id) ? prev.filter((row) => row !== id) : [...prev, id]
        );
    };
    

    const handlePageChange = (newPage) => {
        const totalPages = Math.ceil(searchedEmployees.length / rowsPerPage);
        if (newPage > 0 && newPage <= totalPages) {
            setPage(newPage);
        }
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        // setData("employee_id", selectedRows);
        if (!data.shift_id) {
            alert("Please select a shift before submitting.");
            return;
        }

        if (filteredEmployees.length === 0) {
            alert("Please add at least one employee before submitting.");
            return;
        }
        post(route("shift-emp-roster.store"));
    };
    const handleSelectedEmployees = (selectedEmployees) => {
        const formatted = selectedEmployees.map((emp) => ({
            id: emp.id,
            employee: {
                first_name: emp.first_name,
                last_name: emp.last_name,
                employee_id: emp.employee_id,
            },
            shift_id: selectedShift?.id ?? null,
        }));
        setFilteredEmployees((prev) => [...prev, ...formatted]);
        const employeeIds = selectedEmployees.map((emp) => emp.id); // Extract only employee IDs
        console.log(employeeIds);

        setData("employee_id", employeeIds);
        setData("shift_id", selectedShift?.id);
    };

    return (
        <Layout title={"Employee Shift Assign"}>
            {/* <Toaster message={flash.success} type={flash.type} /> */}
            <Toaster message={flash?.success} type={flash?.type} />
            <Head title="Assigning Employees in shift" />
            <div className="container mt-4">
                <div className="test-align-center bg-light p-2 mb-2" id="">
                    <h4 className="h3 text-muted">
                        Assigning Employees in Shift
                    </h4>
                </div>
                <div className="row">
                    {/* Roster Explorer */}
                    <div className="col-md-4 col-12 mb-3">
                        <div className="border p-2">
                            <h6 className="h5">
                                Shift According to Shift Group
                            </h6>
                            <input
                                type="text"
                                placeholder="Search Shift Groups"
                                className="form-control mb-2"
                                onChange={(e) =>
                                    setShiftGroupSearchTerm(e.target.value)
                                }
                            />
                            <ul className="treeview">
                                {searchedShiftGroup.length > 0 ? (
                                    searchedShiftGroup.map((group) => (
                                        <li key={group.id}>
                                            <strong>{group.name}</strong>
                                            {group.shifts?.length > 0 && (
                                                <ul>
                                                    {group.shifts.map(
                                                        (shift) => (
                                                            <li
                                                                key={shift.id}
                                                                onClick={() =>
                                                                    handleShiftClick(
                                                                        shift
                                                                    )
                                                                }
                                                                style={{
                                                                    cursor: "pointer",
                                                                    color:
                                                                        selectedShift?.id ===
                                                                        shift.id
                                                                            ? "green"
                                                                            : "black",
                                                                    fontWeight:
                                                                        selectedShift?.id ===
                                                                        shift.id
                                                                            ? "bold"
                                                                            : "normal",
                                                                }}
                                                            >
                                                                {shift.shift_name +
                                                                    " (" +
                                                                    shift.abbreviation +
                                                                    ")"}
                                                            </li>
                                                        )
                                                    )}
                                                </ul>
                                            )}
                                        </li>
                                    ))
                                ) : (
                                    <li>No shift groups found.</li>
                                )}
                            </ul>
                        </div>
                    </div>

                    {/* Employee Table */}
                    <div className="col-md-8 col-12">
                        <div className="d-flex justify-content-between mb-2">
                            <input
                                type="text"
                                placeholder="Find Employee"
                                className="form-control w-50"
                                onChange={(e) =>
                                    setEmployeeSearchTerm(e.target.value)
                                }
                            />
                        </div>
                        <div className="d-flex justify-content-end mb-3">
                            <button
                                type="button"
                                className="shadow shadow-lg btn btn-success rounded-3 mx-1"
                                data-bs-toggle="modal"
                                data-bs-target="#addEmployee"
                                disabled={!selectedShift?.id}
                            >
                                Add Employee
                            </button>
                            <AddEmployee
                                employees={unassignedEmployees}
                                onSelectEmployees={handleSelectedEmployees}
                                shiftId={selectedShift?.id} // Pass selected shift ID
                            />
                        </div>
                        <form onSubmit={handleSubmit}>
                            {/* Table */}
                            <table className="table table-bordered">
                                <thead className="table-success">
                                    <tr>
                                        <th>
                                            <input
                                                type="checkbox"
                                                checked={selectAll}
                                                onChange={handleSelectAll}
                                                aria-label="Select all employees"
                                            />
                                        </th>
                                        <th>ID</th>
                                        <th>Name</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginatedData.length > 0 ? (
                                        paginatedData.map((emp) => (
                                            <tr key={emp.employee.id}>
                                                <td>
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedRows.includes(
                                                            emp.employee.id
                                                        )}
                                                        onChange={() =>
                                                            handleCheckbox(
                                                                emp.employee.id
                                                            )
                                                        }
                                                    />
                                                </td>
                                                <td>
                                                    {emp.employee.employee_id}
                                                </td>
                                                <td>
                                                    {emp.employee.first_name}{" "}
                                                    {emp.employee.last_name}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan="3"
                                                className="text-center"
                                            >
                                                No results found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>

                            {/* Pagination */}
                            <div className="d-flex justify-content-between">
                                <span>
                                    Page {page} of{" "}
                                    {Math.ceil(
                                        searchedEmployees.length / rowsPerPage
                                    )}
                                </span>
                                <div>
                                    <button
                                        className="btn btn-sm btn-outline-primary me-2"
                                        onClick={() =>
                                            handlePageChange(page - 1)
                                        }
                                        disabled={page === 1}
                                    >
                                        <i className="fa-solid fa-arrow-left"></i>
                                    </button>
                                    <button
                                        className="btn btn-sm btn-outline-primary"
                                        onClick={() =>
                                            handlePageChange(page + 1)
                                        }
                                        disabled={
                                            page ===
                                            Math.ceil(
                                                searchedEmployees.length /
                                                    rowsPerPage
                                            )
                                        }
                                    >
                                        <i className="fa-solid fa-arrow-right"></i>
                                    </button>
                                </div>
                            </div>
                            <div className="m-3 text-center" id="btnindex">
                                <button
                                    type="button"
                                    className="shadow shadow-lg btn btn-dark rounded-3 mx-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#moveModal"
                                >
                                    Move
                                </button>
                                <MoveModal
                                    shiftGroups={shiftGroups}
                                    selectedEmployeeIDs={selectedEmployeeIds}
                                ></MoveModal>
                                <SubmitButton />
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Roster;
