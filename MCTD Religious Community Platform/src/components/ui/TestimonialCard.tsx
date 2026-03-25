import React from 'react';
import { Box, Flex, Text, Avatar, Icon } from '@chakra-ui/react';
import { Quote as QuoteIcon } from 'lucide-react';
interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
}
export function TestimonialCard({ quote, name, role }: TestimonialCardProps) {
  return (
    <Box
      bg="brand.card"
      p={6}
      borderRadius="md"
      boxShadow="sm"
      position="relative">
      
      <Icon
        as={QuoteIcon}
        w={10}
        h={10}
        color="brand.secondary"
        opacity={0.2}
        position="absolute"
        top={4}
        left={4} />
      
      <Text
        fontStyle="italic"
        color="brand.text"
        mb={6}
        position="relative"
        zIndex={1}
        pl={4}
        pt={2}>
        
        "{quote}"
      </Text>
      <Flex align="center">
        <Avatar size="md" name={name} mr={4} bg="brand.primary" color="white" />
        <Box>
          <Text fontFamily="heading" fontWeight="bold" color="brand.primary">
            {name}
          </Text>
          <Text fontSize="sm" color="brand.textMuted">
            {role}
          </Text>
        </Box>
      </Flex>
    </Box>);

}