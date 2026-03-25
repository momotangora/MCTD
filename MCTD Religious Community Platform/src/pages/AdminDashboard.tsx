import React from 'react';
import {
  Box,
  Flex,
  Heading,
  SimpleGrid,
  Text,
  Avatar,
  Icon,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td } from
'@chakra-ui/react';
import {
  Bell as BellIcon,
  Heart,
  Users,
  GraduationCap,
  CalendarDays } from
'lucide-react';
import { AdminSidebar } from '../components/navigation/AdminSidebar';
import { StatCard } from '../components/ui/StatCard';
import { MCTDBadge } from '../components/ui/MCTDBadge';
function SimpleBarChart() {
  const data = [
  {
    name: 'Oct',
    value: 1200000,
    pct: 37
  },
  {
    name: 'Nov',
    value: 1500000,
    pct: 47
  },
  {
    name: 'Déc',
    value: 3200000,
    pct: 100
  },
  {
    name: 'Jan',
    value: 1800000,
    pct: 56
  },
  {
    name: 'Fév',
    value: 2100000,
    pct: 66
  },
  {
    name: 'Mar',
    value: 2450000,
    pct: 77
  }];

  return (
    <Flex align="flex-end" justify="space-between" h="220px" gap={3}>
      {data.map((d) =>
      <Flex key={d.name} direction="column" align="center" flex="1">
          <Text fontSize="xs" color="#64748B" mb={1}>
            {(d.value / 1000000).toFixed(1)}M
          </Text>
          <Box
          w="full"
          maxW="48px"
          h={`${d.pct * 1.8}px`}
          bg="#C8941A"
          borderRadius="4px 4px 0 0"
          transition="height 0.3s ease"
          _hover={{
            bg: '#E0AD3A'
          }} />
        
          <Text fontSize="xs" color="#64748B" mt={2}>
            {d.name}
          </Text>
        </Flex>
      )}
    </Flex>);

}
function SimpleDonutChart() {
  const data = [
  {
    name: 'Wave',
    value: 45,
    color: '#14B8A6'
  },
  {
    name: 'Orange',
    value: 30,
    color: '#F97316'
  },
  {
    name: 'MTN',
    value: 15,
    color: '#EAB308'
  },
  {
    name: 'Carte',
    value: 10,
    color: '#3B82F6'
  }];

  const total = data.reduce((s, d) => s + d.value, 0);
  let cumulative = 0;
  const segments = data.map((d) => {
    const start = cumulative / total * 360;
    cumulative += d.value;
    const end = cumulative / total * 360;
    return {
      ...d,
      start,
      end
    };
  });
  const conicGradient = segments.
  map((s) => `${s.color} ${s.start}deg ${s.end}deg`).
  join(', ');
  return (
    <Box>
      <Flex justify="center" mb={6}>
        <Box
          w="160px"
          h="160px"
          borderRadius="full"
          background={`conic-gradient(${conicGradient})`}
          position="relative">
          
          <Box
            position="absolute"
            top="30px"
            left="30px"
            w="100px"
            h="100px"
            borderRadius="full"
            bg="#F8FAFC" />
          
        </Box>
      </Flex>
      <SimpleGrid columns={2} spacing={2}>
        {data.map((item) =>
        <Flex key={item.name} align="center" fontSize="sm">
            <Box
            w={3}
            h={3}
            borderRadius="full"
            bg={item.color}
            mr={2}
            flexShrink={0} />
          
            <Text>
              {item.name} ({item.value}%)
            </Text>
          </Flex>
        )}
      </SimpleGrid>
    </Box>);

}
export function AdminDashboard() {
  const transactions = [
  {
    id: 1,
    name: 'Kouamé Yao',
    amount: '25 000 FCFA',
    method: 'Wave CI',
    status: 'SUCCESS',
    date: "Aujourd'hui, 14:30"
  },
  {
    id: 2,
    name: 'Touré Aminata',
    amount: '10 000 FCFA',
    method: 'Orange Money',
    status: 'SUCCESS',
    date: "Aujourd'hui, 11:15"
  },
  {
    id: 3,
    name: 'Koné Ibrahim',
    amount: '50 000 FCFA',
    method: 'Carte Bancaire',
    status: 'PENDING',
    date: 'Hier, 16:45'
  },
  {
    id: 4,
    name: 'Diallo Mariam',
    amount: '5 000 FCFA',
    method: 'MTN Money',
    status: 'SUCCESS',
    date: 'Hier, 09:20'
  },
  {
    id: 5,
    name: 'Aka Jean-Pierre',
    amount: '100 000 FCFA',
    method: 'Wave CI',
    status: 'FAILED',
    date: '12 Mars 2026'
  }];

  return (
    <Flex h="100vh" bg="white" overflow="hidden">
      <AdminSidebar activeItem="dashboard" onNavigate={() => {}} />
      <Box
        flex="1"
        ml={{
          base: 0,
          md: '260px'
        }}
        overflowY="auto"
        p={{
          base: 4,
          md: 8
        }}>
        
        {/* Topbar */}
        <Flex justify="space-between" align="center" mb={8}>
          <Heading as="h1" size="lg" color="#1A3C6E">
            Tableau de bord
          </Heading>
          <Flex align="center">
            <Box position="relative" mr={6} cursor="pointer">
              <Icon as={BellIcon} w={6} h={6} color="#64748B" />
              <Box
                position="absolute"
                top={0}
                right={0}
                w={2.5}
                h={2.5}
                bg="#EF4444"
                borderRadius="full"
                border="2px solid white" />
              
            </Box>
            <Flex align="center">
              <Text
                fontWeight="medium"
                mr={3}
                display={{
                  base: 'none',
                  sm: 'block'
                }}>
                
                Père Augustin
              </Text>
              <Avatar
                size="sm"
                name="Père Augustin"
                bg="#C8941A"
                color="white" />
              
            </Flex>
          </Flex>
        </Flex>

        {/* KPIs */}
        <SimpleGrid
          columns={{
            base: 1,
            md: 2,
            lg: 4
          }}
          spacing={6}
          mb={8}>
          
          <StatCard
            label="Total Dons (Mois)"
            value="2 450 000 F"
            icon={Heart}
            trend={12} />
          
          <StatCard
            label="Inscrits ce mois"
            value="147"
            icon={Users}
            trend={8} />
          
          <StatCard
            label="Modules actifs"
            value="12"
            icon={GraduationCap}
            trend={2} />
          
          <StatCard label="Événements à venir" value="5" icon={CalendarDays} />
        </SimpleGrid>

        {/* Charts */}
        <SimpleGrid
          columns={{
            base: 1,
            lg: 3
          }}
          spacing={6}
          mb={8}>
          
          <Box
            bg="#F8FAFC"
            p={6}
            borderRadius="0.75rem"
            boxShadow="sm"
            gridColumn={{
              lg: 'span 2'
            }}>
            
            <Heading as="h3" size="md" color="#1A3C6E" mb={6}>
              Évolution des dons
            </Heading>
            <SimpleBarChart />
          </Box>
          <Box bg="#F8FAFC" p={6} borderRadius="0.75rem" boxShadow="sm">
            <Heading as="h3" size="md" color="#1A3C6E" mb={6}>
              Méthodes de paiement
            </Heading>
            <SimpleDonutChart />
          </Box>
        </SimpleGrid>

        {/* Table */}
        <Box
          bg="#F8FAFC"
          p={6}
          borderRadius="0.75rem"
          boxShadow="sm"
          overflowX="auto">
          
          <Heading as="h3" size="md" color="#1A3C6E" mb={6}>
            Transactions récentes
          </Heading>
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>Donateur</Th>
                <Th>Montant</Th>
                <Th>Méthode</Th>
                <Th>Statut</Th>
                <Th>Date</Th>
              </Tr>
            </Thead>
            <Tbody>
              {transactions.map((tx) =>
              <Tr key={tx.id}>
                  <Td fontWeight="medium">{tx.name}</Td>
                  <Td>{tx.amount}</Td>
                  <Td>
                    <MCTDBadge variant="level">{tx.method}</MCTDBadge>
                  </Td>
                  <Td>
                    <MCTDBadge
                    variant={
                    tx.status === 'SUCCESS' ?
                    'success' :
                    tx.status === 'PENDING' ?
                    'pending' :
                    'error'
                    }>
                    
                      {tx.status}
                    </MCTDBadge>
                  </Td>
                  <Td color="#64748B" fontSize="sm">
                    {tx.date}
                  </Td>
                </Tr>
              )}
            </Tbody>
          </Table>
        </Box>
      </Box>
    </Flex>);

}