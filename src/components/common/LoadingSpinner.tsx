import { Spinner, Center, VStack, Text } from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';

interface LoadingSpinnerProps {
  message?: string;
}

const LoadingSpinner = ({ message }: LoadingSpinnerProps) => {
  const { t } = useTranslation();
  
  return (
    <Center py={10}>
      <VStack spacing={4}>
        <Spinner size="xl" color="brand.500" thickness="4px" />
        <Text color="gray.500">{message || t('common.loading')}</Text>
      </VStack>
    </Center>
  );
};

export default LoadingSpinner;