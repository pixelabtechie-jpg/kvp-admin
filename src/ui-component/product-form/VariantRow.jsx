import React, { useRef, useCallback } from 'react';
import PropTypes from 'prop-types';
import {
  TableRow,
  TableCell,
  Box,
  TextField,
  IconButton,
  Chip
} from '@mui/material';
import { Delete as DeleteIcon } from '@mui/icons-material';

const VariantRow = React.memo(({ 
  variant, 
  index, 
  onVariantChange, 
  onDeleteVariant,
  variantsCount,
  loading 
}) => {
  const skuRef = useRef(null);
  const priceRef = useRef(null);
  const salePriceRef = useRef(null);
  const stockRef = useRef(null);
  
  const handleChange = useCallback((field, value) => {
    onVariantChange(index, field, value);
  }, [index, onVariantChange]);

  const handleDelete = useCallback(() => {
    onDeleteVariant(index);
  }, [index, onDeleteVariant]);

  return (
    <TableRow hover>
      <TableCell>
        <Box>
          {Object.keys(variant.attributes).length > 0 ? (
            Object.keys(variant.attributes).map(key => (
              <Chip 
                key={`${key}-${variant.attributes[key]}`}
                label={`${key}: ${variant.attributes[key]}`}
                size="small"
                sx={{ mr: 0.5, mb: 0.5 }}
                variant="outlined"
              />
            ))
          ) : (
            <Chip label="Default" size="small" variant="outlined" />
          )}
        </Box>
      </TableCell>
      <TableCell>
        <TextField
          inputRef={skuRef}
          size="small"
          value={variant.sku || ''}
          onChange={(e) => handleChange('sku', e.target.value)}
          fullWidth
          disabled={loading}
        />
      </TableCell>
      <TableCell>
        <TextField
          inputRef={priceRef}
          size="small"
          type="number"
          value={variant.price || ''}
          onChange={(e) => handleChange('price', e.target.value)}
          inputProps={{ min: 0, step: 0.01 }}
          fullWidth
          disabled={loading}
        />
      </TableCell>
      <TableCell>
        <TextField
          inputRef={salePriceRef}
          size="small"
          type="number"
          value={variant.salePrice || ''}
          onChange={(e) => handleChange('salePrice', e.target.value)}
          placeholder="Optional"
          inputProps={{ min: 0, step: 0.01 }}
          fullWidth
          disabled={loading}
        />
      </TableCell>
      <TableCell>
        <TextField
          inputRef={stockRef}
          size="small"
          type="number"
          value={variant.stock || ''}
          onChange={(e) => handleChange('stock', e.target.value)}
          inputProps={{ min: 0 }}
          fullWidth
          disabled={loading}
        />
      </TableCell>
      <TableCell align="center">
        {variantsCount > 1 && (
          <IconButton 
            size="small" 
            onClick={handleDelete}
            color="error"
            disabled={loading}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        )}
      </TableCell>
    </TableRow>
  );
});

VariantRow.propTypes = {
  variant: PropTypes.shape({
    sku: PropTypes.string,
    price: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    salePrice: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    stock: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    attributes: PropTypes.object,
    variantName: PropTypes.string
  }).isRequired,
  index: PropTypes.number.isRequired,
  onVariantChange: PropTypes.func.isRequired,
  onDeleteVariant: PropTypes.func.isRequired,
  variantsCount: PropTypes.number.isRequired,
  loading: PropTypes.bool
};

VariantRow.defaultProps = {
  loading: false
};

export default VariantRow;