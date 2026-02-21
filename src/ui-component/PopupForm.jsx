
import React, { useState } from "react";
import {
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Grid,
    List,
    ListItemButton,
    Typography,
    Slide,
    useMediaQuery,
    useTheme,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AnimateButton from "./extended/AnimateButton";
import ReusableInput from "./ReusableInput";
// import api from "../api/modules/tenant-registration"; // Commented out until API is implemented

const Transition = React.forwardRef((props, ref) => (
    <Slide direction="up" ref={ref} {...props} />
));

const steps = [
    {
        title: "Organization Details", fields: [
            { name: "organizationName", label: "Organization Name", required: true },
            { name: "hfrId", label: "HFR ID", type: "text", required: true, disabled: true },
            {
                name: "organizationType", label: "Organization Type", type: "select", options: [
                    { value: "HOSPITAL", label: "Hospital" },
                    { value: "CLINIC", label: "Clinic" },
                    { value: "DIAGNOSTIC_CENTER", label: "Diagnostic Center" },
                    { value: "PHARMACY", label: "Pharmacy" },
                ], required: true
            },
            { name: "address", label: "Address", type: "text" },
            {
                name: "phone", label: "Contact Phone", type: "number", required: true,
                inputProps: {
                    onInput: (e) => {
                        if (e.target.value.length > 10)
                            e.target.value = e.target.value.slice(0, 10);
                    }
                }
            },
            { name: "email", label: "Contact Email", type: "email" },
        ]
    },
    {
        title: "ABDM Credentials", fields: [
            { name: "clientId", label: "Client ID", required: true, disabled: true },
            { name: "clientSecret", label: "Client Secret", required: true, type: "password", disabled: true },
        ]
    },
    {
        title: "Endpoints & Callbacks", fields: [
            { name: "callbackUrl", label: "Callback URL", required: true, disabled: true }
        ]
    },
    {
        title: "User Details", fields: [
            { name: "username", label: "User Name", required: true },
            { name: "password", label: "Password", required: true, type: "password" },
            { name: "contactPerson", label: "Contact Person", type: "text" },
            { name: "contactEmail", label: "Contact Email", type: "email" },
            {
                name: "contactPhone", label: "Contact Phone", type: "number", required: true,
                inputProps: {
                    onInput: (e) => {
                        if (e.target.value.length > 10)
                            e.target.value = e.target.value.slice(0, 10);
                    }
                }
            },
        ]
    },
    {
        title: "HIP / HIU", fields: [
            { name: "abdmHIPID", label: "HIP ID", required: true, type: "text", disabled: true },
            { name: "abdmXHIUID", label: "XHIU ID", required: true, type: "text", disabled: true },
            { name: "abdmXCMID", label: "XCM ID", required: true, type: "text", disabled: true }
        ]
    },
];

export default function PopupForm() {
    const tenantData = JSON.parse(sessionStorage.getItem("tenantData")) || {};
    const [open, setOpen] = useState(false);
    const [step, setStep] = useState(0);
    const [formData, setFormData] = useState({
        organizationName: '',
        hfrId: tenantData.hfrId || '',
        organizationType: '',
        address: '',
        phone: '',
        email: '',
        clientId: tenantData.clientId || '',
        clientSecret: tenantData.clientSecret || '',
        callbackUrl: tenantData.callbackUrl || '',
        username: '',
        password: '',
        contactPerson: '',
        contactEmail: '',
        contactPhone: '',
        abdmHIPID: tenantData.abdmHIPID || '',
        abdmXHIUID: tenantData.abdmXHIUID || '',
        abdmXCMID: tenantData.abdmXCMID || ''
    });
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
    const isMobileMd = useMediaQuery(theme.breakpoints.down("md"));


    const handleChange = (name, value) => setFormData({ ...formData, [name]: value });

    const currentFields = steps[step].fields;
    const requiredFilled = currentFields
        .filter(f => f.required)
        .every(f => formData[f.name]?.toString().trim());

    const handleNext = () => setStep((s) => Math.min(s + 1, steps.length - 1));
    const handlePrev = () => setStep((s) => Math.max(s - 1, 0));

    const transformPayload = () => ({
        organizationName: formData.organizationName,
        organizationType: formData.organizationType,
        contact: {
            email: formData.email,
            phone: formData.phone,
            address: formData.address
        },
        username: formData.username,
        password: formData.password,
        contactPerson: formData.contactPerson,
        contactEmail: formData.contactEmail,
        contactPhone: formData.contactPhone,
        hfrId: formData.hfrId,
        abdmXCMID: formData.abdmXCMID,
        abdmHIPID: formData.abdmHIPID,
        abdmXHIUID: formData.abdmXHIUID,
        clientId: formData.clientId,
        clientSecret: formData.clientSecret,
        callbackUrl: formData.callbackUrl
    });

    const handleSubmit = async () => {
        const payload = transformPayload();
        console.log("Transformed Payload:", payload);
        window.alert("Submit logic pending API integration");
        // api.tenantRegistration(payload).then((res) => {
        //     res.statusText === "Created" || res.status === 201 ? alert("Tenant registered successfully!") : alert("Failed to register tenant.");
        //     setFormData({
        //         organizationName: '',
        //         hfrId: '',
        //         organizationType: 'hospital',
        //         address: '',
        //         phone: '',
        //         email: '',
        //         clientId: '',
        //         clientSecret: '',
        //         callbackUrl: '',
        //         userName: '',
        //         password: '',
        //         contactPerson: '',
        //         contactEmail: '',
        //         contactPhone: '',
        //         abdmHIPID: '',
        //         abdmXHIUID: '',
        //         abdmXCMID: ''
        //     });
        //     setOpen(false);
        //     setStep(0);
        // });
    };
    return (
        <>
            <AnimateButton>
                <Button
                    variant="contained"
                    onClick={() => setOpen(true)}
                    sx={{
                        background: "#cec9d8", color: "#073C54",
                        '&:focusVisible': {
                            outline: 'none',
                            boxShadow: 'none',
                        },
                        '&:focus': {
                            outline: 'none',
                            boxShadow: 'none',
                        },
                    }}
                >
                    Add Tenant
                </Button>
            </AnimateButton>

            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                TransitionComponent={Transition}
                maxWidth="md"
                fullWidth
                keepMounted
                sx={{
                    "& .MuiPaper-root, & .MuiPaper-elevation": {
                        height: "75vh",
                    },
                    padding: 0
                }}
            >
                <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    {!isMobileMd && <Typography variant="h4">Onboarding Steps</Typography>}<Typography variant="h4">{steps[step].title}</Typography>
                    <IconButton onClick={() => setOpen(false)}>
                        <CloseIcon />
                    </IconButton>
                </DialogTitle>

                <DialogContent dividers sx={{ padding: '0' }}>
                    <Grid container spacing={1} height={'100%'} display={{ xs: 'flex', lg: '' }} justifyContent={{ xs: 'center', lg: '' }}>
                        {!isMobileMd && (
                            <Grid xs={3} bgcolor={'#e9f7f5'}>
                                <List>
                                    {steps.map((s, index) => (
                                        <ListItemButton
                                            key={index}
                                            selected={index === step}
                                        // onClick={() => setStep(index)}
                                        >
                                            {s.title}
                                        </ListItemButton>
                                    ))}
                                </List>
                            </Grid>
                        )}
                        <Grid xs={isMobileMd ? 12 : 9} width={isMobileMd ? '90%' : '77%'}>
                            {currentFields.map((field) => (
                                <ReusableInput
                                    key={field.name}
                                    {...field}
                                    value={formData[field.name] || ""}
                                    disabled={field.disabled || false}
                                    onChange={(value) => handleChange(field.name, value)}
                                />
                            ))}
                        </Grid>
                    </Grid>
                </DialogContent>

                <DialogActions>
                    <Button disabled={step === 0} onClick={handlePrev}>Previous</Button>
                    {step < steps.length - 1 ? (
                        <Button disabled={!requiredFilled} onClick={handleNext}>Next</Button>
                    ) : (
                        <Button disabled={!requiredFilled} onClick={handleSubmit}>Submit</Button>
                    )}
                </DialogActions>
            </Dialog>
        </>
    );
}
