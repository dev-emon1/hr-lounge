import Layout from "@/Layouts/Layout";
import { Head, Link, usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";

export default function Show() {
    const { role, permissions } = usePage().props; // Assuming 'role' object is passed as a prop
    return (
        <Layout>
            <Head title="User Based Role" ></Head>
            <div className="row">
                <div className="align-items-center" id="title">
                    <h1 className="h2">{role.name} Role Permissions</h1>
                </div>
                {/* <h2 className="h4">Permissions:</h2> */}

                <div className="permission row">
                    {permissions.length > 0 ? (
                        permissions.map((permission,index) => (
                            <label key={permission.id} className="label label-success col-md-3 col-sm-6">
                                {permission.name}
                                {index === permissions.length - 1 ? '.' : ','}
                                &nbsp;
                            </label>
                        ))
                    ) : (
                        <span>No permissions assigned</span>
                    )}
                </div>
                {/* <ul className="permission">
                    {permissions.length > 0 ? (
                        permissions.map((permission,index) => (
                            <label key={permission.id} className="label label-success">
                                {permission.name}
                                {index === permissions.length - 1 ? '.' : ','}
                                &nbsp;
                            </label>
                        ))
                    ) : (
                        <span>No permissions assigned</span>
                    )}
                </ul> */}
                <div className="mt-4 mb-4" id="btnindex">
                    <Link href={route('roles.index')} className="btn btn-danger p-2 ">Back</Link>
                </div>
            </div>


        </Layout>
    );
}
{/* <ol className="permission">
  {permissions.length > 0 ? (
    permissions.map((permission, index) => (
      <li key={permission.id}>
        <label className="label label-success">
          {permission.name}
          {index === permissions.length - 1 ? '.' : ','}
        </label>
      </li>
    ))
  ) : (
    <li>No permissions assigned</li>
  )}
</ol> */}
