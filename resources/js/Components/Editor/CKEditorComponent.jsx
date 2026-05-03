// resources/js/Components/CKEditorComponent.js

import React from 'react';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

const CKEditorComponent = ({ value, onChange }) => {
    const handleEditorChange = (event, editor) => {
        const data = editor.getData(); // Retrieve the editor content
        onChange(data); // Pass the content to the parent component's handler
    };

    return (
        <CKEditor
            editor={ClassicEditor}
            data={value} // Set the initial content
            onChange={handleEditorChange}
            config={{
                toolbar: [
                    'heading', '|',
                    'bold', 'italic', 'underline', 'strike', '|',
                    'bulletedList', 'numberedList', '|',
                    'link', 'blockQuote', 'insertTable', 'imageUpload', '|',
                    'undo', 'redo'
                ],
            }}
        />
    );
};

export default CKEditorComponent;
