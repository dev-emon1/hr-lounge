import { Link, usePage } from "@inertiajs/inertia-react";

export default function Modal({permissions,auth}) {
    // const permissionNames = permissions;
    const permissionNames = Array.isArray(permissions) ? permissions : [];
// console.log(user)
  return (
    <>
        <div className="cart" id="modalMenu">
            <div className="row">
                {permissionNames.includes('HR Admin') && (
                <div className="col-lg-2 box text-center">
                    <Link href="">
                        <i className="fa-solid fa-user-tie"></i>
                        <p>HR. Admin</p>
                    </Link>
                </div>
                )}{permissionNames.includes('Security') && (
                <div className="col-lg-2 box text-center">
                    <Link href="">
                        <i className="fa-solid fa-shield-halved"></i>
                        <p>Security</p>
                    </Link>
                </div>
                )}{permissionNames.includes('Employee Info') && (
                <div className="col-lg-2 box text-center">
                    <Link href="">
                        <i className="fa-solid fa-user-check"></i>
                        <p>Employee Info</p>
                    </Link>
                </div>
                )}{permissionNames.includes('Org Chart') && (
                <div className="col-lg-2 box text-center">
                    <Link href="">
                        <i className="fa-solid fa-sitemap"></i>
                        <p>Org. Chart</p>
                    </Link>
                </div>
                )}{permissionNames.includes('Lifecycle') && (
                <div className="col-lg-2 box text-center">
                    <Link href="">
                        <i className="fa-solid fa-arrows-spin"></i>
                        <p>Lifecycle</p>
                    </Link>
                </div>
                )}{permissionNames.includes('Leave') && (
                <div className="col-lg-2 box text-center">
                    <Link href="">
                        <i className="fa-solid fa-umbrella-beach"></i>
                        <p>Leave</p>
                    </Link>
                </div>
                )}{permissionNames.includes('Attendance') && (
                <div className="col-lg-2 box text-center">
                    <Link href="">
                        <i className="fa-solid fa-clipboard-user"></i>
                        <p>Attendance</p>
                    </Link>
                </div>
                )}{permissionNames.includes('Payroll') && (
                <div className="col-lg-2 box text-center">
                    <Link href="">
                        <i className="fa-solid fa-money-check-dollar"></i>
                        <p>Payroll</p>
                    </Link>
                </div>
                )}{permissionNames.includes('Claim') && (
                <div className="col-lg-2 box text-center">
                    <Link href="">
                        <i className="fa-solid fa-circle-exclamation"></i>
                        <p>Claim</p>
                    </Link>
                </div>
                )}{permissionNames.includes('Reports') && (
                <div className="col-lg-2 box text-center">
                    <Link href="">
                        <i className="fa-solid fa-file-circle-check"></i>
                        <p>Reports</p>
                    </Link>
                </div>
                )}{permissionNames.includes('Report Viewer') && (
                <div className="col-lg-2 box text-center">
                    <Link href="">
                        <i className="fa-solid fa-eye"></i>
                        <p>Report Viewer</p>
                    </Link>
                </div>
                )}{permissionNames.includes('Workforce') && (
                <div className="col-lg-2 box text-center">
                    <Link href="">
                        <i className="fa-solid fa-users-gear"></i>
                        <p>Workforce</p>
                    </Link>
                </div>
                )}{permissionNames.includes('Recruitment') && (
            <div className="col-lg-2 box text-center">
                <Link href="">
                    <i className="fa-solid fa-store"></i>
                    <p>Recruitment</p>
                </Link>
            </div>
                )}{permissionNames.includes('Performance') && (
                <div className="col-lg-2 box text-center">
                    <Link href="">
                        <i className="fa-solid fa-chart-line"></i>
                        <p>Performance</p>
                    </Link>
                </div>
                )}{permissionNames.includes('Learning') && (
                <div className="col-lg-2 box text-center">
                    <Link href="">
                        <i className="fa-solid fa-chalkboard-user"></i>
                        <p>Learning</p>
                    </Link>
                </div>
                )}{permissionNames.includes('Probation') && (
                <div className="col-lg-2 box text-center">
                    <Link href="">
                        <i className="fa-solid fa-graduation-cap"></i>
                        <p>Probation</p>
                    </Link>
                </div>
                )}{permissionNames.includes('Request') && (
                <div className="col-lg-2 box text-center">
                    <Link href="">
                        <i className="fa-solid fa-hand"></i>
                        <p>Request</p>
                    </Link>
                </div>
                )}{permissionNames.includes('Grievance') && (
                <div className="col-lg-2 box text-center">
                    <Link href="">
                        <i className="fa-solid fa-comments"></i>
                        <p>Grievance</p>
                    </Link>
                </div>
                )}
            </div>
        </div>
    </>
  );
}
