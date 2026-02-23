import { IconCategory, IconBuildingStore, IconShoppingCart, IconList, IconBarcode, IconPhoto } from '@tabler/icons-react';

// constant
const icons = { IconCategory, IconBuildingStore, IconShoppingCart, IconList, IconBarcode, IconPhoto };

// ==============================|| CATALOG MENU ITEMS ||============================== //

const catalog = {
    id: 'catalog',
    title: 'Catalog',
    type: 'group',
    children: [
         {
            id: 'products',
            title: 'Products',
            type: 'item',
            url: '/products',
            icon: icons.IconShoppingCart,
            breadcrumbs: false
        },
        {
            id: 'categories',
            title: 'Categories',
            type: 'item',
            url: '/catalog/categories',
            icon: icons.IconCategory,
            breadcrumbs: false
        },
        {
            id: 'subcategories',
            title: 'Subcategories',
            type: 'item',
            url: '/catalog/subcategories',
            icon: icons.IconList,
            breadcrumbs: false
        },
        {
            id: 'sections',
            title: 'Sections',
            type: 'item',
            url: '/catalog/sections',
            icon: icons.IconList,
            breadcrumbs: false
        },
        {
            id: 'homepage-sections',
            title: 'Home Page Sections',
            type: 'item',
            url: '/catalog/homepage-sections',
            icon: icons.IconList,
            breadcrumbs: false
        },
        {
            id: 'banners',
            title: 'Banners',
            type: 'item',
            url: '/catalog/banners',
            icon: icons.IconPhoto,
            breadcrumbs: false
        },
        {
            id: 'brands',
            title: 'Brands',
            type: 'item',
            url: '/catalog/brands',
            icon: icons.IconBuildingStore,
            breadcrumbs: false
        },
        //  {
        //     id: 'AttributeSet',
        //     title: 'Attribute Sets',
        //     type: 'item',
        //     url: '/catalog/attribute-set',
        //     icon: icons.IconBuildingStore,
        //     breadcrumbs: false
        // },
         {
            id: 'Attributes',
            title: 'Attributes',
            type: 'item',
            url: '/catalog/attributes',
            icon: icons.IconBuildingStore,
            breadcrumbs: false
        },
        {
            id: 'skus',
            title: 'SKUs',
            type: 'item',
            url: '/catalog/skus',
            icon: icons.IconBarcode,
            breadcrumbs: false
        },
        {
            id: 'sku-attributes',
            title: 'SKU Attributes',
            type: 'item',
            url: '/catalog/sku-attributes',
            icon: icons.IconBarcode,
            breadcrumbs: false
        },
        {
            id: 'sku-images',
            title: 'SKU Images',
            type: 'item',
            url: '/catalog/sku-images',
            icon: icons.IconBarcode,
            breadcrumbs: false
        },
       
    ]
};

export default catalog;
