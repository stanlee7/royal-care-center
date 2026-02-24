
const fs = require('fs');
const html = fs.readFileSync('framer_source.html', 'utf-8');
const words = ['건강관리', '재활/물리치료', '치매예방', '예술치료', '놀이/여가', '식사/간식', '목욕', '방문돌봄'];
words.forEach(word => {
  const index = html.indexOf(word);
  if (index !== -1) {
    const snippet = html.substring(Math.max(0, index - 2000), index);
    const matches = snippet.match(/src=.(https:\/\/framerusercontent\.com\/images\/[a-zA-Z0-9]+\.(jpg|png|webp))./g);
    if (matches && matches.length > 0) {
      console.log(word, '->', matches[matches.length - 1]);
    } else {
        console.log(word, '-> no image');
    }
  } else {
    console.log(word, 'not found');
  }
});

