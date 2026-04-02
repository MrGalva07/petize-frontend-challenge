import { Box, Heading, Text, HStack, Link, Badge, Icon } from '@chakra-ui/react';
import { FaStar, FaCodeBranch, FaExternalLinkAlt } from 'react-icons/fa';
import { formatDate, formatNumber } from '../../utils/helpers';
import type { Repo } from '../../models/repo.model';

interface RepoCardProps {
  repo: Repo;
}

const RepoCard = ({ repo }: RepoCardProps) => {
  return (
    <Box
      bg="#2D2D2D"
      borderWidth="1px"
      borderColor="#3D3D3D"
      borderRadius="lg"
      p={5}
      transition="all 0.3s"
      _hover={{
        transform: 'translateY(-4px)',
        shadow: 'xl',
        borderColor: '#FF6B00',
      }}
    >
      <Link href={repo.html_url} isExternal _hover={{ textDecoration: 'none' }}>
        <HStack justify="space-between" mb={3}>
          <Heading size="md" color="#FF6B00">
            {repo.name}
          </Heading>
          <Icon as={FaExternalLinkAlt} boxSize={3} color="#808080" />
        </HStack>
      </Link>
      
      {repo.description && (
        <Text color="#B0B0B0" fontSize="sm" mb={4} noOfLines={2}>
          {repo.description}
        </Text>
      )}
      
      <HStack spacing={4} mt={3} wrap="wrap">
        {repo.language && (
          <Badge bg="#FF6B00" color="#1A1A1A" px={2} py={1} borderRadius="md">
            {repo.language}
          </Badge>
        )}
        
        <HStack spacing={1}>
          <Icon as={FaStar} boxSize={3} color="#FFD700" />
          <Text fontSize="sm" color="#B0B0B0">
            {formatNumber(repo.stargazers_count)}
          </Text>
        </HStack>
        
        <HStack spacing={1}>
          <Icon as={FaCodeBranch} boxSize={3} color="#808080" />
          <Text fontSize="sm" color="#B0B0B0">
            {formatNumber(repo.forks_count)}
          </Text>
        </HStack>
        
        <Text fontSize="xs" color="#808080">
          📅 {formatDate(repo.updated_at)}
        </Text>
      </HStack>
    </Box>
  );
};

export default RepoCard;