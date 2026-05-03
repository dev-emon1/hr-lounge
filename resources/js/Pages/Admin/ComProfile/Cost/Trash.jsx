import AddButton from "@/Components/Button/AddButton";
import ListButton from "@/Components/Button/ListButton";
import RestoreButton from "@/Components/Button/RestoreButton";
import Layout from "@/Layouts/Layout";
import CompanyProfile from "@/Pages/Admin/ComProfile/CompanyProfile";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";

export default function Trash(catId) {
    const { cost, flash } = usePage().props; // permissions is now a paginator object
    // Extracting the items array from the paginator
    const Items = cost;
    // console.log(cost)

    // Using useForm to handle API requests
    const {  patch: restoredata } = useForm();
    const handleRestore = (id) => {
            restoredata(route("cost.restore", { id: id }));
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
            <Head title="Cost Center Trash List"></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Cost Center Trash List</h1>
                    <Help catId={catId} />
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            {/* <Link
                                href={route("cost.create")}
                                className="btn btn-primary"
                            >
                                <i className="fa-solid fa-square-plus"></i>
                            </Link> */}
                                <AddButton href={route("cost.create")}></AddButton> 
                                <ListButton href={route("cost.index")}></ListButton>
                            {/* <Link
                                href={route("cost.index")}
                                className="btn btn-secondary"
                            >
                                <i className="fa-solid fa-list-ol"></i>
                            </Link> */}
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
                                <th>Cost Center</th>
                                <th>Cost Description</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.cost_name}</td>
                                        <td width={'300px'}>{data.cost_description}</td>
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
