import React from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
interface ProgressBarProps {
  progress: number;
  label?: string;
  showPercentage?: boolean;
}
export function ProgressBar({
  progress,
  label,
  showPercentage = true
}: ProgressBarProps) {
  const clampedProgress = Math.min(Math.max(progress, 0), 100);
  return (
    <Box w="full">
      {(label || showPercentage) &&
      <Flex
        justify="space-between"
        mb={1}
        fontSize="sm"
        color="brand.textMuted">
        
          {label && <Text>{label}</Text>}
          {showPercentage &&
        <Text fontWeight="medium">{clampedProgress}%</Text>
        }
        </Flex>
      }
      <Box
        w="full"
        h="2"
        bg="brand.muted"
        borderRadius="full"
        overflow="hidden">
        
        <Box
          h="full"
          bg="brand.secondary"
          w={`${clampedProgress}%`}
          transition="width 0.4s ease-in-out" />
        
      </Box>
    </Box>);

}