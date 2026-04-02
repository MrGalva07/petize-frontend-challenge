import { Select, HStack, Text } from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';

interface SortSelectProps {
  value: string;
  onChange: (value: string) => void;
}

const SortSelect = ({ value, onChange }: SortSelectProps) => {
  const { t } = useTranslation();

  return (
    <HStack spacing={3}>
      <Text fontWeight="medium" color="#B0B0B0">
        {t('profile.sortBy')}
      </Text>
      <Select
        value={value}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onChange(e.target.value)}
        width="200px"
        size="md"
        bg="#2D2D2D"
        color="#FFFFFF"
        borderColor="#3D3D3D"
        _hover={{ borderColor: '#FF6B00' }}
        _focus={{ borderColor: '#FF6B00', boxShadow: '0 0 0 1px #FF6B00' }}
      >
        <option value="created" style={{ background: '#2D2D2D' }}>
          {t('profile.sortOptions.created')}
        </option>
        <option value="updated" style={{ background: '#2D2D2D' }}>
          {t('profile.sortOptions.updated')}
        </option>
        <option value="pushed" style={{ background: '#2D2D2D' }}>
          {t('profile.sortOptions.pushed')}
        </option>
        <option value="full_name" style={{ background: '#2D2D2D' }}>
          {t('profile.sortOptions.full_name')}
        </option>
      </Select>
    </HStack>
  );
};

export default SortSelect;