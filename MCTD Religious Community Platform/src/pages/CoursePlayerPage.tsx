import React from 'react';
import {
  Box,
  Container,
  Flex,
  Heading,
  Text,
  VStack,
  Icon } from
'@chakra-ui/react';
import {
  Play as PlayIcon,
  Download as DownloadIcon,
  CheckCircle2 as CheckCircleIcon,
  Circle as CircleIcon } from
'lucide-react';
import { MCTDButton } from '../components/ui/MCTDButton';
import { ProgressBar } from '../components/ui/ProgressBar';
export function CoursePlayerPage() {
  const lessons = [
  {
    id: 1,
    title: 'Introduction aux Béatitudes',
    duration: '12:45',
    status: 'completed'
  },
  {
    id: 2,
    title: 'Heureux les pauvres en esprit',
    duration: '18:20',
    status: 'completed'
  },
  {
    id: 3,
    title: 'Heureux les doux',
    duration: '15:30',
    status: 'current'
  },
  {
    id: 4,
    title: 'Heureux ceux qui pleurent',
    duration: '20:15',
    status: 'upcoming'
  },
  {
    id: 5,
    title: 'Heureux ceux qui ont faim et soif',
    duration: '16:40',
    status: 'upcoming'
  },
  {
    id: 6,
    title: 'Heureux les miséricordieux',
    duration: '19:10',
    status: 'upcoming'
  },
  {
    id: 7,
    title: 'Heureux les cœurs purs',
    duration: '14:55',
    status: 'upcoming'
  },
  {
    id: 8,
    title: 'Conclusion',
    duration: '10:00',
    status: 'upcoming'
  }];

  return (
    <Box w="full" bg="white" minH="100vh">
      {/* Top Progress Bar */}
      <Box w="full" h="1" bg="brand.muted">
        <Box w="37.5%" h="full" bg="brand.secondary" />
      </Box>

      <Container maxW="container.xl" py={8}>
        <Flex
          direction={{
            base: 'column',
            lg: 'row'
          }}
          gap={8}>
          
          {/* Main Player Area */}
          <Box flex="1">
            {/* Video Placeholder */}
            <Box
              w="full"
              bg="gray.900"
              borderRadius="md"
              position="relative"
              display="flex"
              alignItems="center"
              justifyContent="center"
              mb={6}
              overflow="hidden"
              sx={{
                aspectRatio: '16/9'
              }}>
              
              <Flex
                w={16}
                h={16}
                bg="whiteAlpha.200"
                borderRadius="full"
                align="center"
                justify="center"
                cursor="pointer"
                _hover={{
                  bg: 'brand.secondary',
                  transform: 'scale(1.1)'
                }}
                transition="all 0.2s">
                
                <Icon as={PlayIcon} w={8} h={8} color="white" ml={1} />
              </Flex>
              <Box
                position="absolute"
                bottom={0}
                left={0}
                right={0}
                h={1}
                bg="whiteAlpha.300">
                
                <Box w="45%" h="full" bg="brand.secondary" />
              </Box>
            </Box>

            <Heading as="h1" size="lg" color="brand.primary" mb={4}>
              Leçon 3: Heureux les doux
            </Heading>
            <Text
              color="brand.textMuted"
              fontSize="lg"
              lineHeight="tall"
              mb={8}>
              
              Dans cette leçon, le Père Jean-Baptiste Kouamé explore la
              signification profonde de la douceur selon l'Évangile. Loin d'être
              une faiblesse, la douceur évangélique est une force maîtrisée, une
              confiance totale en la providence divine face aux adversités du
              monde.
            </Text>
          </Box>

          {/* Right Sidebar (Timeline & Resources) */}
          <Box
            w={{
              base: 'full',
              lg: '350px'
            }}>
            
            <Box bg="brand.card" borderRadius="md" p={6} mb={6} boxShadow="sm">
              <Heading as="h3" size="md" color="brand.primary" mb={4}>
                Contenu du module
              </Heading>
              <Box mb={6}>
                <ProgressBar progress={37.5} label="Progression globale" />
              </Box>

              <VStack align="stretch" spacing={0}>
                {lessons.map((lesson, idx) =>
                <Flex
                  key={lesson.id}
                  py={3}
                  borderBottom={
                  idx !== lessons.length - 1 ? '1px solid' : 'none'
                  }
                  borderColor="brand.border"
                  align="flex-start"
                  cursor={
                  lesson.status === 'upcoming' ? 'not-allowed' : 'pointer'
                  }
                  opacity={lesson.status === 'upcoming' ? 0.6 : 1}>
                  
                    <Icon
                    as={
                    lesson.status === 'completed' ?
                    CheckCircleIcon :
                    CircleIcon
                    }
                    color={
                    lesson.status === 'completed' ?
                    'green.500' :
                    lesson.status === 'current' ?
                    'brand.secondary' :
                    'gray.300'
                    }
                    w={5}
                    h={5}
                    mr={3}
                    mt={0.5} />
                  
                    <Box flex="1">
                      <Text
                      fontWeight={
                      lesson.status === 'current' ? 'bold' : 'medium'
                      }
                      color={
                      lesson.status === 'current' ?
                      'brand.secondary' :
                      'brand.text'
                      }
                      fontSize="sm">
                      
                        {lesson.title}
                      </Text>
                      <Text fontSize="xs" color="brand.textMuted">
                        {lesson.duration}
                      </Text>
                    </Box>
                  </Flex>
                )}
              </VStack>
            </Box>

            <Box bg="brand.card" borderRadius="md" p={6} boxShadow="sm">
              <Heading as="h3" size="md" color="brand.primary" mb={4}>
                Ressources
              </Heading>
              <MCTDButton
                variant="ghost"
                w="full"
                justifyContent="flex-start"
                leftIcon={<DownloadIcon size={18} />}>
                
                Télécharger les notes (PDF)
              </MCTDButton>
            </Box>
          </Box>
        </Flex>
      </Container>
    </Box>);

}