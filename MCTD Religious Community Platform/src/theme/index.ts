import { extendTheme } from '@chakra-ui/react';

export const mctdTheme = extendTheme({
  colors: {
    brand: {
      primary: '#1A3C6E',
      secondary: '#C8941A',
      background: '#FFFFFF',
      card: '#F8FAFC',
      muted: '#F1F5F9',
      destructive: '#EF4444',
      border: '#E2E8F0',
      text: '#0F172A',
      textMuted: '#64748B'
    }
  },
  fonts: {
    heading: '"Playfair Display", serif',
    body: '"Inter", sans-serif'
  },
  radii: {
    none: '0',
    sm: '0.375rem',
    base: '0.5rem',
    md: '0.75rem', // Global standard
    lg: '1rem',
    xl: '1.5rem',
    full: '9999px'
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: 'semibold',
        borderRadius: 'md'
      },
      variants: {
        primary: {
          bg: 'brand.primary',
          color: 'white',
          _hover: {
            bg: '#15305B',
            transform: 'translateY(-1px)',
            shadow: 'md'
          },
          _active: { bg: '#0F2445', transform: 'translateY(0)' },
          transition: 'all 0.2s'
        },
        secondary: {
          bg: 'brand.secondary',
          color: 'white',
          _hover: {
            bg: '#B38417',
            transform: 'translateY(-1px)',
            shadow: 'md'
          },
          _active: { bg: '#916B13', transform: 'translateY(0)' },
          transition: 'all 0.2s'
        },
        ghost: {
          bg: 'transparent',
          color: 'brand.primary',
          _hover: { bg: 'brand.muted' }
        },
        destructive: {
          bg: 'brand.destructive',
          color: 'white',
          _hover: { bg: '#DC2626' }
        }
      }
    },
    Badge: {
      baseStyle: {
        borderRadius: 'full',
        px: 3,
        py: 1,
        textTransform: 'none',
        fontWeight: 'medium'
      },
      variants: {
        category: { bg: '#E0E7FF', color: 'brand.primary' },
        status: { bg: '#FEF3C7', color: '#92400E' },
        level: { bg: 'brand.muted', color: 'brand.textMuted' },
        success: { bg: '#DCFCE7', color: '#166534' },
        error: { bg: '#FEE2E2', color: '#991B1B' },
        pending: { bg: '#FEF9C3', color: '#854D0E' }
      }
    },
    Card: {
      baseStyle: {
        container: {
          borderRadius: 'md',
          bg: 'brand.card',
          boxShadow: 'sm',
          overflow: 'hidden'
        }
      }
    }
  }
});