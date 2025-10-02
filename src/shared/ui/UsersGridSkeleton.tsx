import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Skeleton from '@mui/material/Skeleton';

interface UsersGridSkeletonProps {
  items?: number;
}

export function UsersGridSkeleton({ items = 6 }: UsersGridSkeletonProps) {
  const placeholders = Array.from({ length: items });
  return (
    <Box 
      sx={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
        gap: 2, 
        mb: 2 
      }}
    >
      {placeholders.map((_, idx) => (
        <Card key={idx} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <Skeleton variant="rectangular" height={140} animation="wave" />
          <CardContent sx={{ py: 1.5 }}>
            <Skeleton variant="text" height={24} width="70%" animation="wave" />
            <Skeleton variant="text" height={18} width="50%" animation="wave" />
            <Skeleton variant="text" height={18} width="40%" animation="wave" />
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}


