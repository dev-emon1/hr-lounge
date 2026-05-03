import React from 'react';

const SupervisorEmployees = ({ selectedEmployees3, getFullName, name }) => (
  <div className="tab-pane" id="tab3">
    <div className="text-end">
      <button
        className="btn btn-success"
        data-bs-toggle="modal"
        data-bs-target="#exampleModal3"
        type="button"
      >
        Add
      </button>
    </div>
    <table className="table table-bordered table-hover dt-responsive w-100 text-center">
      <thead>
        <tr>
          <th>Direct/Indirect Employee ID</th>
          <th>Name</th>
          <th>Designation</th>
        </tr>
      </thead>
      <tbody>
        {selectedEmployees3.length > 0 ? (
          selectedEmployees3.map((data, index) => (
            <tr key={data.id} className="text-start">
              <td>
                <input
                  type="text"
                  name={`supervisor_id[${index}]`}
                  value={data.employee_id}
                  disabled
                  className="border-0 bg-transparent"
                />
              </td>
              <td>
                <input
                  type="text"
                  name="user_id"
                  value={getFullName(data.first_name, data.last_name) || name(data.user_id)}
                  disabled
                  className="border-0 bg-transparent"
                />
              </td>
              <td>
                <input
                  type="text"
                  name="user_id"
                  value={data.designation_name}
                  disabled
                  className="border-0 bg-transparent"
                />
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="3">No data found.</td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

export default SupervisorEmployees;
