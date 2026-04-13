import React from "react";
import { Box, Typography } from "@mui/material";
import { Editor } from "@tinymce/tinymce-react";

export default function RichTextEditor({ label, value, onChange }) {
  return (
    <Box>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        {label}
      </Typography>

      <Editor
        apiKey="2cqte95uogeuwafwh01ydan5lptk8sf8ywhgrhuiae9q9zu9"
        value={value || ""}
        onEditorChange={(content) => onChange(content)}
        init={{
          height: 250,
          menubar: false,

          // ✅ plugins
          plugins: [
            "lists link image preview code",
            "textcolor", // font color
          ],

          // ✅ toolbar (ONLY what you asked)
          toolbar:
            "undo redo | bold italic underline | fontsize | forecolor backcolor | bullist numlist | link | code",

          // ✅ font sizes (optional clean set)
          fontsize_formats: "10px 12px 14px 16px 18px 20px 24px 28px 32px",

        }}
      />
    </Box>
  );
}