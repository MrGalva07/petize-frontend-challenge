import { VStack, Box, Text, SimpleGrid } from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import type { Repo } from '../../models/repo.model';
import RepoCard from './RepoCard';
import LoadingSpinner from '../common/LoadingSpinner';

interface RepoListProps {
  repos: Repo[];
  loading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
}

const RepoList = ({ repos, loading, hasMore, onLoadMore }: RepoListProps) => {
  const { t } = useTranslation();
  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView && !loading && hasMore) {
      onLoadMore();
    }
  }, [inView, loading, hasMore, onLoadMore]);

  if (repos.length === 0 && !loading) {
    return (
      <Box textAlign="center" py={10}>
        <Text color="gray.500">{t('profile.noRepos')}</Text>
      </Box>
    );
  }

  return (
    <VStack spacing={6} align="stretch">
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
        {repos.map((repo) => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </SimpleGrid>
      
      {loading && <LoadingSpinner message={t('common.loading')} />}
      
      {hasMore && !loading && (
        <Box ref={ref} h="20px" />
      )}
    </VStack>
  );
};

export default RepoList;