import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import {
  Paper,
  Typography,
  FormControl,
  InputLabel,
  Select,
  OutlinedInput,
  Checkbox,
  ListItemText,
  MenuItem,
  Alert
} from '@mui/material';
import AttributeItem from './AttributeItem';

const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: 48 * 4.5 + 8,
      width: 250,
    },
  },
};

const AttributeSection = React.memo(({
  attributes,
  expandedAttribute,
  selectedAttributeIds,
  availableAttributes,
  loading,
  variantsCount,
  onAttributeSelection,
  onToggleExpand,
  onAddAttributeValue,
  onDeleteAttributeValue,
  onAttributeInputChange
}) => {
  const AttributeList = useMemo(() => (
    attributes.map((attribute) => (
      <AttributeItem
        key={attribute.id}
        attribute={attribute}
        isExpanded={expandedAttribute === attribute.id}
        onToggle={() => onToggleExpand(attribute.id)}
        onAddValue={onAddAttributeValue}
        onDeleteValue={onDeleteAttributeValue}
        onInputChange={onAttributeInputChange}
        loading={loading}
      />
    ))
  ), [attributes, expandedAttribute, loading, onToggleExpand, onAddAttributeValue, onDeleteAttributeValue, onAttributeInputChange]);

  return (
    <Paper elevation={0} sx={{ p: 3, mb: 3, border: '1px solid', borderColor: 'divider' }}>
      <Typography variant="h6" gutterBottom>
        Product Attributes & Values
      </Typography>
      <Typography variant="body2" color="text.secondary" paragraph>
        Select attributes and add values for this product
      </Typography>

      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>Select Attributes</InputLabel>
        <Select
          multiple
          value={selectedAttributeIds}
          onChange={onAttributeSelection}
          input={<OutlinedInput label="Select Attributes" />}
          renderValue={(selected) => {
            const selectedNames = availableAttributes
              .filter(attr => selected.includes(attr.id))
              .map(attr => attr.name);
            return selectedNames.join(', ');
          }}
          MenuProps={MenuProps}
          disabled={loading}
        >
          {availableAttributes.map((attribute) => (
            <MenuItem key={attribute.id} value={attribute.id}>
              <Checkbox checked={selectedAttributeIds.includes(attribute.id)} />
              <ListItemText 
                primary={attribute.name} 
                secondary={attribute.description || `Type: ${attribute.dataType || 'text'}`}
              />
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {attributes.length > 0 && (
        <Alert severity="info" sx={{ mb: 2 }}>
          Add values for each attribute. Variants will be auto-generated based on value combinations.
        </Alert>
      )}

      {AttributeList}

      {attributes.length > 0 && attributes.every(attr => attr.values.length > 0) && (
        <Alert severity="success" sx={{ mt: 2 }}>
          {variantsCount} variant(s) generated from {attributes.reduce((sum, attr) => sum + attr.values.length, 0)} attribute values
        </Alert>
      )}
    </Paper>
  );
});

AttributeSection.propTypes = {
  attributes: PropTypes.array.isRequired,
  expandedAttribute: PropTypes.string,
  selectedAttributeIds: PropTypes.array.isRequired,
  availableAttributes: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  variantsCount: PropTypes.number.isRequired,
  onAttributeSelection: PropTypes.func.isRequired,
  onToggleExpand: PropTypes.func.isRequired,
  onAddAttributeValue: PropTypes.func.isRequired,
  onDeleteAttributeValue: PropTypes.func.isRequired,
  onAttributeInputChange: PropTypes.func.isRequired
};

AttributeSection.defaultProps = {
  loading: false
};

export default AttributeSection;