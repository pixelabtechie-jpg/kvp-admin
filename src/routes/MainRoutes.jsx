import { lazy } from 'react';

// project imports
import MainLayout from 'layout/MainLayout';
import Loadable from 'ui-component/Loadable';

// dashboard routing
const DashboardDefault = Loadable(lazy(() => import('views/dashboard/Default')));

// catalog routing
const Categories = Loadable(lazy(() => import('views/catalog/Categories')));
const Subcategories = Loadable(lazy(() => import('views/catalog/Subcategories')));
const Sections = Loadable(lazy(() => import('views/catalog/Sections')));
const HomePageSections = Loadable(lazy(() => import('views/catalog/HomePageSections')));
const Banners = Loadable(lazy(() => import('views/catalog/Banners')));
const Brands = Loadable(lazy(() => import('views/catalog/Brands')));
const Attributes = Loadable(lazy(() => import('views/catalog/Attribute')));
const AttributeSets = Loadable(lazy(() => import('views/catalog/AttributeSets')));
const Products = Loadable(lazy(() => import('views/catalog/Products')));
const ProductsList = Loadable(lazy(() => import('views/catalog/ProductsList')));
const ProductForm = Loadable(lazy(() => import('views/catalog/ProductForm')));
const Skus = Loadable(lazy(() => import('views/catalog/Skus')));
const SkuAttributes = Loadable(lazy(() => import('views/catalog/SkuAttributes')));
const SkuImages = Loadable(lazy(() => import('views/catalog/SkuImages')));

// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
  path: '/',
  element: <MainLayout />,
  children: [
    {
      path: '/',
      element: <DashboardDefault />
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'default',
          element: <DashboardDefault />
        }
      ]
    },
    {
      path: 'catalog',
      children: [
        {
          path: 'categories',
          element: <Categories />
        },
        {
          path: 'subcategories',
          element: <Subcategories />
        },
        {
          path: 'sections',
          element: <Sections />
        },
        {
          path: 'homepage-sections',
          element: <HomePageSections />
        },
        {
          path: 'banners',
          element: <Banners />
        },
        {
          path: 'brands',
          element: <Brands />
        },
         {
          path: 'attribute-set',
          element: <AttributeSets/>
        },
         {
          path: 'attributes',
          element: <Attributes/>
        },
        {
          path: 'skus',
          element: <Skus />
        },
        {
          path: 'sku-attributes',
          element: <SkuAttributes />
        },
        {
          path: 'sku-images',
          element: <SkuImages />
        },
        {
          path: 'products',
          element: <Products />
        },
        
      ]
    },
    {
      path: 'products',
      children: [
        {
          path: '',
          element: <ProductsList />
        },
        {
          path: 'new',
          element: <ProductForm />
        },
        {
          path: ':id',
          element: <ProductForm />
        }
      ]
    }
  ]
};

export default MainRoutes;
