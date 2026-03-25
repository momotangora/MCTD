import React, { useState } from 'react';
import {
  Box,
  Container,
  Flex,
  Heading,
  SimpleGrid,
  HStack,
  Text } from
'@chakra-ui/react';
import { EventCard } from '../components/ui/EventCard';
import { MCTDBadge } from '../components/ui/MCTDBadge';
import { MCTDButton } from '../components/ui/MCTDButton';
export function EventsPage() {
  const [view, setView] = useState<'list' | 'calendar'>('list');
  const filters = [
  'Tous',
  'À venir',
  'Passés',
  'Retraites',
  'Séminaires',
  'Prière'];

  const events = [
  {
    title: 'Retraite Spirituelle de Carême',
    date: '15-17 Mars 2026',
    location: 'Cocody, Abidjan',
    status: 'Ouvert' as const,
    remainingSpots: 8
  },
  {
    title: 'Séminaire de Formation des Leaders',
    date: '04 Avril 2026',
    location: 'Plateau, Abidjan',
    status: 'Ouvert' as const
  },
  {
    title: 'Veillée de Prière et Louange',
    date: '28 Février 2026',
    location: 'Yopougon, Abidjan',
    status: 'Terminé' as const
  },
  {
    title: 'Camp des Jeunes',
    date: '10-15 Août 2026',
    location: 'Grand-Bassam',
    status: 'Ouvert' as const
  },
  {
    title: 'Conférence sur la Famille',
    date: '22 Mai 2026',
    location: 'Treichville, Abidjan',
    status: 'Complet' as const
  }];

  return (
    <Box w="full" bg="white" minH="100vh" py={10}>
      <Container maxW="container.xl">
        <Flex
          justify="space-between"
          align="center"
          mb={8}
          direction={{
            base: 'column',
            sm: 'row'
          }}
          gap={4}>
          
          <Heading as="h1" size="xl" color="brand.primary">
            Événements
          </Heading>
          <Flex bg="brand.muted" p={1} borderRadius="md">
            <MCTDButton
              variant={view === 'list' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setView('list')}>
              
              Vue Liste
            </MCTDButton>
            <MCTDButton
              variant={view === 'calendar' ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setView('calendar')}>
              
              Vue Calendrier
            </MCTDButton>
          </Flex>
        </Flex>

        <HStack
          overflowX="auto"
          pb={4}
          mb={6}
          spacing={2}
          css={{
            '&::-webkit-scrollbar': {
              display: 'none'
            }
          }}>
          
          {filters.map((filter, idx) =>
          <Box key={filter} cursor="pointer">
              <MCTDBadge
              variant={idx === 0 ? 'category' : 'level'}
              px={4}
              py={2}>
              
                {filter}
              </MCTDBadge>
            </Box>
          )}
        </HStack>

        {view === 'list' ?
        <SimpleGrid
          columns={{
            base: 1,
            md: 2,
            lg: 3
          }}
          spacing={8}>
          
            {events.map((evt, idx) =>
          <EventCard key={idx} {...evt} />
          )}
          </SimpleGrid> :

        <Box
          bg="brand.card"
          borderRadius="md"
          p={6}
          boxShadow="sm"
          minH="500px">
          
            <Text color="brand.textMuted" textAlign="center" mt={20}>
              Vue calendrier simplifiée (Grille mensuelle à implémenter)
            </Text>
            {/* Placeholder for actual calendar grid */}
            <SimpleGrid columns={7} spacing={2} mt={8}>
              {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((day) =>
            <Text
              key={day}
              textAlign="center"
              fontWeight="bold"
              color="brand.primary"
              fontSize="sm">
              
                  {day}
                </Text>
            )}
              {Array.from({
              length: 31
            }).map((_, i) =>
            <Flex
              key={i}
              h="80px"
              border="1px solid"
              borderColor="brand.border"
              borderRadius="sm"
              p={1}
              direction="column">
              
                  <Text fontSize="sm" color="brand.textMuted">
                    {i + 1}
                  </Text>
                  {i === 14 &&
              <Box
                mt="auto"
                w="full"
                h={2}
                bg="brand.secondary"
                borderRadius="full" />

              }
                  {i === 3 &&
              <Box
                mt="auto"
                w="full"
                h={2}
                bg="brand.primary"
                borderRadius="full" />

              }
                </Flex>
            )}
            </SimpleGrid>
          </Box>
        }
      </Container>
    </Box>);

}