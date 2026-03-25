import React, { useState } from 'react';
import { Box, Flex, Heading, Text, Container } from '@chakra-ui/react';
import { MobileTabBar } from '../components/navigation/MobileTabBar';
export function MobileShowcasePage() {
  const [activeTab, setActiveTab] = useState('home');
  return (
    <Box
      w="full"
      bg="white"
      minH="100vh"
      py={10}
      display="flex"
      flexDirection="column"
      alignItems="center">
      
      <Container maxW="container.md" textAlign="center" mb={10}>
        <Heading as="h1" size="xl" color="brand.primary" mb={4}>
          Aperçu Mobile
        </Heading>
        <Text color="brand.textMuted">
          Démonstration de la barre de navigation mobile avec le bouton "DONNER"
          mis en évidence.
        </Text>
      </Container>

      {/* iPhone Mockup Frame */}
      <Box
        w="390px"
        h="844px"
        bg="brand.card"
        borderRadius="3rem"
        border="12px solid #0F172A"
        position="relative"
        overflow="hidden"
        boxShadow="2xl">
        
        {/* Notch */}
        <Box
          position="absolute"
          top={0}
          left="50%"
          transform="translateX(-50%)"
          w="150px"
          h="30px"
          bg="#0F172A"
          borderBottomRadius="xl"
          zIndex={10} />
        

        {/* Mock Content Area */}
        <Box h="full" w="full" overflowY="auto" pb="100px" bg="white">
          <Box
            h="250px"
            bgGradient="linear(to-b, #1A3C6E, #2A5298)"
            p={6}
            pt={16}>
            
            <Heading size="lg" color="white" mb={2}>
              Bonjour, Yao
            </Heading>
            <Text color="whiteAlpha.800">Prêt pour votre leçon du jour ?</Text>
          </Box>
          <Box p={4} mt="-40px">
            <Box bg="white" p={4} borderRadius="md" boxShadow="sm" mb={4}>
              <Text fontWeight="bold" color="brand.primary" mb={2}>
                Continuer la formation
              </Text>
              <Text fontSize="sm" color="brand.textMuted" mb={3}>
                Vie de Prière - Leçon 2
              </Text>
              <Box w="full" h="2" bg="brand.muted" borderRadius="full">
                <Box
                  w="60%"
                  h="full"
                  bg="brand.secondary"
                  borderRadius="full" />
                
              </Box>
            </Box>
            <Heading size="md" color="brand.primary" mb={4} mt={6}>
              Événements à venir
            </Heading>
            <Box
              bg="white"
              p={4}
              borderRadius="md"
              boxShadow="sm"
              h="120px"
              mb={4} />
            
            <Box bg="white" p={4} borderRadius="md" boxShadow="sm" h="120px" />
          </Box>
        </Box>

        {/* The actual MobileTabBar component being showcased */}
        <Box position="absolute" bottom={0} left={0} right={0}>
          <MobileTabBar activeTab={activeTab} onTabChange={setActiveTab} />
        </Box>
      </Box>
    </Box>);

}