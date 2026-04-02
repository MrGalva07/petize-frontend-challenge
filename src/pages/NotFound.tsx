import { Container, VStack, Heading, Text, Button } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const NotFound = () => {
  const { t } = useTranslation();

  return (
    <Container maxW="container.md" py={20}>
      <VStack spacing={6} textAlign="center">
        <Heading size="4xl" color="brand.500">
          404
        </Heading>
        <Heading size="lg">{t('notFound.title')}</Heading>
        <Text color="gray.600">{t('notFound.message')}</Text>
        <Button as={Link} to="/" colorScheme="brand" size="lg">
          {t('notFound.button')}
        </Button>
      </VStack>
    </Container>
  );
};

export default NotFound;