import React from 'react';
import { Box, Text } from '@chakra-ui/react';
interface ProgressRingProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
}
export function ProgressRing({
  progress,
  size = 64,
  strokeWidth = 6
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - progress / 100 * circumference;
  return (
    <Box position="relative" width={`${size}px`} height={`${size}px`}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          stroke="#F1F5F9"
          fill="transparent"
          strokeWidth={strokeWidth}
          r={radius}
          cx={size / 2}
          cy={size / 2} />
        
        <circle
          stroke="#C8941A"
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          className="transition-all duration-400 ease-in-out" />
        
      </svg>
      <Box
        position="absolute"
        top="0"
        left="0"
        w="full"
        h="full"
        display="flex"
        alignItems="center"
        justifyContent="center">
        
        <Text fontSize="sm" fontWeight="bold" color="brand.text">
          {progress}%
        </Text>
      </Box>
    </Box>);

}