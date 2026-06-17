const input = document.getElementById("text-input");
const containerQr = document.getElementById("qr-container");

function generateQr() {
    const value = input.value.trim();

    if (!value) {
        alert("Please enter text to generate QR code.");
        return;
    }

    containerQr.src =
        "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" +
        encodeURIComponent(value);

        input.value = "";

}
