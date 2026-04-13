import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  Stack,
  Button,
} from "@mui/material";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  Cell,
} from "recharts";

// Icons
import LocalMallOutlinedIcon from "@mui/icons-material/LocalMallOutlined";
import AttachMoneyOutlinedIcon from "@mui/icons-material/AttachMoneyOutlined";
import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import SimCardOutlinedIcon from "@mui/icons-material/SimCardOutlined";
import MainCard from 'ui-component/cards/MainCard';


// ==============================|| STATIC DATA ||============================== //

const salesData = [
  { name: "Jan", revenue: 4000, orders: 240 },
  { name: "Feb", revenue: 3000, orders: 139 },
  { name: "Mar", revenue: 2000, orders: 980 },
  { name: "Apr", revenue: 2780, orders: 390 },
  { name: "May", revenue: 1890, orders: 480 },
  { name: "Jun", revenue: 2390, orders: 380 },
  { name: "Jul", revenue: 3490, orders: 430 },
];

const categoryData = [
  { name: "Shirts", value: 400 },
  { name: "Jeans", value: 300 },
  { name: "Jackets", value: 200 },
  { name: "Accessories", value: 278 },
];

const COLORS = ["#FF4000", "#FF9705", "#2196F3", "#4CAF50"];

// ==============================|| CARD STYLE ||============================== //

const trendyCardStyle = {
  height: "100%",
  borderRadius: "16px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
  border: "1px solid rgba(0,0,0,0.05)",
  transition: "0.3s",
  "&:hover": {
    transform: "translateY(-5px)",
    boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
  },
};

// ==============================|| STAT CARD ||============================== //

const StatCard = ({ title, value, percentage, icon, color }) => {
  const isPositive = percentage > 0;

  return (

    <Card sx={trendyCardStyle}>
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 2 }}
        >
          <Stack spacing={0.5}>
            <Typography
              variant="overline"
              color="text.secondary"
              sx={{ fontWeight: 600 }}
            >
              {title}
            </Typography>

            <Typography variant="h4" sx={{ fontWeight: 800 }}>
              {value}
            </Typography>
          </Stack>

          <Avatar
            sx={{
              bgcolor: `${color}.light`,
              color: `${color}.main`,
              width: 56,
              height: 56,
              borderRadius: "12px",
            }}
          >
            {icon}
          </Avatar>
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center">
          <TrendingUpIcon
            sx={{
              color: isPositive ? "success.main" : "error.main",
              fontSize: 16,
            }}
          />

          <Typography
            variant="body2"
            sx={{
              color: isPositive ? "success.main" : "error.main",
              fontWeight: 600,
            }}
          >
            {isPositive ? "+" : ""}
            {percentage}%
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Since last month
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
};

// ==============================|| DASHBOARD ||============================== //

export default function Dashboard() {
  return (
    <MainCard>
      <Box
        sx={{
          p: { xs: 2, sm: 3, md: 4 },
          minHeight: "100vh",
          bgcolor: "#F9FAFB",
        }}
      >
        {/* HEADER */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          spacing={2}
          sx={{ mb: 4 }}
        >
          <Box>
            <Typography
              variant="h4"
              sx={{ fontWeight: 900, color: "#111827" }}
            >
              Tex Dashboard
            </Typography>

            <Typography variant="subtitle1" color="text.secondary">
              Good morning, Anuragh! Here's your ecom summary.
            </Typography>
          </Box>

          <Button
            variant="contained"
            startIcon={<SimCardOutlinedIcon />}
            sx={{
              background:
                "linear-gradient(90deg, #FF4000 0%, #FF9705 100%)",
              borderRadius: "12px",
              textTransform: "none",
              fontWeight: 700,
              boxShadow: "0 4px 15px rgba(255,64,0,0.3)",
            }}
          >
            Export Report
          </Button>
        </Stack>

        {/* CONTENT */}
        <Grid container spacing={{ xs: 2, sm: 3, md: 3 }}>
          {/* STAT CARDS */}
          <Grid item xs={12} sm={6} md={6}>
            <StatCard
              title="Active Products"
              value="1,452"
              percentage={8.1}
              icon={<LocalMallOutlinedIcon />}
              color="primary"
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Total Revenue"
              value="$45,892"
              percentage={12.5}
              icon={<AttachMoneyOutlinedIcon />}
              color="success"
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="New Customers"
              value="315"
              percentage={-2.4}
              icon={<GroupOutlinedIcon />}
              color="info"
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Total Orders"
              value="981"
              percentage={5.7}
              icon={<SimCardOutlinedIcon />}
              color="warning"
            />
          </Grid>
        </Grid>
        <Grid container spacing={{ xs: 2, sm: 3, md: 3 }}>
          {/* REVENUE CHART */}
          <Grid item  size={{xs:12,md:6}}>
            <Card sx={trendyCardStyle}>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Revenue & Orders Overview
                </Typography>

                <Box sx={{ height: { xs: 250, sm: 300, md: 350 } }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={salesData}>
                      <defs>
                        <linearGradient
                          id="colorRevenue"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop offset="5%" stopColor="#FF4000" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#FF4000" stopOpacity={0} />
                        </linearGradient>

                        <linearGradient
                          id="colorOrders"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop offset="5%" stopColor="#FF9705" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#FF9705" stopOpacity={0} />
                        </linearGradient>
                      </defs>

                      <XAxis dataKey="name" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} />

                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                      />

                      <Tooltip />
                      <Legend />

                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#FF4000"
                        fill="url(#colorRevenue)"
                        strokeWidth={3}
                      />

                      <Area
                        type="monotone"
                        dataKey="orders"
                        stroke="#FF9705"
                        fill="url(#colorOrders)"
                        strokeWidth={3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* CATEGORY CHART */}
          <Grid item size={{xs:12,md:6}}>
            <Card sx={trendyCardStyle}>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Sales by Category
                </Typography>

                <Box sx={{ height: { xs: 250, sm: 300, md: 350 } }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      layout="vertical"
                      data={categoryData}
                    >
                      <CartesianGrid horizontal={false} />

                      <XAxis type="number" axisLine={false} tickLine={false} />

                      <YAxis
                        dataKey="name"
                        type="category"
                        axisLine={false}
                        tickLine={false}
                        width={80}
                      />

                      <Tooltip />

                      <Bar dataKey="value" radius={[0, 10, 10, 0]}>
                        {categoryData.map((entry, index) => (
                          <Cell
                            key={index}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box></MainCard>
  );
}