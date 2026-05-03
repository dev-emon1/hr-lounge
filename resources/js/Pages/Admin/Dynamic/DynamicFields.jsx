import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import WorkStr from '../WorkStructure/WorkStr';

const DynamicFields = () => {
    const [fields, setFields] = useState([{ name: '' }]);
    const { data, setData, post } = useForm({
        fields: [{ name: '' }],
    });

    const handleAddField = () => {
        setFields([...fields, { name: '' }]);
    };

    const handleRemoveField = (index) => {
        const newFields = fields.filter((_, i) => i !== index);
        setFields(newFields);
    };

    const handleChange = (index, event) => {
        const newFields = fields.map((field, i) =>
            i === index ? { ...field, name: event.target.value } : field
        );
        setFields(newFields);
        setData('fields', newFields);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        post(route('dynamic.store')); // Replace with your actual endpoint
    };

    return (
        <WorkStr>
            <Head title="Add Dynamic Field"></Head>
            <div className="row">
                <div className="d-flex" id="title">
                    <h1 className="text-center h2">Add Dynamic Field</h1>
                </div>
                <div className="col-md-8 m-auto">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            {fields.map((field, index) => (
                                <div key={index} className="mb-3 col-md-12">
                                    <label>Name</label>
                                    <input
                                        type="text"
                                        name={`name-${index}`}
                                        className="form-control"
                                        value={field.name}
                                        onChange={(e) => handleChange(index, e)}
                                    />
                                    <button type="button" className="btn btn-danger mt-2" onClick={() => handleRemoveField(index)}>
                                        Remove
                                    </button>
                                </div>
                            ))}
                            <div className="mb-3 col-md-12">
                                <button type="button" className="btn btn-info" onClick={handleAddField}>
                                    Add Field
                                </button>
                            </div>
                            <div className="text-center p-1" id="btnindex">
                                <button type="submit" className="btn btn-success">
                                    Submit
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </WorkStr>
    );
};

export default DynamicFields;
