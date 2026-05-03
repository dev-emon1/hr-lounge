import AddButton from "@/Components/Button/AddButton";
import DeleteButton from "@/Components/Button/DeleteButton";
import EditButton from "@/Components/Button/EditButton";
import TrashButton from "@/Components/Button/TrashButton";
import Toaster from "@/Components/Toaster";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";
import HouseKeeping from "../HouseKeeping";

export default function Index() {
    const { user, bloods, flash } = usePage().props;
    const Items = bloods;
    const catId = Items[0].subchildcat_id;


    // console.log(catId)
    // const Items = cdefs;

    const { delete: deletedata } = useForm();
    const handleDelete = (id) => {
            deletedata(route("location.destroy", { location: id }));
        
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
        <HouseKeeping>
              <Toaster message={flash.success} type={flash.type} />
            <Head title="Blood Groups"></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex" id="title">
                    <h1 className="text-center h2">Blood Groups</h1>
                    <Help catId={catId} />
                </div>
                
                <div className="table-responsive">
                <table className="table table-bordered table-hover dt-responsive w-100 text-center" id="example">
                        <thead>
                            <tr>
                                <th id="si">SL NO.</th>
                                <th>Name</th>
                                {/* <th id="ac">Action</th> */}
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.name}</td>
                                        {/* <td>
                                         <EditButton href={route("blood.edit",{blood: data.id,})}/> 
                                         <DeleteButton onConfirm={() =>handleDelete(data.id)}/> 
                                        </td> */}
                                        {/* <td id="btnindex">
                                            <Link
                                                href={route("blood.edit", {
                                                    blood: data.id,
                                                })}
                                                className="btn btn-info"
                                            >
                                                <i className="fa-solid fa-pen-to-square"></i>
                                            </Link>

                                            <button
                                                onClick={() =>
                                                    handleDelete(data.id)
                                                }
                                                className="btn btn-danger"
                                            >
                                                <i className="fa-solid fa-trash-arrow-up"></i>
                                            </button>
                                        </td> */}
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="2">No Data found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </HouseKeeping>
    );
}
