// resources/js/Pages/Roles/Edit.jsx
import BackButton from "@/Components/Button/BackButton";
import UpdateButton from "@/Components/Button/UpdateButton";
import Layout from '@/Layouts/Layout';
import { usePage, useForm, Link, Head } from '@inertiajs/react';
import React, { useEffect, useState } from 'react';

export default function Edit() {
    const {auth, role, permissions, keywords } = usePage().props;
    const [selectAll, setSelectAll] = useState(false);

    const { data, setData, put, processing, errors } = useForm({
        name: role.name,
        permissions: role.permissions.map(permission => permission.name),
        client_id: auth.user.id,
    });

    
    // filter using destructured permissions & keywords
        const filteredPermissions = permissions.filter((permission) =>
            keywords.some((keyword) =>
                permission.name.toLowerCase().includes(keyword)
            )
        );
    
        // group by 'group'
        const groupedPermissions = filteredPermissions.reduce((acc, permission) => {
            const group = permission.group || "Uncategorized";
            if (!acc[group]) acc[group] = [];
            acc[group].push(permission);
            return acc;
        }, {});
    
        // select all safer check
        useEffect(() => {
            const allSelected = filteredPermissions.every((p) =>
                data.permissions.includes(p.name)
            );
            setSelectAll(allSelected);
        }, [data.permissions, filteredPermissions]);

    const handleChange = (e) => {
        const value = e.target.value;
        const checked = e.target.checked;

        if (value === 'all') {
            setSelectAll(checked);
            if (checked) {
                setData('permissions', filteredPermissions.map(p => p.name));
            } else {
                setData('permissions', []);
            }
        } else {
            if (checked) {
                setData('permissions', [...data.permissions, value]);
            } else {
                setData('permissions', data.permissions.filter(permission => permission !== value));
            }
        }
    };

    const handleGroupChange = (e, group) => {
        const checked = e.target.checked;

        if (checked) {
            setData('permissions', [
                ...data.permissions,
                ...groupedPermissions[group].map(permission => permission.name)
            ]);
        } else {
            setData('permissions', data.permissions.filter(permission =>
                !groupedPermissions[group].some(p => p.name === permission)
            ));
        }
    };

    const handleIndividualPermissionChange = (e) => {
        const permission = e.target.value;
        const checked = e.target.checked;

        if (checked) {
            setData('permissions', [...data.permissions, permission]);
        } else {
            setData('permissions', data.permissions.filter(p => p !== permission));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        put(`/roles/${role.id}`);
    };

    const isGroupSelected = (group) => {
            const groupPermissions = groupedPermissions[group];
            return groupPermissions.every(permission => data.permissions.includes(permission.name));
        };
    

    return (
        <Layout>
            <Head title="Edit Role" ></Head>
            <div className="row">
                <h1 className="text-center h3">Edit Role</h1>
                <div>
                    <form onSubmit={handleSubmit}>
                        <div className="m-3">
                            <input
                                type="text"
                                placeholder="Name"
                                className="form-control"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                            />
                            {errors.name && <div className="text-danger">{errors.name}</div>}
                        </div>
                        <div className="m-4">
                            <div className="row">
                            <div className="col-md-3">
                                        <input
                                            type="checkbox"
                                            className="form-check-input"
                                            value="all"
                                            checked={selectAll}
                                            onChange={handleChange}
                                        />
                                        <label
                                            className="form-check-label mx-1"
                                        >
                                            All
                                        </label>
                                    </div>
                            </div>
                        </div>
                        <div className="m-3">
                        <div className="row">
                                {Object.keys(groupedPermissions).map((group) => (
                                    <div key={group} className="col-md-4">
                                        <div className="bg-light p-2 fs-4">
                                            <input
                                                type="checkbox"
                                                className="form-check-input"
                                                value={group}
                                                checked={isGroupSelected(group)}
                                                onChange={(e) => handleGroupChange(e, group)}
                                            />
                                            <label className="form-check-label mx-1">{group}</label>
                                        </div>
                                        <div className="row mx-2 p-3">
                                            {groupedPermissions[group].map((permission) => {
                                                // Extract only the part after the last '-' in the name
                                                const permissionDisplayName = permission.name.split('-').pop();
                                                return (
                                                    <div key={permission.id} className="">
                                                        <input
                                                            type="checkbox"
                                                            id={`permission-${permission.id}`}
                                                            className="form-check-input"
                                                            value={permission.name}
                                                            onChange={handleIndividualPermissionChange}
                                                            checked={data.permissions.includes(permission.name)}
                                                        />
                                                        <label
                                                            htmlFor={`permission-${permission.id}`}
                                                            className="form-check-label mx-1"
                                                        >
                                                            {permissionDisplayName}
                                                        </label>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {auth.user.type === 1 && (
                            <>
                            <input type="hidden" name="client_id" value={auth.user.id}/>
                            </>
                        ) }
                        <div className="m-3 text-center" id="btnindex">
                            <BackButton href={route("roles.index")} />
                            <UpdateButton processing={processing} />
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
