import AddButton from "@/Components/Button/AddButton";
import DeleteButton from "@/Components/Button/DeleteButton";
import EditButton from "@/Components/Button/EditButton";
import TrashButton from "@/Components/Button/TrashButton";
import Toaster from "@/Components/Toaster";
import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";

export default function Index() {
    const {user, permissions, flash = {} } = usePage().props;
    const Items = permissions;
    const { delete: deletedata } = useForm();

    const handleDelete = (id) => {
            deletedata(route("permissions.destroy", { permission: id }));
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
              <Toaster message={flash.success} type={flash.type} />
            <Head title="All Permission" ></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">All Permission</h1>
                    <div className="d-flex ms-auto align-items-center">
                       <div className="mx-4" id="btnindex">
                             <AddButton href={route("permissions.create")}></AddButton>
                            <TrashButton href={route("permissions.trash")}></TrashButton>
                        </div>
                    </div>
                </div>
               
                <div className="table-responsive">
                <table className="table table-bordered table-hover dt-responsive w-100 text-center" id="example">
                        <thead>
                            <tr>
                                <th id="si">SI NO.</th>
                                <th>Name</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.name}</td>
                                        <td id="btnindex">
                                       <EditButton href={route("permissions.edit",{permission: data.id,})}/>
                                            <DeleteButton onConfirm={() =>handleDelete(data.id)}/>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3">No permissions found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
