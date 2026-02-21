import React from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Typography,
  IconButton,
  Collapse,
  Alert,
  Chip,
  Button
} from '@mui/material';
import { 
  Delete as DeleteIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Add as AddIcon
} from '@mui/icons-material';

const AttributeItem = React.memo(({ 
  attribute, 
  isExpanded, 
  onToggle, 
  onAddValue, 
  onDeleteValue, 
  onInputChange,
  loading 
}) => {
  return (
    <Box sx={{ mb: 2 }}>
      <Box 
        sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          p: 1.5,
          bgcolor: 'action.hover',
          borderRadius: 1,
          cursor: 'pointer'
        }}
        onClick={onToggle}
      >
        <Box>
          <Typography variant="subtitle1">
            {attribute.name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {attribute.values.length} value(s) added
          </Typography>
        </Box>
        <IconButton size="small">
          {isExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        </IconButton>
      </Box>
      
      <Collapse in={isExpanded}>
        <Box sx={{ mt: 1, pl: 2 }}>
          {/* Add new value input */}
          <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
            <AttributeValueInput
              attributeId={attribute.id}
              value={attribute.inputValue || ''}
              onChange={onInputChange}
              disabled={loading}
            />
            <Button
              startIcon={<AddIcon />}
              onClick={() => onAddValue(attribute.id, attribute.inputValue || '')}
              disabled={!attribute.inputValue?.trim() || loading}
              variant="outlined"
              sx={{ minWidth: 100 }}
            >
              Add
            </Button>
          </Box>
          
          {/* Display existing values */}
          {attribute.values.length > 0 ? (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
              {attribute.values.map((value, index) => (
                <Chip
                  key={`${attribute.id}-${value}-${index}`}
                  label={value}
                  onDelete={() => onDeleteValue(attribute.id, value)}
                  deleteIcon={<DeleteIcon />}
                  variant="outlined"
                  sx={{ 
                    '& .MuiChip-deleteIcon': { 
                      fontSize: '1rem',
                      color: 'text.secondary'
                    }
                  }}
                  disabled={loading}
                />
              ))}
            </Box>
          ) : (
            <Alert severity="warning" sx={{ mb: 2 }}>
              No values added for {attribute.name}. Add values to create variants.
            </Alert>
          )}
        </Box>
      </Collapse>
    </Box>
  );
});

AttributeItem.propTypes = {
  attribute: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    values: PropTypes.arrayOf(PropTypes.string),
    inputValue: PropTypes.string
  }).isRequired,
  isExpanded: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  onAddValue: PropTypes.func.isRequired,
  onDeleteValue: PropTypes.func.isRequired,
  onInputChange: PropTypes.func.isRequired,
  loading: PropTypes.bool
};

AttributeItem.defaultProps = {
  loading: false
};

export default AttributeItem;