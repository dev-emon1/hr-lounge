import { useForm } from "@inertiajs/inertia-react";
import React, { useState } from "react";

export default function MoveModal({ shiftGroups, selectedEmployeeIDs }) {
    // console.log("Selected Employee IDs in MoveModal:", selectedEmployeeIDs);
    const { data, setData, post, put, processing, errors } = useForm({
        employee_id: [],
        shift_group_id: "",
        shift_id: "",
        specific_period:"",
        from_date: "",
        to_date: "",
    });
    console.log("Initial Data in MoveModal:", data);
    // State to manage modal visibility and form inputs
    const [showMove, setShowMove] = useState(false);
    const [showPeriod, setShowPeriod] = useState(false);
    const [selectedGroup, setSelectedGroup] = useState(""); // Track selected shift group
    const [availableShifts, setAvailableShifts] = useState([]); // Store shifts for selected group
    const [selectedShift, setSelectedShift] = useState(null);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    // Handle shift group selection

    const handleShiftGroupChange = (e) => {
        const groupId = e.target.value;
        setSelectedGroup(groupId);
        setData("shift_group_id", groupId);


        // Find selected group and update available shifts
        const selectedGroupData = shiftGroups.find(
            (group) => group.id === parseInt(groupId)
        );
        setAvailableShifts(selectedGroupData ? selectedGroupData.shifts : []);
    };
    const handleSelectedEmployees = () => {
        const employeeIds = selectedEmployeeIDs.map((emp) => emp.id);
        // console.log("Selected Employee IDs for Move:", employeeIds);

        setData({
            employee_id: employeeIds,
            shift_group_id: selectedGroup,
            shift_id: selectedShift?.id ?? "",
            from_date: showPeriod && showMove ? fromDate : null,
            to_date: showPeriod && showMove ? toDate : null,
        });

        post(route("shift-emp-roster.move"), {
            onSuccess: () => {
                // Optional: close modal or reset form
                console.log("Successfully moved employees.");
            },
            onError: (errors) => {
                console.error("Form submission errors:", errors);
            },
        });
    };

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
                    <div className="modal-header">
                        <h5 className="modal-title" id="exampleModalLabel">
                            Shift Employee Movements
                        </h5>
                    </div>
                    {errors.shift_id && (
                        <div className="text-danger">{errors.shift_id}</div>
                    )}
                    {errors.employee_id && (
                        <div className="text-danger">{errors.employee_id}</div>
                    )}
                    <div className="modal-body">
                        <div className="d-flex gap-1">
                            <input type="checkbox" />
                            <label className="fw-normal">
                                Unassign from Shift
                            </label>
                        </div>
                        <div className="d-flex mt-2">
                            <div className="col-md-6 text-start">
                                <label>Target Shift Group</label>
                            </div>
                            <div className="col-md-6">
                                <select
                                    name="shift_group_id"
                                    className="form-control"
                                    value={data.shift_group_id}
                                    // disabled={shiftGroups.length === 0}
                                    onChange={handleShiftGroupChange}
                                >
                                    <option value="">Select Shift Group</option>
                                    {shiftGroups.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="d-flex mt-2">
                            <div className="col-md-6 text-start">
                                <label>Target Shift</label>
                            </div>
                            <div className="col-md-6">
                                <select
                                    name="shift_id"
                                    className="form-control"
                                    // value={data.shift_id}
                                    disabled={availableShifts.length === 0}
                                    onChange={(e) => {
                                        const selected = availableShifts.find(
                                            (shift) => shift.id === parseInt(e.target.value)
                                        );
                                        setSelectedShift(selected);
                                        setData("shift_id", selected?.id ?? "");
                                    }}
                                    
                                >
                                    <option value="">Select Shift</option>
                                    {availableShifts.length > 0 ? (
                                        availableShifts.map((shift) => (
                                            <option
                                                key={shift.id}
                                                value={shift.id}
                                            >
                                                {shift.shift_name +
                                                    " (" +
                                                    shift.abbreviation +
                                                    ")"}
                                            </option>
                                        ))
                                    ) : (
                                        <option disabled>
                                            No shifts available
                                        </option>
                                    )}
                                </select>
                            </div>
                        </div>
                        <div className="d-flex gap-1 mt-2 mb-2">
                            <input
                                type="checkbox"
                                onChange={() => {
                                    setShowMove((prev) => !prev);
                                    setShowPeriod(false); // Reset when unchecked
                                }}
                            />
                            <label className="fw-normal">
                                Move for a specific period
                            </label>
                        </div>
                        {showMove && (
                            <div className="d-flex gap-5">
                                <div className="d-flex gap-1">
                                    <input
                                        type="radio"
                                        name="moveType"
                                        value="periodically"
                                        onChange={() => setShowPeriod(true)}
                                    />
                                    <label className="fw-normal">
                                        Periodically
                                    </label>
                                </div>
                                <div className="d-flex gap-1">
                                    <input
                                        type="radio"
                                        name="moveType"
                                        value="continuously"
                                        onChange={() => setShowPeriod(false)}
                                    />
                                    <label className="fw-normal">
                                        Continuously
                                    </label>
                                </div>
                            </div>
                        )}

                        {/* Show From-To inputs only if Periodically is selected */}
                        {showPeriod && showMove && (
                            <>
                                <div className="d-flex mt-2">
                                    <div className="col-md-6 text-start">
                                        <label>From</label>
                                    </div>
                                    <div className="col-md-6">
                                        <input
                                            type="date"
                                            className="form-control"
                                            value={fromDate}
                                            onChange={(e) =>
                                                setFromDate(e.target.value)
                                            }
                                        />
                                    </div>
                                </div>
                                <div className="d-flex mt-2">
                                    <div className="col-md-6 text-start">
                                        <label>To</label>
                                    </div>
                                    <div className="col-md-6">
                                        <input
                                            type="date"
                                            className="form-control"
                                            value={toDate}
                                            onChange={(e) =>
                                                setToDate(e.target.value)
                                            }
                                        />
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn-danger"
                            data-bs-dismiss="modal"
                        >
                            Close
                        </button>
                        <button
                            type="button"
                            className="btn btn-success"
                            onClick={() => handleSelectedEmployees(selectedEmployeeIDs)}
                            // disabled={!selectedGroup || !selectedShift}
                        >
                            Move
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
