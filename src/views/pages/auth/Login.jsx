import { Link, useNavigate } from 'react-router-dom';

// material-ui
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';

// project imports
import AuthLogin from './AuthLogin';
import Logo from 'ui-component/Logo';
import AuthCardWrapper from './AuthCardWrapper';
import { useEffect } from 'react';

// ================================|| AUTH - LOGIN ||================================ //

export default function Login() {
  const matchDownSM = useMediaQuery((theme) => theme.breakpoints.down('md'));

const navigate = useNavigate();

useEffect(() => {
  const token = localStorage.getItem('token');
  if (token) {
    navigate('/');
  }
}, []);
  return (
    <AuthCardWrapper>
      <Grid container spacing={2} alignItems="center" justifyContent="center" display='flex' flexDirection={'column'} height={{xs: '80vh'}}>
        <Grid item sx={{ mb: 3 }}>
          <Link to="/" aria-label="logo">
            <Logo />
          </Link>
        </Grid>
        <Grid item xs={12}>
          <Grid container direction={matchDownSM ? 'column-reverse' : 'row'} alignItems="center" justifyContent="center">
            <Grid item>
              <Stack alignItems="center" justifyContent="center" spacing={1}>
                <Typography color="secondary.main" gutterBottom variant={matchDownSM ? 'h3' : 'h2'}>
                  Hi, Welcome Back
                </Typography>
                <Typography variant="caption" fontSize="16px" textAlign={matchDownSM ? 'center' : 'inherit'}>
                  Enter your credentials to continue
                </Typography>
              </Stack>
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12}>
          <AuthLogin />
        </Grid>
        <Grid item xs={12}>
          <Divider />
        </Grid>
      </Grid>
    </AuthCardWrapper>
  );
}
