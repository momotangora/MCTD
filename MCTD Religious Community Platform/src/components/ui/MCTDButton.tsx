import React from 'react';
import { Button, ButtonProps } from '@chakra-ui/react';
interface MCTDButtonProps extends ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
}
export function MCTDButton({
  variant = 'primary',
  children,
  ...props
}: MCTDButtonProps) {
  return (
    <Button variant={variant} {...props}>
      {children}
    </Button>);

}