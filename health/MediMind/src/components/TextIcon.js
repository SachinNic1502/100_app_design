import React from 'react';
import { Text } from 'react-native';

const TextIcon = ({ name, size = 24, color, style }) => {
  return (
    <Text 
      style={[
        {
          fontSize: size,
          color: color || '#000',
          textAlign: 'center',
          lineHeight: size + 4,
          includeFontPadding: false,
        },
        style
      ]}
    >
      {name}
    </Text>
  );
};

export default TextIcon;
