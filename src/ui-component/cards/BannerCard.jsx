import BannerGrid from './components/BannerGrid';

// Inside your main component:
const BannerPage = (item,handleEdit ) => {
 
  const handleEdit = (banner) => {
    console.log("Editing:", banner);
  };

  const handleDelete = (id) => {
    console.log("Deleting ID:", id);
  };

  return (
    <Box sx={{ p: 4 }}>
      <BannerGrid 
        banners={rows} 
        onEdit={handleEdit} 
        onDelete={handleDelete} 
      />
    </Box>
  );
};