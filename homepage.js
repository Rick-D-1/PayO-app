





// Addmoney
const validPin = 1234;
const transactionData = []
// reuseable function

function getInputValueNumber(id) {
    const inputField = document.getElementById(id);
    const inputFieldvalue = inputField.value;
    const inputFieldvalueNum = parseInt(inputFieldvalue);

    return inputFieldvalueNum;
}
function getInputvalue(id) {
    const inputField = document.getElementById(id);
    const inputFieldvalue = inputField.value;
    return inputFieldvalue;
}
function getInnerText(id) {
    const element = document.getElementById(id);
    const elementValue = element.innerText;
    const elementvalueNum = parseInt(elementValue);
    return elementvalueNum;
}

function innerText(value) {
    const availabeBalance = document.getElementById("availabe-bal");
    availabeBalance.innerText = value;

}

document.getElementById("btn-addmoney").addEventListener('click', function (e) {
    e.preventDefault();
    const bank = getInputvalue("sBank");
    const account = document.getElementById("SacountNum").value;
    const amountAdd = getInputValueNumber("sadd");
    const pinNumadd = getInputValueNumber("Spin")
    const availabeBalance = getInnerText("availabe-bal")

    if (account.length < 11) {
        alert("11 ta number De")
        return;
    }
    if (pinNumadd != validPin) {
        alert("1234 pin de")
        return;
    }

    const TotalBal = amountAdd + availabeBalance;

    innerText(TotalBal);
    const data = {
        name: "Add money",
        date: new Date().toLocaleTimeString()
    }
    transactionData.push(data);
})
// CashoutMoney

document.getElementById("btn-wdrawmoney").addEventListener('click', function (e) {
    e.preventDefault();
    const agentNum = getInputvalue("CacountNum");

    const amountNum = getInputValueNumber("Cadd")

    const pinNum = getInputValueNumber("Cpin")

    const availabeBalance = getInnerText("availabe-bal");

    // console.log(agentNum, amountNum, pinNum);
    if (agentNum < 11) {
        alert('11 ta number de!')
        return;
    }
    if (pinNum != validPin) {
        alert('1234 pin de')
        return
    }
    const totalCash = availabeBalance - amountNum

    innerText(totalCash);

    const data = {
        name: "CashOut money",
        date: new Date().toLocaleTimeString()
    }
    transactionData.push(data);
})
// transection history
document.getElementById("trns-btn").addEventListener('click', function () {
    const transactionContainer = document.getElementById("transContainer");
    transactionContainer.innerHTML = "";
    for (const data of transactionData) {
        const div = document.createElement("div")
        div.innerHTML = `<div class="bg-white rounded-xl p-3 flex justify-between items-center mt-3">
                    <div class="flex items-center">
                        <div class="p-3 rounded-full bg-[#f4f5f7]">
                            <img class="mx-auto" src="assets/wallet1.png" alt="">
                        </div>
                        <div class="ml-3">
                            <h1>${data.name}</h1>
                            <p>${data.date}</p>

                        </div>
                    </div>
                    <div>
                        <i class="fa-solid fa-ellipsis-vertical"></i>
                    </div>
                </div>
                `;
        transactionContainer.appendChild(div)
    }

})


// function toggole
function handToggle(id) {
    const forms = document.getElementsByClassName("form")

    for (const form of forms) {
        form.style.display = "none"
    }
    document.getElementById(id).style.display = "block"
}
// function of button
function buttonAdd(id) {
    const formButton = document.getElementsByClassName("form-btn")
    for (const formBtn of formButton) {
        formBtn.classList.remove("border-[#0174f2]", "bg-[#0874f20d]")
        formBtn.classList.add("border-gray-400");

    }
    document.getElementById(id).classList.remove("border-gray-400");

    document.getElementById(id).classList.add("border-[#0174f2]", "bg-[#0874f20d]")
}



// toggoling feature
document.getElementById("add-btn").addEventListener('click', function (e) {
    handToggle("add-money-p");
    buttonAdd("add-btn");

})

document.getElementById("cashout-btn").addEventListener('click', function () {
    handToggle("csh-out-p");
    buttonAdd("cashout-btn");
})
document.getElementById("trns-btn").addEventListener('click', function () {
    handToggle("trns-p");
    buttonAdd("trns-btn");
})
