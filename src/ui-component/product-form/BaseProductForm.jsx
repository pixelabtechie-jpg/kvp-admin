import React from 'react';
import PropTypes from 'prop-types';
import { Grid, Divider } from '@mui/material';
import ReusableInput from 'ui-component/ReusableInput';

const BaseProductForm = React.memo(({
  formData,
  subcategories,
  categories,
  brands,
  loading,
  onFieldChange
}) => {
  const baseFormFields = [
    {
      name: 'productTitle',
      label: 'Product Name',
      type: 'text',
      required: true,
      grid: { xs: 12 }
    },
    {
      name: 'sku',
      label: 'Product SKU Prefix',
      type: 'text',
      required: true,
      grid: { xs: 12, md: 6 },
      helperText: "Base SKU for all variants (e.g., TSHIRT-001)"
    },
    {
      name: 'categoryId',
      label: 'Category',
      type: 'select',
      required: true,
      options: categories.map((c) => ({ value: c.id, label: c.name })),
      grid: { xs: 12, md: 6 }
    },
    {
      name: 'subCategoryId',
      label: 'Subcategory',
      type: 'select',
      required: true,
      options: subcategories.map((sc) => ({ value: sc.id, label: sc.name })),
      disabled: !formData.categoryId,
      grid: { xs: 12, md: 6 }
    },
    {
      name: 'brandId',
      label: 'Brand',
      type: 'select',
      required: true,
      options: brands.map((b) => ({ value: b.id, label: b.name })),
      grid: { xs: 12, md: 6 }
    },
    {
      name: 'basePrice',
      label: 'Base Price ($)',
      type: 'number',
      required: true,
      grid: { xs: 12, md: 6 }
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

  return (
    <Grid container spacing={2.5}>
      {baseFormFields.map((field) => (
        <Grid item {...field.grid} key={field.name}>
          <ReusableInput
            label={field.label}
            name={field.name}
            type={field.type}
            value={formData[field.name] || ''}
            onChange={(value) => onFieldChange(field.name, value)}
            options={field.options}
            required={field.required}
            disabled={loading || field.disabled}
            inputProps={field.inputProps}
            helperText={field.helperText}
          />
        </Grid>
      ))}
      <Grid item xs={12}>
        <Divider sx={{ my: 3 }} />
      </Grid>
    </Grid>
  );
});

BaseProductForm.propTypes = {
  formData: PropTypes.object.isRequired,
  subcategories: PropTypes.array.isRequired,
  categories: PropTypes.array.isRequired,
  brands: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  onFieldChange: PropTypes.func.isRequired
};

BaseProductForm.defaultProps = {
  loading: false
};

export default BaseProductForm;