import React from "react";
import { Box, IconButton, Typography } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export default function SkuImageUpload({ images, onChange, disabled }) {
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    onChange([...images, ...files]);
  };

  const handleRemove = (index) => {
    const updated = images.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <Box>
      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileChange}
        disabled={disabled}
      />

      <Box sx={{ display: "flex", gap: 1, mt: 1, flexWrap: "wrap" }}>
        {images.map((file, index) => (
          <Box key={index} sx={{ position: "relative" }}>
            <img
              src={URL.createObjectURL(file)}
              alt=""
              width={60}
              height={60}
              style={{ objectFit: "cover", borderRadius: 4 }}
            />
            <IconButton
              size="small"
              onClick={() => handleRemove(index)}
              sx={{ position: "absolute", top: -8, right: -8 }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Box>
        ))}
      </Box>

      {images.length === 0 && (
        <Typography variant="caption" color="text.secondary">
          Upload variant-specific images
        </Typography>
      )}
    </Box>
  );
}
