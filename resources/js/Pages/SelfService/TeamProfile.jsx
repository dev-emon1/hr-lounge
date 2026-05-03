import React from "react";
import SelfLayout from "@/Layouts/SelfLayout";
import { Head, Link, usePage } from "@inertiajs/react";
import { useState } from "react";

export default function TeamProfile() {
    const { employees,auth } = usePage().props;
    const [searchTerm, setSearchTerm] = useState("");
    // console.log(auth);
    

    // Filtering employees based on search
    const filteredEmployees = employees.filter(
        (employee) =>
            `${employee.first_name} ${employee.last_name}`
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
            employee.employee_id
                .toLowerCase()
                .includes(searchTerm.toLowerCase())
    );

    return (
        <SelfLayout>
            <Head title="Team Profile"></Head>
            <div className="row m-auto">
                <div className="align-items-center" id="title">
                    <h1 className="h2">Team Profile</h1>
                </div>
                <div className="row form_submission p-2">
                    <div className="d-flex justify-content-between p-4">
                        <div className="d-flex">
                            <div>
                                <img
                                    src={
                                        auth.user.image
                                            ? `/images/user/${auth.user.image}`
                                            : "/assets/images/profile.jpg"
                                    }
                                    alt="Image"
                                    width={50}
                                    className="rounded-circle"
                                />
                            </div>
                            <div className="mx-4 fs-4">
                                <label>{auth.user.name}</label>
                                <p>{auth.user.email}</p>
                            </div>
                        </div>
                        <div className="col-md-2">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="form-control"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                    <hr />
                    <div className="row p-5">
                        {filteredEmployees.length > 0 ? (
                            filteredEmployees.map((item, index) => (
                                <div
                                    key={item}
                                    className="col-md-3 d-flex mb-3"
                                >
                                    <div>
                                        <img
                                            src={
                                                item.image
                                                    ? `/images/employee/profile/${item.image}`
                                                    : "/assets/images/profile.jpg"
                                            }
                                            width={30}
                                            className="rounded-circle"
                                        />
                                    </div>
                                    <div className="mx-3">
                                        <label>{`${item.first_name} ${item.last_name}`}</label>
                                        <p>{item.employee_id}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p>No matching employees found</p>
                        )}
                    </div>
                </div>
            </div>
        </SelfLayout>
    );
}
