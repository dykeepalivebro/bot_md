// ./lib/scrape/removebg.js

const { FormData, fileFromSync } = require('undici'); // PENTING: pakai undici
const fs = require('fs');

const removeBackground = async (imagePath) => {
    if (!fs.existsSync(imagePath)) throw Error(`File tidak ditemukan: ${imagePath}`);

    const form = new FormData();
    form.append("format", "png");
    form.append("model", "v1");
    form.append("image", fileFromSync(imagePath));

    const response = await fetch("https://api2.pixelcut.app/image/matte/v1", {
        method: "POST",
        headers: {
            "x-client-version": "web"
        },
        body: form
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw Error(`${response.status} ${response.statusText}\n${errorText}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
};

module.exports = removeBackground;
