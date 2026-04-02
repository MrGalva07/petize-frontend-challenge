import { Box, VStack, Heading, Text, Button, HStack, Icon } from '@chakra-ui/react';
import { FaGithub, FaStar, FaCodeBranch, FaUsers } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const FeaturedCard = () => {
  const navigate = useNavigate();
  const featuredUser = {
    username: 'facebook',
    name: 'Facebook',
    description: 'O repositório do Facebook no GitHub contém projetos open-source incríveis',
    stats: {
      repos: 150,
      followers: 5000,
      stars: 10000
    }
  };

  return (
    <Box
      bg="linear-gradient(135deg, #2D2D2D 0%, #1A1A1A 100%)"
      borderRadius="xl"
      p={6}
      borderWidth="1px"
      borderColor="#FF6B00"
      boxShadow="0 4px 20px rgba(255, 107, 0, 0.1)"
      transition="all 0.3s"
      _hover={{
        transform: 'translateY(-4px)',
        boxShadow: '0 8px 30px rgba(255, 107, 0, 0.2)',
      }}
    >
      <VStack spacing={4} align="stretch">
        <HStack spacing={3}>
          <Icon as={FaGithub} boxSize={8} color="#FF6B00" />
          <Box>
            <Heading size="md" color="#FFFFFF">
              Destaque: {featuredUser.name}
            </Heading>
            <Text fontSize="sm" color="#808080">
              @{featuredUser.username}
            </Text>
          </Box>
        </HStack>

        <Text fontSize="sm" color="#B0B0B0">
          {featuredUser.description}
        </Text>

        <HStack spacing={4} justify="space-around" py={2}>
          <VStack spacing={0}>
            <HStack spacing={1}>
              <Icon as={FaCodeBranch} boxSize={3} color="#FF6B00" />
              <Text fontSize="sm" color="#FFFFFF" fontWeight="bold">
                {featuredUser.stats.repos}
              </Text>
            </HStack>
            <Text fontSize="xs" color="#808080">Repositórios</Text>
          </VStack>
          
          <VStack spacing={0}>
            <HStack spacing={1}>
              <Icon as={FaUsers} boxSize={3} color="#FF6B00" />
              <Text fontSize="sm" color="#FFFFFF" fontWeight="bold">
                {featuredUser.stats.followers}
              </Text>
            </HStack>
            <Text fontSize="xs" color="#808080">Seguidores</Text>
          </VStack>
          
          <VStack spacing={0}>
            <HStack spacing={1}>
              <Icon as={FaStar} boxSize={3} color="#FF6B00" />
              <Text fontSize="sm" color="#FFFFFF" fontWeight="bold">
                {featuredUser.stats.stars}
              </Text>
            </HStack>
            <Text fontSize="xs" color="#808080">Estrelas</Text>
          </VStack>
        </HStack>

        <Button
          size="sm"
          bg="#FF6B00"
          color="#1A1A1A"
          _hover={{ bg: '#FF8C00' }}
          onClick={() => navigate(`/profile/${featuredUser.username}`)}
          leftIcon={<FaGithub />}
        >
          Explorar {featuredUser.name}
        </Button>
      </VStack>
    </Box>
  );
};

export default FeaturedCard;