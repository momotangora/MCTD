import React, { useState } from 'react';
import {
  Box,
  Container,
  Flex,
  Heading,
  Text,
  SimpleGrid,
  Input,
  Textarea,
  Icon,
  VStack,
  FormControl,
  FormLabel } from
'@chakra-ui/react';
import { Heart, Building2, Globe, Users, ShieldCheck } from 'lucide-react';
import { MCTDButton } from '../components/ui/MCTDButton';
export function DonationPage() {
  const [amount, setAmount] = useState<string>('');
  const [cause, setCause] = useState<string>('general');
  const [method, setMethod] = useState<string>('wave');
  const causes = [
  {
    id: 'general',
    label: 'Général',
    icon: Heart
  },
  {
    id: 'construction',
    label: 'Construction',
    icon: Building2
  },
  {
    id: 'missions',
    label: 'Missions',
    icon: Globe
  },
  {
    id: 'social',
    label: 'Social',
    icon: Users
  }];

  const amounts = ['1 000', '2 000', '5 000', '10 000', '25 000'];
  const methods = [
  {
    id: 'wave',
    label: 'Wave CI',
    color: '#14B8A6'
  },
  {
    id: 'orange',
    label: 'Orange Money',
    color: '#F97316'
  },
  {
    id: 'mtn',
    label: 'MTN Money',
    color: '#EAB308'
  },
  {
    id: 'card',
    label: 'Carte Bancaire',
    color: '#3B82F6'
  }];

  return (
    <Box w="full" bg="white" minH="100vh" py={10}>
      <Container maxW="container.md">
        <Box textAlign="center" mb={10}>
          <Heading as="h1" size="xl" color="brand.primary" mb={4}>
            Faire un don
          </Heading>
          <Text color="brand.textMuted" fontSize="lg">
            "Dieu aime celui qui donne avec joie." - 2 Corinthiens 9:7
          </Text>
        </Box>

        <VStack spacing={8} align="stretch">
          {/* Cause Selection */}
          <Box bg="brand.card" p={6} borderRadius="md" boxShadow="sm">
            <Heading as="h3" size="md" color="brand.primary" mb={4}>
              1. À quelle cause souhaitez-vous donner ?
            </Heading>
            <SimpleGrid
              columns={{
                base: 2,
                md: 4
              }}
              spacing={4}>
              
              {causes.map((c) =>
              <Flex
                key={c.id}
                direction="column"
                align="center"
                p={4}
                borderRadius="md"
                border="2px solid"
                borderColor={
                cause === c.id ? 'brand.secondary' : 'brand.border'
                }
                bg={cause === c.id ? 'orange.50' : 'white'}
                cursor="pointer"
                onClick={() => setCause(c.id)}
                transition="all 0.2s">
                
                  <Icon
                  as={c.icon}
                  w={6}
                  h={6}
                  color={
                  cause === c.id ? 'brand.secondary' : 'brand.textMuted'
                  }
                  mb={2} />
                
                  <Text
                  fontWeight="medium"
                  fontSize="sm"
                  color={cause === c.id ? 'brand.primary' : 'brand.text'}>
                  
                    {c.label}
                  </Text>
                </Flex>
              )}
            </SimpleGrid>
          </Box>

          {/* Amount Selection */}
          <Box bg="brand.card" p={6} borderRadius="md" boxShadow="sm">
            <Heading as="h3" size="md" color="brand.primary" mb={4}>
              2. Choisissez le montant
            </Heading>
            <SimpleGrid
              columns={{
                base: 2,
                md: 3
              }}
              spacing={4}
              mb={4}>
              
              {amounts.map((amt) =>
              <MCTDButton
                key={amt}
                variant={amount === amt ? 'secondary' : 'ghost'}
                border="1px solid"
                borderColor={
                amount === amt ? 'brand.secondary' : 'brand.border'
                }
                onClick={() => setAmount(amt)}>
                
                  {amt} FCFA
                </MCTDButton>
              )}
            </SimpleGrid>
            <Input
              placeholder="Autre montant (FCFA)"
              bg="white"
              value={!amounts.includes(amount) ? amount : ''}
              onChange={(e) => setAmount(e.target.value)} />
            
          </Box>

          {/* Payment Method */}
          <Box bg="brand.card" p={6} borderRadius="md" boxShadow="sm">
            <Heading as="h3" size="md" color="brand.primary" mb={4}>
              3. Méthode de paiement
            </Heading>
            <SimpleGrid
              columns={{
                base: 2,
                md: 4
              }}
              spacing={4}>
              
              {methods.map((m) =>
              <Flex
                key={m.id}
                direction="column"
                align="center"
                justify="center"
                p={4}
                borderRadius="md"
                border="2px solid"
                borderColor={
                method === m.id ? 'brand.primary' : 'brand.border'
                }
                bg="white"
                cursor="pointer"
                onClick={() => setMethod(m.id)}>
                
                  <Box w={8} h={8} bg={m.color} borderRadius="sm" mb={2} />
                  <Text fontSize="xs" fontWeight="bold" textAlign="center">
                    {m.label}
                  </Text>
                </Flex>
              )}
            </SimpleGrid>
          </Box>

          {/* Donor Info */}
          <Box bg="brand.card" p={6} borderRadius="md" boxShadow="sm">
            <Heading as="h3" size="md" color="brand.primary" mb={4}>
              4. Vos informations
            </Heading>
            <SimpleGrid
              columns={{
                base: 1,
                md: 2
              }}
              spacing={4}
              mb={4}>
              
              <FormControl isRequired>
                <FormLabel fontSize="sm">Nom</FormLabel>
                <Input bg="white" placeholder="Ex: Kouamé" />
              </FormControl>
              <FormControl isRequired>
                <FormLabel fontSize="sm">Prénom</FormLabel>
                <Input bg="white" placeholder="Ex: Yao" />
              </FormControl>
            </SimpleGrid>
            <SimpleGrid
              columns={{
                base: 1,
                md: 2
              }}
              spacing={4}
              mb={4}>
              
              <FormControl isRequired>
                <FormLabel fontSize="sm">Téléphone</FormLabel>
                <Input bg="white" placeholder="+225 01 02 03 04 05" />
              </FormControl>
              <FormControl>
                <FormLabel fontSize="sm">Email (Optionnel)</FormLabel>
                <Input
                  bg="white"
                  type="email"
                  placeholder="Ex: yao@email.com" />
                
              </FormControl>
            </SimpleGrid>
            <FormControl>
              <FormLabel fontSize="sm">
                Message / Intention de prière (Optionnel)
              </FormLabel>
              <Textarea
                bg="white"
                placeholder="Laissez un message..."
                rows={3} />
              
            </FormControl>
          </Box>

          {/* Submit */}
          <Box textAlign="center">
            <MCTDButton
              size="lg"
              variant="secondary"
              w="full"
              h={14}
              fontSize="lg"
              mb={4}>
              
              Faire un don {amount ? `de ${amount} FCFA` : ''}
            </MCTDButton>
            <Flex
              align="center"
              justify="center"
              color="green.600"
              fontSize="sm">
              
              <Icon as={ShieldCheck} w={4} h={4} mr={2} />
              <Text>Transaction sécurisée via CinetPay</Text>
            </Flex>
          </Box>
        </VStack>
      </Container>
    </Box>);

}