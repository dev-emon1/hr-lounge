import AddButton from "@/Components/Button/AddButton";
import ListButton from "@/Components/Button/ListButton";
import RestoreButton from "@/Components/Button/RestoreButton";
import Help from "@/Pages/Help/Help";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import React, { useEffect } from "react";
import HouseKeeping from "../HouseKeeping";
import HTMLReactParser from "html-react-parser";


export default function Index() {
    const { user, nonCashs, flash } = usePage().props;
    const Items = nonCashs;
    const catId = Items.subchildcat_id;

    const { patch: restoredata } = useForm();
    const handleRestore = (id) => {
            restoredata(route("nonCash.restore", { id: id }));
        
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
        <HouseKeeping>
            <Head title="Non Cash Benefit Trash List"></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    <h1 className="h2">Non Cash Benefit Trash List</h1>
                    <Help catId={catId} />
                    <div className="d-flex ms-auto align-items-center">
                       <div className="mx-4" id="btnindex">
                         <AddButton href={route("nonCash.create")}></AddButton> 
                             <ListButton href={route("nonCash.index")}></ListButton>  
                        </div>
                    </div>
                </div>
                <div className="table-responsive">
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
                                        <td id="htmldes">{HTMLReactParser(data.description)}</td>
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
        </HouseKeeping>
    );
}
