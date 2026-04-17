import { useEffect, useState } from 'react';

// material-ui
import { Box, Button, Chip, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

// project imports
import MainCard from 'ui-component/cards/MainCard';
import TableComponent from 'ui-component/TableComponent';
import ProductForm from './ProductForm';
import catalogApi from 'api/catalog';
import ReusableInput from 'ui-component/ReusableInput';
import ProductDetailsPopup from '../../ui-component/product-form/ProductDetail';

export default function ProductsList() {
  const [isLoading, setLoading] = useState(true);
  const [rows, setRows] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState('');
  const [selectedBrandId, setSelectedBrandId] = useState('');
  const [openForm, setOpenForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectToViewProduct, setSelectToViewProduct] = useState({})
  const [showProductDetail, setShowProductDetail] = useState();

  const fetchProducts = async (categoryId = '', subCategoryId = '', brandId = '') => {
    setLoading(true);
    try {
      const response = await catalogApi.getAllProducts(categoryId, subCategoryId, brandId);
      console.log('Fetched products:', response);
      // Check if response is already an array or has a data property
      const productsData = Array.isArray(response) ? response : (response.data || []);
      console.log('Products data to set:', productsData);
      setRows(productsData);
    } catch (error) {
      console.error('Failed to fetch products', error.message);
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await catalogApi.getAllCategories();
      setCategories(response.data || []);
    } catch (error) {
      console.error('Failed to fetch categories', error.message);
    }
  };

  const fetchSubcategories = async (categoryId) => {
    if (!categoryId) {
      setSubcategories([]);
      return;
    }
    try {
      const response = await catalogApi.getAllSubcategories(categoryId);
      setSubcategories(response.data || []);
    } catch (error) {
      console.error('Failed to fetch subcategories', error.message);
      setSubcategories([]);
    }
  };

  const fetchBrands = async () => {
    try {
      const response = await catalogApi.getAllBrands();
      setBrands(response.data || []);
    } catch (error) {
      console.error('Failed to fetch brands', error.message);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchBrands();
  }, []);

  useEffect(() => {
    if (selectedCategoryId) {
      fetchSubcategories(selectedCategoryId);
    } else {
      setSubcategories([]);
      setSelectedSubcategoryId('');
    }
  }, [selectedCategoryId]);

  useEffect(() => {
    fetchProducts(selectedCategoryId, selectedSubcategoryId, selectedBrandId);
  }, [selectedCategoryId, selectedSubcategoryId, selectedBrandId]);

  const handleAdd = () => {
    setSelectedProduct(null);
    setOpenForm(true);
  };

  const handleEdit = async (row) => {
    setSelectedProduct(row);
    setOpenForm(true);

    try {
      const [productRes, skusRes] = await Promise.all([
        catalogApi.getProductById(row.id).catch(() => null),
        catalogApi.getSkusByProductId(row.id).catch(() => null)
      ]);

      const productData = productRes?.data || productRes || row;
      const skus = skusRes?.data || skusRes || [];

      const mapSkuExistingImages = (sku) => {
        if (Array.isArray(sku?.imageDtos) && sku.imageDtos.length > 0) {
          return sku.imageDtos
            .map((dto) => ({ id: dto.id, url: dto.url, fileName: dto.fileName }))
            .filter((img) => Boolean(img.url));
        }
        if (Array.isArray(sku?.imageUrls) && sku.imageUrls.length > 0) return sku.imageUrls.filter(Boolean);
        if (Array.isArray(sku?.imageFileNames) && sku.imageFileNames.length > 0) return sku.imageFileNames.filter(Boolean);
        return [];
      };

      const skuAttrResults = await Promise.all(
        skus.map((sku) => catalogApi.getSkuAttributes(sku.id).catch(() => null))
      );

      const variants = skus.map((sku, index) => {
        const attrs = skuAttrResults[index]?.data || skuAttrResults[index] || [];
        const attributesObject = {};

        (Array.isArray(attrs) ? attrs : []).forEach((attrRow) => {
          const key = attrRow.attributeName || attrRow.name || attrRow.attributeId || attrRow.id;
          const valueList = Array.isArray(attrRow.values) ? attrRow.values : (attrRow.value ? [attrRow.value] : []);
          if (key && valueList.length > 0) attributesObject[key] = valueList[0];
        });

        return {
          id: sku.id,
          sku: sku.skuCode || sku.sku || '',
          price: sku.price ?? 0,
          stock: sku.stockQuantity ?? 0,
          hexCode: sku.hexCode || '',
          attributes: attributesObject,
          images: [],
          existingImages: mapSkuExistingImages(sku)
        };
      });

      let productAttributes = productData.attributes;
      if (!Array.isArray(productAttributes) || productAttributes.length === 0) {
        const attributeMap = new Map();
        skuAttrResults.forEach((result) => {
          const attrs = result?.data || result || [];
          (Array.isArray(attrs) ? attrs : []).forEach((attrRow) => {
            const attributeId = attrRow.attributeId || attrRow.id;
            const attributeName = attrRow.attributeName || attrRow.name;
            const key = attributeId || attributeName;
            if (!key) return;

            const normalizedValues = Array.isArray(attrRow.values)
              ? attrRow.values
              : (attrRow.value ? [attrRow.value] : []);

            const existing = attributeMap.get(key) || {
              attributeId,
              attributeName,
              values: []
            };

            normalizedValues.forEach((v) => {
              if (v && !existing.values.includes(v)) existing.values.push(v);
            });

            attributeMap.set(key, existing);
          });
        });

        productAttributes = Array.from(attributeMap.values());
      }

      setSelectedProduct({
        ...productData,
        attributes: productAttributes,
        variants
      });
    } catch (error) {
      console.error('Failed to load product for edit', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await catalogApi.deleteProduct(id);
        fetchProducts(selectedCategoryId, selectedSubcategoryId, selectedBrandId);
        alert('Product deleted successfully!');
      } catch (error) {
        console.error('Failed to delete product', error);
        alert('Failed to delete product');
      }
    }
    setOpenForm(false);
  };

  const handleShowProductDetails = async (product) =>{
    console.log(product,"lp")
    setShowProductDetail(true)
    setSelectToViewProduct(product.row)
  }

  const handleToggleStatus = async (row) => {
  try {
    const updatedStatus =
      row.status === "Active" ? "InActive" : "Active";
    row.status = updatedStatus; 
    const payload = row

    await catalogApi.updateProduct(row.id, payload);
    alert(`Product status updated to ${updatedStatus}!`);

    // 🔥 Refresh table
    fetchProducts(selectedCategoryId, selectedSubcategoryId, selectedBrandId);

  } catch (error) {
    console.error("Status update failed", error);
    alert("Failed to update status");
  }
};

  const columns = [
    {
      field: 'productTitle',
      headerName: 'Product Title',
      flex: 1.5,
      minWidth: 200
    },
    {
      field: 'categoryName',
      headerName: 'Category',
      flex: 1,
      minWidth: 150,
    },
    {
      field: 'subCategoryName',
      headerName: 'Subcategory',
      flex: 1,
      minWidth: 150
    },
    {
      field: 'brandName',
      headerName: 'Brand',
      flex: 1,
      minWidth: 150,
    },
     {
  field: 'status',
  headerName: 'Status',
  flex: 1,
  minWidth: 150,
  renderCell: (params) => (
    <Chip
      size="small"
      label={params.value}
      color={params.value === 'Active' ? 'success' : 'error'}
      clickable
      onClick={() => handleToggleStatus(params.row)}
    />
  )
},
    {
      field: 'actions',
      headerName: 'Actions',
      flex: 0.5,
      minWidth: 100,
      sortable: false,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton size="small" title="Edit" onClick={(e) => { e.stopPropagation(); handleEdit(params.row); }}>
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" title="Delete" onClick={(e) => { e.stopPropagation(); handleDelete(params.row.id); }}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Box>
      )
    }
  ];

  return (
    <MainCard title="Products">
      <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', flex: 1 }}>
          <Box sx={{ minWidth: 200 }}>
            <ReusableInput
              label="Category"
              name="categoryId"
              type="select"
              value={selectedCategoryId}
              onChange={(value) => setSelectedCategoryId(value)}
              options={[
                { value: '', label: 'All Categories' },
                ...categories.map((category) => ({ value: category.id, label: category.name }))
              ]}
            />
          </Box>

          <Box sx={{ minWidth: 200 }}>
            <ReusableInput
              label="Subcategory"
              name="subCategoryId"
              type="select"
              value={selectedSubcategoryId}
              onChange={(value) => setSelectedSubcategoryId(value)}
              options={[
                { value: '', label: 'All Subcategories' },
                ...subcategories.map((subcategory) => ({ value: subcategory.id, label: subcategory.name }))
              ]}
              disabled={!selectedCategoryId}
            />
          </Box>

          <Box sx={{ minWidth: 200 }}>
            <ReusableInput
              label="Brand"
              name="brandId"
              type="select"
              value={selectedBrandId}
              onChange={(value) => setSelectedBrandId(value)}
              options={[
                { value: '', label: 'All Brands' },
                ...brands.map((brand) => ({ value: brand.id, label: brand.name }))
              ]}
            />
          </Box>
        </Box>

        <Button variant="contained" startIcon={<AddIcon />} onClick={handleAdd} sx={{ background: '#cec9d8', color: '#073C54' }}>
          Add Product
        </Button>
      </Box>
      <TableComponent onRowClick={handleShowProductDetails} filteredRows={rows} columns={columns} tableType="simple" isLoading={isLoading} />
      <ProductForm
        open={openForm}
        onClose={() => { setOpenForm(false); setSelectedProduct(null); }}
        onSuccess={() => fetchProducts(selectedCategoryId, selectedSubcategoryId, selectedBrandId)}
        initialData={selectedProduct}
        categories={categories}
        brands={brands}
      />

      <ProductDetailsPopup
        open={showProductDetail}
        onClose={() => setShowProductDetail(false)}
        product={selectToViewProduct}
      />
    </MainCard>
  );
}
