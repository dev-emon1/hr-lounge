import React from "react";

export default function OrgCard() {
    return (
        <div>
            <div
                className="card rounded-3"
                style={{ width: "22rem" }}
                id="orgchart"
            >
                <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                        <div className="me-2">
                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-ZjviUDptiVQI7qIDOrDIoFvV0Z0wW9gs7g&s"
                                className="rounded-circle shadow border border-light p-1"
                                alt="Logo"
                                style={{ width: 40, height: 40 }}
                            />
                        </div>
                        <div className="text-start">
                            <h5 className="card-title mb-0">Florence Group</h5>
                            <p className="card-text">Group</p>
                        </div>
                    </div>
                    <div id="orgcard-br" />
                    <div className="d-flex justify-content-between">
                        <div className="text-start">
                            <h6 className="mb-0">29</h6>
                            <small>Total Employees</small>
                        </div>
                        <div className="text-start">
                            <h6 className="mb-0">9</h6>
                            <small>Total Male</small>
                        </div>
                        <div className="text-start">
                            <h6 className="mb-0">3</h6>
                            <small>Total Female</small>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
