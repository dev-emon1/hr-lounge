import AddButton from "@/Components/Button/AddButton";
import DeleteButton from "@/Components/Button/DeleteButton";
import EditButton from "@/Components/Button/EditButton";
import ShowButton from "@/Components/Button/ShowButton";
import TrashButton from "@/Components/Button/TrashButton";
import Status from "@/Components/Status";
import Toaster from "@/Components/Toaster";
import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import { useEffect } from "react";

export default function Index() {
    const { users, user, permissions, flash = {} } = usePage().props;
    const Items = users;
    const { delete: deleteData } = useForm();
    const handleDelete = (id) => {
        deleteData(route("users.destroy", { user: id }));
    };
    // console.log(users);
    //active route
    const isActive = (routeName) => route().current(routeName);

    const isDropdownActive = (routes) => {
        return routes.some((routeName) => isActive(routeName));
    };
    useEffect(() => {
        const $table = $("#example");
        if ($table.length && Items.length > 0) {
            try {
                // console.log('Initializing DataTable...');
                const table = $table.DataTable();
                // console.log('DataTable initialized successfully.');
                return () => {
                    table.destroy(true);
                    // console.log('DataTable destroyed.');
                };
            } catch (error) {
                console.error("Error initializing DataTable:", error);
            }
        }
    }, []);

    return (
        <Layout>
            <Toaster message={flash.success} type={flash.type} />
            <Head title="All Users"></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    {user.type === 0 ? (
                        <h1 className="h2">All Client</h1>
                    ) : (
                        <h1 className="h2">{user.name}'s Employees</h1>
                    )}
                    <div className="d-flex ms-auto align-items-center">
                        <div className="mx-4" id="btnindex">
                            {permissions.includes("User-Create") && (
                                <AddButton
                                    href={route("users.create")}
                                ></AddButton>
                            )}
                            {permissions.includes("User-Delete") && (
                                <TrashButton
                                    href={route("users.trash")}
                                ></TrashButton>
                            )}
                        </div>
                    </div>
                </div>
                <div className="table-responsive">
                    <table
                        className="table table-bordered table-hover dt-responsive w-100 text-center"
                        id="example"
                    >
                        <thead>
                            <tr>
                                <th id="si">SI NO.</th>
                                <th>Name</th>
                                <th>Email</th>
                                {user.type === 1 && <th>Role</th>}
                                {user.type === 0 && (
                                    <>
                                        <th>Package</th>
                                        <th>Purchase Date</th>
                                        <th>Expired Date</th>
                                    </>
                                )}
                                <th id="ac">Action</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Items.length > 0 ? (
                                Items.map((data, index) => (
                                    <tr key={data.id}>
                                        <td>{index + 1}</td>
                                        <td>{data.name}</td>
                                        <td>{data.email}</td>
                                        {user.type === 1 && (
                                            <td>
                                                {data.roles.map(
                                                    (role, index) => (
                                                        <span key={role.id}>
                                                            {role.name}
                                                            {index <
                                                            user.roles.length -
                                                                1
                                                                ? ", "
                                                                : ""}
                                                        </span>
                                                    )
                                                )}
                                            </td>
                                        )}
                                        {user.type === 0 && (
                                            <>
                                                <td>
                                                    {data.client?.package
                                                        ?.package_name ?? "N/A"}
                                                </td>
                                                <td>
                                                    {data.client
                                                        ?.purchase_date ??
                                                        "N/A"}
                                                </td>
                                                <td>
                                                    {data.client?.expire_date ??
                                                        "N/A"}
                                                </td>
                                            </>
                                        )}

                                        <td id="btnindex">
                                            {permissions.includes(
                                                "User-Edit"
                                            ) && (
                                                <EditButton
                                                    href={route("users.edit", {
                                                        user: data.id,
                                                    })}
                                                />
                                            )}
                                            {user.type === 0 && "User-Edit" && (
                                                <ShowButton
                                                    href={route("users.show", {
                                                        user: data.id,
                                                    })}
                                                />
                                            )}
                                            {permissions.includes(
                                                "User-Delete"
                                            ) && (
                                                <DeleteButton
                                                    onConfirm={() =>
                                                        handleDelete(data.id)
                                                    }
                                                />
                                            )}
                                        </td>
                                        <td>
                                            <Status
                                                userId={data.id}
                                                initialStatus={data.status}
                                            ></Status>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7">No users found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
}
