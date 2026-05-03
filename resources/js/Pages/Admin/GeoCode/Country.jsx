import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";
import GeoCode from "./GeoCode";
import Toaster from "@/Components/Toaster";
export default function Country() {
    const { user, countries, flash } = usePage().props;
    const Items = countries;
    // const catId = Items[0].subchildcat_id;


    // console.log(catId)
    // const Items = cdefs;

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
        <GeoCode>
             <Toaster message={flash.success} type={flash.type} />
            <Head title="Countries"></Head>
            <div className="row w-75 m-auto">
                <div className="d-flex" id="title">
                    <h1 className="text-center h2">Countries</h1>
                    {/* <Help catId={catId} /> */}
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
        </GeoCode>
    );
}
