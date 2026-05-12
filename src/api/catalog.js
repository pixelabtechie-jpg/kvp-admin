import axios from 'axios';
import axiosServices from '../utils/axios';

const backendUrl = 'https://kvptex.pixelabtech.com/service';

const catalogApi = {
    //  image upload
    uploadImage: async (data, config = {}) => {
        const response = await axios.post(`${backendUrl}/api/master-images/upload`,data, config);
        return response.data;
    },
    // Categories
    getAllCategories: async () => {
        const response = await axiosServices.get('/api/catalog/categories');
        return response.data;
    },
    createCategory: async (data) => {
        const response = await axiosServices.post('/api/catalog/categories', data);
        return response.data;
    },
    updateCategory: async (id, data) => {
        const response = await axiosServices.put(`/api/catalog/categories/${id}`, data);
        return response.data;
    },
    deleteCategory: async (id) => {
        const response = await axiosServices.delete(`/api/catalog/categories/${id}`);
        return response.data;
    },

    // Subcategories
    getAllSubcategories: async (categoryId) => {
        const url = categoryId 
            ? `/api/catalog/subcategories/filter?categoryId=${categoryId}` 
            : '/api/catalog/subcategories/filter';
        const response = await axiosServices.get(url);
        return response.data;
    },
    createSubcategory: async (categoryId, data) => {
        const response = await axiosServices.post(`/api/catalog/categories/${categoryId}/subcategories`, data);
        return response.data;
    },
    updateSubcategory: async (categoryId, id, data) => {
        const response = await axiosServices.put(`/api/catalog/subcategories/${id}`, data);
        return response.data;
    },
    deleteSubcategory: async (categoryId, id) => {
        const response = await axiosServices.delete(`/api/catalog/subcategories/${id}`);
        return response.data;
    },

    // Sections
    getAllSections: async () => {
        const response = await axiosServices.get('/api/sections');
        return response.data;
    },
    getSectionById: async (id) => {
        const response = await axiosServices.get(`/api/sections/${id}`);
        return response.data;
    },
    createSection: async (data) => {
        const response = await axiosServices.post('/api/sections', data);
        return response.data;
    },
    updateSection: async (id, data) => {
        const response = await axiosServices.put(`/api/sections/${id}`, data);
        return response.data;
    },
    deleteSection: async (id) => {
        const response = await axiosServices.delete(`/api/sections/${id}`);
        return response.data;
    },

    // Home Page Sections
    getAllHomePageSections: async () => {
        const response = await axiosServices.get('/api/homepage-sections');
        return response.data;
    },
    getHomePageSectionById: async (id) => {
        const response = await axiosServices.get(`/api/homepage-sections/${id}`);
        return response.data;
    },
    createHomePageSection: async (data) => {
        const response = await axiosServices.post('/api/homepage-sections', data);
        return response.data;
    },
    updateHomePageSection: async (id, data) => {
        const response = await axiosServices.put(`/api/homepage-sections/${id}`, data);
        return response.data;
    },
    deleteHomePageSection: async (id) => {
        const response = await axiosServices.delete(`/api/homepage-sections/${id}`);
        return response.data;
    },

    // Banners
    getAllBanners: async () => {
        const response = await axiosServices.get('/api/banners');
        return response.data;
    },
    getBannerById: async (id) => {
        const response = await axiosServices.get(`/api/banners/${id}`);
        return response.data;
    },
    createBanner: async (data) => {
        const response = await axiosServices.post('/api/banners', data);
        return response.data;
    },
    updateBanner: async (id, data) => {
        const response = await axiosServices.put(`/api/banners/${id}`, data);
        return response.data;
    },
    deleteBanner: async (id) => {
        const response = await axiosServices.delete(`/api/banners/${id}`);
        return response.data;
    },

    // Brands
    getAllBrands: async () => {
        const response = await axiosServices.get('/api/catalog/brands');
        return response.data;
    },
    createBrand: async (data) => {
        const response = await axiosServices.post('/api/catalog/brands', data);
        return response.data;
    },
    updateBrand: async (id, data) => {
        const response = await axiosServices.put(`/api/catalog/brands/${id}`, data);
        return response.data;
    },
    deleteBrand: async (id) => {
        const response = await axiosServices.delete(`/api/catalog/brands/${id}`);
        return response.data;
    },

    // Products
    getAllProducts: async (categoryId, subCategoryId, brandId) => {
        const params = new URLSearchParams();
        if (categoryId) params.append('categoryId', categoryId);
        if (subCategoryId) params.append('subCategoryId', subCategoryId);
        if (brandId) params.append('brandId', brandId);

        const queryString = params.toString();
        const url = queryString ? `/api/catalog/products/filter?${queryString}` : '/api/catalog/products/filter';
        console.log('Fetching products with URL:', url);
        const response = await axiosServices.get(url);
        return response.data;
    },
    getProductById: async (id) => {
        const response = await axiosServices.get(`/api/catalog/products/${id}`);
        return response.data;
    },
    createProduct: async (subCategoryId, brandId, data) => {
        const response = await axiosServices.post(`/api/catalog/subcategories/${subCategoryId}/brands/${brandId}/products`, data);
        return response.data;
    },
    updateProduct: async (id, data) => {
        const response = await axiosServices.put(`/api/catalog/products/${id}`, data);
        return response.data;
    },
    deleteProduct: async (id) => {
        const response = await axiosServices.patch(`/api/catalog/products/${id}/is-deleted`, { isDeleted: true });
        return response.data;
    },

    // attributes
     getAllAttributes: async () => {
        const response = await axiosServices.get('/api/catalog/attributes');
        return response.data;
    },

     createAttribute: async ( data) => {
        const response = await axiosServices.post(`/api/catalog/attributes`, data);
        return response.data;
    },
    
    updateAttribute: async (id, data) => {
        const response = await axiosServices.put(`/api/catalog/attributes/${id}`, data);
        return response.data;
    },
    
    deleteAttribute: async (id) => {
        const response = await axiosServices.delete(`/api/catalog/attributes/${id}`);
        return response.data;
    },

    // attribute-sets
      getAllAttributeSetByAttr: async (attrId) => {
        const response = await axiosServices.get(`/api/catalog/skus/${attrId}/attributes`);
        return response.data;
    },

     createBulkSkus: async ( productId,data) => {
        const response = await axiosServices.post(`/api/catalog/products/${productId}/skus/bulk`, data);
        return response.data;
    },

     updateBulkSkus: async ( productId,data) => {
        const response = await axiosServices.put(`/api/catalog/products/${productId}/skus/bulk`, data);
        return response.data;
    },

     uploadImageForSku: async (skuId, data, config = {}) => {
        console.log([...data.entries()], 'popp');
        console.log(data.get("image"), "immmmmm");

        return (await axios.post(
            `${backendUrl}/api/catalog/${skuId}/images`,
            data,
            config
        )).data;
    },

    // SKU
    getAllSkus: async (productId) => {
        const url = productId 
            ? `/api/catalog/products/${productId}/skus` 
            : '/api/catalog/skus';
        const response = await axiosServices.get(url);
        return response.data;
    },
    
    getSkuById: async (skuId) => {
        const response = await axiosServices.get(`/api/catalog/skus/${skuId}`);
        return response.data;
    },
    
    getSkusByProductId: async (productId) => {
        const response = await axiosServices.get(`/api/catalog/products/${productId}/skus`);
        return response.data;
    },
    
    createSku: async (productId, data) => {
        const response = await axiosServices.post(`/api/catalog/products/${productId}/skus`, data);
        return response.data;
    },
    
    updateSku: async (skuId, data) => {
        const response = await axiosServices.put(`/api/catalog/skus/${skuId}`, data);
        return response.data;
    },
    
    deleteSku: async (skuId) => {
        const response = await axiosServices.delete(`/api/catalog/skus/${skuId}`);
        return response.data;
    },
    
    // SKU Attributes
    attachSkuAttribute: async (skuId, data) => {
        const response = await axiosServices.post(`/api/catalog/skus/${skuId}/attributes`, data);
        return response.data;
    },
    
    detachSkuAttribute: async (skuId, attributeId) => {
        const response = await axiosServices.delete(`/api/catalog/skus/${skuId}/attributes/${attributeId}`);
        return response.data;
    },
    
    getSkuAttributes: async (skuId) => {
        const response = await axiosServices.get(`/api/catalog/skus/${skuId}/attributes`);
        return response.data;
    },

};


export default catalogApi;
