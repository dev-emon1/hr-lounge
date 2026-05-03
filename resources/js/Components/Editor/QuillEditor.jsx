// resources/js/Components/QuillEditor.js

import React from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';


const QuillEditor = ({ value, onChange }) => {
    const handleChange = (content) => {
        onChange(content); // Pass the content to the parent component's handler
    };

    return (
        <ReactQuill
            value={value}
            id='editor'
            onChange={handleChange}
            theme="snow"
            modules={{
                toolbar: [
                    [{ 'header': '1'}, {'header': '2'}, { 'font': [] }],
                    [{size: []}],
                    ['bold', 'italic', 'underline', 'strike', 'blockquote'],
                    [{'list': 'ordered'}, {'list': 'bullet'},
                     {'indent': '-1'}, {'indent': '+1'}],
                    ['link', 'image', 'video'],
                    ['clean']
                ],
            }}
        />
    );
};

export default QuillEditor;
