import { Button, HStack } from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  return (
    <HStack spacing={2}>
      <Button
        size="sm"
        variant={i18n.language === 'en' ? 'solid' : 'outline'}
        onClick={() => i18n.changeLanguage('en')}
        colorScheme="brand"
        _hover={{ bg: '#FF6B00', color: '#1A1A1A' }}
      >
        EN
      </Button>
      <Button
        size="sm"
        variant={i18n.language === 'pt' ? 'solid' : 'outline'}
        onClick={() => i18n.changeLanguage('pt')}
        colorScheme="brand"
        _hover={{ bg: '#FF6B00', color: '#1A1A1A' }}
      >
        PT
      </Button>
    </HStack>
  );
};

export default LanguageSwitcher;