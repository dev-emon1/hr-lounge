import { Link, usePage } from "@inertiajs/react";

export default function Admin() {
    const {permissions} = usePage().props
    // const permissionNames = haspermissions.map(permission => permission);
    const permissionNames = permissions;

    const isActive = (routeName) => route().current(routeName);

    const isDropdownActive = (routes) => {
        return routes.some(routeName => isActive(routeName));
    };

    // console.log('admin sidebar:', permissions);
    // console.log('Permission Names:', permissionNames);
    return (
        <>

        <ul className="side-nav">
            <li className={`side-nav-item ${isActive('self_service') ? 'active-link' : ''}`}>
            {/* <li className="side-nav-item"> */}
                <Link href={route("self_service")} className="side-nav-link">
                    {/* <i className="fa-solid fa-gauge fs-5"></i> */}
                    <i class="fa-solid fa-gauge"></i>
                    <span>My Widgets</span>
                </Link>
            </li>
            {/* {permissionNames.includes('Employee Info') && ( */}
            <li className="side-nav-item">
                <Link
                    data-bs-toggle="collapse"
                    href="#Employee"
                    aria-expanded={isDropdownActive(['employee.index', 'employee.index'])}
                    aria-controls="Employee"
                    className="side-nav-link"
                >
                    <i className="fs-5 fa-solid fa-user-check"></i>
                    <span>Employee Info</span>
                    <span className="menu-arrow" />
                </Link>
                <div className={`collapse ${isDropdownActive(['employee.index', 'employee.index']) ? 'show' : ''}`} id="Employee">
                    <ul className="side-nav-second-level">
                        <li className={`side-nav-item ${isActive('my_profile') ? 'active-link' : ''}`}>
                            <Link className="side-nav-link" href={route('my_profile')}>
                            My Profile
                            </Link>
                        </li>
                        <li className={`side-nav-item ${isActive('team_profile') ? 'active-link' : ''}`}>
                            <Link className="side-nav-link" href={route('team_profile')}>
                            Team Info
                            </Link>
                        </li>
                    </ul>
                </div>
            </li>
            <li className={`side-nav-item ${isActive('self_service') ? 'active-link' : ''}`}>
                <Link href={route("self_service")} className="side-nav-link">
                    <i className="fs-5 fa-solid fa-sitemap"></i>
                    <span>Org. Chart</span>
                </Link>
            </li>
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
                        <li className="side-nav-item">
                            <Link className="side-nav-link" href={route('view_my_attendance')}>
                            View My Attendance
                            </Link>
                        </li>
                        <li className="side-nav-item">
                            <Link className="side-nav-link" href={route('my_attendance')}>
                            My Manual In & Out
                            </Link>
                        </li>
                        <li className="side-nav-item">
                            <Link className="side-nav-link" href={route('my_team_attendance')}>
                            View Team Attendance
                            </Link>
                        </li>
                        <li className="side-nav-item">
                            <Link className="side-nav-link" href={route('attendance.create')}>
                            Team Manual In & Out
                            </Link>
                        </li>
                    </ul>
                </div>
            </li>
            {/* <li className="side-nav-item">
                <Link
                    data-bs-toggle="collapse"
                    href="#Leave"
                    aria-expanded="false"
                    aria-controls="Leave"
                    className="side-nav-link"
                >
                    <i className="fs-5 fa-solid fa-umbrella-beach"></i>
                    <span>Leave Management</span>
                    <span className="menu-arrow" />
                </Link>
                <div className="collapse" id="Leave">
                    <ul className="side-nav-second-level">
                        <li className="side-nav-item">
                            <Link className="side-nav-link" href="">
                            Apply Leave
                            </Link>
                        </li>
                        <li className="side-nav-item">
                            <Link className="side-nav-link" href="">
                            Leave History and Cancellation
                            </Link>
                        </li>
                        <li className="side-nav-item">
                            <Link className="side-nav-link" href="">
                            My Holiday Calendar
                            </Link>
                        </li>
                        <li className="side-nav-item">
                            <Link className="side-nav-link" href="">
                            Leave Plan
                            </Link>
                        </li>
                        <li className="side-nav-item">
                            <Link className="side-nav-link" href="">
                            Supervisor self_service
                            </Link>
                        </li>
                        <li className="side-nav-item">
                            <Link className="side-nav-link" href="">
                            Self-self_service
                            </Link>
                        </li>
                        <li className="side-nav-item">
                            <Link className="side-nav-link" href="">
                            Team Leave Detail
                            </Link>
                        </li>
                    </ul>
                </div>
            </li>
            <li className="side-nav-item">
            <Link
                data-bs-toggle="collapse"
                href="#Claim"
                aria-expanded="false"
                aria-controls="Claim"
                className="side-nav-link"
            >
                <i className="fs-5 fa-solid fa-circle-exclamation"></i>
                <span>Claim Management</span>
                <span className="menu-arrow" />
            </Link>
            <div className="collapse" id="Claim">
                <ul className="side-nav-second-level">
                    <li className="side-nav-item">
                        <Link className="side-nav-link" href="">
                        Apply Claim
                        </Link>
                    </li>
                    <li className="side-nav-item">
                        <Link className="side-nav-link" href="">
                        Apply Claim Team
                        </Link>
                    </li>
                    <li className="side-nav-item">
                        <Link className="side-nav-link" href="">
                        My Claim History
                        </Link>
                    </li>
                    <li className="side-nav-item">
                        <Link className="side-nav-link" href="">
                        Self-self_service
                        </Link>
                    </li>
                </ul>
            </div>
            </li>
            <li className="side-nav-item">
            <Link
                data-bs-toggle="collapse"
                href="#Performance"
                aria-expanded="false"
                aria-controls="Performance"
                className="side-nav-link"
            >
                <i className="fs-5 fa-solid fa-chart-line"></i>
                <span>Performance Assessment</span>
                <span className="menu-arrow" />
            </Link>
            <div className="collapse" id="Performance">
                <ul className="side-nav-second-level">
                    <li className="side-nav-item">
                        <Link className="side-nav-link" href="">
                        Critical Incident Journal
                        </Link>
                    </li>
                    <li className="side-nav-item">
                        <Link className="side-nav-link" href="">
                        Goal (KPI) Assessment
                        </Link>
                    </li>
                    <li className="side-nav-item">
                        <Link className="side-nav-link" href="">
                        Competency Assessment
                        </Link>
                    </li>
                    <li className="side-nav-item">
                        <Link className="side-nav-link" href="">
                        Feedback & Development Plan
                        </Link>
                    </li>
                    <li className="side-nav-item">
                        <Link className="side-nav-link" href="">
                        Rating Summary Information
                        </Link>
                    </li>
                    <li className="side-nav-item">
                        <Link className="side-nav-link" href="">
                        Moderation & Forced Ranking
                        </Link>
                    </li>
                </ul>
            </div>
            </li>
            <li className="side-nav-item">
            <Link
                data-bs-toggle="collapse"
                href="#Recruitment"
                aria-expanded="false"
                aria-controls="Recruitment"
                className="side-nav-link"
            >
                <i className="fs-5 fa-solid fa-store"></i>
                <span>Recruitment Management</span>
                <span className="menu-arrow" />
            </Link>
            <div className="collapse" id="Recruitment">
                <ul className="side-nav-second-level">
                    <li className="side-nav-item">
                        <Link className="side-nav-link" href="">
                        Apply for Vacancy
                        </Link>
                    </li>
                    <li className="side-nav-item">
                        <Link className="side-nav-link" href="">
                        Requisitions
                        </Link>
                    </li>
                    <li className="side-nav-item">
                        <Link className="side-nav-link" href="">
                        Short Listing
                        </Link>
                    </li>
                    <li className="side-nav-item">
                        <Link className="side-nav-link" href="">
                        Interview
                        </Link>
                    </li>
                </ul>
            </div>
            </li> */}
        </ul>
        </>
    );
}
