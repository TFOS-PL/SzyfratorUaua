let encrypted = false;

function encryptImage() {
    if (!encrypted) {
        document.getElementById('catImage').style.filter = 'blur(15px)';
        encrypted = true;
    }
}

function decryptImage() {
    if (encrypted) {
        document.getElementById('catImage').style.filter = 'none';
        encrypted = false;
    }
}
