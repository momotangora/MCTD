import React from 'react';
import { Box, Flex, Text, Icon, VStack } from '@chakra-ui/react';
import {
  LayoutDashboard as LayoutDashboardIcon,
  Heart as HeartIcon,
  GraduationCap as GraduationCapIcon,
  CalendarDays as CalendarDaysIcon,
  Users as UsersIcon,
  Settings as SettingsIcon } from
'lucide-react';
interface AdminSidebarProps {
  activeItem: string;
  onNavigate: (item: string) => void;
}
export function AdminSidebar({ activeItem, onNavigate }: AdminSidebarProps) {
  const menuItems = [
  {
    id: 'dashboard',
    label: 'Tableau de bord',
    icon: LayoutDashboardIcon
  },
  {
    id: 'donations',
    label: 'Dons',
    icon: HeartIcon
  },
  {
    id: 'elearning',
    label: 'Formations',
    icon: GraduationCapIcon
  },
  {
    id: 'events',
    label: 'Événements',
    icon: CalendarDaysIcon
  },
  {
    id: 'users',
    label: 'Utilisateurs',
    icon: UsersIcon
  },
  {
    id: 'settings',
    label: 'Paramètres',
    icon: SettingsIcon
  }];

  return (
    <Box
      w={{
        base: '0',
        md: '260px'
      }}
      h="100vh"
      bg="brand.primary"
      color="white"
      position="fixed"
      left={0}
      top={0}
      overflowY="auto"
      display={{
        base: 'none',
        md: 'block'
      }}
      boxShadow="xl"
      zIndex={40}>
      
      <Flex
        h={16}
        align="center"
        px={6}
        borderBottom="1px solid"
        borderColor="whiteAlpha.200"
        mb={6}>
        
        <Box
          w={8}
          h={8}
          bg="white"
          borderRadius="md"
          mr={3}
          display="flex"
          alignItems="center"
          justifyContent="center">
          
          <Text color="brand.primary" fontWeight="bold" fontFamily="heading">
            M
          </Text>
        </Box>
        <Text fontFamily="heading" fontWeight="bold" fontSize="xl">
          MCTD Admin
        </Text>
      </Flex>

      <VStack spacing={2} align="stretch" px={4}>
        {menuItems.map((item) => {
          const isActive = activeItem === item.id;
          return (
            <Flex
              key={item.id}
              align="center"
              px={4}
              py={3}
              cursor="pointer"
              borderRadius="md"
              bg={isActive ? 'whiteAlpha.100' : 'transparent'}
              color={isActive ? 'brand.secondary' : 'whiteAlpha.800'}
              borderLeft="4px solid"
              borderColor={isActive ? 'brand.secondary' : 'transparent'}
              _hover={{
                bg: 'whiteAlpha.100',
                color: isActive ? 'brand.secondary' : 'white'
              }}
              transition="all 0.2s"
              onClick={() => onNavigate(item.id)}>
              
              <Icon as={item.icon} w={5} h={5} mr={3} />
              <Text fontWeight={isActive ? 'semibold' : 'medium'}>
                {item.label}
              </Text>
            </Flex>);

        })}
      </VStack>
    </Box>);

}