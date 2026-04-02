import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Heading,
  Text,
  Image,
  Button,
  HStack,
  VStack,
  Divider,
  Alert,
  AlertIcon,
  Skeleton,
  SkeletonCircle,
  SkeletonText,
} from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';
import { FaGithub, FaTwitter, FaUsers, FaCode } from 'react-icons/fa';
import { searchUser, fetchUserRepos } from '../services/github';
import type { User } from '../models/user.model';
import type { Repo } from '../models/repo.model';
import RepoList from '../components/profile/RepoList';
import SortSelect from '../components/profile/SortSelect';

const Profile = () => {
  const { username } = useParams<{ username: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  const [user, setUser] = useState<User | null>(null);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingRepos, setLoadingRepos] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [sort, setSort] = useState('created');

  useEffect(() => {
    const fetchUser = async () => {
      if (!username) return;
      
      setLoading(true);
      setError('');
      
      try {
        const userData = await searchUser(username);
        setUser(userData);
      } catch (err) {
        setError(t('home.userNotFound'));
        setTimeout(() => navigate('/'), 2000);
      } finally {
        setLoading(false);
      }
    };
    
    fetchUser();
  }, [username, navigate, t]);

  const loadRepos = useCallback(async () => {
    if (!username || loadingRepos || !hasMore) return;
    
    setLoadingRepos(true);
    
    try {
      const newRepos = await fetchUserRepos(username, page, sort);
      
      if (newRepos.length === 0) {
        setHasMore(false);
      } else {
        setRepos(prev => [...prev, ...newRepos]);
        setPage(prev => prev + 1);
      }
    } catch (err) {
      console.error('Error loading repos:', err);
    } finally {
      setLoadingRepos(false);
    }
  }, [username, page, sort, loadingRepos, hasMore]);

  const handleSortChange = (newSort: string) => {
    setSort(newSort);
    setRepos([]);
    setPage(1);
    setHasMore(true);
  };

  useEffect(() => {
    if (user && !loading) {
      loadRepos();
    }
  }, [user, loadRepos]);

  if (loading) {
    return (
      <Container maxW="container.xl" py={8}>
        <Box>
          <HStack spacing={6} align="start" mb={8}>
            <SkeletonCircle size="150px" />
            <VStack align="start" spacing={3} flex={1}>
              <Skeleton height="40px" width="250px" />
              <Skeleton height="20px" width="150px" />
              <SkeletonText noOfLines={3} spacing="3" width="100%" />
            </VStack>
          </HStack>
        </Box>
      </Container>
    );
  }

  if (error || !user) {
    return (
      <Container maxW="container.md" py={20}>
        <Alert status="error" borderRadius="md">
          <AlertIcon />
          {error || t('home.userNotFound')}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxW="container.xl" py={8}>
      <Box bg="#2D2D2D" borderRadius="lg" boxShadow="sm" p={6} mb={8}>
        <HStack spacing={6} align="start" flexWrap="wrap">
          <Image
            src={user.avatar_url}
            alt={user.login}
            borderRadius="full"
            boxSize="150px"
            objectFit="cover"
            border="4px solid"
            borderColor="#FF6B00"
          />
          
          <VStack align="start" spacing={3} flex={1} minW="200px">
            <Heading as="h1" size="xl" color="#FFFFFF">
              {user.name || user.login}
            </Heading>
            
            <Text color="#B0B0B0" fontSize="lg">
              @{user.login}
            </Text>
            
            {user.bio && (
              <Text color="#FFFFFF">{user.bio}</Text>
            )}
            
            <HStack spacing={4} wrap="wrap">
              <HStack spacing={1}>
                <Box as="span" color="#FF6B00">
                  <FaUsers size={14} />
                </Box>
                <Text fontSize="sm" color="#B0B0B0">
                  <strong style={{ color: '#FFFFFF' }}>{user.followers}</strong> {t('profile.followers')}
                </Text>
              </HStack>
              
              <Text fontSize="sm" color="#808080">·</Text>
              
              <HStack spacing={1}>
                <Text fontSize="sm" color="#B0B0B0">
                  <strong style={{ color: '#FFFFFF' }}>{user.following}</strong> {t('profile.following')}
                </Text>
              </HStack>
              
              <Text fontSize="sm" color="#808080">·</Text>
              
              <HStack spacing={1}>
                <Box as="span" color="#FF6B00">
                  <FaCode size={14} />
                </Box>
                <Text fontSize="sm" color="#B0B0B0">
                  <strong style={{ color: '#FFFFFF' }}>{user.public_repos}</strong> {t('profile.repositories')}
                </Text>
              </HStack>
            </HStack>
            
            <HStack spacing={3} wrap="wrap">
              {user.twitter_username && (
                <Button
                  as="a"
                  href={`https://twitter.com/${user.twitter_username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="sm"
                  leftIcon={<FaTwitter size={14} />}
                  bg="transparent"
                  border="1px solid"
                  borderColor="#FF6B00"
                  color="#FF6B00"
                  _hover={{
                    bg: '#FF6B00',
                    color: '#1A1A1A',
                    transform: 'translateY(-2px)',
                  }}
                  transition="all 0.3s"
                >
                  @{user.twitter_username}
                </Button>
              )}
              
              <Button
                as="a"
                href={`https://github.com/${user.login}`}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                leftIcon={<FaGithub size={14} />}
                bg="transparent"
                border="1px solid"
                borderColor="#FF6B00"
                color="#FF6B00"
                _hover={{
                  bg: '#FF6B00',
                  color: '#1A1A1A',
                  transform: 'translateY(-2px)',
                }}
                transition="all 0.3s"
              >
                GitHub
              </Button>
            </HStack>
          </VStack>
        </HStack>
      </Box>
      
      <Box>
        <HStack justify="space-between" align="center" mb={4} wrap="wrap">
          <Heading as="h2" size="lg" color="#FFFFFF">
            {t('profile.repositories')}
          </Heading>
          
          <SortSelect value={sort} onChange={handleSortChange} />
        </HStack>
        
        <Divider borderColor="#3D3D3D" mb={6} />
        
        <RepoList
          repos={repos}
          loading={loadingRepos}
          hasMore={hasMore}
          onLoadMore={loadRepos}
        />
      </Box>
    </Container>
  );
};

export default Profile;