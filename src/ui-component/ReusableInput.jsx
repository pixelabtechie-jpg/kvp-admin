import React, { useState } from "react";
import {
    TextField,
    FormControlLabel,
    Checkbox,
    MenuItem
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";

export default function ReusableInput({
    label,
    name,
    type = "text",
    value,
    onChange,
    options = [],
    required = false,
    inputProps = {},
    pattern,
    errorMessage = "Invalid input",
    disabled = false
}) {
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const newValue = e.target.value;
        if (pattern && !pattern.test(newValue) && newValue !== "") {
            setError(errorMessage);
        } else {
            setError("");
        }
        onChange(newValue);
    };

    // Handle Date-Time Change
    const handleDateTimeChange = (newValue) => {
        if (newValue && newValue.isValid && newValue.isValid()) {
            onChange(newValue.toISOString());  // 🔥 Just send value
        } else {
            onChange("");
        }
    };

    // Checkbox
    if (type === "checkbox") {
        return (
            <FormControlLabel
                sx={{
                    "& .MuiFormControlLabel-label": {
                        fontSize: "14px",
                        fontWeight: "bold",
                        color: "#2B688E",
                    },
                }}
                control={
                    <Checkbox
                        name={name}
                        checked={Boolean(value)}
                        onChange={(e) => onChange(e.target.checked)}
                    />
                }
                label={label}
            />
        );
    }

    // 🚀 DateTime Picker with AM/PM
    if (type === "datetime" || type === "date") {
        // Default to current date/time if no value provided
        const defaultDateTime = dayjs();
        const dateValue = (value && value !== "") ? dayjs(value) : defaultDateTime;

        return (
            <>
                {type === "datetime" ? (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DateTimePicker
                            label={label}
                            value={dateValue}
                            onChange={handleDateTimeChange}
                            ampm={true}
                            slotProps={{
                                textField: {
                                    fullWidth: true,
                                    margin: "normal",
                                    required: required,
                                    error: !!error,
                                    helperText: error,
                                    sx: {
                                        "& .MuiInputLabel-root": {
                                            fontSize: "15px",
                                            transform: "translate(14px, 16px) scale(1)",
                                            color: "#2B688E",
                                        },
                                        "& .MuiInputLabel-shrink": {
                                            fontSize: "11px",
                                            transform: "translate(14px, -9px) scale(1)",
                                        },
                                        background: "white !important",
                                    }
                                }
                            }}
                        />
                    </LocalizationProvider>
                ) : (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                            label={label}
                            value={dateValue}
                            onChange={handleDateTimeChange}
                            slotProps={{
                                textField: {
                                    fullWidth: true,
                                    margin: "normal",
                                    required: required,
                                    error: !!error,
                                    helperText: error,
                                    sx: {
                                        "& .MuiInputLabel-root": {
                                            fontSize: "15px",
                                            transform: "translate(14px, 16px) scale(1)",
                                            color: "#2B688E",
                                        },
                                        "& .MuiInputLabel-shrink": {
                                            fontSize: "11px",
                                            transform: "translate(14px, -9px) scale(1)",
                                        },
                                        background: "white !important",
                                    }
                                }
                            }}
                        />
                    </LocalizationProvider>
                )}
            </>
        );
    }

    // Normal TextField
    return (
        <TextField
            disabled={disabled}
            fullWidth
            margin="normal"
            label={label}
            name={name}
            type={type}
            required={required}
            select={type === "select"}
            value={value}
            onChange={handleChange}
            error={!!error}
            helperText={error}
            inputProps={inputProps}
            sx={{
                "& .MuiInputLabel-root": {
                    fontSize: "15px",
                    transform: "translate(14px, 16px) scale(1)",
                    color: "#2B688E",
                    marginTop: "-3px",
                },
                "& .MuiInputLabel-shrink": {
                    fontSize: "11px",
                    transform: "translate(14px, -9px) scale(1)",
                },
                background: "white !important",
            }}
        >
            {type === "select" &&
                options.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>
                        {opt.label}
                    </MenuItem>
                ))}
        </TextField>
    );
}
