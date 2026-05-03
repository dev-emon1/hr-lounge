import Layout from "@/Layouts/Layout";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import { useEffect, useMemo, useState } from "react";
import EmployeeRow from "./EmployeeRow ";
import DirectSubordinates from "./CreateModal/DirectSubordinates";
import IndirectSubordinates from "./CreateModal/IndirectSubordinates";
import Supervisor from "./CreateModal/Supervisor";
import EmployeeDetails from "./CreateTable/EmployeeDetails";

export default function Edit() {
    // employee
    const { auth, users, employees, designations, reportings, flash } = usePage().props;
    const Items = employees;
    const catId = Items.length > 0 ? Items[0].childcat_id : null;
    const name = (id) => {
        const item = employees.find((em) => em.user_id === id);
        return item ? item.first_name : "N/A";
    };
    const getFullName = useMemo(
        () => (firstName, lastName) => {
            return `${firstName || ""} ${lastName || ""}`.trim();
        },
        []
    );

    const [tempSelected, setTempSelected] = useState([]); 
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [selectedEmployees, setSelectedEmployees] = useState([]);
    const [selectedEmployees1, setSelectedEmployees1] = useState([]);
    const [selectedEmployees2, setSelectedEmployees2] = useState([]);
    const [selectedEmployees3, setSelectedEmployees3] = useState([]);

    // Handle checkbox/radio button change in modal
    const handleCheckboxChange = (employee) => {
        if (
            tempSelected.some(
                (item) => item.id === employee.id
            )
        ) {
            // If already selected, uncheck (remove)
            setTempSelected(
                tempSelected.filter(
                    (item) => item.id !== employee.id
                )
            );
        } else {
            // If not selected, add to temp selection
            setTempSelected([...tempSelected, employee]);
        }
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
        employee_id: reportings.employee_id || "",
        direct_subordinates_id: [],
        indirect_subordinates_id: [],
        supervisor_id: [],
        _method: 'put',
    });
    // Handle input changes
    const handleChange = (e) => {
        const key = e.target.name;
        const value = e.target.value;
        setData(key, value); // This updates the form data
    };
    
    const [directIds, setDirectIds] = useState([]);
    const [indirectIds, setIndirectIds] = useState([]);
    const [supervisorIds, setSupervisorIds] = useState([]);
    
    useEffect(() => {
        // Initialize directIds from reportings if available
        if (reportings.direct_subordinates_id) {
            const ids = reportings.direct_subordinates_id.split(",").map(id => id.trim());
            setDirectIds(ids); // Set state for direct subordinates
            setData('direct_subordinates_id', ids); // Initialize form data with directIds
        }
        if (reportings.indirect_subordinates_id) {
            const ids = reportings.indirect_subordinates_id.split(",").map(id => id.trim());
            setIndirectIds(ids); // Set state for indirect subordinates
            setData('indirect_subordinates_id', ids); // Initialize form data with indirectIds
        }
        if (reportings.supervisor_id) {
            const ids = reportings.supervisor_id.split(",").map(id => id.trim());
            setSupervisorIds(ids); // Set state for supervisor ids
            setData('supervisor_id', ids); // Initialize form data with supervisorIds
        }
    }, [reportings]);
    
    const [isDataUpdated, setIsDataUpdated] = useState(false); // Track if data is updated
    useEffect(() => {
        if (isDataUpdated) {
            // Submit the form after data is updated
            post(route("reporting.update", { reporting: reportings.id }));
            setIsDataUpdated(false); // Reset the flag
        }
    }, [isDataUpdated]); // Trigger when isDataUpdated changes
    // Submit the form
    const handleSubmit = (e) => {
        e.preventDefault();
        const allDirectIds = [...directIds, ...selectedEmployees1.map(emp => emp.id)].map(String);
        const allInirectIds = [...indirectIds, ...selectedEmployees2.map(emp => emp.id)].map(String);
        const allSupervisorIds = [...supervisorIds, ...selectedEmployees3.map(emp => emp.id)].map(String);
        setData({
            ...data, // Spread the existing data
            direct_subordinates_id: allDirectIds, // Update specific fields
            indirect_subordinates_id: allInirectIds,
            supervisor_id: allSupervisorIds,
        });
        setIsDataUpdated(true);
    };
    // ==========================    old data =======================================================================
    const employee = employees.find(item => item.id === reportings.employee_id);
    const employeeDetails = employee 
    ? { employee_id: employee.employee_id, full_name: `${employee.first_name} ${employee.last_name}` } 
    : null;
    // old:  Direct Suboridante employee
    const directSubordinatesObjectArray = directIds.map((subid) => ({
        direct_subordinates_id: subid,
    }));
    // employee name
    const directEmployeeMatch = employees.filter((employee) =>
        directSubordinatesObjectArray.some(
            (subordinate) =>
                subordinate.direct_subordinates_id == employee.id
        )
    );
    const directNameMap = {};
    directEmployeeMatch.forEach((employee) => {
        if (employee.id) {
            const emDetail = employee?.employee_details? JSON.parse(employee.employee_details): {};
            // Find the designation based on the designation_id from employee details
            const designation = designations.find(
                    (item) => item.id === parseInt(emDetail.designation_id)
                )?.name || "N/A";
            directNameMap[employee.id] = {
                name: `${employee.first_name || ""} ${
                    employee.last_name || ""
                }`.trim(),
                designation: designation,
                employeeIds: employee.employee_id,
                ids: employee.id,
            };
            // console.log(directNameMap);
        }
    });
    // dirrect Delete functionality
    const handleDelete = (id) => {
        setDirectIds((prevIds) => {
            const updatedIds = prevIds.filter((employeeId) => Number(employeeId) !== Number(id));
            return updatedIds;
        });
        setIndirectIds((prevIds) => {
            const updatedIds = prevIds.filter((employeeId) => Number(employeeId) !== Number(id));
            return updatedIds;
        });
        setSupervisorIds((prevIds) => {
            const updatedIds = prevIds.filter((employeeId) => Number(employeeId) !== Number(id));
            return updatedIds;
        });
    };
    const handleDeleteSelected = (id) => {    
        setSelectedEmployees1((prevEmployees) =>
            prevEmployees.filter((employee) => Number(employee.id) !== Number(id))
        );
        setSelectedEmployees2((prevEmployees) =>
            prevEmployees.filter((employee) => Number(employee.id) !== Number(id))
        );
        setSelectedEmployees3((prevEmployees) =>
            prevEmployees.filter((employee) => Number(employee.id) !== Number(id))
        );
    }; 
    // Old: indirect sub ordinate
    const indirectSubordinatesObjectArray = indirectIds.map((subid) => ({
        indirect_subordinates_id: subid,
    }));
    // employee name
    const indirectEmployeeMatch = employees.filter((employee) =>
        indirectSubordinatesObjectArray.some(
            (subordinate) =>
                subordinate.indirect_subordinates_id == employee.id
        )
    );
    const indirectNameMap = {};
    indirectEmployeeMatch.forEach((employee) => {
        if (employee.id) {
            const emDetail = employee?.employee_details
                ? JSON.parse(employee.employee_details)
                : {};

            // Find the designation based on the designation_id from employee details
            const designation =
                designations.find(
                    (item) => item.id === parseInt(emDetail.designation_id)
                )?.name || "N/A";
            indirectNameMap[employee.id] = {
                name: `${employee.first_name || ""} ${
                    employee.last_name || ""
                }`.trim(),
                designation: designation,
                employeeIds: employee.employee_id,
                ids: employee.id,
            };
            // console.log(indirectNameMap);
        }
    });
    // old: Supervisor
    const supervisorObjectArray = supervisorIds.map((subid) => ({
        supervisor_id: subid,
    }));
    // employee name
    const supervisorEmployeeMatch = employees.filter((employee) =>
        supervisorObjectArray.some(
            (subordinate) => subordinate.supervisor_id == employee.id
        )
    );
    const supervisorNameMap = {};
    supervisorEmployeeMatch.forEach((employee) => {
        if (employee.id) {
            const emDetail = employee?.employee_details
                ? JSON.parse(employee.employee_details)
                : {};

            // Find the designation based on the designation_id from employee details
            const designation =
                designations.find(
                    (item) => item.id === parseInt(emDetail.designation_id)
                )?.name || "N/A";
            supervisorNameMap[employee.id] = {
                name: `${employee.first_name || ""} ${
                    employee.last_name || ""
                }`.trim(),
                designation: designation,
                employeeIds: employee.employee_id,
                ids: employee.id,
            };
        }
    });

    return (
        <Layout>
            <Head title="Edit Reporting Hierarchy"></Head>
            <div className="row">
                <div className="d-flex align-items-center" id="title">
                    <h1 className="h2">Edit Reporting Hierarchy</h1>
                    <Help catId={catId} />
                </div>
                <form onSubmit={handleSubmit}>
                    {/*  First set Employee */}
                    <div className="table-responsive">
                        <EmployeeDetails
                                selectedEmployee={selectedEmployee}
                                handleChange={handleChange}
                                employeeDetails={employeeDetails}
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
                                    <div className="tab-pane active" id="tab1">
                                        <div className="text-end">
                                            <button
                                                className="btn btn-success"
                                                data-bs-toggle="modal"
                                                data-bs-target="#exampleModal1"
                                                type="button"
                                            >
                                                Add
                                            </button>
                                        </div>
                                        <table className="table table-bordered table-hover dt-responsive w-100 text-center">
                                            <thead>
                                                <tr>
                                                    {/* <th id="si">SL NO.</th> */}
                                                    <th>Direct Employee ID</th>
                                                    <th>Name</th>
                                                    <th>Designation</th>
                                                    <th id="ac">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {[...directIds.map((data) => {
                                                    const employeeInfo = directNameMap[data] || {}; // Get the existing employee data from directNameMap
                                                    return (
                                                        <EmployeeRow 
                                                            key={`direct-${data}`} 
                                                            employeeInfo={employeeInfo} 
                                                            data={data} 
                                                            handleDelete={handleDelete} 
                                                            getFullName={getFullName} 
                                                            name={name} 
                                                        />
                                                    );
                                                }),
                                                ...selectedEmployees1.map((data) => (
                                                    <EmployeeRow 
                                                        key={`selected-${data.id}`} 
                                                        data={data} 
                                                        handleDelete={handleDeleteSelected} 
                                                        isNew={true} 
                                                        getFullName={getFullName} 
                                                        name={name} 
                                                    />
                                                ))]}
                                            </tbody>
                                        </table>
                                    </div>
                                    {/* Indirect */}
                                    <div className="tab-pane" id="tab2">
                                        <div className="text-end">
                                            <button
                                                className="btn btn-success"
                                                data-bs-toggle="modal"
                                                data-bs-target="#exampleModal2"
                                                type="button"
                                            >
                                                Add
                                            </button>
                                        </div>
                                        <table className="table table-bordered table-hover dt-responsive w-100 text-center">
                                            <thead>
                                                <tr>
                                                    {/* <th id="si">SL NO.</th> */}
                                                    <th>
                                                        Indirect Employee ID
                                                    </th>
                                                    <th>Name</th>
                                                    <th>Designation</th>
                                                    <th id="ac">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {[...indirectIds.map((data) => {
                                                    const employeeInfo = indirectNameMap[data] || {}; // Get the existing employee data from directNameMap
                                                    return (
                                                        <EmployeeRow 
                                                            key={`direct-${data}`} 
                                                            employeeInfo={employeeInfo} 
                                                            data={data} 
                                                            handleDelete={handleDelete} 
                                                            getFullName={getFullName} 
                                                            name={name} 
                                                        />
                                                    );
                                                }),
                                                ...selectedEmployees2.map((data) => (
                                                    <EmployeeRow 
                                                        key={`selected-${data.id}`} 
                                                        data={data} 
                                                        handleDelete={handleDeleteSelected} 
                                                        isNew={true} 
                                                        getFullName={getFullName} 
                                                        name={name} 
                                                    />
                                                ))]}
                                            </tbody>
                                        </table>
                                    </div>
                                    {/* Supervisor */}
                                    <div className="tab-pane" id="tab3">
                                        <div className="text-end">
                                            <button
                                                className="btn btn-success"
                                                data-bs-toggle="modal"
                                                data-bs-target="#exampleModal3"
                                                type="button"
                                            >
                                                Add
                                            </button>
                                        </div>
                                        <table className="table table-bordered table-hover dt-responsive w-100 text-center">
                                            <thead>
                                                <tr>
                                                    <th>Direct/Indirect EmployeeID
                                                    </th>
                                                    <th>Name</th>
                                                    <th>Designation</th>
                                                    <th id="ac">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {[...supervisorIds.map((data) => {
                                                    const employeeInfo = supervisorNameMap[data] || {}; // Get the existing employee data from directNameMap
                                                    return (
                                                        <EmployeeRow 
                                                            key={`direct-${data}`} 
                                                            employeeInfo={employeeInfo} 
                                                            data={data} 
                                                            handleDelete={handleDelete} 
                                                            getFullName={getFullName} 
                                                            name={name} 
                                                        />
                                                    );
                                                }),
                                                ...selectedEmployees3.map((data) => (
                                                    <EmployeeRow 
                                                        key={`selected-${data.id}`} 
                                                        data={data} 
                                                        handleDelete={handleDeleteSelected} 
                                                        isNew={true} 
                                                        getFullName={getFullName} 
                                                        name={name} 
                                                    />
                                                ))]}
                                            </tbody>
                                        </table>
                                    </div>
                                    {/* Indirect */}
                                </div>
                                <div className="text-end">
                                    <button
                                        type="submit"
                                        className="btn btn-success"
                                    >
                                        {processing ? 'Updating...' : 'Update'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>

            {/* Modal */}
            <div id="modaltable">
                {/* Direct */}
                <DirectSubordinates
                    Items={Items}
                    tempSelected={tempSelected}
                    directIds={directIds}
                    handleCheckboxChange={handleCheckboxChange}
                    handleModalSubmit1={handleModalSubmit1}
                    getFullName={getFullName}
                    name={name}
                />
                {/* Indirect */}
                <IndirectSubordinates
                    Items={Items}
                    tempSelected={tempSelected}
                    indirectIds={indirectIds}
                    handleCheckboxChange={handleCheckboxChange}
                    handleModalSubmit2={handleModalSubmit2}
                    getFullName={getFullName}
                    name={name}
                />
                {/* Supervisor */}
                <Supervisor
                    Items={Items}
                    tempSelected={tempSelected}
                    supervisorIds={supervisorIds}
                    handleCheckboxChange={handleCheckboxChange}
                    handleModalSubmit3={handleModalSubmit3}
                    getFullName={getFullName}
                    name={name}
                />
            </div>
        </Layout>
    );
}
