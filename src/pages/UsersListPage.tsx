import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../app/store';
import { loadUsers } from '../entities/user/model/slice';
import { ErrorMessage } from '../shared/ui/ErrorMessage';
import { Pagination } from '../shared/ui/Pagination';
import { UserCard } from '../entities/user/components/UserCard';
import { Modal } from '../shared/ui/Modal';
import { useState } from 'react';
import { CreateUserForm } from '../entities/user/components/CreateUserForm';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { UsersGridSkeleton } from '../shared/ui/UsersGridSkeleton';

export default function UsersListPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loadingList, error, page, limit, hasNextPage, hasPrevPage } = useSelector((s: RootState) => s.users);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  useEffect(() => {
    dispatch(loadUsers({ page, limit }));
  }, [dispatch, page, limit]);

  const handlePageChange = (newPage: number) => {
    dispatch(loadUsers({ page: newPage, limit }));
  };

  if (error) return <ErrorMessage message={error} />;

  return (
    <Container maxWidth="lg" >
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h4">Пользователи</Typography>
        <Button variant="contained" onClick={() => setIsCreateOpen(true)}>Добавить</Button>
      </Stack>

      {loadingList ? (
        <UsersGridSkeleton />
      ) : (
        <Box 
          sx={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
            gap: 2, 
            mb: 2 
          }}
        >
          {items.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </Box>
      )}
      
      <Stack alignItems="center" sx={{ mt: 2 }}>
        <Pagination
          currentPage={page}
          onPageChange={handlePageChange}
          hasNextPage={hasNextPage}
          hasPrevPage={hasPrevPage}
        />
      </Stack>

      <Modal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} title="Создать пользователя">
        <CreateUserForm onSuccess={() => setIsCreateOpen(false)} onCancel={() => setIsCreateOpen(false)} />
      </Modal>
    </Container>
  );
}


