import React from 'react';
import { Badge, BadgeProps } from '@chakra-ui/react';
interface MCTDBadgeProps extends BadgeProps {
  variant?: 'category' | 'status' | 'level' | 'success' | 'error' | 'pending';
}
export function MCTDBadge({
  variant = 'category',
  children,
  ...props
}: MCTDBadgeProps) {
  return (
    <Badge variant={variant} {...props}>
      {children}
    </Badge>);

}