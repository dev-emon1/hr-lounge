// resources/js/Components/QuillEditor.js

import React from 'react';
import { Editor } from '@tinymce/tinymce-react';

const TinymceEditor = ({ value, onChange }) => {
    const handleEditorChange = (content, editor) => {
        onChange(content); // Pass the content to the parent component's handler
    };

    return (
        <Editor
            apiKey='0welogwlz044y3r6pxa1dhcadaslympi3jhmpbmn69x0uaz7' // Add your TinyMCE API key if needed
            value={value}
            init={{
                height: 300,
                menubar: false,
                plugins: [
                    'advlist autolink lists link image charmap print preview anchor',
                    'searchreplace visualblocks code fullscreen',
                    'insertdatetime media table paste code help wordcount',
                    'media',
                    'importword'
                ],
                toolbar: 'undo redo | formatselect | bold italic backcolor | \
                          alignleft aligncenter alignright alignjustify | \
                          bullist numlist outdent indent | media | importword | removeformat | help',
                content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }',
            }}
            onEditorChange={handleEditorChange}
        />
    );
};

export default TinymceEditor;
