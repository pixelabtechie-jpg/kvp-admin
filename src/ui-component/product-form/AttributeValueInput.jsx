import React, { useRef } from 'react';
import PropTypes from 'prop-types';
import { TextField } from '@mui/material';

const AttributeValueInput = React.memo(({ 
  attributeId, 
  value, 
  onChange, 
  disabled 
}) => {
  const inputRef = useRef(null);
  
  const handleChange = (e) => {
    onChange(attributeId, e.target.value);
  };

  return (
    <TextField
      inputRef={inputRef}
      fullWidth
      size="small"
      label={`Add ${attributeId} value`}
      value={value}
      onChange={handleChange}
      disabled={disabled}
      placeholder={`Enter value (e.g., Red, Blue)`}
      onKeyPress={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
        }
      }}
    />
  );
});

AttributeValueInput.propTypes = {
  attributeId: PropTypes.string.isRequired,
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  disabled: PropTypes.bool
};

AttributeValueInput.defaultProps = {
  value: '',
  disabled: false
};

export default AttributeValueInput;