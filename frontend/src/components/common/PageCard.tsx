import { Card, CardContent, CardHeader, type CardProps } from '@mui/material';
import { type ReactNode } from 'react';

interface PageCardProps extends Omit<CardProps, 'title'> {
  title?: string;
  children: ReactNode;
  action?: ReactNode;
}

const PageCard = ({ title, children, action, ...props }: PageCardProps) => {
  return (
    <Card {...props} sx={{ mb: 3, ...props.sx }}>
      {title && <CardHeader title={title} action={action} />}
      <CardContent>{children}</CardContent>
    </Card>
  );
};

export default PageCard;
