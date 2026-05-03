import React, { useState, useMemo } from "react";
import { useEffect } from "react";

export default function DayTypes({ dayType, onSelectDayType, onApplyDayType }) {
    // console.log(onApplyDayType);

    const [selectedDayType, setSelectedDayType] = useState([]);

    const handleMove = () => {
        const selectedDayTypesData = dayType.filter((dt) =>
            selectedDayType.includes(dt.id)
        );
        onSelectDayType(selectedDayTypesData); // optional
        onApplyDayType(selectedDayTypesData[0]?.id); // pass selected day type ID to parent
        closeModal();
        console.log(selectedDayTypesData);
    };

    // Handle individual checkbox selection
    const handleSelectDayType = (id) => {
        console.log(id);
        
        let updatedSelected = selectedDayType.includes(id)
            ? selectedDayType.filter((dtId) => dtId !== id)
            : [...selectedDayType, id];

        setSelectedDayType(updatedSelected);
        // setSelectAll(updatedSelected.length === employees.length);
    };
    const closeModal = () => {
        const modalEl = document.getElementById("addDaytype");
        const modal = bootstrap.Modal.getInstance(modalEl);
        modal.hide();
    };

    // useEffect(() => {
    //     const $table = $("#example");
    //     if ($table.length && dayType.length > 0) {
    //         if (!$.fn.DataTable.isDataTable($table)) {
    //             $table.DataTable();
    //         }
    //     }
    //     return () => {
    //         if ($.fn.DataTable && $.fn.DataTable.isDataTable($table)) {
    //             $table.DataTable().destroy();
    //         }
    //     };
    // }, [dayType]);

    return (
        <div
            className="modal fade"
            id="addDaytype"
            tabIndex={-1}
            role="dialog"
            aria-labelledby="exampleModalLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-dialog-centered" role="document">
                <div className="modal-content shadow rounded-lg p-2">
                    <div className="modal-header">
                        <h5 className="modal-title" id="exampleModalLabel">
                            Select Holiday Day Type
                        </h5>
                    </div>
                    <div className="modal-body">
                        <table
                            className="table table-bordered table-hover dt-responsive w-100 text-center"
                            id="example"
                        >
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th></th>
                                    <th id="ac">Apply</th>
                                </tr>
                            </thead>
                            <tbody>
                                {dayType.length > 0 ? (
                                    dayType.map((data) => (
                                        <tr key={data.id}>
                                            <td>{data.name}</td>
                                            <td className="text-center">
                                                <div
                                                    style={{
                                                        backgroundColor:
                                                            data.display_color,
                                                        height: 20,
                                                        width: 20,
                                                        display: "inline-block",
                                                        boxShadow:
                                                            "0px 0px 5px rgba(0,0,0,0.5)",
                                                    }}
                                                ></div>
                                            </td>
                                            <td className="text-center">
                                                {/* <input
                                                    type="checkbox"
                                                    checked={selectedDayType.includes(
                                                        data.id
                                                    )}
                                                    onChange={() =>
                                                        handleSelectDayType(
                                                            data.id
                                                        )
                                                    }
                                                /> */}
                                                <i
                                                    onClick={() =>
                                                        handleSelectDayType(
                                                            data.id
                                                        )
                                                    }
                                                    // onClick={() => {
                                                    //     selectColor(
                                                    //         getSafeColor()
                                                    //     );
                                                    //     toggleCursor(); // Toggle the cursor state
                                                    // }}
                                                >
                                                    Apply
                                                </i>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="3">No Data found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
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
                            onClick={handleMove}
                            data-bs-dismiss="modal"
                        >
                            ADD
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
