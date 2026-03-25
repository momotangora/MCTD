import React from 'react';
import { Box, Flex, Text, Heading, Icon } from '@chakra-ui/react';
import {
  CalendarDays as CalendarDaysIcon,
  MapPin as MapPinIcon } from
'lucide-react';
import { MCTDBadge } from './MCTDBadge';
import { MCTDButton } from './MCTDButton';
interface EventCardProps {
  title: string;
  date: string;
  location: string;
  status: 'Ouvert' | 'Complet' | 'Terminé';
  remainingSpots?: number;
}
export function EventCard({
  title,
  date,
  location,
  status,
  remainingSpots
}: EventCardProps) {
  const getStatusVariant = () => {
    if (status === 'Ouvert') return 'success';
    if (status === 'Complet') return 'error';
    return 'level';
  };
  const isLowSpots =
  remainingSpots !== undefined && remainingSpots < 10 && status === 'Ouvert';
  return (
    <Box
      bg="brand.card"
      borderRadius="md"
      overflow="hidden"
      boxShadow="sm"
      transition="all 0.2s"
      _hover={{
        boxShadow: 'md',
        transform: 'translateY(-2px)'
      }}
      display="flex"
      flexDirection="column"
      h="full">
      
      <Box
        h="40"
        bgGradient="linear(to-br, #1A3C6E, #2A5298)"
        position="relative">
        
        <Box position="absolute" top={3} right={3}>
          <MCTDBadge variant={getStatusVariant()}>{status}</MCTDBadge>
        </Box>
      </Box>
      <Flex p={5} direction="column" flex="1">
        <Heading size="md" mb={3} color="brand.text" lineHeight="tight">
          {title}
        </Heading>
        <Flex align="center" color="brand.textMuted" mb={2} fontSize="sm">
          <Icon as={CalendarDaysIcon} mr={2} w={4} h={4} />
          <Text>{date}</Text>
        </Flex>
        <Flex align="center" color="brand.textMuted" mb={4} fontSize="sm">
          <Icon as={MapPinIcon} mr={2} w={4} h={4} />
          <Text>{location}</Text>
        </Flex>

        <Box mt="auto">
          {isLowSpots &&
          <Text
            fontSize="sm"
            color="brand.destructive"
            fontWeight="medium"
            mb={3}
            className="animate-pulse">
            
              Plus que {remainingSpots} places !
            </Text>
          }
          <MCTDButton
            variant={status === 'Ouvert' ? 'primary' : 'ghost'}
            w="full"
            isDisabled={status !== 'Ouvert'}>
            
            {status === 'Ouvert' ? "S'inscrire" : 'Voir les détails'}
          </MCTDButton>
        </Box>
      </Flex>
    </Box>);

}