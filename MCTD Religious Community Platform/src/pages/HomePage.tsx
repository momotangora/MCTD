import React from 'react';
import {
  Box,
  Container,
  Flex,
  Heading,
  Text,
  SimpleGrid,
  Input,
  HStack } from
'@chakra-ui/react';
import { MCTDButton } from '../components/ui/MCTDButton';
import { EventCard } from '../components/ui/EventCard';
import { ModuleCard } from '../components/ui/ModuleCard';
import { TestimonialCard } from '../components/ui/TestimonialCard';
interface HomePageProps {
  onNavigate: (page: string) => void;
}
export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <Box w="full" bg="white" pb={20}>
      {/* Hero Section */}
      <Box
        position="relative"
        h={{
          base: '500px',
          md: '600px'
        }}
        w="full"
        bg="brand.primary"
        overflow="hidden">
        
        <Box
          position="absolute"
          inset={0}
          bgGradient="linear(to-b, rgba(26,60,110,0.8), rgba(26,60,110,0.95))"
          zIndex={1} />
        
        <Container maxW="container.xl" h="full" position="relative" zIndex={2}>
          <Flex direction="column" justify="center" h="full" maxW="3xl" pt={10}>
            <Heading
              as="h1"
              size="2xl"
              color="white"
              mb={6}
              lineHeight="1.2"
              className="animate-fade-in-up">
              
              Bienvenue à la Maison Catholique de Transformation Divine
            </Heading>
            <Text fontSize="xl" color="whiteAlpha.900" mb={10} maxW="2xl">
              Une communauté de foi, d'amour et de transformation spirituelle à
              Abidjan.
            </Text>
            <HStack spacing={4}>
              <MCTDButton
                size="lg"
                variant="secondary"
                onClick={() => onNavigate('donation')}>
                
                Nous rejoindre
              </MCTDButton>
              <MCTDButton
                size="lg"
                bg="white"
                color="brand.primary"
                _hover={{
                  bg: 'gray.100'
                }}
                onClick={() => onNavigate('events')}>
                
                Découvrir
              </MCTDButton>
            </HStack>
          </Flex>
        </Container>
      </Box>

      {/* Qui sommes-nous */}
      <Container maxW="container.xl" py={20}>
        <SimpleGrid
          columns={{
            base: 1,
            md: 2
          }}
          spacing={12}
          alignItems="center">
          
          <Box>
            <Text
              color="brand.secondary"
              fontWeight="bold"
              mb={2}
              textTransform="uppercase"
              letterSpacing="wider"
              fontSize="sm">
              
              Notre Mission
            </Text>
            <Heading as="h2" size="xl" mb={6} color="brand.primary">
              Qui sommes-nous ?
            </Heading>
            <Text
              color="brand.textMuted"
              fontSize="lg"
              mb={6}
              lineHeight="tall">
              
              La Maison Catholique de Transformation Divine (MCTD) est un espace
              dédié à l'épanouissement spirituel et humain. Basés à Abidjan,
              nous accompagnons chaque fidèle dans sa marche avec le Christ à
              travers des enseignements, des retraites et des actions de
              charité.
            </Text>
            <MCTDButton
              variant="ghost"
              px={0}
              _hover={{
                bg: 'transparent',
                color: 'brand.secondary'
              }}>
              
              En savoir plus →
            </MCTDButton>
          </Box>
          <Box
            h="400px"
            bg="brand.muted"
            borderRadius="md"
            overflow="hidden"
            position="relative">
            
            <Box
              position="absolute"
              inset={0}
              bgGradient="linear(to-tr, #1A3C6E, #C8941A)"
              opacity={0.1} />
            
            <Flex
              h="full"
              align="center"
              justify="center"
              color="brand.textMuted">
              
              [Image de la communauté]
            </Flex>
          </Box>
        </SimpleGrid>
      </Container>

      {/* Prochains événements */}
      <Box bg="brand.card" py={20}>
        <Container maxW="container.xl">
          <Flex justify="space-between" align="flex-end" mb={10}>
            <Box>
              <Heading as="h2" size="xl" color="brand.primary" mb={2}>
                Prochains événements
              </Heading>
              <Text color="brand.textMuted">
                Rejoignez-nous pour nos prochains rassemblements.
              </Text>
            </Box>
            <MCTDButton
              variant="ghost"
              display={{
                base: 'none',
                md: 'flex'
              }}
              onClick={() => onNavigate('events')}>
              
              Voir tous les événements
            </MCTDButton>
          </Flex>

          <SimpleGrid
            columns={{
              base: 1,
              md: 3
            }}
            spacing={8}>
            
            <EventCard
              title="Retraite Spirituelle de Carême"
              date="15-17 Mars 2026"
              location="Cocody, Abidjan"
              status="Ouvert"
              remainingSpots={8} />
            
            <EventCard
              title="Séminaire de Formation des Leaders"
              date="04 Avril 2026"
              location="Plateau, Abidjan"
              status="Ouvert" />
            
            <EventCard
              title="Veillée de Prière et Louange"
              date="28 Février 2026"
              location="Yopougon, Abidjan"
              status="Terminé" />
            
          </SimpleGrid>

          <MCTDButton
            variant="ghost"
            w="full"
            mt={8}
            display={{
              base: 'flex',
              md: 'none'
            }}
            onClick={() => onNavigate('events')}>
            
            Voir tous les événements
          </MCTDButton>
        </Container>
      </Box>

      {/* Nos Formations */}
      <Container maxW="container.xl" py={20}>
        <Flex justify="space-between" align="flex-end" mb={10}>
          <Box>
            <Heading as="h2" size="xl" color="brand.primary" mb={2}>
              Nos Formations
            </Heading>
            <Text color="brand.textMuted">
              Grandissez dans la foi avec nos modules e-learning.
            </Text>
          </Box>
          <MCTDButton
            variant="ghost"
            display={{
              base: 'none',
              md: 'flex'
            }}
            onClick={() => onNavigate('elearning')}>
            
            Voir toutes les formations
          </MCTDButton>
        </Flex>

        <SimpleGrid
          columns={{
            base: 1,
            md: 3
          }}
          spacing={8}>
          
          <Box onClick={() => onNavigate('coursePlayer')} cursor="pointer">
            <ModuleCard
              title="Introduction à la Bible"
              category="Bible"
              instructor="Père Jean-Baptiste Kouamé"
              duration="4h 30m"
              level="Débutant"
              enrolledCount={124}
              progress={45} />
            
          </Box>
          <ModuleCard
            title="Leadership Chrétien"
            category="Leadership"
            instructor="Sœur Marie-Claire Touré"
            duration="6h 15m"
            level="Intermédiaire"
            enrolledCount={89} />
          
          <ModuleCard
            title="Vie de Prière"
            category="Prière"
            instructor="Père Augustin"
            duration="3h 45m"
            level="Débutant"
            enrolledCount={210} />
          
        </SimpleGrid>
      </Container>

      {/* Testimonials */}
      <Box bg="brand.primary" py={20}>
        <Container maxW="container.xl">
          <Heading as="h2" size="xl" color="white" mb={12} textAlign="center">
            Témoignages
          </Heading>
          <SimpleGrid
            columns={{
              base: 1,
              md: 3
            }}
            spacing={8}>
            
            <TestimonialCard
              quote="La MCTD a complètement transformé ma vision de la foi. Les enseignements sont profonds et accessibles."
              name="Aminata Koné"
              role="Membre depuis 2 ans" />
            
            <TestimonialCard
              quote="J'ai trouvé ici une véritable famille spirituelle. Les retraites m'ont aidé à traverser des moments difficiles."
              name="Yao Kouassi"
              role="Responsable de groupe" />
            
            <TestimonialCard
              quote="Les modules e-learning me permettent de me former à mon rythme, malgré mon emploi du temps chargé."
              name="Fatou Diallo"
              role="Étudiante" />
            
          </SimpleGrid>
        </Container>
      </Box>

      {/* Donation CTA */}
      <Box py={20} bg="brand.card">
        <Container maxW="container.md" textAlign="center">
          <Heading as="h2" size="xl" color="brand.primary" mb={4}>
            Soutenez notre mission
          </Heading>
          <Text color="brand.textMuted" mb={8} fontSize="lg">
            Votre don nous permet de continuer nos actions d'évangélisation et
            nos œuvres sociales à travers la Côte d'Ivoire.
          </Text>
          <SimpleGrid
            columns={{
              base: 2,
              md: 5
            }}
            spacing={4}
            mb={8}>
            
            {['1 000', '2 000', '5 000', '10 000', '25 000'].map((amount) =>
            <MCTDButton
              key={amount}
              variant="ghost"
              border="1px solid"
              borderColor="brand.secondary"
              color="brand.secondary">
              
                {amount} F
              </MCTDButton>
            )}
          </SimpleGrid>
          <MCTDButton
            size="lg"
            variant="secondary"
            w="full"
            maxW="md"
            onClick={() => onNavigate('donation')}>
            
            Faire un don maintenant
          </MCTDButton>
        </Container>
      </Box>

      {/* Footer */}
      <Box bg="brand.primary" color="whiteAlpha.800" pt={16} pb={8}>
        <Container maxW="container.xl">
          <SimpleGrid
            columns={{
              base: 1,
              md: 4
            }}
            spacing={10}
            mb={12}>
            
            <Box>
              <Text
                fontFamily="heading"
                fontWeight="bold"
                fontSize="2xl"
                color="white"
                mb={4}>
                
                MCTD
              </Text>
              <Text fontSize="sm">
                Maison Catholique de Transformation Divine. Une communauté
                vivante à Abidjan.
              </Text>
            </Box>
            <Box>
              <Text fontWeight="bold" color="white" mb={4}>
                Liens rapides
              </Text>
              <Flex direction="column" gap={2} fontSize="sm">
                <Text
                  cursor="pointer"
                  _hover={{
                    color: 'brand.secondary'
                  }}>
                  
                  Accueil
                </Text>
                <Text
                  cursor="pointer"
                  _hover={{
                    color: 'brand.secondary'
                  }}>
                  
                  Formations
                </Text>
                <Text
                  cursor="pointer"
                  _hover={{
                    color: 'brand.secondary'
                  }}>
                  
                  Événements
                </Text>
                <Text
                  cursor="pointer"
                  _hover={{
                    color: 'brand.secondary'
                  }}>
                  
                  Faire un don
                </Text>
              </Flex>
            </Box>
            <Box>
              <Text fontWeight="bold" color="white" mb={4}>
                Contact
              </Text>
              <Flex direction="column" gap={2} fontSize="sm">
                <Text>Cocody Angré, Abidjan</Text>
                <Text>Côte d'Ivoire</Text>
                <Text>+225 01 23 45 67 89</Text>
                <Text>contact@mctd.ci</Text>
              </Flex>
            </Box>
            <Box>
              <Text fontWeight="bold" color="white" mb={4}>
                Newsletter
              </Text>
              <Flex>
                <Input
                  placeholder="Votre email"
                  bg="whiteAlpha.200"
                  border="none"
                  borderRightRadius={0}
                  _focus={{
                    bg: 'whiteAlpha.300'
                  }} />
                
                <MCTDButton variant="secondary" borderLeftRadius={0}>
                  OK
                </MCTDButton>
              </Flex>
            </Box>
          </SimpleGrid>
          <Box
            borderTop="1px solid"
            borderColor="whiteAlpha.200"
            pt={8}
            textAlign="center"
            fontSize="sm">
            
            <Text>© 2026 MCTD. Tous droits réservés.</Text>
          </Box>
        </Container>
      </Box>
    </Box>);

}