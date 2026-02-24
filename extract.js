
const fs = require('fs');
const html = fs.readFileSync('framer_source.html', 'utf-8');
const words = ['건강관리', '물리치료', '치매예방', '예술치료', '놀이/여가', '식사/간식', '목욕', '방문돌봄'];
words.forEach(word => {
  const idx = html.indexOf(word);
  if (idx !== -1) {
    const snippet = html.substring(Math.max(0, idx - 1000), idx);
    const m = snippet.match(/https:\/\/framerusercontent\.com\/images\/[a-zA-Z0-9]+\.(png|svg|webp)/g);
    if(m) console.log(word, m[m.length-1]);
  }
});
