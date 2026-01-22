import { Text, TextProps, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedTextProps extends TextProps {
  variant?: 'default' | 'secondary' | 'tertiary' | 'title' | 'subtitle' | 'caption';
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
}

export function ThemedText({
  style,
  variant = 'default',
  weight = 'regular',
  ...props
}: ThemedTextProps) {
  const theme = useTheme();
  
  const textColors = {
    default: theme.text,
    secondary: theme.textSecondary,
    tertiary: theme.textTertiary,
    title: theme.text,
    subtitle: theme.textSecondary,
    caption: theme.textTertiary,
  };
  
  const fontWeights = {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  };
  
  const fontSizes = {
    default: 16,
    secondary: 14,
    tertiary: 12,
    title: 24,
    subtitle: 18,
    caption: 12,
  };
  
  return (
    <Text
      style={[
        {
          color: textColors[variant],
          fontWeight: fontWeights[weight],
          fontSize: fontSizes[variant],
        },
        style,
      ]}
      {...props}
    />
  );
}