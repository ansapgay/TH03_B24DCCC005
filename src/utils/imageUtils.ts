// Utility to generate placeholder images
export const generatePlaceholderImage = (text: string, bgColor: string): string => {
  const canvas = document.createElement('canvas');
  canvas.width = 400;
  canvas.height = 300;
  
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  
  // Fill background
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Add text
  ctx.fillStyle = 'white';
  ctx.font = 'bold 24px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  
  return canvas.toDataURL('image/png');
};

export const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    'Điện tử': '#3498db',
    'Quần áo': '#e74c3c',
    'Đồ ăn': '#f39c12',
    'Sách': '#9b59b6',
    'Khác': '#95a5a6'
  };
  return colors[category] || '#95a5a6';
};
