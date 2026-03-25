import React from 'react';
import { Box, Flex, Text, Icon } from '@chakra-ui/react';
import {
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon } from
'lucide-react';
interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ElementType;
  trend?: number;
}
export function StatCard({ label, value, icon, trend }: StatCardProps) {
  const isPositive = trend && trend > 0;
  const isNegative = trend && trend < 0;
  return (
    <Box bg="brand.card" p={5} borderRadius="md" boxShadow="sm">
      <Flex justify="space-between" align="flex-start" mb={4}>
        <Box>
          <Text
            fontSize="sm"
            color="brand.textMuted"
            fontWeight="medium"
            mb={1}>
            
            {label}
          </Text>
          <Text fontSize="2xl" fontWeight="bold" color="brand.text">
            {value}
          </Text>
        </Box>
        <Flex
          w={10}
          h={10}
          borderRadius="full"
          bg="brand.muted"
          align="center"
          justify="center"
          color="brand.primary">
          
          <Icon as={icon} w={5} h={5} />
        </Flex>
      </Flex>

      {trend !== undefined &&
      <Flex align="center" fontSize="sm">
          <Icon
          as={isPositive ? TrendingUpIcon : TrendingDownIcon}
          color={isPositive ? 'green.500' : 'red.500'}
          w={4}
          h={4}
          mr={1} />
        
          <Text
          color={isPositive ? 'green.500' : 'red.500'}
          fontWeight="medium"
          mr={2}>
          
            {isPositive ? '+' : ''}
            {trend}%
          </Text>
          <Text color="brand.textMuted">depuis le mois dernier</Text>
        </Flex>
      }
    </Box>);

}