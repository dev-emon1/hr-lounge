import RestoreButton from "@/Components/Button/RestoreButton";
import AddButton from "@/Components/Button/AddButton";
import ListButton from "@/Components/Button/ListButton";
import Layout from "@/Layouts/Layout";
import CompanyProfile from "@/Pages/Admin/ComProfile/CompanyProfile";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";

export default function Trash(catId) {
    const { locations, flash } = usePage().props; // permissions is now a paginator object
    // Extracting the items array from the paginator
    const Items = locations.data || [];

    // Using useForm to handle API requests
    const { patch: restoredata } = useForm();
    const handleRestore = (id) => {
            restoredata(route("location.restore", { id: id }))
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
            <Head title="Company Branches Trash List"></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Company Location Trash List</h1>
                    <Help catId={catId} />
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                             <AddButton href={route("location.create")}></AddButton>
                             <ListButton href={route("location.index")}></ListButton> 
                        </div>
                    </div>
                </div>
                <div className="table-responsive">
                    <table className="table table-bordered table-hover dt-responsive w-100 text-center" id="example">
                        <thead>
                            <tr>
                                <th id="si">SL NO.</th>
                                <th>Location Name</th>
                                <th>Address</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.location_name}</td>
                                        <td>{data.address}</td>
                                        <td id="btnindex">
                                            <RestoreButton onRestore={() =>handleRestore(data.id)}/>
                                          
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4">No Data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </CompanyProfile>
    );
}
