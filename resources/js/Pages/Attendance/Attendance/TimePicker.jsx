import React from "react";
import { MobileTimePicker } from "@mui/x-date-pickers/MobileTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

const TimePicker = ({ label, name, value, onChange, className }) => {
    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <MobileTimePicker
                label={label}
                value={value ? dayjs(`2000-01-01T${value}`) : null} // Reconstruct as datetime for Day.js
                onChange={(newValue) => {
                    const formatted = newValue ? dayjs(newValue).format("HH:mm") : null;
                    onChange({ name, value: formatted, type: "time" });
                }}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        className={className}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <AccessTimeIcon />
                                    </InputAdornment>
                                ),
                            },
                        }}
                        fullWidth
                    />
                )}
            />
        </LocalizationProvider>
    );
};

export default TimePicker;
