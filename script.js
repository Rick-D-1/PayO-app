// login btn
document.getElementById('btn-login').addEventListener('click', function (e) {
    e.preventDefault()
    const mobileNumber = 12345678910;
    const pinNumber = 1234;
    const mobileNumValue = document.getElementById("mobile-number").value;
    const mobileNumconvert = parseInt(mobileNumValue);

    const pinNumValue = document.getElementById("pin-number").value;

    const pinNumconvert = parseInt(pinNumValue)

    console.log(mobileNumconvert, pinNumconvert);

    if (mobileNumconvert === mobileNumber && pinNumconvert === pinNumber) {
        window.location.href = "./homepage.html"
    }
    else {
        alert("Invalid");

    }

})