import { extendTheme } from '@chakra-ui/react'

export const theme = extendTheme({
  colors: {
    brand: {
      50: '#FF8C00',
      500: '#FF6B00',
      600: '#E55A00',
      700: '#CC4F00',
    },
    background: {
      primary: '#1A1A1A',
      secondary: '#2D2D2D',
      tertiary: '#3D3D3D',
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#B0B0B0',
      tertiary: '#808080',
    },
  },
  fonts: {
    heading: `'Inter', 'Segoe UI', sans-serif`,
    body: `'Inter', 'Segoe UI', sans-serif`,
  },
  styles: {
    global: {
      body: {
        bg: '#1A1A1A',
        color: '#FFFFFF',
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: 'bold',
        borderRadius: 'md',
        transition: 'all 0.3s',
        _hover: {
          transform: 'translateY(-2px)',
          shadow: 'lg',
        },
      },
      defaultProps: {
        colorScheme: 'brand',
      },
    },
    Input: {
      baseStyle: {
        field: {
          bg: '#2D2D2D',
          color: '#FFFFFF',
          border: '1px solid',
          borderColor: '#3D3D3D',
          _placeholder: {
            color: '#808080',
          },
          _hover: {
            borderColor: '#FF6B00',
          },
          _focus: {
            borderColor: '#FF6B00',
            boxShadow: '0 0 0 1px #FF6B00',
            bg: '#2D2D2D',
          },
        },
      },
    },
    Select: {
      baseStyle: {
        field: {
          bg: '#2D2D2D',
          color: '#FFFFFF',
          border: '1px solid',
          borderColor: '#3D3D3D',
          _hover: {
            borderColor: '#FF6B00',
          },
          _focus: {
            borderColor: '#FF6B00',
            boxShadow: '0 0 0 1px #FF6B00',
          },
        },
      },
    },
    Heading: {
      baseStyle: {
        color: '#FFFFFF',
      },
    },
    Text: {
      baseStyle: {
        color: '#B0B0B0',
      },
    },
    Link: {
      baseStyle: {
        color: '#FF6B00',
        _hover: {
          color: '#FF8C00',
          textDecoration: 'none',
        },
      },
    },
    Badge: {
      baseStyle: {
        bg: '#FF6B00',
        color: '#1A1A1A',
      },
    },
    Divider: {
      baseStyle: {
        borderColor: '#3D3D3D',
      },
    },
    Alert: {
      baseStyle: {
        bg: '#2D2D2D',
        color: '#FFFFFF',
      },
    },
  },
})