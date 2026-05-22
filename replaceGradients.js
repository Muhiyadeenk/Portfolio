const fs = require('fs');
const path = require('path');

function replaceInDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            replaceInDir(fullPath);
        } else if (fullPath.endsWith('.jsx')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            content = content.replace(/text-transparent bg-clip-text bg-gradient-to-r from-[a-zA-Z]+ to-[a-zA-Z]+/g, 'text-primary');
            content = content.replace(/bg-gradient-to-r from-primary via-primary\/80 to-accent/g, 'bg-primary');
            fs.writeFileSync(fullPath, content);
        }
    }
}

replaceInDir(path.join(__dirname, 'src'));
console.log('Replaced all gradients.');
