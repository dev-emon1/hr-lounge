import AddButton from "@/Components/Button/AddButton";
import ListButton from "@/Components/Button/ListButton";
import PermanentDeleteButton from "@/Components/Button/PermanentDeleteButton";
import RestoreButton from "@/Components/Button/RestoreButton";
import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";

export default function Trash() {
    const { packages,permissions, flash = {} } = usePage().props;
    const Items = packages;

    // Using useForm to handle API requests
    const { delete: deletedata ,patch: restoredata} = useForm();

    const handleDelete = (id) => {
            deletedata(route('package.delete', { id: id }));
    };
    const handleRestore = (id) => {
            restoredata(route('package.restore', { id: id }));
    };
    useEffect(() => {
        const $table = $('#example');
        if ($table.length && Items.length > 0) { 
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
        <Layout>
            <Head title="Package Trash List" ></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Package Trash List</h1>
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                             {permissions.includes("Package-Create") && (
                               <AddButton href={route("package.create")}></AddButton> )}
                               {permissions.includes("Package-Read") && (
                              <ListButton href={route("package.index")}></ListButton> )}
                        </div>
                    </div>
                </div>
                
                <div className="table-responsive p-2">
                <table className="table table-bordered table-hover dt-responsive w-100 text-center" id="example">
                        <thead>
                            <tr>
                                <th id="si">SI NO.</th>
                                <th>Name</th>
                                <th>Price</th>
                                <th>Duration</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.package_name}</td>
                                        <td>{data.package_price}</td>
                                        <td>{data.package_duration}</td>
                                        <td id="btnindex">
                                            <RestoreButton onRestore={() =>handleRestore(data.id)}/>
                                               <PermanentDeleteButton onDelete={() =>handleDelete(data.id)}/>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5">No data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
