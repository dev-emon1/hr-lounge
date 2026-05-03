import AddButton from "@/Components/Button/AddButton";
import DeleteButton from "@/Components/Button/DeleteButton";
import EditButton from "@/Components/Button/EditButton";
import TrashButton from "@/Components/Button/TrashButton";
import Toaster from "@/Components/Toaster";
import CompanyProfile from "@/Pages/Admin/ComProfile/CompanyProfile";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect, useRef } from "react";

// Function to group hierarchys by company_definition_id
const groupByDefinition = (data) => {
    return data.reduce((groups, entry) => {
        const { company_definition_id } = entry;
        // Ensure company_definition_id is not null or undefined before grouping
        if (company_definition_id !== null && company_definition_id !== undefined) {
            if (!groups[company_definition_id]) {
                groups[company_definition_id] = [];
            }
            groups[company_definition_id].push(entry);
        } else {
            // Handle entries without a company_definition_id, e.g., put them in a 'null' group
            // Or log a warning/error if this state is unexpected
            if (!groups['null_definition']) { // Using a specific key for null/undefined IDs
                groups['null_definition'] = [];
            }
            groups['null_definition'].push(entry);
            console.warn("Hierarchy entry found without company_definition_id:", entry);
        }
        return groups;
    }, {});
};

export default function Index() {
    const { user, hierarchys, flash, permissions } = usePage().props;
    const Items = hierarchys;

    const { delete: deletedata } = useForm();
    const handleDelete = (id) => {
        // Confirm deletion with the user before proceeding
        if (window.confirm("Are you sure you want to delete this item?")) {
            deletedata(route("companyHierarchy.destroy", { companyHierarchy: id }));
        }
    };

    // Group the data by company_definition_id
    const groupedHierarchys = groupByDefinition(Items);

    const tableRef = useRef(null); // Use a ref for the table element

    useEffect(() => {
        const $table = $(tableRef.current);
        // Only initialize DataTable if the table element exists and there's data to display
        if ($table.length && Items.length > 0) {
            try {
                // Destroy previous DataTable instance if it exists
                if ($.fn.dataTable.isDataTable($table)) {
                    $table.DataTable().destroy();
                }

                // Initialize the DataTable
                $table.DataTable({
                    paging: true, // Enable pagination
                    searching: true, // Enable search
                    ordering: true, // Enable sorting
                    info: true, // Show table information (total records)
                    responsive: true, // Enable responsive design for the table
                    // Add any other DataTable options here as needed
                });

                // Cleanup function when component unmounts or data changes
                return () => {
                    if ($.fn.dataTable.isDataTable($table)) {
                        $table.DataTable().destroy(true); // 'true' argument ensures all DOM nodes are removed
                    }
                };
            } catch (error) {
                console.error("Error initializing DataTable:", error);
            }
        }
    }, [Items]); // Re-run effect when Items change to re-initialize DataTable

    return (
        <CompanyProfile>
            {/* Display toaster messages if available */}
            {flash.success && <Toaster message={flash.success} type={flash.type} />}
            <Head title="Company Hierarchy"></Head>
            <div className="row">
                <div className="d-flex align-items-center" id="title">
                    <h1 className="h2">Company Hierarchy</h1>
                    {/* Pass catId to Help component, ensuring it's not null */}
                    <Help/>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            {/* Render AddButton based on permissions */}
                            {permissions.includes("Company Hierarchy-Create") && (
                                <AddButton href={route("companyHierarchy.create")}></AddButton>
                            )}
                            {/* Render TrashButton based on permissions */}
                            {permissions.includes("Company Hierarchy-Delete") && (
                                <TrashButton href={route("companyHierarchy.trash")}></TrashButton>
                            )}
                        </div>
                    </div>
                </div>

                <div className="table-responsive">
                    <table
                        className="table table-bordered table-hover dt-responsive w-100 text-center"
                        id="example" // Keep ID for potential external scripts/CSS, but ref is primary for React
                        ref={tableRef} // Use ref to target the table
                    >
                        <thead>
                            <tr>
                                <th id="si">SL NO.</th>
                                <th>Hierarchy Name</th>
                                <th>Top Label</th>
                                <th>Company Definition</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* Check if hierarchys array has data before mapping */}
                            {hierarchys && hierarchys.length > 0 ? (
                                <>
                                    {/* Check if groupedHierarchys has keys before mapping */}
                                    {Object.keys(groupedHierarchys).length > 0 ? (
                                        Object.keys(groupedHierarchys).map(
                                            (company_definition_id) => {
                                                const group =
                                                    groupedHierarchys[
                                                        company_definition_id
                                                    ];
                                                // Safely get companyDefinitionName using optional chaining
                                                const companyDefinitionName =
                                                    group[0]?.companydef
                                                        ?.label_name ||
                                                    "Unnamed Definition";

                                                return (
                                                    <React.Fragment
                                                        key={
                                                            company_definition_id
                                                        }
                                                    >
                                                        {/* Display Company Definition Label */}
                                                        <tr className="bg-secondary">
                                                            <td
                                                                colSpan="5"
                                                                className="text-center font-weight-bold text-light"
                                                            >
                                                                <h4>
                                                                    Company
                                                                    Definition:{" "}
                                                                    {
                                                                        companyDefinitionName
                                                                    }
                                                                </h4>
                                                            </td>
                                                        </tr>

                                                        {/* Display each row under the company definition */}
                                                        {group.map(
                                                            (data, index) => (
                                                                <tr
                                                                    key={
                                                                        data.id
                                                                    }
                                                                >
                                                                    <td>
                                                                        {index +
                                                                            1}
                                                                    </td>
                                                                    <td>
                                                                        {
                                                                            data.hierarchy_name
                                                                        }
                                                                    </td>
                                                                    <td>
                                                                        {data
                                                                            .parent
                                                                            ?.hierarchy_name ||
                                                                            "N/A"}
                                                                    </td>
                                                                    <td>
                                                                        {/* FIX: Added optional chaining here */}
                                                                        {data
                                                                            .companydef
                                                                            ?.label_name ||
                                                                            "N/A"}
                                                                    </td>
                                                                    <td id="btnindex">
                                                                        {permissions.includes(
                                                                            "Company Hierarchy-Edit"
                                                                        ) && (
                                                                            <EditButton
                                                                                href={route(
                                                                                    "companyHierarchy.edit",
                                                                                    {
                                                                                        companyHierarchy:
                                                                                            data.id,
                                                                                    }
                                                                                )}
                                                                            />
                                                                        )}
                                                                        {permissions.includes(
                                                                            "Company Hierarchy-Delete"
                                                                        ) && (
                                                                            <DeleteButton
                                                                                onConfirm={() =>
                                                                                    handleDelete(
                                                                                        data.id
                                                                                    )
                                                                                }
                                                                            />
                                                                        )}
                                                                    </td>
                                                                </tr>
                                                            )
                                                        )}
                                                    </React.Fragment>
                                                );
                                            }
                                        )
                                    ) : (
                                        <tr>
                                            <td colSpan="5">
                                                No grouped data found.
                                            </td>
                                        </tr>
                                    )}
                                </>
                            ) : (
                                <tr>
                                    <td colSpan="5">No Data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </CompanyProfile>
    );
}
