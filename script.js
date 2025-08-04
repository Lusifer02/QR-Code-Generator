let imgBox = document.getElementById("imgBox");
let inputText = document.getElementById("inputText");
let QRimage = document.getElementById("QRimage");
let button = document.querySelector("button");
button.addEventListener("click", generateQR);

function generateQR() {
    let text = inputText.value;
    if(text.length > 0){
        let url = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${text}`;
        QRimage.src = url;
        imgBox.classList.add("show");
    }else {
        inputText.classList.add("error");
        setTimeout(() => {
            inputText.classList.remove("error");
        }, 1000);
    }
    
}

