import React, { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import PropTypes from 'prop-types';

// material-ui
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  Typography,
  IconButton,
  Divider,
  Box,
  Paper,
  Chip,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  FormControl,
  InputLabel,
  Select,
  OutlinedInput,
  Checkbox,
  ListItemText,
  Alert,
  Collapse,
  MenuItem,
  Switch,
  FormControlLabel
} from '@mui/material';
import { 
  Add as AddIcon, 
  Delete as DeleteIcon, 
  ExpandMore as ExpandMoreIcon, 
  ExpandLess as ExpandLessIcon
} from '@mui/icons-material';

// project imports
import catalogApi from 'api/catalog';
import ReusableInput from 'ui-component/ReusableInput';
import SkuImageUpload from './SkuImageUpload';
import { CURRENCY } from '../../utils/config';
import RichTextEditor from '../../ui-component/product-form/RickTextEditor';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

// Create memoized AttributeValueInput component
const AttributeValueInput = React.memo(({ 
  attributeId, 
  value, 
  onChange, 
  disabled 
}) => {
  const inputRef = useRef(null);
  
  // Preserve cursor position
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
          // You can add a callback for Enter key if needed
        }
      }}
    />
  );
});

// Create memoized AttributeItem component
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

// Create memoized VariantRow component
const VariantRow = React.memo(({ 
  variant, 
  index, 
  onVariantChange, 
  onDeleteVariant,
  variantsCount,
  loading 
}) => {
  // Use refs to track inputs
  const skuRef = useRef(null);
  const priceRef = useRef(null);
  const stockRef = useRef(null);
  
  // Handlers with stable references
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
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <input
            type="color"
            value={variant.hexCode || '#ffffff'}
            onChange={(e) => handleChange('hexCode', e.target.value)}
            disabled={loading}
            style={{
              width: '30px',
              height: '30px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              cursor: 'pointer',
              padding: 0
            }}
          />
          {/* <TextField
            inputRef={colorRef}
            size="small"
            value={variant.color || ''}
            onChange={(e) => handleChange('color', e.target.value)}
            placeholder="#FFFFFF"
            disabled={loading}
            sx={{ width: '80px' }}
            inputProps={{
              maxLength: 7,
              pattern: '^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$',
              style: { fontSize: '0.75rem' }
            }}
          /> */}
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
      {/* <TableCell>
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
      </TableCell> */}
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
<TableCell>
  <SkuImageUpload
    images={variant.images || []}
    existingImages={variant.existingImages || []}
    disabled={loading}
    onChange={(files) =>
      handleChange("images", files)
    }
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

export default function ProductForm({ open, onClose, onSuccess, initialData, categories, brands }) {
  const [formData, setFormData] = useState({
    productTitle: '',
    categoryId: '',
    subCategoryId: '',
    brandId: '',
    description: '',
    isPrice: '',
    sku: '',
    status: true
  });
  
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [attributes, setAttributes] = useState([]);
  const [availableAttributes, setAvailableAttributes] = useState([]);
  const [variants, setVariants] = useState([]);
  const [selectedAttributeIds, setSelectedAttributeIds] = useState([]);
  const [expandedAttribute, setExpandedAttribute] = useState(null);
  
  // Use useRef to track input values separately
  const attributeInputValues = useRef({});

  const baseFormFields = useMemo(() => [
    {
      name: 'productTitle',
      label: 'Product Name',
      type: 'text',
      required: true,
      grid: { xs: 12 }
    },
    // {
    //   name: 'sku',
    //   label: 'Product SKU Prefix',
    //   type: 'text',
    //   required: true,
    //   grid: { xs: 12, md: 6 },
    //   helperText: "Base SKU for all variants (e.g., TSHIRT-001)"
    // },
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
      required: false,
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
      name: 'isPrice',
      label: `Base Price (${CURRENCY.IN})`,
      type: 'number',
      required: true,
      grid: { xs: 12, md: 6 }
    },
    // {
    //   name: 'description',
    //   label: 'Description',
    //   type: 'text',
    //   required: false,
    //   inputProps: { multiline: true, rows: 3 },
    //   grid: { xs: 12 }
    // },
  ], [categories, brands, subcategories, formData.categoryId]);

  useEffect(() => {
    if (initialData) {
      const normalizedStatus =
        typeof initialData.status === 'string'
          ? initialData.status.toLowerCase() === 'active'
          : Boolean(initialData.status);

      setFormData({
        productTitle: initialData.productTitle || initialData.name || '',
        categoryId: initialData.categoryId || '',
        subCategoryId: initialData.subCategoryId || '',
        brandId: initialData.brandId || 'e7854774-542f-4c9d-9b66-d8f9ffc7d77a',
        description: initialData.description || '',
        sku: initialData.sku || '',
        isPrice: initialData.isPrice ?? initialData.basePrice ?? '',
        status: normalizedStatus
      });
      
      if (initialData.attributes) {
        const initialAttrs = initialData.attributes.map(attr => ({
          id: attr.attributeId || attr.id,
          name: attr.attributeName || attr.name,
          values: attr.values || []
        }));
        setAttributes(initialAttrs);
        setSelectedAttributeIds(initialAttrs.map(attr => attr.id));
      }
      
      if (initialData.variants) {
        setVariants(initialData.variants);
      }
    } else {
      setFormData({
        productTitle: '',
        categoryId: '',
        subCategoryId: '',
        brandId: 'e7854774-542f-4c9d-9b66-d8f9ffc7d77a',
        description: '',
        sku: '',
        isPrice: '',
        status: true
      });
      setAttributes([]);
      setVariants([]);
      setSelectedAttributeIds([]);
      attributeInputValues.current = {};
    }
  }, [initialData, open]);

  useEffect(() => {
    console.log(formData,":fppp")
    if (formData.categoryId) {
      fetchSubcategories(formData.categoryId);
      fetchAvailableAttributes();
    }
  }, [formData.categoryId]);

  useEffect(() => {
    console.log(variants,"90000")
    if (selectedAttributeIds.length > 0 && availableAttributes.length > 0) {
      const selectedAttrs = availableAttributes.filter(attr => 
        selectedAttributeIds.includes(attr.id)
      ).map(attr => ({
        ...attr,
        values: [],
        // Add inputValue from ref if it exists
        inputValue: attributeInputValues.current[attr.id] || ''
      }));
      setAttributes((prev) => {
        const prevMap = new Map((prev || []).map((a) => [a.id, a]));
        return selectedAttrs.map((attr) => ({
          ...attr,
          values: prevMap.get(attr.id)?.values || [],
          inputValue: attributeInputValues.current[attr.id] || prevMap.get(attr.id)?.inputValue || ''
        }));
      });
    } else if (selectedAttributeIds.length === 0) {
      setAttributes([]);
      setVariants((prev) => {
        if (Array.isArray(prev) && prev.length > 0) return prev;
        return [{
          sku: formData.sku || '',
          price: parseFloat(formData.isPrice) || 0,
          stock: 0,
          // salePrice: '',
          attributes: {},
          variantName: 'Default',
          hexCode:'',
          images: [],
          existingImages: []
        }];
      });
    }
  }, [selectedAttributeIds, availableAttributes]);

  // Generate variants whenever attribute values change
  useEffect(() => {
   
    if (attributes.length > 0 && attributes.some(attr => attr.values.length > 0)) {
      generateVariants();
    }
  }, [attributes]);

  const fetchSubcategories = async (categoryId) => {
    try {
      const response = await catalogApi.getAllSubcategories(categoryId);
      setSubcategories(response.data || []);
    } catch (error) {
      console.error('Failed to fetch subcategories', error);
    }
  };

  const fetchAvailableAttributes = async () => {
    try {
      const response = await catalogApi.getAllAttributes();
      setAvailableAttributes(response.data || []);
    } catch (error) {
      console.error('Failed to fetch attributes', error);
    }
  };

  const handleChange = useCallback((name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  }, []);

  const handleAttributeSelection = useCallback((event) => {
    const selectedIds = event.target.value;
    setSelectedAttributeIds(selectedIds);
  }, []);

  // Handle attribute input value changes (without losing focus)
  const handleAttributeInputChange = useCallback((attributeId, value) => {
    // Store in ref to avoid re-render
    attributeInputValues.current[attributeId] = value;
    
    // Update the specific attribute's inputValue without re-rendering others
    setAttributes(prev => prev.map(attr => 
      attr.id === attributeId 
        ? { ...attr, inputValue: value }
        : attr
    ));
  }, []);

  const handleAddAttributeValue = useCallback((attributeId, value) => {
    if (!value?.trim()) return;
    
    setAttributes(prev => prev.map(attr => {
      if (attr.id === attributeId) {
        const newValue = value.trim();
        if (!attr.values.includes(newValue)) {
          // Clear input after adding
          attributeInputValues.current[attributeId] = '';
          return {
            ...attr,
            values: [...attr.values, newValue],
            inputValue: '' // Clear input field
          };
        }
      }
      return attr;
    }));
  }, []);

  const handleDeleteAttributeValue = useCallback((attributeId, valueToDelete) => {
    setAttributes(prev => prev.map(attr => {
      if (attr.id === attributeId) {
        return {
          ...attr,
          values: attr.values.filter(value => value !== valueToDelete)
        };
      }
      return attr;
    }));
  }, []);

  const toggleAttributeExpand = useCallback((attributeId) => {
    setExpandedAttribute(prev => prev === attributeId ? null : attributeId);
  }, []);

  const generateSkuTimeSuffix = useCallback((seed = 0) => {
    const now = new Date();
    const datePart = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, '0'),
      String(now.getDate()).padStart(2, '0'),
      String(now.getHours()).padStart(2, '0'),
      String(now.getMinutes()).padStart(2, '0'),
      String(now.getSeconds()).padStart(2, '0'),
      String(now.getMilliseconds()).padStart(3, '0')
    ].join('');

    const randomBuffer = new Uint32Array(1);
    if (globalThis.crypto?.getRandomValues) {
      globalThis.crypto.getRandomValues(randomBuffer);
    } else {
      randomBuffer[0] = Math.floor(Math.random() * 0xffffffff);
    }

    const timePart = Number(datePart).toString(36).toUpperCase();
    const randomPart = randomBuffer[0].toString(36).toUpperCase().padStart(7, '0');
    const seedPart = seed.toString(36).toUpperCase().padStart(2, '0');

    return `${timePart}${randomPart}${seedPart}`;
  }, []);

  const generateVariants = useCallback(() => {
    // Filter attributes that have values
    const activeAttributes = attributes.filter(attr => attr.values && attr.values.length > 0);
    
    if (activeAttributes.length === 0) {
      setVariants([{
        sku: formData.sku || '',
        price: parseFloat(formData.isPrice) || 0,
        stock: 0,
        // salePrice: '',
        attributes: {},
        variantName: 'Default',
        hexCode:'',
        images: [],
        existingImages: []
      }]);
      return;
    }

    const valueArrays = activeAttributes.map(attr => attr.values);
    
    // Generate all combinations of attribute values
    const generateCombinations = (arrays, index = 0, current = {}, result = []) => {
      if (index === arrays.length) {
        result.push({ ...current });
        return result;
      }
      
      const attribute = activeAttributes[index];
      arrays[index].forEach(value => {
        current[attribute.name] = value;
        generateCombinations(arrays, index + 1, current, result);
      });
      
      return result;
    };

    const attributeCombinations = generateCombinations(valueArrays);
    
    const newVariants = attributeCombinations.map((combo, index) => {
      // Try to find existing variant with same combination
      const existingVariant = variants.find(v => 
        Object.keys(combo).every(key => v.attributes[key] === combo[key])
      );
      
      if (existingVariant) {
        return existingVariant;
      }
      
      // Create new variant
      const variantName = Object.values(combo).join(' / ');
      const skuParts = Object.values(combo).map(val => 
        val.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().substring(0, 3)
      );
      const prefix = [
        formData.productTitle?.replace(/[^a-zA-Z0-9]/g, '').substring(0, 2).toUpperCase() || 'PR',
        formData.categoryId?.replace(/[^a-zA-Z0-9]/g, '').substring(0, 2).toUpperCase() || 'CA',
        formData.brandId?.replace(/[^a-zA-Z0-9]/g, '').substring(0, 2).toUpperCase() || 'BR'
      ].join('-');
      const uniqueSuffix = generateSkuTimeSuffix(index);
      
      const variantSku = skuParts.length > 0 
        ? `${formData.sku || 'PROD'}-${prefix}-${skuParts.join('-')}-${uniqueSuffix}`
        : `${formData.sku || 'PROD'}-${prefix}-${uniqueSuffix}`;
      
      return {
        sku: variantSku,
        price: parseFloat(formData.isPrice) || 0,
        stock: 0,
        // salePrice: '',
        attributes: combo,
        variantName,
        hexCode: '',
        images: [],
        existingImages: []
      };
    });
    
    setVariants(newVariants);
  }, [attributes, formData.isPrice, formData.brandId, formData.categoryId, formData.productTitle, formData.sku, generateSkuTimeSuffix, variants]);

  // Optimized variant change handler
  const handleVariantChange = useCallback((index, field, value) => {
    setVariants(prev => {
      const newVariants = [...prev];
      if (newVariants[index]) {
        newVariants[index] = {
          ...newVariants[index],
          [field]: field === 'price' || field === 'salePrice' || field === 'stock' 
            ? (value === '' ? '' : parseFloat(value))
            : value
        };
        
        if (field === 'sku') {
          const attrValues = Object.values(newVariants[index].attributes);
          if (attrValues.length > 0) {
            newVariants[index].variantName = attrValues.join(' / ');
          }
        }
      }
      return newVariants;
    });
  }, []);

  const handleDeleteVariant = useCallback((index) => {
    setVariants(prev => prev.filter((_, i) => i !== index));
  }, []);

const buildSkuPayload = ({ variants, attributes, productId }) => {
  return variants.map((variant) => ({
    ...(variant.id ? { id: variant.id } : {}),
    skuCode: variant.sku,
    price: Number(variant.price) || 0,
    stockQuantity: Number(variant.stock) || 0,
    hexCode:variant.hexCode,
    // productId,

    attributes: Object.entries(variant.attributes).map(
      ([attributeName, value]) => {
        const attributeMeta = attributes.find(
          (a) => a.name === attributeName
        );

        return {
          attributeId: attributeMeta?.id,
          // attributeName,
          values: [value]
        };
      }
    )
  }));
};



  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
    console.log(variants,"vvv")
  try {
    /* -------------------------------
       1️⃣ CREATE / UPDATE PRODUCT
    -------------------------------- */
    const productPayload = {
      productTitle: formData.productTitle,
      categoryId: formData.categoryId,
      subCategoryId: formData.subCategoryId,
      brandId: formData.brandId,
      description: formData.description,
      isPrice: Number(formData.isPrice) || 0,
      sku: formData.sku,
      status: formData.status ? "Active" : "InActive",

      attributes: attributes.map(attr => ({
        attributeId: attr.id,
        attributeName: attr.name,
        values: attr.values || []
      }))
    };

    let productId;
    

    if (initialData?.id) {
      // UPDATE PRODUCT
      await catalogApi.updateProduct(
        initialData.id,
        productPayload
      );
      productId = initialData.id;
    } else {
      // CREATE PRODUCT
      const created = await catalogApi.createProduct(
        formData.subCategoryId,
        formData.brandId,
        productPayload
      );
      productId = created?.data?.id;
    }

    console.log(productId,"pp")
    if (!productId) {
      throw new Error("Product ID not returned from Product API");
    }

    /* -------------------------------
       2️⃣ CREATE SKU PAYLOAD
    -------------------------------- */
    const skuPayload = buildSkuPayload({
      variants,
      attributes,
      productId
    });

    console.log("SKU PAYLOAD 👉", skuPayload);

    /* -------------------------------
       3️⃣ CALL SKU API
    -------------------------------- */
    const skuResponse = initialData?.id
      ? await catalogApi.updateBulkSkus(productId, skuPayload)
      : await catalogApi.createBulkSkus(productId, skuPayload);

    const createdSkus = skuResponse?.data || skuResponse || [];
    console.log("Bulk SKUs response:", createdSkus);

    /* ----------- 3️⃣ MAP SKU-ID WITH VARIANT & UPLOAD IMAGES ------------ */
    for (const createdSku of (Array.isArray(createdSkus) ? createdSkus : [])) {
      const matchingVariant = variants.find(v => v.sku === createdSku.skuCode);

      console.log(matchingVariant,'mattt')
      if (matchingVariant?.images?.length > 0) {

        const formData = new FormData();

        // formData.append("productId", productId);
        // formData.append("skuId", createdSku.id);

        matchingVariant.images.forEach(file => {
          formData.append("images", file);
        });
        // Upload each image for this specific SKU
         console.log("Uploading images for SKU:",[...formData.entries()], createdSku.id);

        await catalogApi.uploadImageForSku(createdSku.id, formData);
      }
    }
    alert(initialData?.id ? 'Product updated successfully!' : 'Product created successfully!');
    onSuccess();
    onClose();
  } catch (error) {
    console.error("Save failed", error);
    alert("Failed to save product / SKUs");
  } finally {
    setLoading(false);
  }
};

  // Memoize AttributeSection to prevent unnecessary re-renders
  const AttributeSection = useMemo(() => {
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
            onChange={handleAttributeSelection}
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

        {attributes.map((attribute) => (
          <AttributeItem
            key={attribute.id}
            attribute={attribute}
            isExpanded={expandedAttribute === attribute.id}
            onToggle={() => toggleAttributeExpand(attribute.id)}
            onAddValue={handleAddAttributeValue}
            onDeleteValue={handleDeleteAttributeValue}
            onInputChange={handleAttributeInputChange}
            loading={loading}
          />
        ))}

        {attributes.length > 0 && attributes.every(attr => attr.values.length > 0) && (
          <Alert severity="success" sx={{ mt: 2 }}>
            {variants.length} variant(s) generated from {attributes.reduce((sum, attr) => sum + attr.values.length, 0)} attribute values
          </Alert>
        )}
      </Paper>
    );
  }, [
    attributes, 
    expandedAttribute, 
    selectedAttributeIds, 
    availableAttributes, 
    loading, 
    variants.length,
    handleAttributeSelection,
    toggleAttributeExpand,
    handleAddAttributeValue,
    handleDeleteAttributeValue,
    handleAttributeInputChange
  ]);

  // Memoize VariantSection
  const VariantSection = useMemo(() => {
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
                <TableCell width="20%">Variant Combination</TableCell>
                <TableCell width={'5%'}>Color</TableCell>
                <TableCell width="20%">SKU</TableCell>
                <TableCell width="15%" align="right">Price ({CURRENCY.IN})</TableCell>
                {/* <TableCell width="15%" align="right">Sale Price ({CURRENCY.IN})</TableCell> */}
                <TableCell width="15%" align="right">Stock</TableCell>
                <TableCell width="20%">Images</TableCell>

                <TableCell width="10%" align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {variants.map((variant, index) => (
                <VariantRow
                  key={`${variant.sku}-${index}`}
                  variant={variant}
                  index={index}
                  onVariantChange={handleVariantChange}
                  onDeleteVariant={handleDeleteVariant}
                  variantsCount={variants.length}
                  loading={loading}
                />
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="caption" color="text.secondary">
            Total Stock: {variants.reduce((sum, variant) => sum + (parseInt(variant.stock) || 0), 0)} units
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Price Range: {CURRENCY.IN}{Math.min(...variants.map(v => parseFloat(v.price) || 0)).toFixed(2)} - {CURRENCY.IN}{Math.max(...variants.map(v => parseFloat(v.price) || 0)).toFixed(2)}
          </Typography>
        </Box>
      </Paper>
    );
  }, [variants, loading, handleVariantChange, handleDeleteVariant]);

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="lg" 
      fullWidth
      disableEnforceFocus // This helps with focus issues in dialogs
    >
      <form onSubmit={handleSubmit}>
        <DialogTitle>{initialData ? 'Edit Product' : 'Add Product'}</DialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2.5}>
            {baseFormFields.map((field) => (
              <Grid item {...field.grid} key={field.name}>
                <ReusableInput
                  label={field.label}
                  name={field.name}
                  type={field.type}
                  value={formData[field.name] || ''}
                  onChange={(value) => handleChange(field.name, value)}
                  options={field.options}
                  required={field.required}
                  disabled={loading || field.disabled}
                  inputProps={field.inputProps}
                  helperText={field.helperText}
                />
              </Grid>
            ))}
          </Grid>
            <Divider sx={{ my: 3 }} />

          <RichTextEditor
            label="Product Description"
            value={formData.description}
            onChange={(value) => handleChange('description', value)}
          />

          <Divider sx={{ my: 3 }} />

          <FormControlLabel
            control={
              <Switch
                name="status"
                checked={formData.status === true}
                onChange={(e) => handleChange("status", e.target.checked)}
              />
            }
            label="Active / In Active"
          />
           
          {AttributeSection}
          
          {VariantSection}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button 
            type="submit" 
            variant="contained" 
            disabled={loading  || !formData.isPrice || variants.length === 0}
          >
            {loading ? 'Saving...' : 'Save Product'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

ProductForm.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSuccess: PropTypes.func.isRequired,
  initialData: PropTypes.object,
  categories: PropTypes.array.isRequired,
  brands: PropTypes.array.isRequired
};
