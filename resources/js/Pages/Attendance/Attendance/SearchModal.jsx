import React from "react";
import { useState } from "react";

export default function SearchModal() {
    const [showPeriod, setShowPeriod] = useState(false);
    return (
        <div
            className="modal fade"
            id="moveModal"
            tabIndex={-1}
            role="dialog"
            aria-labelledby="exampleModalLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-dialog-centered" role="document">
                <div className="modal-content shadow rounded-lg p-2">
                    <div className="modal-body">
                        <div className="card">
                            <div className="card-header text-start"><strong>Search By Criteria</strong></div>
                            <div className="card-body m-auto">
                                <div className="d-flex gap-5">
                                    <div className="d-flex gap-1">
                                        <input type="radio" name="day"  onChange={() => setShowPeriod(false)}/>
                                        <label>Last 7 Days</label>
                                    </div>
                                    <div className="d-flex gap-1">
                                        <input type="radio" name="day"  onChange={() => setShowPeriod(false)}/>
                                        <label>Last 30 Days</label>
                                    </div>
                                    <div className="d-flex gap-1">
                                        <input type="radio" name="day" onChange={() => setShowPeriod(true)}/>
                                        <label>By Period</label>
                                    </div>
                                </div>
                                {showPeriod && (
                                <div className="mt-4 w-75 m-auto">
                                    <div className="d-flex justify-content-between">
                                        <label>From</label>
                                        <input type="date" className="form-control w-50"/>
                                    </div>
                                    <div className="d-flex justify-content-between mt-2">
                                        <label>To</label>
                                        <input type="date" className="form-control w-50"/>
                                    </div>
                                </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="text-center">
                        <button
                            type="button"
                            className="btn btn-danger me-2"
                            data-bs-dismiss="modal"
                        >
                            Close
                        </button>
                        <button type="button" className="btn btn-success">
                            Search
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
