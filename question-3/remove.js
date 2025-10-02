const fs = require('fs');
const path = require('path');


const logsDir = path.join(__dirname, 'Logs');

if (fs.existsSync(logsDir)) {
    
    const files = fs.readdirSync(logsDir);

    if (files.length > 0) {
        console.log('Files to delete:');
        files.forEach(file => {
            console.log(file);
            fs.unlinkSync(path.join(logsDir, file)); 
        });
    } else {
        console.log('No files to delete.');
    }

    fs.rmdirSync(logsDir);
    console.log('Logs directory removed.');
} else {
    console.log('Logs directory does not exist.');
}
