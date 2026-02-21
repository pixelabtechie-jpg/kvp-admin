import React from 'react';
import { Box, Typography } from '@mui/material';
import { useQuill } from 'react-quilljs';

import 'quill/dist/quill.snow.css';

export default function RichTextEditor({ label, value, onChange }) {
  const { quill, quillRef } = useQuill({
    theme: 'snow',
    modules: {
      toolbar: [
        [{ header: [1, 2, 3, false] }],
        ['bold', 'italic', 'underline'],
        [{ list: 'ordered' }, { list: 'bullet' }],
        ['link', 'image'],
        ['clean']
      ]
    }
  });

  React.useEffect(() => {
    if (quill) {
      quill.root.innerHTML = value || '';

      quill.on('text-change', () => {
        onChange(quill.root.innerHTML);
      });
    }
  }, [quill]);

  return (
    <Box>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        {label}
      </Typography>
      <div ref={quillRef} style={{ height: 200 }} />
    </Box>
  );
}
