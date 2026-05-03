import Layout from "@/Layouts/Layout";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import { useEffect, useMemo, useState } from "react";
import SetEmployee from "./CreateModal/SetEmployee";
import DirectSubordinates from "./CreateModal/DirectSubordinates";
import IndirectSubordinates from "./CreateModal/IndirectSubordinates";
import Supervisor from "./CreateModal/Supervisor";
import DirectEmployees from "./CreateTable/DirectEmployees ";
import IndirectEmployees from "./CreateTable/IndirectEmployees ";
import SupervisorEmployees from "./CreateTable/SupervisorEmployees ";
import EmployeeDetails from "./CreateTable/EmployeeDetails";

export default function Create() {
    // employee
    const { auth, users, employees, reportings, flash } = usePage().props;
    const Items = employees;
    const catId = Items.length > 0 ? Items[0].childcat_id : null;

    const name = (id) => {
        const user = users.find((u) => u.id === id);
        return user ? user.name : "N/A";
    };
    // console.log("Employees:", employees);
    
    const getFullName = useMemo(
        () => (firstName, lastName) => {
            return `${firstName || ""} ${lastName || ""}`.trim();
        },
        []
    );
    // console.log(employees);
    
    const [tempSelected, setTempSelected] = useState([]); 
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [selectedEmployees, setSelectedEmployees] = useState([]);
    const [selectedEmployees1, setSelectedEmployees1] = useState([]);
    const [selectedEmployees2, setSelectedEmployees2] = useState([]);
    const [selectedEmployees3, setSelectedEmployees3] = useState([]);


    // Handle checkbox/radio button change in modal
    const handleCheckboxChange = (employee) => {
        const isChecked = tempSelected.includes(employee);
        if (isChecked) {
            setTempSelected(tempSelected.filter((item) => item !== employee));
        } else {
            setTempSelected([...tempSelected, employee]);
        }
    };

    const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);

    const handleEmployeeSelect = (employee) => {
        setSelectedEmployee(employee);
        setSelectedEmployeeId(employee.id);

        setData("employee_id", employee.id);
        setTempSelected([]); // Clear temp selection after submitting
        document.getElementById("exampleModal").click(); // Close modal programmatically
    };

    // "Direct Subordinates"
    const handleModalSubmit1 = () => {
        const employeeIds = tempSelected.map(
            (employee) => employee.id
        );
        setSelectedEmployees1(tempSelected); // Save selected employees
        setData("direct_subordinates_id", employeeIds); // Update form data with selected employees' IDs
        setTempSelected([]); // Reset temporary selection
        document.getElementById("exampleModal1").click(); // Close modal programmatically
    };
    // "Indirect Subordinates"
    const handleModalSubmit2 = () => {
        const employeeIds = tempSelected.map(
            (employee) => employee.id
        );
        setSelectedEmployees2(tempSelected); // Save selected employees
        setData("indirect_subordinates_id", employeeIds); // Update form data with selected employees' IDs
        setTempSelected([]); // Reset temporary selection
        document.getElementById("exampleModal2").click(); // Close modal programmatically
    };
    // "Direct/Inctive Supervisors"
    const handleModalSubmit3 = () => {
        const employeeIds = tempSelected.map(
            (employee) => employee.id
        );
        setSelectedEmployees3(tempSelected); // Save selected employees
        setData("supervisor_id", employeeIds); 
        setTempSelected([]); // Reset temporary selection
        document.getElementById("exampleModal3").click(); // Close modal programmatically
    };

    // form
    const { data, setData, post, processing, errors } = useForm({
        employee_id: "", 
        direct_subordinates_id: [],
        indirect_subordinates_id: [],
        supervisor_id: [],
    });

    // Handle input changes
    const handleChange = (e) => {
        const key = e.target.name;
        const value = e.target.value;
        setData(key, value);
    };

    // Handle form submission
    const handleSubmit = (e) => {
        console.log(data);
        e.preventDefault();
        post(route("reporting.store"));
    };

    return (
        <Layout>
            <Head title="Reporting Hierarchy"></Head>
            <div className="row">
                <div className="d-flex align-items-center" id="title">
                    <h1 className="h2">Reporting Hierarchy</h1>
                    <Help catId={catId} />
                </div>
                <form onSubmit={handleSubmit}>
                    {/*  First set Employee */}
                    <div className="table-responsive">
                        <EmployeeDetails
                            selectedEmployee={selectedEmployee}
                            auth={auth}
                            handleChange={handleChange}
                            name={name}
                            getFullName={getFullName}
                        />
                        <div className="card">
                            <div className="card-body">
                                <ul className="nav nav-tabs mb-2">
                                    <li className="nav-item">
                                        <a
                                            href="#tab1"
                                            data-bs-toggle="tab"
                                            aria-expanded="false"
                                            className="nav-link active"
                                        >
                                            Direct Subordinates
                                        </a>
                                    </li>
                                    <li className="nav-item">
                                        <a
                                            href="#tab2"
                                            data-bs-toggle="tab"
                                            aria-expanded="false"
                                            className="nav-link"
                                        >
                                            Indirect Subordinates
                                        </a>
                                    </li>
                                    <li className="nav-item">
                                        <a
                                            href="#tab3"
                                            data-bs-toggle="tab"
                                            aria-expanded="false"
                                            className="nav-link"
                                        >
                                            Direct/Indirect Supervisors
                                        </a>
                                    </li>
                                </ul>
                                <div className="tab-content">
                                    {/* Direct */}
                                    <DirectEmployees
                                        selectedEmployees1={selectedEmployees1}
                                        getFullName={getFullName}
                                        name={name}
                                    />
                                    {/* Indirect */}
                                    <IndirectEmployees
                                        selectedEmployees2={selectedEmployees2}
                                        getFullName={getFullName}
                                        name={name}
                                    />
                                    {/* Supervisor */}
                                    <SupervisorEmployees
                                        selectedEmployees3={selectedEmployees3}
                                        getFullName={getFullName}
                                        name={name}
                                    />
                                </div>
                                <div className="text-end">
                                    <button
                                        type="submit"
                                        className="btn btn-success"
                                    >
                                        Save
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>

            {/* Modal */}
            <div id="modaltable">
                {/* Set Employee */}
                <SetEmployee
                    Items={Items}
                    getFullName={getFullName}
                    name={name}
                    selectedEmployeeId={selectedEmployeeId}
                    handleEmployeeSelect={handleEmployeeSelect}
                />
                {/* Direct */}
                <DirectSubordinates
                    Items={Items}
                    getFullName={getFullName}
                    name={name}
                    tempSelected={tempSelected}
                    handleCheckboxChange={handleCheckboxChange}
                    handleModalSubmit1={handleModalSubmit1}
                />
                {/* Indirect */}
                <IndirectSubordinates
                    Items={Items}
                    getFullName={getFullName}
                    name={name}
                    tempSelected={tempSelected}
                    handleCheckboxChange={handleCheckboxChange}
                    handleModalSubmit2={handleModalSubmit2}
                />
                {/* Supervisor */}
                <Supervisor
                    Items={Items}
                    getFullName={getFullName}
                    name={name}
                    tempSelected={tempSelected}
                    handleCheckboxChange={handleCheckboxChange}
                    handleModalSubmit3={handleModalSubmit3}
                />
            </div>
        </Layout>
    );
}
