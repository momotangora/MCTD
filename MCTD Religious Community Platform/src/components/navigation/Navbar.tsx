import React from 'react';
import {
  Box,
  Flex,
  HStack,
  Text,
  IconButton,
  Container } from
'@chakra-ui/react';
import { Menu as MenuIcon } from 'lucide-react';
import { MCTDButton } from '../ui/MCTDButton';
interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}
export function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const navItems = [
  {
    label: 'Accueil',
    id: 'home'
  },
  {
    label: 'Formations',
    id: 'elearning'
  },
  {
    label: 'Événements',
    id: 'events'
  },
  {
    label: 'À propos',
    id: 'home'
  } // Scrolls to about on home in a real app
  ];
  return (
    <Box
      as="nav"
      position="sticky"
      top={0}
      zIndex={50}
      bg="white"
      borderBottom="1px solid"
      borderColor="brand.border"
      boxShadow="sm">
      
      <Container maxW="container.xl">
        <Flex h={16} alignItems="center" justify="space-between">
          {/* Logo */}
          <Flex
            align="center"
            cursor="pointer"
            onClick={() => onNavigate('home')}>
            
            <Box
              w={8}
              h={8}
              bg="brand.primary"
              borderRadius="md"
              mr={3}
              display="flex"
              alignItems="center"
              justifyContent="center">
              
              <Text color="white" fontWeight="bold" fontFamily="heading">
                M
              </Text>
            </Box>
            <Text
              fontFamily="heading"
              fontWeight="bold"
              fontSize="xl"
              color="brand.primary"
              display={{
                base: 'none',
                sm: 'block'
              }}>
              
              MCTD
            </Text>
          </Flex>

          {/* Desktop Nav */}
          <HStack
            spacing={8}
            display={{
              base: 'none',
              md: 'flex'
            }}>
            
            {navItems.map((item) =>
            <Text
              key={item.label}
              cursor="pointer"
              fontWeight="medium"
              color={
              currentPage === item.id ? 'brand.primary' : 'brand.textMuted'
              }
              _hover={{
                color: 'brand.primary'
              }}
              onClick={() => onNavigate(item.id)}
              transition="color 0.2s">
              
                {item.label}
              </Text>
            )}
          </HStack>

          {/* CTA & Mobile Menu */}
          <Flex align="center">
            <MCTDButton
              variant="secondary"
              display={{
                base: 'none',
                sm: 'flex'
              }}
              onClick={() => onNavigate('donation')}>
              
              Donner
            </MCTDButton>
            <IconButton
              display={{
                base: 'flex',
                md: 'none'
              }}
              aria-label="Menu"
              icon={<MenuIcon />}
              variant="ghost"
              ml={2} />
            
          </Flex>
        </Flex>
      </Container>
    </Box>);

}