import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Input,
  Button,
  FormControl,
  Alert,
  AlertIcon,
  VStack,
  Text,
} from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';
import { FaGithub, FaSearch } from 'react-icons/fa';
import { searchUser } from '../../services/github';

const SearchForm = () => {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { t } = useTranslation();
  const navigate = useNavigate();

  const sanitizeUsername = (input: string): string => {
    return input.trim().toLowerCase().replace(/\s+/g, '');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const cleanUsername = sanitizeUsername(username);
    
    if (!cleanUsername) {
      setError('Digite um nome de usuário');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await searchUser(cleanUsername);
      navigate(`/profile/${cleanUsername}`);
    } catch (err) {
      setError(t('home.userNotFound'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <form onSubmit={handleSubmit}>
        <VStack spacing={5}>
          <FormControl>
            <Input
              type="text"
              placeholder={t('home.searchPlaceholder')}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              size="lg"
              autoFocus
              bg="#2D2D2D"
              color="#FFFFFF"
              border="2px solid"
              borderColor="#3D3D3D"
              borderRadius="lg"
              py={6}
              px={4}
              fontSize="md"
              _placeholder={{ 
                color: '#808080',
                fontSize: 'md'
              }}
              _hover={{ 
                borderColor: '#FF6B00'
              }}
              _focus={{
                borderColor: '#FF6B00',
                boxShadow: '0 0 0 2px rgba(255, 107, 0, 0.2)',
                bg: '#2D2D2D',
              }}
              transition="all 0.3s"
            />
            <Text fontSize="xs" color="#808080" mt={2} textAlign="center">
              <FaGithub size={12} style={{ display: 'inline', marginRight: '4px' }} />
              Ex: facebook, github, vercel, microsoft
            </Text>
          </FormControl>
          
          <Button
            type="submit"
            bg="#FF6B00"
            color="#FFFFFF"
            size="lg"
            width="full"
            isLoading={loading}
            loadingText={t('common.searching')}
            leftIcon={<FaSearch />}
            fontSize="md"
            py={6}
            borderRadius="lg"
            _hover={{
              bg: '#FF8C00',
              transform: 'translateY(-2px)',
              boxShadow: 'lg',
            }}
            _active={{
              transform: 'translateY(0)',
            }}
            transition="all 0.3s"
          >
            {t('home.searchButton')}
          </Button>

          {error && (
            <Alert 
              status="error" 
              bg="#2D2D2D" 
              color="#FFFFFF" 
              borderRadius="lg"
              borderLeft="4px solid #FF6B00"
            >
              <AlertIcon color="#FF6B00" />
              {error}
            </Alert>
          )}
        </VStack>
      </form>
    </Box>
  );
};

export default SearchForm;