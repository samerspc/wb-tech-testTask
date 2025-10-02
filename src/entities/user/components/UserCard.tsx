import { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Modal } from '../../../shared/ui/Modal';
import { UserEditForm } from './UserEditForm';
import type { User } from '../types';

interface UserCardProps {
  user: User;
}

export function UserCard({ user }: UserCardProps) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  return (
    <>
      <Card sx={{ display: 'flex', flexDirection: 'column' }}>
        {user.avatar && (
          <CardMedia
            component="img"
            height="140"
            image={user.avatar}
            alt={`${user.name} avatar`}
            sx={{ objectFit: 'cover' }}
          />
        )}
        <CardContent sx={{ py: 1.5 }}>
          <Typography variant="subtitle1" component={Link} to={`/users/${user.id}`} sx={{ textDecoration: 'none', display: 'block', mb: 0.5 }}>
            {user.name}
          </Typography>
          {user.username && (
            <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block' }}>
              @{user.username}
            </Typography>
          )}
          {user.email && (
            <Typography variant="caption" color="text.secondary">
              {user.email}
            </Typography>
          )}
        </CardContent>
        <CardActions sx={{ pt: 0, pb: 1, px: 2 }}>
          <Button size="small" variant="outlined" onClick={() => setIsEditModalOpen(true)}>
            Редактировать
          </Button>
        </CardActions>
      </Card>

      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Редактировать пользователя"
      >
        <UserEditForm
          user={user}
          onSuccess={() => setIsEditModalOpen(false)}
          onCancel={() => setIsEditModalOpen(false)}
        />
      </Modal>
    </>
  );
}
