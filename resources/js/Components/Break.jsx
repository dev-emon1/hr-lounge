import React from "react";

export default function Break() {
    // Handle input changes
    const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        if (type === "checkbox") {
            setData(name, checked ? true : false); // Boolean for checkboxes
        } else if (type === "radio") {
            setData(name, value); // Value for selected radio button
        } else if (type === "file") {
            setData(name, e.target.files[0]); // File upload
        } else {
            setData(name, value); // Default case for text inputs, selects, etc.
        }
    };

    return (
        <div>
            <div className="row">
                <div className="mb-3 col-md-6">
                    <label className="form-label">Break Name</label>
                    <input
                        type="text"
                        name="name"
                        value="name"
                        // checked={data.shift_nature === "name"}
                        onChange={handleChange}
                        className="form-control"
                    />
                </div>
                <div className="mb-3 col-md-6">
                    <label className="form-label">Start Time</label>
                    <input
                        type="text"
                        name="start_time"
                        value="start_time"
                        onChange={handleChange}
                        className="form-control"
                    />
                </div>
                <div className="mb-3 col-md-6">
                    <label className="form-label">End Time</label>
                    <input
                        type="text"
                        name="end_time"
                        value="end_time"
                        onChange={handleChange}
                        className="form-control"
                    />
                </div>
                <div className="col-md-6 d-flex">
                    <input
                        type="checkbox"
                        name="deduct"
                        value="deduct"
                        onChange={handleChange}
                    />
                    <p className="form-label mt-4 mx-2">Deduct For OT</p>
                </div>
            </div>
            
        </div>
    );
}
