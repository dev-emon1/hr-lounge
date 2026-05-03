import Status from "@/Components/Status";
import Layout from "@/Layouts/Layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import { useEffect } from "react";

export default function Index() {
    const { users,user,permissions, flash = {} } = usePage().props;
    const permissionNames = permissions;
    const Items = users;
    const { delete: deleteData } = useForm();
    const handleDelete = (id) => {
        if (window.confirm("Do you want to Delete?")) {
            deleteData(route("users.destroy", { user: id }));
        }
    };
    // console.log(users)
    //active route
    const isActive = (routeName) => route().current(routeName);

    const isDropdownActive = (routes) => {
        return routes.some(routeName => isActive(routeName));
    };
    useEffect(() => {
        const $table = $('#example'); 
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
                console.error('Error initializing DataTable:', error);
            }
        }
    }, []);
    
    return (
        <Layout>
            <Head title="All Users" ></Head>
            <div className="row">
                <div className="d-flex  align-items-center" id="title">
                    {user.type ===0 ?(
                    <h1 className="h2">All Client</h1>
                    ):
                    <h1 className="h2">{user.name}'s Employees</h1>
                    }
                    <div className="d-flex ms-auto align-items-center">
                       <div className="mx-4" id="btnindex">
                            <Link
                                href={route("users.create")}
                                className="btn btn-primary"
                            >
                                <i className="fa-solid fa-square-plus"></i>
                            </Link>
                            <Link
                                href={route("users.trash")}
                                className="btn btn-secondary"
                            >
                               <i className="fa-solid fa-recycle"></i>
                            </Link>
                        </div>
                    </div>
                </div>

                
                <div className="table-responsive">
                    {/* Display Success Message */}
                {flash.success && (
                    <div className="alert alert-success">{flash.success}</div>
                )}

                <table className="table table-bordered table-hover dt-responsive w-100 text-center" id="example">
                        <thead>
                            <tr>
                                <th id="si">SI NO.</th>
                                <th>Name</th>
                                <th>Email</th>
                                {/* <th>Role</th> */}
                                {user.type === 0 && <th>Package</th>}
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
                                        {/* <td>
                                            {data.roles.map((role, index) => (
                                                <span key={role.id}>
                                                    {role.name}{index < user.roles.length - 1 ? ', ' : ''}
                                                </span>
                                            ))}
                                        </td> */}
                                        {user.type === 0 && <td>{data.package ? data.package.package_name : 'N/A'}</td>}

                                        <td id="btnindex">
                                            {permissionNames.includes('user-list') && (
                                            <Link
                                                href={route(
                                                    "users.edit",
                                                    { user: data.id }
                                                )}
                                                className="btn btn-info"
                                            >
                                               <i className="fa-solid fa-pen-to-square"></i>
                                            </Link>
                                            )}
                                            {user.type === 0 &&
                                            <button
                                                onClick={() =>
                                                    handleDelete(data.id)
                                                }
                                                className="btn btn-warning"
                                            >
                                                 <i class="fa-solid fa-trash-can-arrow-up"></i>
                                            </button>}
                                        </td>
                                        <td>
                                            <Status userId={data.id} initialStatus={data.status}></Status>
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
