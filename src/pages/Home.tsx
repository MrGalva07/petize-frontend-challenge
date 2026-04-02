import { Container, VStack, Heading, Text, Box, Wrap, WrapItem, Button } from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';
import { FaGithub, FaSearch } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import SearchForm from '../components/home/SearchForm';

const Home = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const popularUsers = ['facebook', 'github', 'vercel', 'microsoft', 'google', 'netflix'];

  return (
    <Container maxW="container.md" py={16}>
      <VStack spacing={10} align="stretch">
        <Box textAlign="center">
          <Heading 
            as="h1" 
            size="3xl" 
            bgGradient="linear(to-r, #FF6B00, #FF8C00, #FFA500, #FF6B00)" 
            bgClip="text"
            fontWeight="extrabold"
            mb={4}
            letterSpacing="tight"
          >
            <FaGithub style={{ display: 'inline', marginRight: '12px', verticalAlign: 'middle' }} />
            {t('home.title')}
          </Heading>
          <Text fontSize="xl" color="#B0B0B0" fontWeight="medium">
            <FaSearch style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} size={18} />
            {t('home.subtitle')}
          </Text>
        </Box>
        
     
        <SearchForm />

       
        <Box 
          bg="#2D2D2D" 
          borderRadius="lg" 
          p={6} 
          borderWidth="1px" 
          borderColor="#3D3D3D"
          transition="all 0.3s"
          _hover={{
            borderColor: '#FF6B00',
            transform: 'translateY(-2px)',
          }}
        >
          <Text fontSize="sm" color="#808080" mb={4} textAlign="center">
            💡 Usuários populares para testar:
          </Text>
          <Wrap justify="center" spacing={3}>
            {popularUsers.map((user) => (
              <WrapItem key={user}>
                <Button
                  size="sm"
                  variant="outline"
                  borderColor="#FF6B00"
                  color="#FF6B00"
                  bg="transparent"
                  _hover={{ 
                    bg: '#FF6B00', 
                    color: '#1A1A1A',
                    transform: 'translateY(-2px)',
                    transition: 'all 0.2s'
                  }}
                  onClick={() => navigate(`/profile/${user}`)}
                  leftIcon={<FaGithub size={12} />}
                >
                  {user}
                </Button>
              </WrapItem>
            ))}
          </Wrap>
        </Box>

       
        <Box textAlign="center">
          <Text fontSize="xs" color="#808080">
            🔍 Digite qualquer username do GitHub para começar a explorar
          </Text>
        </Box>
      </VStack>
    </Container>
  );
};

export default Home;