import React from 'react';
import { Box, Flex, Text, Heading, Icon, Avatar } from '@chakra-ui/react';
import { Clock as ClockIcon } from 'lucide-react';
import { MCTDBadge } from './MCTDBadge';
import { MCTDButton } from './MCTDButton';
import { ProgressBar } from './ProgressBar';
interface ModuleCardProps {
  title: string;
  category: string;
  instructor: string;
  duration: string;
  level: 'Débutant' | 'Intermédiaire' | 'Avancé';
  enrolledCount: number;
  progress?: number;
}
export function ModuleCard({
  title,
  category,
  instructor,
  duration,
  level,
  enrolledCount,
  progress
}: ModuleCardProps) {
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
        h="32"
        bgGradient="linear(to-r, #C8941A, #E5B84B)"
        position="relative">
        
        <Box position="absolute" top={3} left={3}>
          <MCTDBadge variant="category">{category}</MCTDBadge>
        </Box>
      </Box>
      <Flex p={5} direction="column" flex="1">
        <Heading size="sm" mb={3} color="brand.text" lineHeight="tight">
          {title}
        </Heading>

        <Flex align="center" mb={4}>
          <Avatar
            size="sm"
            name={instructor}
            mr={3}
            bg="brand.primary"
            color="white" />
          
          <Text fontSize="sm" color="brand.textMuted" fontWeight="medium">
            {instructor}
          </Text>
        </Flex>

        <Flex
          align="center"
          justify="space-between"
          mb={4}
          fontSize="xs"
          color="brand.textMuted">
          
          <Flex align="center">
            <Icon as={ClockIcon} mr={1} w={3.5} h={3.5} />
            <Text>{duration}</Text>
          </Flex>
          <MCTDBadge variant="level" fontSize="2xs">
            {level}
          </MCTDBadge>
        </Flex>

        <Box mt="auto">
          {progress !== undefined ?
          <Box mb={4}>
              <ProgressBar progress={progress} label="Progression" />
            </Box> :

          <Text fontSize="xs" color="brand.textMuted" mb={4}>
              {enrolledCount} inscrits
            </Text>
          }
          <MCTDButton
            variant={progress !== undefined ? 'secondary' : 'primary'}
            w="full">
            
            {progress !== undefined ? 'Continuer' : 'Accéder'}
          </MCTDButton>
        </Box>
      </Flex>
    </Box>);

}