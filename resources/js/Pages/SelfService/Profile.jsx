import React from "react";
import SelfLayout from "@/Layouts/SelfLayout";
import { Head, Link, usePage } from "@inertiajs/react";
import EditButton from "@/Components/Button/EditButton";

export default function Profile() {
    const { employee, auth, countries, states, cities,companies,designations } = usePage().props;
    const contact = employee?.official_contacts
        ? JSON.parse(employee.official_contacts)
        : {};
    const social = employee?.social_contacts
        ? JSON.parse(employee.social_contacts)
        : {};
    const workDetails = employee?.workstation_details
        ? JSON.parse(employee.workstation_details)
        : {};
    const emDetails = employee?.employee_details
        ? JSON.parse(employee.employee_details)
        : {};
    const reporting = employee?.direct_reporting
        ? JSON.parse(employee.direct_reporting)
        : {};
    const address = employee?.present_address
        ? JSON.parse(employee.present_address)
        : {};
    //Present Address
    const country =
        countries.find((item) => item.id === parseInt(address.country_id))
            ?.name || "N/A";
    const state =
        states.find((item) => item.id === parseInt(address.state_id))?.name ||
        "N/A";
    const city =
        cities.find((item) => item.id === parseInt(address.city_id))?.name ||
        "N/A";
    const department = companies.filter(item =>item.id === parseInt(workDetails.department_id)).map((item) => (item.hierarchy_name));
    const designation = designations.find(item => item.id === parseInt(emDetails.designation_id))?.name || "N/A";
    console.log(reporting);

    return (
        <SelfLayout>
            <Head title="Profile"></Head>
            <div className="row m-auto">
                <div
                    className="align-items-center d-flex justify-content-between"
                    id="title"
                >
                    <h1 className="h2">My Profile</h1>
                    <EditButton href={route("edit_profile")}></EditButton>
                </div>
                <div className="row form_submission p-2">
                    <div className="card p-1">
                        <div className="d-flex">
                            <div>
                                <img
                                    src={
                                        employee.image
                                            ? `/images/employee/profile/${employee.image}`
                                            : auth.user.image
                                            ? `/images/user/${auth.user.image}`
                                            : "/assets/images/profile.jpg"
                                    }                                    
                                    alt=""
                                    width={"200px"}
                                />
                            </div>
                            <div className="mx-4 p-2">
                                <h2>{`${employee.first_name} ${employee.last_name}`}</h2>
                                <div className="d-flex">
                                    <div className="d-flex me-5">
                                        <span>
                                            <i className="fa-solid fa-location-dot"></i>
                                        </span>
                                        <p className="mx-1">
                                            {`${address.pre_address}, ${city}, ${state}, ${country}`}
                                        </p>
                                    </div>
                                    <div className="d-flex me-5">
                                        <span>
                                            <i className="fa-solid fa-envelope"></i>
                                        </span>
                                        <p className="mx-1">
                                            {contact.ofice_email}
                                        </p>
                                    </div>
                                    <div className="d-flex">
                                        <span>
                                            <i className="fa-solid fa-phone"></i>
                                        </span>
                                        <p className="mx-1">{contact.mobile}</p>
                                    </div>
                                </div>
                                <hr />
                                <div className="d-flex mt-3">
                                    <div className="lh-1">
                                        <p>Designation</p>
                                        <p className="fw-bold">{designation}</p>
                                    </div>
                                    <div className="mx-5 px-4 lh-1">
                                        <p>Department</p>
                                        <p className="fw-bold">{department}</p>
                                    </div>
                                    <div className="lh-1">
                                        <p>Reporting To</p>
                                        <p className="fw-bold">Vijay</p>
                                    </div>
                                    <div className="mx-5 px-4 lh-1">
                                        <p>Employee No</p>
                                        <p className="fw-bold">{employee.employee_id}</p>
                                    </div>
                                </div>
                                <div className="d-flex fs-5 mt-2">
                                    <a href={social.facebook} target="_blank" rel="noopener noreferrer">
                                    <span className="me-2">
                                        <i className="fa-brands fa-facebook"></i>
                                    </span>
                                    </a>
                                    <a href={social.twitter} target="_blank" rel="noopener noreferrer">
                                    <span className="me-2">
                                        <i className="fa-brands fa-twitter"></i>
                                    </span>
                                    </a>
                                    <a href={social.linkedin} target="_blank" rel="noopener noreferrer">
                                    <span className="me-2">
                                        <i className="fa-brands fa-linkedin"></i>
                                    </span>
                                    </a>
                                    <a href={social.skype} target="_blank" rel="noopener noreferrer">
                                    <span className="me-2">
                                        <i className="fa-brands fa-skype"></i>
                                    </span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="d-flex gap-2">
                        <div className="col-md-6">
                            <div className="card p-2">
                                <h4>About</h4>
                                <p>
                                    Lorem ipsum, dolor sit amet consectetur
                                    adipisicing elit. Quibusdam perferendis
                                    pariatur dolores laboriosam incidunt
                                    temporibus dolorem obcaecati voluptates
                                    consequatur repellendus?
                                </p>
                            </div>
                            <div className="card p-1">
                                <h4 className="m-auto p-2 text-primary">
                                    Employee Life Cycle
                                </h4>
                                <div className="timeline mt-4">
                                    {/* Step 1: NOW */}
                                    <div className="row timeline-step">
                                        <div className="col-md-6">
                                            <span className="label">NOW</span>
                                            <div className="circle" />
                                            <p className="text-muted">
                                                26 Jul 2024
                                            </p>
                                        </div>
                                        <div className="col-md-6 status">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Confirmation"
                                            />
                                        </div>
                                    </div>
                                    {/* Step 2: Previous Confirmation */}
                                    <div className="row timeline-step">
                                        <div className="col-md-6">
                                            <div className="circle" />
                                            <p className="text-muted">
                                                22 Jul 2024
                                            </p>
                                        </div>
                                        <div className="col-md-6 status">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Confirmation"
                                            />
                                        </div>
                                    </div>
                                    {/* Step 3: 2022 */}
                                    <div className="row timeline-step">
                                        <div className="col-md-6">
                                            <span className="label">2022</span>
                                            <div className="circle" />
                                            <p className="text-muted">
                                                10 Mar 2022
                                            </p>
                                        </div>
                                        <div className="col-md-6 status">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Transfer"
                                            />
                                        </div>
                                    </div>
                                    {/* Step 4: 2010 */}
                                    <div className="row timeline-step">
                                        <div className="col-md-6">
                                            <span className="label">2010</span>
                                            <div className="circle" />
                                            <p className="text-muted">
                                                20 Jun 2010
                                            </p>
                                        </div>
                                        <div className="col-md-6 status">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Joined"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="card p-2">
                                <h4>Repoting Team (12)</h4>
                                <div className="d-flex">
                                    <div className="d-flex me-4">
                                        <div className="me-2">
                                            <img
                                                src="https://www.shutterstock.com/image-photo/smiling-african-american-millennial-businessman-600nw-1437938108.jpg"
                                                alt=""
                                                width={25}
                                                height={25}
                                                className="rounded-circle"
                                            />
                                        </div>
                                        <div className="lh-sm">
                                            <p className="m-0">
                                                Victory Pacheo
                                            </p>
                                            <span className="m-0">
                                                Senior Engineer
                                            </span>
                                        </div>
                                    </div>
                                    <div className="d-flex me-4">
                                        <div className="me-2">
                                            <img
                                                src="https://www.shutterstock.com/image-photo/smiling-african-american-millennial-businessman-600nw-1437938108.jpg"
                                                alt=""
                                                width={25}
                                                height={25}
                                                className="rounded-circle"
                                            />
                                        </div>
                                        <div className="lh-sm">
                                            <p className="m-0">
                                                Victory Pacheo
                                            </p>
                                            <span className="m-0">
                                                Senior Engineer
                                            </span>
                                        </div>
                                    </div>
                                    <div className="d-flex">
                                        <div className="me-2">
                                            <img
                                                src="https://www.shutterstock.com/image-photo/smiling-african-american-millennial-businessman-600nw-1437938108.jpg"
                                                alt=""
                                                width={25}
                                                height={25}
                                                className="rounded-circle"
                                            />
                                        </div>
                                        <div className="lh-sm">
                                            <p className="m-0">
                                                Victory Pacheo
                                            </p>
                                            <span className="m-0">
                                                Senior Engineer
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <span className="mt-2">
                                    <a href="">View all</a>
                                </span>
                            </div>
                            <div className="card p-2">
                                <h4 className="mb-3">Bio</h4>
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex">
                                            <div className="bio-icon">
                                                <i className="fa-regular fa-thumbs-up"></i>
                                            </div>
                                            <div className="lh-sm mx-2">
                                                <p className="m-0">
                                                    Blood Group
                                                </p>
                                                <span>A+</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex">
                                            <div className="bio-icon">
                                                <i className="fa-solid fa-certificate"></i>
                                            </div>
                                            <div className="lh-sm mx-2">
                                                <p className="m-0">
                                                    Blood Group
                                                </p>
                                                <span>A+</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex">
                                            <div className="bio-icon">
                                                <i className="fa-solid fa-cake-candles"></i>
                                            </div>
                                            <div className="lh-sm mx-2">
                                                <p className="m-0">
                                                    Blood Group
                                                </p>
                                                <span>A+</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex">
                                            <div className="bio-icon">
                                                <i className="fa-solid fa-medal"></i>
                                            </div>
                                            <div className="lh-sm mx-2">
                                                <p className="m-0">
                                                    Blood Group
                                                </p>
                                                <span>A+</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="card p-2">
                                <h4 className="mb-3">Attendance This Month</h4>
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex">
                                            <div className="lh-sm mx-2">
                                                <p className="m-0 mb-1">
                                                    Attendance
                                                </p>
                                                <span className="text-primary fs-3 me-1">
                                                    82%
                                                </span>
                                                <span>this month</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex">
                                            <div className="lh-sm mx-2">
                                                <p className="m-0 mb-1">
                                                    Work Duration
                                                </p>
                                                <div className="d-flex">
                                                    <div className="me-2">
                                                        <span className="text-primary fs-3 me-1">
                                                            8
                                                        </span>
                                                        <span>hrs</span>
                                                    </div>
                                                    <div>
                                                        <span className="text-primary fs-3 me-1">
                                                            23
                                                        </span>
                                                        <span>mins</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex">
                                            <div className="lh-sm mx-2">
                                                <p className="m-0 mb-1">
                                                    Overtime
                                                </p>
                                                <div className="d-flex">
                                                    <div className="me-2">
                                                        <span className="text-primary fs-3 me-1">
                                                            2
                                                        </span>
                                                        <span>hrs</span>
                                                    </div>
                                                    <div>
                                                        <span className="text-primary fs-3 me-1">
                                                            03
                                                        </span>
                                                        <span>mins</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex">
                                            <div className="lh-sm mx-2">
                                                <p className="m-0 mb-1">
                                                    Late Duration
                                                </p>
                                                <div className="d-flex">
                                                    <div className="me-2">
                                                        <span className="text-primary fs-3 me-1">
                                                            0
                                                        </span>
                                                        <span>hrs</span>
                                                    </div>
                                                    <div>
                                                        <span className="text-primary fs-3 me-1">
                                                            46
                                                        </span>
                                                        <span>mins</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="card p-2">
                                <h4 className="mb-3">My Leave Balance</h4>
                                <div className="row" id="leavebalance">
                                    <div className="row text-center">
                                        <div className="col">
                                            <div
                                                className="progress-circle"
                                                data-progress={40}
                                            >
                                                <span>4/9</span>
                                            </div>
                                            <p>Sick Leave</p>
                                        </div>
                                        <div className="col">
                                            <div
                                                className="progress-circle"
                                                data-progress={30}
                                            >
                                                <span>3/9</span>
                                            </div>
                                            <p>Marriage Leave</p>
                                        </div>
                                        <div className="col">
                                            <div
                                                className="progress-circle"
                                                data-progress={70}
                                            >
                                                <span>9/7</span>
                                            </div>
                                            <p>Leave Adjustment</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </SelfLayout>
    );
}
