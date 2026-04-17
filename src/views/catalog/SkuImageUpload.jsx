import { Box, IconButton, Typography } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export default function SkuImageUpload({ images, onChange, disabled, existingImages = [] }) {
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

      {existingImages.length > 0 && (
        <Box sx={{ display: "flex", gap: 1, mt: 1, flexWrap: "wrap" }}>
          {existingImages.map((img, index) => {
            const url = typeof img === "string" ? img : img?.url;
            const key = typeof img === "string" ? `${img}-${index}` : (img?.id || `${img?.url}-${index}`);
            if (!url) return null;

            return (
              <Box key={key} sx={{ position: "relative" }}>
                <img
                  src={url}
                  alt=""
                  width={60}
                  height={60}
                  style={{ objectFit: "cover", borderRadius: 4 }}
                />
              </Box>
            );
          })}
        </Box>
      )}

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
          {existingImages.length > 0 ? "Upload more images" : "Upload variant-specific images"}
        </Typography>
      )}
    </Box>
  );
}
