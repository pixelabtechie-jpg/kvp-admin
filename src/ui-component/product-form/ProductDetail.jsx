
import React, { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button,
  Grid, Typography, Box, Paper, Chip, Stack, Divider,
  ImageList, ImageListItem, IconButton
} from '@mui/material';
import {
  Inventory as InventoryIcon,
  AttachMoney as PriceIcon,
  Category as CategoryIcon,
  LocalOffer as TagIcon,
  Code as CodeIcon,
  ZoomIn as ZoomInIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import { CURRENCY } from '../../utils/config';

// Format INR neatly
const formatINR = (value) => {
  const num = Number(value || 0);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(num);
};

export default function ProductDetailsPopup({ open, onClose, product }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);

  if (!product) return null;

  const {
    productTitle,
    productId,
    brandId,
    categoryId,
    description,
    status,
    basePrice,
    isPrice,
    brandName,
    categoryName,
    subCategoryName,
    skus = []
  } = product;

  const basePriceDisplay = formatINR(basePrice ?? isPrice ?? 0);
  const isActive = (status || '').toUpperCase() === 'ACTIVE';

  const handleOpenLightbox = (imgUrl) => {
    setLightboxImage(imgUrl);
    setLightboxOpen(true);
  };

  const handleCloseLightbox = () => {
    setLightboxOpen(false);
    setLightboxImage(null);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="lg"
        fullWidth
      >
        {/* HEADER */}
        <DialogTitle
          sx={{
            borderBottom: 1,
            borderColor: 'divider',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {productTitle || 'Untitled Product'}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Product Title: {productTitle || '-'}
            </Typography>
          </Box>

          <Chip
            label={isActive ? 'Active' : (status || 'Inactive')}
            color={isActive ? 'success' : 'error'}
            size="small"
            sx={{ height: 22 }}
          />
        </DialogTitle>

        {/* CONTENT */}
        <DialogContent dividers>
          <Stack spacing={3}>
            {/* TOP SUMMARY */}
            <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={3}>
                  <Stack spacing={0.5}>
                    <Typography variant="caption" color="text.secondary">
                      <InventoryIcon fontSize="inherit" /> Brand
                    </Typography>
                    <Typography variant="body2">{brandName || '-'}</Typography>
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                  <Stack spacing={0.5}>
                    <Typography variant="caption" color="text.secondary">
                      <CategoryIcon fontSize="inherit" /> Category
                    </Typography>
                    <Typography variant="body2">{categoryName || '-'}</Typography>
                  </Stack>
                </Grid>
                 <Grid item xs={12} sm={6} md={3}>
                  <Stack spacing={0.5}>
                    <Typography variant="caption" color="text.secondary">
                      <CategoryIcon fontSize="inherit" />Sub Category
                    </Typography>
                    <Typography variant="body2">{subCategoryName || '-'}</Typography>
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                  <Stack spacing={0.5}>
                    <Typography variant="caption" color="text.secondary">
                    {CURRENCY.IN} Base Price
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {basePriceDisplay}
                    </Typography>
                  </Stack>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                  <Stack spacing={0.5}>
                    <Typography variant="caption" color="text.secondary">
                      <TagIcon fontSize="inherit" /> Variants Count
                    </Typography>
                    <Typography variant="body2">{skus.length || 0}</Typography>
                  </Stack>
                </Grid>
              </Grid>
            </Paper>

            {/* DESCRIPTION */}
            <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 2 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                Description
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                dangerouslySetInnerHTML={{
                  __html: description || "No description provided."
                }}
              />

            </Paper>

            {/* VARIANTS (SKU-level) */}
            <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 2 }}>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                <CodeIcon fontSize="small" />
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  Product Variants ({skus.length || 0})
                </Typography>
              </Stack>

              {skus.length > 0 ? (
                <Stack spacing={3}>
                  {skus.map((sku, idx) => {
                    const skuPrice = formatINR(sku.price ?? 0);
                    const stockQty = sku.stockQuantity ?? 0;
                    const attrs = Array.isArray(sku.attributes) ? sku.attributes : [];
                    const images = Array.isArray(sku.imageDtos) ? sku.imageDtos : [];
                    console.log(sku,'kk')
                    return (
                      <Box key={idx}>
                        {/* SKU DETAILS (explicit field names) */}
                        <Grid container spacing={2} sx={{ mb: 2 }}>
                          <Grid item xs={12} sm={6} md={3}>
                            <Typography variant="caption" color="text.secondary" display="block">
                              SKU Code
                            </Typography>
                            <Typography variant="body2" sx={{ fontFamily: 'monospace', fontWeight: 600 }}>
                              {sku.skuCode || `SKU-${idx + 1}`}
                            </Typography>
                          </Grid>
                          <Grid item xs={12} sm={6} md={3}>
                            <Typography variant="caption" color="text.secondary" display="block">
                              Color
                            </Typography>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Chip
                                size="small"
                                sx={{
                                  height: 18,
                                  width: 18,
                                  borderRadius: "50%",
                                  backgroundColor: sku?.hexCode,
                                  border: "1px solid #ccc"
                                }}
                              />

                              <Typography variant="caption" color="text.secondary">
                                {sku.hexCode}
                              </Typography>
                            </Stack>
                          </Grid>

                          <Grid item xs={12} sm={6} md={3}>
                            <Typography variant="caption" color="text.secondary" display="block">
                              Price
                            </Typography>
                            <Typography variant="body2">{skuPrice}</Typography>
                          </Grid>

                          <Grid item xs={12} sm={6} md={3}>
                            <Typography variant="caption" color="text.secondary" display="block">
                              Stock
                            </Typography>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Chip
                                label={stockQty}
                                size="small"
                                color={stockQty > 0 ? 'default' : 'error'}
                                variant="outlined"
                                sx={{ height: 22 }}
                              />
                              <Typography variant="caption" color="text.secondary">
                                units
                              </Typography>
                            </Stack>
                          </Grid>

                          <Grid item xs={12} sm={6} md={3}>
                            <Typography variant="caption" color="text.secondary" display="block">
                              Attributes
                            </Typography>
                            {attrs.length > 0 ? (
                              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                {attrs.map((attr, aIdx) => (
                                  <Chip
                                    key={aIdx}
                                    label={`${attr.name}: ${attr.value}`}
                                    size="small"
                                    variant="outlined"
                                    sx={{ height: 22 }}
                                  />
                                ))}
                              </Box>
                            ) : (
                              <Typography variant="body2">-</Typography>
                            )}
                          </Grid>
                        </Grid>

                        {/* BIG IMAGE GALLERY (click to open full-screen) */}
                        <Box>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            display="block"
                            sx={{ mb: 1 }}
                          >
                            Images ({images.length})
                          </Typography>

                          {images.length > 0 ? (
                            <ImageList
                              variant="masonry"
                              cols={3}
                              gap={12}
                              sx={{
                                // Make images bigger and responsive
                                columnCount: { xs: 1, sm: 2, md: 3 },
                                img: { borderRadius: 2 }
                              }}
                            >
                              {images.map((img, iIdx) => (
                                <ImageListItem key={iIdx}>
                                  <Box
                                    sx={{
                                      position: 'relative',
                                      borderRadius: 2,
                                      overflow: 'hidden',
                                      border: '1px solid',
                                      borderColor: 'divider'
                                    }}
                                  >
                                    <img
                                      src={img.url}
                                      alt={`SKU ${sku.skuCode || idx + 1} - Image ${iIdx + 1}`}
                                      loading="lazy"
                                      style={{
                                        width: '100%',
                                        height: 'auto',
                                        display: 'block',
                                        objectFit: 'contain',
                                        background: '#fafafa'
                                      }}
                                      onClick={() => handleOpenLightbox(img.url)}
                                    />
                                    <IconButton
                                      size="small"
                                      onClick={() => handleOpenLightbox(img.url)}
                                      sx={{
                                        position: 'absolute',
                                        right: 8,
                                        bottom: 8,
                                        bgcolor: 'rgba(255,255,255,0.8)'
                                      }}
                                    >
                                      <ZoomInIcon fontSize="small" />
                                    </IconButton>
                                  </Box>
                                </ImageListItem>
                              ))}
                            </ImageList>
                          ) : (
                            <Typography variant="body2" color="text.secondary" sx={{ py: 3, textAlign: 'center' }}>
                              No images uploaded for this SKU.
                            </Typography>
                          )}
                        </Box>

                        {idx < skus.length - 1 && <Divider sx={{ my: 3 }} />}
                      </Box>
                    );
                  })}
                </Stack>
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ py: 3, textAlign: 'center' }}>
                  No variants available.
                </Typography>
              )}
            </Paper>
          </Stack>
        </DialogContent>

        {/* FOOTER */}
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={onClose} variant="outlined">Close</Button>
        </DialogActions>
      </Dialog>

      {/* FULL-SCREEN LIGHTBOX FOR BIG VIEW */}
      <Dialog
        open={lightboxOpen}
        onClose={handleCloseLightbox}
        fullScreen
        PaperProps={{ sx: { bgcolor: 'black' } }}
      >
        <Box sx={{ position: 'fixed', top: 16, right: 16, zIndex: 1 }}>
          <IconButton onClick={handleCloseLightbox} sx={{ color: 'white' }}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Box
          sx={{
            height: '100%',
            display: 'grid',
            placeItems: 'center',
            p: 2
          }}
        >
          {lightboxImage && (
            <img
              src={lightboxImage}
              alt="SKU image"
              style={{
                maxWidth: '95vw',
                maxHeight: '90vh',
                objectFit: 'contain'
              }}
            />
          )}
        </Box>
      </Dialog>
    </>
  );
}
