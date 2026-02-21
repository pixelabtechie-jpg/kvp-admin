import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  Grid,
  Typography,
  Slide,
  MenuItem
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import ReusableInput from "ui-component/ReusableInput";
import catalogApi from "api/catalog";

const Transition = React.forwardRef((props, ref) => (
  <Slide direction="up" ref={ref} {...props} />
));

export default function AttributeSetForm({
  open,
  onClose,
  onSuccess,
  initialData
}) {
  const [attributes, setAttributes] = useState([]);
  const [formData, setFormData] = useState({
    attributeId: "",
    value: ""
  });

const formFields = [
        {
            name: 'attributeId',
            label: 'Attribute',
            type: 'select',
            required: true,
            options: attributes?.map((attr) => ({ value: attr.id, label: attr.name })) || [],
            grid: { xs: 12 }
        },
        {
            name: 'value',
            label: 'Value',
            type: 'text',
            required: true,
            grid: { xs: 12 }
        },
        {
            name: 'description',
            label: 'Description',
            type: 'text',
            required: false,
            inputProps: { multiline: true, rows: 3 },
            grid: { xs: 12 }
        }
    ];

  useEffect(() => {
    const fetchAttributes = async () => {
      const res = await catalogApi.getAllAttributes();
      console.log(res,';;;;p')
      setAttributes(res.data || []);
    };
    fetchAttributes();
  }, []);

  useEffect(() => {
    if (initialData) {
      setFormData({
        attributeId: initialData.attributeId,
        value: initialData.value
      });
    } else {
      setFormData({ attributeId: "", value: "" });
    }
  }, [initialData, open]);

  const handleChange = (name, value) =>
    setFormData({ ...formData, [name]: value });

  const handleSubmit = async () => {
    try {
      if (initialData?.id) {
        await catalogApi.updateAttributeSet(initialData.id, formData);
        alert("Attribute Set updated");
      } else {
        await catalogApi.createAttributeSet(formData);
        alert("Attribute Set created");
      }
      onSuccess();
      onClose();
    } catch (err) {
      console.error(err);
      alert("Failed to save");
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      TransitionComponent={Transition}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h4">
          {initialData ? "Edit Attribute Set" : "Add Attribute Set"}
        </Typography>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
       <Grid container spacing={2.5}>
                               {formFields.map((field) => (
                                   <Grid item {...field.grid} key={field.name}>
                                       <ReusableInput
                                           label={field.label}
                                           name={field.name}
                                           type={field.type}
                                           value={formData[field.name]}
                                           onChange={(value) => handleChange(field.name, value)}
                                           options={field.options}
                                           required={field.required}
                                        //    disabled={loading}
                                           inputProps={field.inputProps}
                                       />
                                   </Grid>
                               ))}
                           </Grid>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={!formData.attributeId || !formData.value}
          sx={{ background: "#cec9d8", color: "#073C54" }}
        >
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
}
