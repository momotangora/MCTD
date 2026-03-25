import React from 'react';
import { Box, Flex, Text, Icon } from '@chakra-ui/react';
import {
  Home as HomeIcon,
  GraduationCap as GraduationCapIcon,
  Heart as HeartIcon,
  CalendarDays as CalendarDaysIcon,
  User as UserIcon } from
'lucide-react';
interface MobileTabBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}
export function MobileTabBar({ activeTab, onTabChange }: MobileTabBarProps) {
  const tabs = [
  {
    id: 'home',
    icon: HomeIcon,
    label: 'Accueil'
  },
  {
    id: 'elearning',
    icon: GraduationCapIcon,
    label: 'Formations'
  },
  {
    id: 'donation',
    icon: HeartIcon,
    label: 'DONNER',
    isCenter: true
  },
  {
    id: 'events',
    icon: CalendarDaysIcon,
    label: 'Événements'
  },
  {
    id: 'account',
    icon: UserIcon,
    label: 'Mon Compte',
    hasBadge: true
  }];

  return (
    <Box
      position="fixed"
      bottom={0}
      left={0}
      right={0}
      h="64px"
      bg="rgba(255, 255, 255, 0.8)"
      backdropFilter="blur(12px)"
      borderTop="1px solid"
      borderColor="brand.border"
      zIndex={100}
      pb="env(safe-area-inset-bottom)">
      
      <Flex h="full" justify="space-around" align="center" px={2}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          if (tab.isCenter) {
            return (
              <Box
                key={tab.id}
                position="relative"
                top="-20px"
                onClick={() => onTabChange(tab.id)}
                cursor="pointer">
                
                <Flex
                  w="56px"
                  h="56px"
                  borderRadius="full"
                  bg="brand.secondary"
                  align="center"
                  justify="center"
                  boxShadow="0 4px 14px 0 rgba(200, 148, 26, 0.39)"
                  transition="transform 0.2s"
                  _active={{
                    transform: 'scale(0.95)'
                  }}>
                  
                  <Icon as={tab.icon} color="white" w={6} h={6} />
                </Flex>
              </Box>);

          }
          return (
            <Flex
              key={tab.id}
              direction="column"
              align="center"
              justify="center"
              w="60px"
              h="full"
              cursor="pointer"
              onClick={() => onTabChange(tab.id)}
              position="relative">
              
              <Box position="relative">
                <Icon
                  as={tab.icon}
                  w={6}
                  h={6}
                  color={isActive ? 'brand.primary' : 'gray.400'}
                  transition="color 0.2s" />
                
                {tab.hasBadge &&
                <Box
                  position="absolute"
                  top="-2px"
                  right="-2px"
                  w="10px"
                  h="10px"
                  bg="brand.destructive"
                  borderRadius="full"
                  border="2px solid white" />

                }
              </Box>

              <Text
                fontSize="10px"
                fontWeight={isActive ? 'bold' : 'medium'}
                color={isActive ? 'brand.primary' : 'transparent'}
                mt={1}
                transition="color 0.2s">
                
                {tab.label}
              </Text>

              {isActive &&
              <Box
                position="absolute"
                bottom="4px"
                w="4px"
                h="4px"
                borderRadius="full"
                bg="brand.secondary" />

              }
            </Flex>);

        })}
      </Flex>
    </Box>);

}