// Patient profile images using Unsplash
export const getPatientImage = (name: string): string => {
  // Generate consistent image for each patient based on their name
  const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const imageIndex = hash % 10;
  
  const images = [
    'https://images.unsplash.com/photo-1616291446004-b89a8453561c?w=400',
    'https://images.unsplash.com/photo-1582895361887-24daa40c8667?w=400',
    'https://images.unsplash.com/photo-1666886573230-2b730505f298?w=400',
    'https://images.unsplash.com/photo-1622567182060-95c7dcf6a2f3?w=400',
    'https://images.unsplash.com/photo-1633219664572-473fd988a44f?w=400',
    'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400',
    'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400'
  ];
  
  return images[imageIndex];
};
