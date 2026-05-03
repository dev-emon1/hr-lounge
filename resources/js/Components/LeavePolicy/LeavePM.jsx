import React from "react";

const LeavePolicyManagement = () => {
  return (
    <div className="container-fluid">
      <div className="row">
        {/* Leave Policy Information */}
        <div className="col-md-4">
          <div className="card p-3">
            <h5 className="card-title">Leave Policy Information</h5>
            <div className="mb-3">
              <label className="form-label">Leave Policy*</label>
              <input type="text" className="form-control" placeholder="General" />
            </div>
            <div className="mb-3">
              <label className="form-label">Policy Description</label>
              <textarea className="form-control" rows="2">General</textarea>
            </div>
            <div className="form-check">
              <input className="form-check-input" type="checkbox" checked />
              <label className="form-check-label">Is Active</label>
            </div>
          </div>
        </div>

        {/* Leave Information */}
        <div className="col-md-4">
          <div className="card p-3">
            <h5 className="card-title">Leave Information</h5>
            <div className="mb-3">
              <label className="form-label">Leave Type*</label>
              <input type="text" className="form-control" placeholder="CL" />
            </div>
            <div className="mb-3">
              <label className="form-label">Leave Description</label>
              <input type="text" className="form-control" placeholder="Casual Leave" />
            </div>
            <div className="mb-3">
              <label className="form-label">Leave Credit*</label>
              <select className="form-select">
                <option>BOY</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Calendar Type*</label>
              <select className="form-select">
                <option>CC</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Leave Duration</label>
              <select className="form-select">
                <option>Nothing selected</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Calculation After</label>
              <input type="text" className="form-control" placeholder="DOJ" />
            </div>
            <div className="mb-3">
              <label className="form-label">Leave For*</label>
              <select className="form-select">
                <option>All</option>
              </select>
            </div>
          </div>
        </div>

        {/* Leave Type Information */}
        <div className="col-md-4">
          <div className="card p-3">
            <h5 className="card-title">Leave Type Information</h5>
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Leave Type</th>
                  <th>Description</th>
                  <th>Leave Credit</th>
                  <th>Is Fixed</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>CL</td>
                  <td>Casual Leave</td>
                  <td>BOY</td>
                  <td><input type="checkbox" /></td>
                </tr>
                <tr>
                  <td>SL</td>
                  <td>Sick Leave</td>
                  <td>BOY</td>
                  <td><input type="checkbox" /></td>
                </tr>
                <tr>
                  <td>EL</td>
                  <td>Earned Leave</td>
                  <td>EOY</td>
                  <td><input type="checkbox" /></td>
                </tr>
                <tr>
                  <td>LWP</td>
                  <td>Leave Without Pay</td>
                  <td>BOY</td>
                  <td><input type="checkbox" /></td>
                </tr>
                <tr>
                  <td>CPL</td>
                  <td>Compensation Leave</td>
                  <td>BOY</td>
                  <td><input type="checkbox" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeavePolicyManagement;
