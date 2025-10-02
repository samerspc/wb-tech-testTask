import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link as RouterLink } from 'react-router-dom';
import type { RootState, AppDispatch } from '../app/store';
import { loadUserById } from '../entities/user/model/slice';
import { Loader } from '../shared/ui/Loader';
import { ErrorMessage } from '../shared/ui/ErrorMessage';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';

export default function UserDetailPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const { byId, loadingItem, error } = useSelector((s: RootState) => s.users);
  const user = id ? byId[id] : undefined;

  useEffect(() => {
    if (id && !user) {
      dispatch(loadUserById(id));
    }
  }, [dispatch, id, user]);

  if (loadingItem) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  if (!user) return <div>Пользователь не найден</div>;

  const createdAtFormatted = user.createdAt
    ? new Date(user.createdAt).toLocaleString()
    : undefined;

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h4">Профиль пользователя</Typography>
        <Button component={RouterLink} to="/" variant="outlined">Назад</Button>
      </Stack>

      <Card>
        {user.avatar && (
          <CardMedia 
            component="img" 
            height="260" 
            image={user.avatar} 
            alt={`${user.name} avatar`} 
            sx={{ objectFit: 'contain', bgcolor: 'background.paper', p: 1 }} 
          />
        )}
        <CardContent>
          <Stack spacing={1}>
            <Typography variant="h5">{user.name}</Typography>
            {user.username && (
              <Typography variant="body2" color="text.secondary">@{user.username}</Typography>
            )}
            {user.email && (
              <Typography variant="body2" color="text.secondary">{user.email}</Typography>
            )}
          </Stack>

          {(user.username || user.email || createdAtFormatted) && <Divider sx={{ my: 2 }} />}

          {createdAtFormatted && (
            <Typography variant="caption" color="text.secondary">Создан: {createdAtFormatted}</Typography>
          )}
        </CardContent>
      </Card>
    </Container>
  );
}


