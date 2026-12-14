import Alert from '@mui/material/Alert';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { useGetHealthQuery } from './features/health/healthApi.js';

function HealthStatus() {
  const { data, isLoading, isError } = useGetHealthQuery();

  if (isLoading) return <Alert severity="info">Checking API...</Alert>;
  if (isError) return <Alert severity="error">API or database unavailable</Alert>;
  return (
    <Alert severity="success">
      API {data.status}, database {data.database}
    </Alert>
  );
}

export default function App() {
  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Customer Support Tickets
      </Typography>
      <HealthStatus />
    </Container>
  );
}
