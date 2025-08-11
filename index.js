const fs = require('fs')
const { utimes } = require('utimes');

(async () => {
    const filePath = 'C:/Users/1/Pictures/2.png';
    const date = new Date('2012-01-01');

    await utimes(filePath, {
        btime: date.getTime(),
        mtime: date.getTime(),
        atime: date.getTime()
    });

    const stats = fs.statSync(filePath);
    console.log('Access time:', stats.atime);
    console.log('Modified time:', stats.mtime);
    console.log('Created (birth) time:', stats.birthtime);

    // read file as base64
    const base64 = fs.readFileSync(filePath, { encoding: 'base64' });

    // base64 to image
    let buff = Buffer.from(base64, 'base64');
    const tmpPath = './tmp.png'
    fs.writeFileSync(tmpPath, buff, { encoding: "base64" });

    // remove temp file
    fs.unlinkSync(tmpPath)
})()