import { Box, Container, Flex, Heading, Link as ChakraLink } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { FaGithub } from 'react-icons/fa';
import LanguageSwitcher from './LanguageSwitcher';

const Header = () => {
  return (
    <Box 
      bg="#1A1A1A" 
      borderBottom="3px solid" 
      borderBottomColor="#FF6B00" 
      py={4}
      position="sticky"
      top={0}
      zIndex={1000}
      boxShadow="0 2px 10px rgba(0,0,0,0.3)"
    >
      <Container maxW="container.xl">
        <Flex justify="space-between" align="center">
          <ChakraLink as={Link} to="/" _hover={{ textDecoration: 'none' }}>
            <Heading 
              size="lg" 
              bgGradient="linear(to-r, #FF6B00, #FF8C00, #FFA500)" 
              bgClip="text"
              fontWeight="bold"
              display="flex"
              alignItems="center"
              gap={2}
            >
              <FaGithub size={28} color="#FF6B00" />
              GitHub Explorer
            </Heading>
          </ChakraLink>
          <LanguageSwitcher />
        </Flex>
      </Container>
    </Box>
  );
};

export default Header;