import AddButton from "@/Components/Button/AddButton";
import DeleteButton from "@/Components/Button/DeleteButton";
import EditButton from "@/Components/Button/EditButton";
import TrashButton from "@/Components/Button/TrashButton";
import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";
import HTMLReactParser from "html-react-parser";
import Toaster from "@/Components/Toaster";

export default function Index() {
    const { user, helps, flash } = usePage().props;
    const Items = helps;

    // console.log(Items.company_definition_id)
    // const Items = cdefs;

    const { delete: deleteData } = useForm();
    const handleDelete = (id) => {
        deleteData(route("help.destroy", { help: id }));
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
            <Head title="Help"></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">All Help</h1>
                    <div className="d-flex ms-auto align-items-center">
                       <div className="mx-4" id="btnindex">
                             <AddButton href={route("help.create")}></AddButton>
                             <TrashButton href={route("help.trash")}></TrashButton>
                        </div>
                    </div>
                </div>
                
                <div className="table-responsive p-2">
                <table className="table table-bordered table-hover dt-responsive w-100 text-center" id="example">
                        <thead>
                            <tr>
                                <th id="si">SL NO.</th>
                                <th>Description</th>
                                <th id="ac">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{HTMLReactParser(data.description)}</td>
                                        <td id="btnindex">
                                            <EditButton href={route("help.edit",{help: data.id,})}/>
                                             <DeleteButton onConfirm={() => handleDelete(data.id)}/>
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
        </Layout>
    );
}
