import React, { useState } from 'react';
import { ChakraProvider, Box, Flex } from '@chakra-ui/react';
import { mctdTheme } from './theme';
// Layouts & Nav
import { Navbar } from './components/navigation/Navbar';
// Pages
import { HomePage } from './pages/HomePage';
import { ELearningListPage } from './pages/ELearningListPage';
import { CoursePlayerPage } from './pages/CoursePlayerPage';
import { EventsPage } from './pages/EventsPage';
import { DonationPage } from './pages/DonationPage';
import { MobileShowcasePage } from './pages/MobileShowcasePage';
import { AdminDashboard } from './pages/AdminDashboard';
export function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'elearning':
        return <ELearningListPage onNavigate={setCurrentPage} />;
      case 'coursePlayer':
        return <CoursePlayerPage />;
      case 'events':
        return <EventsPage />;
      case 'donation':
        return <DonationPage />;
      case 'mobile':
        return <MobileShowcasePage />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };
  // Admin dashboard has its own layout
  if (currentPage === 'admin') {
    return (
      <ChakraProvider theme={mctdTheme}>
        <AdminDashboard />
        {/* Dev navigation helper */}
        <Box position="fixed" bottom={4} right={4} zIndex={1000}>
          <select
            value={currentPage}
            onChange={(e) => setCurrentPage(e.target.value)}
            className="bg-white border border-gray-300 rounded px-3 py-2 shadow-lg text-sm">
            
            <option value="home">Home</option>
            <option value="elearning">E-Learning</option>
            <option value="coursePlayer">Course Player</option>
            <option value="events">Events</option>
            <option value="donation">Donation</option>
            <option value="mobile">Mobile Showcase</option>
            <option value="admin">Admin Dashboard</option>
          </select>
        </Box>
      </ChakraProvider>);

  }
  return (
    <ChakraProvider theme={mctdTheme}>
      <Flex direction="column" minH="100vh" bg="white">
        <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
        <Box flex="1">{renderPage()}</Box>

        {/* Dev navigation helper */}
        <Box position="fixed" bottom={4} right={4} zIndex={1000}>
          <select
            value={currentPage}
            onChange={(e) => setCurrentPage(e.target.value)}
            className="bg-white border border-gray-300 rounded px-3 py-2 shadow-lg text-sm">
            
            <option value="home">Home</option>
            <option value="elearning">E-Learning</option>
            <option value="coursePlayer">Course Player</option>
            <option value="events">Events</option>
            <option value="donation">Donation</option>
            <option value="mobile">Mobile Showcase</option>
            <option value="admin">Admin Dashboard</option>
          </select>
        </Box>
      </Flex>
    </ChakraProvider>);

}