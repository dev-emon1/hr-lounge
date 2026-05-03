import React, { useState } from "react";

export default function HierarchyModal({ definitions, hierarchy, onSelect, oldSelectedValues }) {
    // Dynamically create hierarchy groups based on definitions
    const hierarchies = definitions.map((definition) => ({
        ...definition,
        items: hierarchy.filter((item) => item.company_definition_id === definition.id),
    }));

    // Initialize selected values with oldSelectedValues if available
    const [selectedValues, setSelectedValues] = useState(oldSelectedValues || {});
    
    // console.log(oldSelectedValues);
    
    // Handle selection change
    const handleChange = (event, levelId) => {
        const { value } = event.target;
        setSelectedValues((prev) => {
            const updatedValues = { ...prev, [levelId]: value };

            // Reset all lower levels when a parent selection changes
            const index = hierarchies.findIndex((def) => def.id === levelId);
            hierarchies.slice(index + 1).forEach((def) => {
                delete updatedValues[def.id];
            });

            // Notify the parent about the hierarchy selection
            onSelect(updatedValues);

            return updatedValues;
        });
    };

    // Check if all selections have been made
    const isSubmitDisabled = hierarchies.some((group) => !selectedValues[group.id]);

    // When the user clicks 'Select', pass selected values with names
    const handleSubmit = () => {
        const selectedHierarchy = Object.keys(selectedValues).map((key) => {
            const selectedId = selectedValues[key];
            // Find the corresponding hierarchy item
            const selectedItem = hierarchy.find((item) => item.id.toString() === selectedId);
            if (selectedItem) {
                return {
                    id: selectedId,
                    name: selectedItem.hierarchy_name, // Store the corresponding name
                    company_definition_id: selectedItem.company_definition_id, // Include company_definition_id
                };
            }
            return null;
        }).filter(Boolean); // Remove any null values
    
        // Pass the full hierarchy as an array of objects to the parent
        onSelect(selectedHierarchy);
    };
    
    return (
        <div
            className="modal fade"
            id="Hierarchy"
            tabIndex={-1}
            role="dialog"
            aria-labelledby="exampleModalLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-dialog-centered" role="document">
                <div className="modal-content shadow rounded-lg p-2">
                    <div className="modal-header">
                        <h5 className="modal-title" id="exampleModalLabel">
                            Select Hierarchy
                        </h5>
                    </div>
                    <div className="modal-body">
                        <div className="row">
                            {hierarchies.map((group, index) => {
                                const upperId = index > 0 ? Number(selectedValues[hierarchies[index - 1].id]) : null;

                                // Filter items based on both upper_label and parent_label
                                const filteredItems = group.items.filter((item) => {
                                    return index === 0
                                        ? true // No filter for the first level
                                        : item.parent_label === upperId || item.upper_label === upperId;
                                });

                                // Disable the select element if the previous level hasn't been selected
                                const isDisabled = index > 0 && !selectedValues[hierarchies[index - 1].id];

                                return (
                                    <div className="mb-3 col-md-6" key={group.id}>
                                        <label className="form-label">{group.label_name}</label>
                                        <select
                                            name={`hierarchy_id_${group.id}`}
                                            className="form-control"
                                            value={selectedValues[group.id] || ""}
                                            onChange={(e) => handleChange(e, group.id)}
                                            disabled={isDisabled || filteredItems.length === 0}
                                        >
                                            <option value="">Select {group.label_name}</option>
                                            {filteredItems.map((item) => (
                                                <option key={item.id} value={item.id}>
                                                    {item.hierarchy_name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                );
                            })}
                        </div>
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
                            data-bs-dismiss="modal"
                            // disabled={isSubmitDisabled} // Disable the submit button until all selections are made
                            onClick={handleSubmit} // Call handleSubmit to pass the full hierarchy with names
                        >
                            Select
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
