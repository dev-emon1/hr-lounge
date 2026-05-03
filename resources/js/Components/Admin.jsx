import { Link, usePage } from "@inertiajs/react";

export default function Admin() {
    const { permissions } = usePage().props;
    // const permissionNames = haspermissions.map(permission => permission);
    const permissionNames = permissions;

    const isActive = (routeName) => route().current(routeName);

    const isDropdownActive = (routes) => {
        return routes.some((routeName) => isActive(routeName));
    };

    // console.log('admin sidebar:', permissions);
    // console.log('Permission Names:', permissionNames);
    return (
        <>
            <ul className="side-nav">
                <li
                    className={`side-nav-item ${
                        isActive("dashboard") ? "active-link" : ""
                    }`}
                >
                    {/* <li className="side-nav-item"> */}
                    <Link href={route("dashboard")} className="side-nav-link">
                        {/* <i className="fa-solid fa-gauge fs-5"></i> */}
                        <i className="fa-solid fa-house fs-5"></i>
                        <span> Dahboard</span>
                    </Link>
                </li>

                <li className="side-nav-item">
                    <Link
                        data-bs-toggle="collapse"
                        href="#Admin"
                        aria-expanded={isDropdownActive([
                            "category.index",
                            "subcategory.index",
                            "childcat.index",
                            "subchildcat.index",
                        ])}
                        aria-controls="Admin"
                        className="side-nav-link"
                    >
                        <i className="fs-5 fa-solid fa-user-tie"></i>
                        <span>Administrtion</span>
                        <span className="menu-arrow" />
                    </Link>
                    <div
                        className={`collapse ${
                            isDropdownActive([
                                "company.profile",
                                "housekeeping",
                                "childcat.index",
                                "subchildcat.index",
                            ])
                                ? "show"
                                : ""
                        }`}
                        id="Admin"
                    >
                        <ul className="side-nav-second-level">
                            {/* {permissionNames.includes("Company Definition-Read") && (
                                )} */}
                            <li
                                className={`side-nav-item ${
                                    isActive("company.profile")
                                        ? "active-link"
                                        : ""
                                }`}
                            >
                                <Link
                                    className="side-nav-link"
                                    href={route("companydef.index")}
                                >
                                    Company Profile
                                </Link>
                            </li>
                            <li
                                className={`side-nav-item ${
                                    isActive("housekeeping")
                                        ? "active-link"
                                        : ""
                                }`}
                            >
                                <Link
                                    className="side-nav-link"
                                    href={route("blood.index")}
                                >
                                    House Keeping
                                </Link>
                            </li>
                            <li
                                className={`side-nav-item ${
                                    isActive("work.structure")
                                        ? "active-link"
                                        : ""
                                }`}
                            >
                                <Link
                                    className="side-nav-link"
                                    href={route("salarygrade.index")}
                                >
                                    Work Structure
                                </Link>
                            </li>
                            {/* <li
                                    className={`side-nav-item ${
                                        isActive("country") ? "active-link" : ""
                                    }`}
                                >
                                    <Link
                                        className="side-nav-link"
                                        href={route("country")}
                                    >
                                        Geo Code Information
                                    </Link>
                                </li> */}

                            {/* <li
                                    className={`side-nav-item ${
                                        isActive("label.index")
                                            ? "active-link"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="side-nav-link"
                                        href={route("label.index")}
                                    >
                                        Common Control
                                    </Link>
                                </li> */}

                            <li
                                className={`side-nav-item ${
                                    isActive("upload.index")
                                        ? "active-link"
                                        : ""
                                }`}
                            >
                                <Link
                                    className="side-nav-link"
                                    href={route("upload.index")}
                                >
                                    Upload Images
                                </Link>
                            </li>
                            <li
                                className={`side-nav-item ${
                                    isActive("user.index") ? "active-link" : ""
                                }`}
                            >
                                <Link
                                    className="side-nav-link"
                                    href={route("user.index")}
                                >
                                    Bulk Upload
                                </Link>
                            </li>
                        </ul>
                    </div>
                </li>
                <li className="side-nav-item">
                    <Link
                        data-bs-toggle="collapse"
                        href="#Security"
                        aria-expanded={isDropdownActive([
                            "users.index",
                            "roles.index",
                        ])}
                        aria-controls="Security"
                        className="side-nav-link"
                    >
                        <i className="fs-5 fa-solid fa-shield-halved"></i>
                        <span>Security</span>
                        <span className="menu-arrow" />
                    </Link>
                    <div
                        className={`collapse ${
                            isDropdownActive(["users.index", "roles.index"])
                                ? "show"
                                : ""
                        }`}
                        id="Security"
                    >
                        <ul className="side-nav-second-level">
                            {permissionNames.includes("User-Read") && (
                                <li
                                    className={`side-nav-item ${
                                        isActive("users.index")
                                            ? "active-link"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="side-nav-link"
                                        href={route("users.index")}
                                    >
                                        Users
                                    </Link>
                                </li>
                            )}
                            {permissionNames.includes("Role-Read") && (
                                <li
                                    className={`side-nav-item ${
                                        isActive("roles.index")
                                            ? "active-link"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="side-nav-link"
                                        href={route("roles.index")}
                                    >
                                        Roles
                                    </Link>
                                </li>
                            )}
                            {/* {permissionNames.includes('permission-list') && (
                        <li className={`side-nav-item ${isActive('category.index') ? 'active-link' : ''}`}>
                            <Link className="side-nav-link" href={route('permissions.index')}>
                                Permissions
                            </Link>
                        </li>
                    )} */}
                            {/* {permissionNames.includes("Workflow") && (
                                    <li className="side-nav-item">
                                        <Link
                                            className="side-nav-link"
                                            href={route("category.index")}
                                        >
                                            Workflow
                                        </Link>
                                    </li>
                                )} */}
                            {permissionNames.includes("Audit Log") && (
                                <li className="side-nav-item">
                                    <Link
                                        className="side-nav-link"
                                        href={route("category.index")}
                                    >
                                        Audit Log
                                    </Link>
                                </li>
                            )}
                        </ul>
                    </div>
                </li>
                {/* {permissionNames.includes("Employee Info") && (
                )} */}
                <li className="side-nav-item">
                    <Link
                        data-bs-toggle="collapse"
                        href="#Employee"
                        aria-expanded={isDropdownActive([
                            "employee.index",
                            "employee.index",
                        ])}
                        aria-controls="Employee"
                        className="side-nav-link"
                    >
                        <i className="fs-5 fa-solid fa-user-check"></i>
                        <span>Employee Info</span>
                        <span className="menu-arrow" />
                    </Link>
                    <div
                        className={`collapse ${
                            isDropdownActive([
                                "employee.index",
                                "employee.index",
                            ])
                                ? "show"
                                : ""
                        }`}
                        id="Employee"
                    >
                        <ul className="side-nav-second-level">
                            {permissionNames.includes("Employee-Read") && (
                                <li
                                    className={`side-nav-item ${
                                        isActive("employee.index")
                                            ? "active-link"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="side-nav-link"
                                        href={route("employee.index")}
                                    >
                                        Employee List
                                    </Link>
                                </li>
                            )}
                            {permissionNames.includes(
                                "Reporting Hierarchy-Read"
                            ) && (
                                <li
                                    className={`side-nav-item ${
                                        isActive("reporting.index")
                                            ? "active-link"
                                            : ""
                                    }`}
                                >
                                    <Link
                                        className="side-nav-link"
                                        href={route("reporting.index")}
                                    >
                                        Reporting Hierarchy
                                    </Link>
                                </li>
                            )}
                            {/* {permissionNames.includes("user-list") && (
                                )} */}
                            <li
                                className={`side-nav-item ${
                                    isActive("employee.index")
                                        ? "active-link"
                                        : ""
                                }`}
                            >
                                <Link
                                    className="side-nav-link"
                                    href={route("employee.index")}
                                >
                                    Change Supervisor
                                </Link>
                            </li>
                        </ul>
                    </div>
                </li>
                {permissionNames.includes("Org Chart-Read") && (
                    <li className="side-nav-item">
                        <Link
                            data-bs-toggle="collapse"
                            href="#Chart"
                            aria-expanded="false"
                            aria-controls="Chart"
                            className="side-nav-link"
                        >
                            <i className="fs-5 fa-solid fa-sitemap"></i>
                            <span>Org. Chart</span>
                            <span className="menu-arrow" />
                        </Link>
                        <div className="collapse" id="Chart">
                            <ul className="side-nav-second-level">
                                {/* {permissionNames.includes(
                                    "Company HierarchyOrg-Read"
                                ) && ( */}
                                    <li className="side-nav-item">
                                        <Link
                                            className="side-nav-link"
                                            href={route("orgchart.index")}
                                        >
                                            Company Hierarchy
                                        </Link>
                                    </li>
                                 {/* )} */}
                                {permissionNames.includes(
                                    "Reporting Hierarchy-Read"
                                ) && (
                                    <li className="side-nav-item">
                                        <Link
                                            className="side-nav-link"
                                            href={route("reporting.hierarchy")}
                                        >
                                            Reporting Hierarchy
                                        </Link>
                                    </li>
                                )}
                            </ul>
                        </div>
                    </li>
                )}
                {permissionNames.includes("LifeCycle-Read") && (
                    <li className="side-nav-item">
                        <Link
                            data-bs-toggle="collapse"
                            href="#Lifecycle"
                            aria-expanded="false"
                            aria-controls="Lifecycle"
                            className="side-nav-link"
                        >
                            <i className="fs-5 fa-solid fa-arrows-spin"></i>
                            <span>Lifecycle</span>
                            <span className="menu-arrow" />
                        </Link>
                        <div className="collapse" id="Lifecycle">
                            <ul className="side-nav-second-level">
                                <li className="side-nav-item">
                                    <Link className="side-nav-link" href="">
                                        Movement Type
                                    </Link>
                                </li>
                                <li className="side-nav-item">
                                    <Link className="side-nav-link" href="">
                                        Define Reason
                                    </Link>
                                </li>
                                <li className="side-nav-item">
                                    <Link className="side-nav-link" href="">
                                        Eligibility Configuration
                                    </Link>
                                </li>
                                <li className="side-nav-item">
                                    <Link className="side-nav-link" href="">
                                        Application
                                    </Link>
                                </li>
                                <li className="side-nav-item">
                                    <Link className="side-nav-link" href="">
                                        Application Shortlisting
                                    </Link>
                                </li>
                                <li className="side-nav-item">
                                    <Link className="side-nav-link" href="">
                                        Update Effective Date
                                    </Link>
                                </li>
                                <li className="side-nav-item">
                                    <Link className="side-nav-link" href="">
                                        Bulk Application
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </li>
                )}
                {/* {permissionNames.includes("Attendance-Read") && ( 
                )}*/}
                <li className="side-nav-item">
                    <Link
                        data-bs-toggle="collapse"
                        href="#Attendance"
                        aria-expanded="false"
                        aria-controls="Attendance"
                        className="side-nav-link"
                    >
                        <i className="fs-5 fa-solid fa-clipboard-user"></i>
                        <span>Attendance</span>
                        <span className="menu-arrow" />
                    </Link>
                    <div className="collapse" id="Attendance">
                        <ul className="side-nav-second-level">
                            {permissionNames.includes("Shift Group-Read") && (
                                <li className="side-nav-item">
                                    <Link
                                        className="side-nav-link"
                                        href={route("shift-group.index")}
                                    >
                                        Shift Group
                                    </Link>
                                </li>
                            )}
                            {permissionNames.includes("Break-Read") && (
                                <li className="side-nav-item">
                                    <Link
                                        className="side-nav-link"
                                        href={route("shift-break.index")}
                                    >
                                        Shift Break
                                    </Link>
                                </li>
                            )}
                            {permissionNames.includes(
                                "Shift Information-Read"
                            ) && (
                                <li className="side-nav-item">
                                    <Link
                                        className="side-nav-link"
                                        href={route("shift.index")}
                                    >
                                        Shift Information
                                    </Link>
                                </li>
                            )}
                            {permissionNames.includes("Shift Schedule-Create") && ( // Shift Schedule
                                <li className="side-nav-item">
                                    <Link
                                        className="side-nav-link"
                                        href={route("Schedule")}
                                    >
                                        Shift Schedule
                                    </Link>
                                </li>
                            )}
                            {permissionNames.includes(
                                "Shift Employee Assign-Read"
                            ) && (
                            <li className="side-nav-item">
                                <Link
                                    className="side-nav-link"
                                    href={route("shift-emp-roster.index")}
                                >
                                    Shift Assign
                                </Link>
                            </li>
                            )}
                            {/* {permissionNames.includes(
                                "Day Type-Read"
                            ) && ( */}
                            <li className="side-nav-item">
                                <Link
                                    className="side-nav-link"
                                    href={route("dayTypes.index")}
                                >
                                    Day Type
                                </Link>
                            </li>
                            {/* )} */}
                            {permissionNames.includes("Bulk Manual Attendance-ManualEntry") && ( // Bulk Manual Attendance
                                <li className="side-nav-item">
                                    <Link
                                        className="side-nav-link"
                                        href={route("adjust_attendance")}
                                    >
                                        Adjust Attendance
                                    </Link>
                                </li>
                            )}
                        </ul>
                    </div>
                </li>
                <li className="side-nav-item">
                    <Link
                        data-bs-toggle="collapse"
                        href="#Leave"
                        aria-expanded="false"
                        aria-controls="Leave Management"
                        className="side-nav-link"
                    >
                        <i className="fa-solid fa-person-walking-arrow-right"></i>
                        <span>Leave Management</span>
                        <span className="menu-arrow" />
                    </Link>
                    <div className="collapse" id="Leave">
                        <ul className="side-nav-second-level">
                            {/* {permissionNames.includes("LeaveYear-Read") && ( */}
                            <li className="side-nav-item">
                                <Link
                                    className="side-nav-link"
                                    href={route("leaveYear.index")}
                                >
                                    Leave Year Definition
                                </Link>
                            </li>
                            {/* )} */}
                            {/* {permissionNames.includes(
                                "HolidayType-Read"
                            ) && ( */}
                            <li className="side-nav-item">
                                <Link
                                    className="side-nav-link"
                                    href={route("holidayType.index")}
                                >
                                    Holiday Type Definition
                                </Link>
                            </li>
                            {/* )} */}
                            {/* {permissionNames.includes(
                                "CalendarGroup-Read"
                            ) && ( */}
                            <li className="side-nav-item">
                                <Link
                                    className="side-nav-link"
                                    href={route("calendarGroups.index")}
                                >
                                    Calendar Group Definition
                                </Link>
                            </li>
                            {/* )} */}
                            {/* {permissionNames.includes(
                                "HolidayCalendar-Read"
                            ) && ( */}
                            <li className="side-nav-item">
                                <Link
                                    className="side-nav-link"
                                    href={route("HCalendar.index")}
                                >
                                    Holiday Calendar
                                </Link>
                            </li>
                            {/* )} */}
                            {/* {permissionNames.includes(
                                "LeavePolicy-Read"
                            ) && ( */}
                            <li className="side-nav-item">
                                <Link
                                    className="side-nav-link"
                                    href={route("leavePolicy.create")}
                                >
                                    Leave Policy
                                </Link>
                            </li>
                            {/* )} */}
                            {/* {permissionNames.includes(
                                    "leaveEntitlements-Read"
                                ) && ( */}
                            <li className="side-nav-item">
                                <Link
                                    className="side-nav-link"
                                    // href="#"
                                    href={route("leaveEntitlement.create")}
                                >
                                    Leave Entitlement
                                </Link>
                            </li>
                            {/* )} */}
                            {/* {permissionNames.includes(
                                "LeaveDeduction-Read"
                            ) && ( */}
                            <li className="side-nav-item">
                                <Link
                                    className="side-nav-link"
                                    href={route("leaveDeduct.create")}
                                    // href="#"
                                >
                                    Leave Deduction Policy
                                </Link>
                            </li>
                            {/* )} */}
                        </ul>
                    </div>
                </li>
                <li className="side-nav-item">
                    <Link
                        data-bs-toggle="collapse"
                        href="#application"
                        aria-expanded="false"
                        aria-controls="Maternity Leave"
                        className="side-nav-link"
                    >
                        <i className="fa-solid fa-diagram-next"></i>
                        <span>Leave Application</span>
                        <span className="menu-arrow" />
                    </Link>
                    <div className="collapse" id="application">
                        <ul className="side-nav-second-level">
                            {/* {permissionNames.includes(
                                "LeaveApplication-Read"
                            ) && ( */}
                            <li className="side-nav-item">
                                <Link
                                    className="side-nav-link"
                                    href={route("leaveApplication.create")}
                                >
                                    Leave Application
                                </Link>
                            </li>
                            {/* )} */}
                        </ul>
                    </div>
                </li>
                <li className="side-nav-item">
                    <Link
                        data-bs-toggle="collapse"
                        href="#maternity"
                        aria-expanded="false"
                        aria-controls="Maternity Leave"
                        className="side-nav-link"
                    >
                        <i className="fa-solid fa-person-pregnant"></i>
                        <span>Maternity Leave </span>
                        <span className="menu-arrow" />
                    </Link>
                    <div className="collapse" id="maternity">
                        <ul className="side-nav-second-level">
                            {/* {permissionNames.includes(
                                "MaternityLeave-Read"
                            ) && ( */}
                            <li className="side-nav-item">
                                <Link
                                    className="side-nav-link"
                                    href={route("maternity.create")}
                                >
                                    Maternity Leave Policy
                                </Link>
                            </li>
                            {/* )} */}
                        </ul>
                    </div>
                </li>
                <li className="side-nav-item">
                    <Link
                        data-bs-toggle="collapse"
                        href="#approval"
                        aria-expanded="false"
                        aria-controls="Maternity Leave"
                        className="side-nav-link"
                    >
                        <i className="fa-solid fa-chart-gantt"></i>
                        <span>Approval</span>
                        <span className="menu-arrow" />
                    </Link>
                    <div className="collapse" id="approval">
                        <ul className="side-nav-second-level">
                            {/* {permissionNames.includes("Leave") && ( */}
                            {/* {permissionNames.includes(
                                "Shift Information-Read"
                            ) && ( */}
                            <li className="side-nav-item">
                                <Link
                                    className="side-nav-link"
                                    href={route("user_groups.index")}
                                >
                                    User Group
                                </Link>
                            </li>
                            <li className="side-nav-item">
                                <Link
                                    className="side-nav-link"
                                    href={route("pipelines.index")}
                                >
                                    Pipe Line
                                </Link>
                            </li>
                            {/* )} */}
                        </ul>
                    </div>
                </li>
                {/* )} */}
                {permissionNames.includes("Leave") && (
                    <li className="side-nav-item">
                        <Link
                            href={route("dashboard")}
                            className="side-nav-link"
                        >
                            <i className="fs-5 fa-solid fa-umbrella-beach"></i>
                            <span> Leave</span>
                        </Link>
                    </li>
                )}

                {permissionNames.includes("Payroll") && (
                    <li className="side-nav-item">
                        <Link
                            href={route("dashboard")}
                            className="side-nav-link"
                        >
                            <i className="fs-5 fa-solid fa-money-check-dollar"></i>
                            <span> Payroll</span>
                        </Link>
                    </li>
                )}
                {permissionNames.includes("Claim") && (
                    <li className="side-nav-item">
                        <Link
                            href={route("dashboard")}
                            className="side-nav-link"
                        >
                            <i className="fs-5 fa-solid fa-circle-exclamation"></i>
                            <span> Claims</span>
                        </Link>
                    </li>
                )}
                {permissionNames.includes("Reports") && (
                    <li className="side-nav-item">
                        <Link
                            href={route("dashboard")}
                            className="side-nav-link"
                        >
                            <i className="fs-5 fa-solid fa-file-circle-check"></i>
                            <span> Reports</span>
                        </Link>
                    </li>
                )}
                {permissionNames.includes("Report Viewer") && (
                    <li className="side-nav-item">
                        <Link
                            href={route("dashboard")}
                            className="side-nav-link"
                        >
                            <i className="fs-5 fa-solid fa-eye"></i>
                            <span> Report Viewer</span>
                        </Link>
                    </li>
                )}
                {permissionNames.includes("Workforce") && (
                    <li className="side-nav-item">
                        <Link
                            href={route("dashboard")}
                            className="side-nav-link"
                        >
                            <i className="fs-5 fa-solid fa-users-gear"></i>
                            <span> Workforce</span>
                        </Link>
                    </li>
                )}
                {permissionNames.includes("Recruitment") && (
                    <li className="side-nav-item">
                        <Link
                            href={route("dashboard")}
                            className="side-nav-link"
                        >
                            <i className="fs-5 fa-solid fa-store"></i>
                            <span> Recruitment</span>
                        </Link>
                    </li>
                )}
                {permissionNames.includes("Performance") && (
                    <li className="side-nav-item">
                        <Link
                            href={route("dashboard")}
                            className="side-nav-link"
                        >
                            <i className="fs-5 fa-solid fa-chart-line"></i>
                            <span> Performence</span>
                        </Link>
                    </li>
                )}
                {permissionNames.includes("Learning") && (
                    <li className="side-nav-item">
                        <Link
                            href={route("dashboard")}
                            className="side-nav-link"
                        >
                            <i className="fs-5 fa-solid fa-chalkboard-user"></i>
                            <span> Learning</span>
                        </Link>
                    </li>
                )}
                {permissionNames.includes("Probation") && (
                    <li className="side-nav-item">
                        <Link
                            href={route("dashboard")}
                            className="side-nav-link"
                        >
                            <i className="fs-5 fa-solid fa-graduation-cap"></i>
                            <span> Probation</span>
                        </Link>
                    </li>
                )}
                {permissionNames.includes("Request") && (
                    <li className="side-nav-item">
                        <Link
                            href={route("dashboard")}
                            className="side-nav-link"
                        >
                            <i className="fs-5 fa-solid fa-hand"></i>
                            <span> Request</span>
                        </Link>
                    </li>
                )}
                {permissionNames.includes("Grievance") && (
                    <li className="side-nav-item">
                        <Link
                            href={route("dashboard")}
                            className="side-nav-link"
                        >
                            <i className="fs-5 fa-solid fa-comments"></i>
                            <span> Grievance</span>
                        </Link>
                    </li>
                )}
                {/* {permissionNames.includes('Settings') && ( */}
                <li className="side-nav-item">
                    <Link
                        data-bs-toggle="collapse"
                        href="#Settings"
                        aria-expanded={isDropdownActive([
                            "general.index",
                            "slider.index",
                        ])}
                        aria-controls="Settings"
                        className="side-nav-link"
                    >
                        <i className="fs-5 fa-solid fa-screwdriver-wrench"></i>
                        <span>Theme Option</span>
                        <span className="menu-arrow" />
                    </Link>
                    <div
                        className={`collapse ${
                            isDropdownActive(["general.index", "slider.index"])
                                ? "show"
                                : ""
                        }`}
                        id="Security"
                    >
                        <ul className="side-nav-second-level">
                            <li
                                className={`side-nav-item ${
                                    isActive("general.index")
                                        ? "active-link"
                                        : ""
                                }`}
                            >
                                <Link
                                    className="side-nav-link"
                                    href={route("general.index")}
                                >
                                    General Setting
                                </Link>
                            </li>

                            <li
                                className={`side-nav-item ${
                                    isActive("slider.index")
                                        ? "active-link"
                                        : ""
                                }`}
                            >
                                <Link
                                    className="side-nav-link"
                                    href={route("slider.index")}
                                >
                                    Login Slider
                                </Link>
                            </li>
                        </ul>
                    </div>
                </li>

                {/* )} */}
            </ul>
        </>
    );
}
