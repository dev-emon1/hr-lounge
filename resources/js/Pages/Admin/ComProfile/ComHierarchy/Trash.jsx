import AddButton from "@/Components/Button/AddButton";
import ListButton from "@/Components/Button/ListButton";
import RestoreButton from "@/Components/Button/RestoreButton";
import CompanyProfile from "@/Pages/Admin/ComProfile/CompanyProfile";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";
import Help from "@/Pages/Help/Help";


export default function Trash() {
    const { companydeh, flash } = usePage().props; // permissions is now a paginator object
    // Extracting the items array from the paginator
    const Items = companydeh.data || [];
    const catId = companydeh.childcat_id;

    // Using useForm to handle API requests
    const { patch: restoredata } = useForm();

    const handleRestore = (id) => {
            restoredata(route("companyHierarchy.restore", { id: id }));
        
    };
    useEffect(() => {
        const $table = $('#example');
        if ($table.length && Items.length > 0) {  // Ensure the table has rows
            try {
                const table = $table.DataTable();
                return () => {
                    table.destroy(true);
                };
            } catch (error) {
                console.error('Error initializing DataTable:', error);
            }
        }
    }, []);

    return (
        <CompanyProfile>
            <Head title="Company Hierarchy Trash List"></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Company Hierarchy Trash List</h1>
                    <Help catId={catId} />
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            <AddButton href={route("companyHierarchy.create")}></AddButton>
                            <ListButton href={route("companyHierarchy.index")}></ListButton>

                        </div>
                    </div>
                </div>
                <div className="table-responsive">
                    {/* Display Success Message */}
                    {flash.success && (
                        <div className="alert alert-danger">{flash.success}</div>
                    )}
                    <table className="table table-bordered table-hover dt-responsive w-100 text-center" id="example">
                        <thead>
                            <tr>
                                <th id="si">SL NO.</th>
                                <th>Hierarchy Name</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.hierarchy_name}</td>
                                        <td id="btnindex">
                                             <RestoreButton onRestore={() =>handleRestore(data.id)}/>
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
            </div>
        </CompanyProfile>
    );
}
