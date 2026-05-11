const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(file));
        } else {
            if (file.endsWith('.tsx')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk(path.join(__dirname, 'components'));

files.forEach(filePath => {
    let content = fs.readFileSync(filePath, 'utf8');

    // 1. Revert Backgrounds
    content = content.replace(/bg-\[#2D3436\]/g, 'bg-zinc-950');
    content = content.replace(/bg-\[#FAF9F6\]/g, 'bg-zinc-950'); // Navbar
    content = content.replace(/bg-\[#F8F9FA\]/g, 'bg-zinc-950');
    content = content.replace(/bg-white\/5/g, 'bg-zinc-900');
    content = content.replace(/bg-white\/10/g, 'bg-zinc-800');
    content = content.replace(/bg-white\/20/g, 'bg-zinc-800');
    
    // 2. Revert Primary Teal to Burgundy
    content = content.replace(/bg-\[#00685F\]/g, 'bg-[#D7093D]');
    content = content.replace(/text-\[#00685F\]/g, 'text-[#D7093D]');
    content = content.replace(/border-\[#00685F\]/g, 'border-[#D7093D]');
    content = content.replace(/shadow-\[#00685F\]/g, 'shadow-[#D7093D]');
    content = content.replace(/from-\[#00685F\]/g, 'from-[#D7093D]');
    content = content.replace(/to-\[#00685F\]/g, 'to-[#D7093D]');
    content = content.replace(/via-\[#00685F\]/g, 'via-[#D7093D]');
    
    // 3. Revert Secondary Teal variants
    content = content.replace(/bg-\[#00524B\]/g, 'bg-[#B00B35]');
    content = content.replace(/text-\[#00524B\]/g, 'text-[#B00B35]');
    content = content.replace(/border-\[#00524B\]/g, 'border-[#B00B35]');
    
    // 4. Revert Border Colors
    content = content.replace(/border-white\/10/g, 'border-zinc-800');
    content = content.replace(/border-\[#E5E7EB\]/g, 'border-zinc-800');
    
    // 5. Revert AppLayout specific issues
    content = content.replace(/text-\[#2D3436\]/g, 'text-zinc-50');
    content = content.replace(/hover:bg-black\/5/g, 'hover:bg-white/5');
    
    // 6. Any stray white text colors?
    content = content.replace(/text-\[#D9F0ED\]/g, 'text-zinc-300');
    
    fs.writeFileSync(filePath, content);
});

console.log('Successfully reverted codebase back to the original Burgundy / Zinc Dark Theme!');
