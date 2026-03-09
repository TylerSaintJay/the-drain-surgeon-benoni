import fs from 'fs';
import path from 'path';

const replacements = [
    { from: /Burgess Plumbing/gi, to: 'The Drain Surgeon Benoni' },
    { from: /Edenvale/gi, to: 'Benoni' },
    { from: /burgessplumbing\.co\.za/gi, to: 'drainsurgeon.co.za' },
    { from: /\+27 11 454 2266/g, to: '+27 10 085 1918' },
    { from: /011 454 2266/g, to: '010 085 1918' },
    { from: /info@burgessplumbing\.co\.za/gi, to: 'benoni@drainsurgeon.co.za' },
    { from: /react-example/g, to: 'the-drain-surgeon-benoni' }
];

function walkDir(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        if (isDirectory) {
            if (!['node_modules', '.git', 'dist', '.vercel', 'public'].includes(f)) {
                walkDir(dirPath, callback);
            }
        } else {
            if (/\.(tsx|ts|html|json|md|css)$/.test(f)) {
                callback(dirPath);
            }
        }
    });
}

walkDir('.', (filePath) => {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    replacements.forEach(r => {
        content = content.replace(r.from, r.to);
    });
    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated ${filePath}`);
    }
});
