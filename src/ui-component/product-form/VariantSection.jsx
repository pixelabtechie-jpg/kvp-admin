import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import {
  Paper,
  Typography,
  Box,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Alert
} from '@mui/material';
import VariantRow from './VariantRow';

const VariantSection = React.memo(({
  variants,
  loading,
  onVariantChange,
  onDeleteVariant
}) => {
  const VariantRows = useMemo(() => (
    variants.map((variant, index) => (
      <VariantRow
        key={`${variant.sku}-${index}`}
        variant={variant}
        index={index}
        onVariantChange={onVariantChange}
        onDeleteVariant={onDeleteVariant}
        variantsCount={variants.length}
        loading={loading}
      />
    ))
  ), [variants, loading, onVariantChange, onDeleteVariant]);

  const totalStock = useMemo(() => 
    variants.reduce((sum, variant) => sum + (parseInt(variant.stock) || 0), 0),
    [variants]
  );

  const priceRange = useMemo(() => {
    const prices = variants.map(v => parseFloat(v.price) || 0);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    return {
      min: minPrice.toFixed(2),
      max: maxPrice.toFixed(2)
    };
  }, [variants]);

  if (variants.length === 0) return null;

  return (
    <Paper elevation={0} sx={{ p: 3, mb: 3, border: '1px solid', borderColor: 'divider' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6">
          Product Variants
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {variants.length} variant(s)
        </Typography>
      </Box>

      {variants.length > 20 && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          Large number of variants ({variants.length}) may affect performance. Consider reducing attribute combinations.
        </Alert>
      )}

      <TableContainer sx={{ maxHeight: 400 }}>
        <Table size="small" stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell width="25%">Variant Combination</TableCell>
              <TableCell width="20%">SKU</TableCell>
              <TableCell width="15%" align="right">Price ($)</TableCell>
              <TableCell width="15%" align="right">Sale Price ($)</TableCell>
              <TableCell width="15%" align="right">Stock</TableCell>
              <TableCell width="10%" align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {VariantRows}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="caption" color="text.secondary">
          Total Stock: {totalStock} units
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Price Range: ${priceRange.min} - ${priceRange.max}
        </Typography>
      </Box>
    </Paper>
  );
});

VariantSection.propTypes = {
  variants: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  onVariantChange: PropTypes.func.isRequired,
  onDeleteVariant: PropTypes.func.isRequired
};

VariantSection.defaultProps = {
  loading: false
};

export default VariantSection;