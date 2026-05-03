import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Attendance() {
    const [attendance, setAttendance] = useState([]);

    useEffect(() => {
        axios.get('/attendance')
            .then((response) => {
                setAttendance(response.data);
            })
            .catch((error) => {
                console.error("Error fetching attendance:", error);
            });
    }, []);

    return (
        <div>
            <h1>Attendance Records</h1>
            <ul>
                {attendance.map((record, index) => (
                    <li key={index}>
                        {record.id} - {record.timestamp}
                    </li>
                ))}
            </ul>
        </div>
    );
}
