import React from 'react';

const DirectEmployees = ({ selectedEmployees1 = [], getFullName, name }) => (
  <div className="tab-pane active" id="tab1">
    <div className="text-end">
      <button
        className="btn btn-success"
        data-bs-toggle="modal"
        data-bs-target="#exampleModal1"
        type="button"
      >
        Add
      </button>
    </div>
    <table className="table table-bordered table-hover dt-responsive w-100 text-center">
      <thead>
        <tr>
          <th>Direct Employee ID</th>
          <th>Name</th>
          <th>Designation</th>
        </tr>
      </thead>
      <tbody>
        {selectedEmployees1.length > 0 ? (
          selectedEmployees1.map((data, index) => (
            <tr key={data.id} className="text-start">
              <td>
                <input
                  type="text"
                  value={data.employee_id}
                  disabled
                  className="border-0 bg-transparent"
                />
                <input
                  type="hidden"
                  name={`direct_subordinates_id[${index}]`}
                  value={data.employee_id}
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

export default DirectEmployees;
