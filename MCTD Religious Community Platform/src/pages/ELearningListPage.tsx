import React from 'react';
import {
  Box,
  Container,
  Flex,
  Heading,
  SimpleGrid,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  HStack } from
'@chakra-ui/react';
import { Search as SearchIcon } from 'lucide-react';
import { ModuleCard } from '../components/ui/ModuleCard';
import { MCTDBadge } from '../components/ui/MCTDBadge';
interface ELearningListPageProps {
  onNavigate: (page: string) => void;
}
export function ELearningListPage({ onNavigate }: ELearningListPageProps) {
  const categories = ['Tous', 'Bible', 'Leadership', 'Prière', 'Famille'];
  const modules = [
  {
    title: 'Introduction à la Bible',
    category: 'Bible',
    instructor: 'Père Jean-Baptiste Kouamé',
    duration: '4h 30m',
    level: 'Débutant' as const,
    enrolledCount: 124,
    progress: 45
  },
  {
    title: 'Leadership Chrétien',
    category: 'Leadership',
    instructor: 'Sœur Marie-Claire Touré',
    duration: '6h 15m',
    level: 'Intermédiaire' as const,
    enrolledCount: 89
  },
  {
    title: 'Vie de Prière',
    category: 'Prière',
    instructor: 'Père Augustin',
    duration: '3h 45m',
    level: 'Débutant' as const,
    enrolledCount: 210
  },
  {
    title: 'Fondements de la Famille',
    category: 'Famille',
    instructor: 'Couple Konan',
    duration: '5h 00m',
    level: 'Intermédiaire' as const,
    enrolledCount: 156
  },
  {
    title: 'Théologie Pastorale',
    category: 'Leadership',
    instructor: 'Père Jean-Baptiste Kouamé',
    duration: '8h 20m',
    level: 'Avancé' as const,
    enrolledCount: 42
  },
  {
    title: 'Les Psaumes',
    category: 'Bible',
    instructor: 'Sœur Marie-Claire Touré',
    duration: '4h 00m',
    level: 'Débutant' as const,
    enrolledCount: 112
  }];

  return (
    <Box w="full" bg="white" minH="100vh" py={10}>
      <Container maxW="container.xl">
        <Heading as="h1" size="xl" color="brand.primary" mb={8}>
          Formations E-Learning
        </Heading>

        {/* Filter Bar */}
        <Flex
          direction={{
            base: 'column',
            md: 'row'
          }}
          justify="space-between"
          align={{
            base: 'stretch',
            md: 'center'
          }}
          mb={8}
          gap={4}>
          
          <HStack
            overflowX="auto"
            pb={{
              base: 2,
              md: 0
            }}
            spacing={2}
            css={{
              '&::-webkit-scrollbar': {
                display: 'none'
              }
            }}>
            
            {categories.map((cat, idx) =>
            <Box key={cat} cursor="pointer">
                <MCTDBadge
                variant={idx === 0 ? 'category' : 'level'}
                px={4}
                py={2}>
                
                  {cat}
                </MCTDBadge>
              </Box>
            )}
          </HStack>

          <Flex
            gap={4}
            direction={{
              base: 'column',
              sm: 'row'
            }}>
            
            <InputGroup
              maxW={{
                sm: '300px'
              }}>
              
              <InputLeftElement pointerEvents="none">
                <SearchIcon size={18} color="gray.400" />
              </InputLeftElement>
              <Input placeholder="Rechercher une formation..." bg="white" />
            </InputGroup>
            <Select
              bg="white"
              maxW={{
                sm: '200px'
              }}
              defaultValue="recent">
              
              <option value="recent">Plus récents</option>
              <option value="popular">Plus populaires</option>
            </Select>
          </Flex>
        </Flex>

        {/* Grid */}
        <SimpleGrid
          columns={{
            base: 1,
            md: 2,
            lg: 3
          }}
          spacing={8}>
          
          {modules.map((mod, idx) =>
          <Box
            key={idx}
            onClick={() => onNavigate('coursePlayer')}
            cursor="pointer">
            
              <ModuleCard {...mod} />
            </Box>
          )}
        </SimpleGrid>
      </Container>
    </Box>);

}