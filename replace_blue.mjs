import fs from 'fs';
import path from 'path';

function walkDir(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        if (isDirectory) {
            if (!['node_modules', '.git', 'dist', '.vercel', 'public'].includes(f)) {
                walkDir(dirPath, callback);
            }
        } else {
            if (/\.(tsx|ts|html|css)$/.test(f)) {
                callback(dirPath);
            }
        }
    });
}

walkDir('.', (filePath) => {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // Replace typical Tailwind blue classes with neutral/black classes
    content = content.replace(/blue-50(?![\d])/g, 'neutral-50');
    content = content.replace(/blue-100/g, 'neutral-100');
    content = content.replace(/blue-200/g, 'neutral-200');
    content = content.replace(/blue-300/g, 'neutral-300');
    // For mid/dark blues, map them more towards red or black depending on standard usage
    content = content.replace(/blue-400/g, 'red-500'); // Accents look better in red
    content = content.replace(/blue-500/g, 'red-600');
    content = content.replace(/blue-600/g, 'neutral-900'); // Dark containers look better in almost black
    content = content.replace(/blue-700/g, 'black');
    content = content.replace(/blue-800/g, 'black');
    content = content.replace(/blue-900/g, 'black');
    content = content.replace(/blue-950/g, 'black');

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated ${filePath}`);
    }
});
