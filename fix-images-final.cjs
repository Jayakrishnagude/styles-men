const fs = require('fs');
const path = './src/data/products.js';

let content = fs.readFileSync(path, 'utf-8');

const idPool = {
  'Shirts': [
    '1617137968427-85924c800a22',
    '1596755384583-bb5a914856b7',
    '1552374196-1ab2a1c593e8',
    '1503342217505-b0a15ec3261c',
    '1614612411516-103515776e39'
  ],
  'T-Shirts': [
    '1593032465175-481ac7f401a0',
    '1521572163474-6864f9cf17ab',
    '1550614000-4b95d466539e',
    '1576566588028-4147f3842f27'
  ],
  'Pants': [
    '1542272202-4115b7410657',
    '1541099643234-21df91802933',
    '1506152983158-b4a16552c69d'
  ],
  'Track Pants': [
    '1588099768531-a72d4ecf61ed',
    '1591195853823-de7d587a4af1'
  ],
  'Jackets': [
    '1505022610485-0249ba5b3644',
    '1591047139829-05214050f1f1',
    '1495064495576-073c73895309'
  ],
  'Caps': [
    '1534215754734-18d53a3ae99b',
    '1521369909029-df415f3a033c'
  ]
};

const usedIndices = {};

function getNextId(category) {
  if (!idPool[category]) return '1515886657613-9f3515b0c78f'; // fallback
  if (!usedIndices[category]) usedIndices[category] = 0;
  const id = idPool[category][usedIndices[category] % idPool[category].length];
  usedIndices[category]++;
  return id;
}

// Update products
const productRegex = /\{[\s\S]*?id:\s*(\d+)[\s\S]*?category:\s*\"(.*?)\"[\s\S]*?image1:\s*\"(.*?)\"[\s\S]*?image2:\s*\"(.*?)\"[\s\S]*?\}/g;
content = content.replace(productRegex, (match, id, category, img1, img2) => {
  const newId1 = getNextId(category);
  const newId2 = getNextId(category);
  const newImg1 = `https://images.unsplash.com/photo-${newId1}?auto=format&fit=crop&w=800&q=80`;
  const newImg2 = `https://images.unsplash.com/photo-${newId2}?auto=format&fit=crop&w=800&q=80`;
  
  let updatedMatch = match.replace(img1, newImg1);
  updatedMatch = updatedMatch.replace(img2, newImg2);
  return updatedMatch;
});

// Update categories
const categoriesRegex = /export const categories = \[([\s\S]*?)\];/;
content = content.replace(categoriesRegex, (match, categoriesContent) => {
    let updatedCategories = categoriesContent;
    Object.keys(idPool).forEach((cat) => {
        const id = idPool[cat][0];
        const placeholderRegex = new RegExp(`name: "${cat}", image: "(.*?)"`);
        updatedCategories = updatedCategories.replace(placeholderRegex, `name: "${cat}", image: "https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80"`);
    });
    return `export const categories = [${updatedCategories}];`;
});

// Update fallback image
content = content.replace(/export const fallbackImage = \".*?\";/, 'export const fallbackImage = "https://images.unsplash.com/photo-1516257984-b1c411422fd7?auto=format&fit=crop&w=1200&q=80";');

fs.writeFileSync(path, content);
console.log('Images fixed with premium Unsplash photography!');
