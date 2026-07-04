const loginForm = document.querySelector('.loginform');
const loginSection = document.querySelector('.login');
const registerForm = document.querySelector('.registerform');
const registerSection = document.querySelector('.register');
const logInputOne = document.querySelector('.loginputOne');
const logInputTwo = document.querySelector('.loginputTwo');
const regInputOne = document.querySelector('.reginputOne');
const regInputTwo = document.querySelector('.reginputTwo');
const formContainer = document.querySelector('.formContainer');
const mainContainer = document.querySelector('.mainContainer');
const barChart = document.querySelector('#myChart');
const settingsSection = document.querySelector('.lefttwonext');
const asideleftPart = document.querySelector('.leftpart');
const settingSection = document.querySelector('.settingSection');
const rightPart = document.querySelector('.rightPart');
const username = document.querySelector('.sidebarname');
const addTransaction = document.querySelector('.addtransaction');
const leftTwoInner = document.querySelector('.lefttwoinner')
const leftTwoNext = document.querySelector('.lefttwonext');
const modeContainer = document.querySelector('.modeContainer')
const dark = document.querySelector('.dark');
const light = document.querySelector('.light');
const profileNameInput = document.querySelector('#profilenameInput');
const saveChange = document.querySelector('#saveChangeBtn');
const saveCurrency = document.querySelector('#saveCurrency');
const transactionDetail = document.querySelector('#transactionDetail');
const addTransactionSelect = document.querySelector('#addtransactionselect');
const currentBalance = document.querySelector('.card1h3');
const totalIncome = document.querySelector('.card2h3')
const totalExpense = document.querySelector('.card3h3');
const totalTransaction = document.querySelector('.card4h3')
const transactionTable = document.querySelector('#transactiontable');
const logoutDiv = document.querySelector('.logoutdiv');
const resetDataContainer = document.querySelector('.resetDataContainer');
const editTransaction = document.querySelector('.edittransaction');
const editTransactionDetail = document.querySelector('#edittransactionDetail');
const searchTask = document.querySelector('#searchTask');
const editTransactionSelect = document.querySelector('#edittransactionselect');
const descriptionInput = document.querySelector('#descriptionInput');
const amountInput = document.querySelector('#amountInput');
const dateInput = document.querySelector('#dateInput');
const editTxCategory = document.querySelector('#edittxCategory');
const searchingType = document.querySelector('#searchingType');

let currentBal;
let totalIn;
let totalEx;
let totalTrNo;
let myChart = null;
let theEditingTask = -1;

let transactionArr = JSON.parse(localStorage.getItem("transactionHistory")) || [];
let TaskForEdit = null;
if (transactionArr.length > 0) {
    addDetail()
    realTimeTracking()
    renderIcon()
}
transactionDetail.addEventListener('submit', (e) => {
    e.preventDefault();
    // value 
    let type = e.target[0].options[e.target[0].selectedIndex].text;
    let description = e.target[1].value
    let amount = e.target[2].value
    let date = e.target[3].value
    let category = e.target[4].options[e.target[4].selectedIndex].text
    localStorage.removeItem("transactionHistory");
    transactionArr.push({ type, description, amount, date, category })
    localStorage.setItem("transactionHistory", JSON.stringify(transactionArr));
    addDetail()
    realTimeTracking()
    transactionDetail.reset();
    addTransaction.style.display = "none"
})
loginForm.addEventListener('submit', (e) => {
    e.preventDefault()
})
registerForm.addEventListener('submit', (e) => {
    e.preventDefault()
})

loginForm.addEventListener("click", (e) => {
    if (e.target.classList.contains('gotoregister')) {
        registerSection.style.display = "block";
        loginSection.style.display = "none"
    }
    if (e.target.classList.contains('loginbtn')) {
        let inputOneLog = logInputOne.value.trim();
        let inputTwoLog = logInputTwo.value.trim();

        let data = JSON.parse(localStorage.getItem("registeredUser"))
        if (data === null) {
            alert("User is not registered.")
            registerSection.style.display = "block";
            loginSection.style.display = "none";
            return
        }
        if (inputOneLog === data.user && inputTwoLog === data.password) {
            formContainer.style.display = "none"
            mainContainer.style.display = "flex"
            username.textContent = inputOneLog;
            profileNameInput.value = data.user;
            loginForm.reset()
        } else {
            alert("Invalid credentials or User is not registered.")
        }
        if (data.mode === "dark") {
            modeContainer.innerHTML = `<div class="dark">               
                    <span class="dmline">Dark mode</span>                              
                    <i id="moon" class="ri-moon-fill"></i>
                </div>`
            document.querySelector('body').classList.add('mode')
            localStorage.setItem("registeredUser", JSON.stringify({ user: data.user, password: data.password, mode: "dark", currency: data.currency }))
        } else if (data.mode === "light") {
            modeContainer.innerHTML = `<div class="light">
                      <span class="lmline">Light mode</span>
                      <i id="sun" class="ri-sun-fill"></i>                  
                </div>`
            document.querySelector('body').classList.remove('mode');
            localStorage.setItem("registeredUser", JSON.stringify({ user: data.user, password: data.password, mode: "light", currency: data.currency }))
        }
    }
})
registerForm.addEventListener("click", (e) => {
    if (e.target.classList.contains('gotologin')) {
        registerSection.style.display = "none";
        loginSection.style.display = "block";
    }
    if (e.target.classList.contains('registerbtn')) {
        let inputOneReg = regInputOne.value.trim();
        let inputTwoReg = regInputTwo.value.trim();

        if (inputOneReg === "") {
            alert("Fill the form correctly.")
            return
        }
        if (inputTwoReg === "") {
            alert("Fill the form correctly.")
            return
        }

        localStorage.setItem("registeredUser", JSON.stringify({ user: inputOneReg, password: inputTwoReg, mode: "light", currency: "USD ($)" }))
        loginSection.style.display = "block";
        registerSection.style.display = "none";
        registerForm.reset()
    }
})
asideleftPart.addEventListener("click", (e) => {
    if (e.target.classList.contains('lefttwoinner') || e.target.classList.contains('dashHeading') || e.target.classList.contains('ri-dashboard-horizontal-fill')) {
        rightPart.style.display = "block";
        settingSection.style.display = "none";
        leftTwoInner.classList.add('activeColour');
        leftTwoNext.classList.remove('activeColour');

    } else if (e.target.classList.contains('lefttwonext') || e.target.classList.contains('ri-settings-4-fill') || e.target.classList.contains('settingIcon')) {
        settingSection.style.display = "block";
        rightPart.style.display = "none";
        leftTwoInner.classList.remove('activeColour');
        leftTwoNext.classList.add('activeColour');

    } else if (e.target.classList.contains('leftthree') || e.target.classList.contains('ri-add-line') || e.target.classList.contains('addHeading')) {
        addTransaction.style.display = "flex"
    }
})
addTransaction.addEventListener("click", (e) => {
    if (e.target.classList.contains('closeForm')) {
        addTransaction.style.display = "none"
    }
})
modeContainer.addEventListener('click', (e) => {
    let data = JSON.parse(localStorage.getItem("registeredUser"));
    if (e.target.classList.contains("ri-moon-fill")) {
        modeContainer.innerHTML = `<div class="light">
                      <span class="lmline">Light mode</span>
                      <i id="sun" class="ri-sun-fill"></i>                  
                </div>`
        document.querySelector('body').classList.remove('mode');
        localStorage.setItem("registeredUser", JSON.stringify({ user: data.user, password: data.password, mode: "light", currency: data.currency }))
    } else if (e.target.classList.contains("ri-sun-fill")) {
        modeContainer.innerHTML = `<div class="dark">               
                    <span class="dmline">Dark mode</span>                              
                    <i id="moon" class="ri-moon-fill"></i>
                </div>`
        document.querySelector('body').classList.add('mode')
        localStorage.setItem("registeredUser", JSON.stringify({ user: data.user, password: data.password, mode: "dark", currency: data.currency }))
    }
})
saveChange.addEventListener('click', (e) => {
    let data = JSON.parse(localStorage.getItem("registeredUser"));
    let selectCurrency = saveCurrency.options[saveCurrency.selectedIndex].text

    localStorage.setItem("registeredUser", JSON.stringify({ user: profileNameInput.value, password: data.password, mode: data.mode, currency: selectCurrency }))
    username.textContent = profileNameInput.value;

    realTimeTracking()
    addDetail()
    renderIcon()

    alert("Setting saved.")
})

editTransaction.addEventListener('click', (e) => {
    if (e.target.classList.contains('closeEditForm')) {
        editTransaction.style.display = "none"
    }
})

logoutDiv.addEventListener("click", (e) => {
    formContainer.style.display = "flex"
    mainContainer.style.display = "none"
})

resetDataContainer.addEventListener("click", () => {
    let ans = confirm("Warning: this will delete your all transaction data permanently.");
    if (ans) {
        resetAllData()
    }
})

searchTask.addEventListener('input', (e) => {
    console.log(e.target.value)
    let checkval = e.target.value.toLowerCase().trim();
    let filteredArr = transactionArr.map((item, index) => {
        return {
            ...item,
            originalIndex: index
        }
    }).filter((item) => {
        return item.description.toLowerCase().includes(checkval) || item.category.toLowerCase().includes(checkval)
    })
    showSearchTask(filteredArr)
})

searchingType.addEventListener('input',(e)=>{
    console.log(e.target.value)
    if(e.target.value === "alltype"){
        showSearchTask(transactionArr)
        return
    }
    let filteredArr = transactionArr.map((item,index)=>{
        return {
            ...item,
            originalIndex: index
        }
    }).filter((item)=>{
        return item.type === e.target.value;
    })
    showSearchTask(filteredArr)
})

function addDetail() {
    transactionTable.innerHTML = ""
    let detailArrary = JSON.parse(localStorage.getItem("transactionHistory"))
    let currencyUnit = JSON.parse(localStorage.getItem('registeredUser'));
    let unit = currencyUnit.currency.slice(5, 6)
    if (detailArrary === null) return
    detailArrary.forEach((elem, index) => {
        let amount = 0;
        let classID = "";
        let result;
        if (elem.type === "Income") {
            amount = `+${elem.amount}`
            classID = 'amountColorIncome'
            result = amount.replace("+", `+${unit}`);
        } else if (elem.type === "Expense") {
            amount = `-${elem.amount}`
            classID = 'amountColorExpense'
            result = amount.replace("-", `-${unit}`);
        }
        transactionTable.innerHTML += `<tr>
                    <td class="datetd">${elem.date}</td>
                    <td class="desctd">${elem.description}</td>
                    <td class="categorytd">${elem.category}</td>
                    <td class="amounttd" id='${classID}'>${result}</td>
                    <td>
                      <button onClick='editTask(${index})'>
                        <i class="fa-solid fa-pen" id="editTable"></i>
                      </button>
                      <button onClick='deletaTask(${index})'>
                        <i class="fa-solid fa-trash" id="deleteTable"></i>
                      </button>
                    </td>
                  </tr>`
    })
}

function realTimeTracking() {
    let data = JSON.parse(localStorage.getItem('transactionHistory'))
    let currencyUnit = JSON.parse(localStorage.getItem('registeredUser'))
    let currentBal = 0.00;
    let totalIn = 0.00;
    let totalEx = 0.00;
    let totalTrNo = 0;
    let unit = currencyUnit.currency.slice(5, 6)
    if (data === null) {
        currentBalance.textContent = unit + `${totalIn}`;
        totalExpense.textContent = unit + `${totalEx}`;
        totalIncome.textContent = unit + `${totalIn}`;
        totalTransaction.textContent = `${totalTrNo}`
        chartGraph(totalIn, totalEx)
        return
    }
    data.forEach((elem) => {
        if (elem.type === "Income") {
            totalIn += Number(elem.amount)
            currentBal += Number(elem.amount)
            totalTrNo += 1
        } else if (elem.type === "Expense") {
            totalEx += Number(elem.amount)
            currentBal -= Number(elem.amount)
            totalTrNo += 1
        }
    })


    let currentVal = 0;
    if (currentBal < 0) {
        currentVal = '-' + unit + Math.abs(currentBal)
    } else {
        currentVal = unit + `${currentBal}`
    }
    currentBalance.textContent = currentVal;
    totalExpense.textContent = unit + `${totalEx}`;
    totalIncome.textContent = unit + `${totalIn}`;
    totalTransaction.textContent = `${totalTrNo}`
    chartGraph(totalIn, totalEx)
}

function renderIcon() {
    let data = JSON.parse(localStorage.getItem("registeredUser"))
    saveCurrency.value = data.currency;
}

function resetAllData() {
    localStorage.removeItem('transactionHistory')
    addDetail()
    realTimeTracking()
}
function deletaTask(index) {
    localStorage.removeItem("transactionHistory")
    let task = transactionArr.find((elem, inx) => inx === index)
    transactionArr.splice(index, 1);
    localStorage.setItem('transactionHistory', JSON.stringify(transactionArr))
    realTimeTracking()
    addDetail()
}
function editTask(index) {

    theEditingTask = index
    let finded = transactionArr[index]


    editTransactionSelect.value = finded.type;
    descriptionInput.value = finded.description;
    amountInput.value = finded.amount;
    dateInput.value = finded.date;
    editTxCategory.value = finded.category;

    editTransaction.style.display = "flex"
}
function showSearchTask(filteredArr){
    transactionTable.innerHTML = ""
    let currencyUnit = JSON.parse(localStorage.getItem('registeredUser'));
    let unit = currencyUnit.currency.slice(5, 6)
    filteredArr.forEach((elem)=>{
        let amount = 0;
        let classID = "";
        let result;
        if (elem.type === "Income") {
            amount = `+${elem.amount}`
            classID = 'amountColorIncome'
            result = amount.replace("+", `+${unit}`);
        } else if (elem.type === "Expense") {
            amount = `-${elem.amount}`
            classID = 'amountColorExpense'
            result = amount.replace("-", `-${unit}`);
        }
        transactionTable.innerHTML += `
        <tr>
                    <td class="datetd">${elem.date}</td>
                    <td class="desctd">${elem.description}</td>
                    <td class="categorytd">${elem.category}</td>
                    <td class="amounttd" id='${classID}'>${result}</td>
                    <td>
                      <button onClick='editTask(${elem.originalIndex})'>
                        <i class="fa-solid fa-pen" id="editTable"></i>
                      </button>
                      <button onClick='deletaTask(${elem.originalIndex})'>
                        <i class="fa-solid fa-trash" id="deleteTable"></i>
                      </button>
                    </td>
                  </tr>`
    })
}
editTransactionDetail.addEventListener('submit', (e) => {
    e.preventDefault();
    let type = e.target[0].options[e.target[0].selectedIndex].text;
    let description = e.target[1].value
    let amount = e.target[2].value
    let date = e.target[3].value
    let category = e.target[4].options[e.target[4].selectedIndex].text

    let editObj = { type, description, amount, date, category }
    transactionArr[theEditingTask] = editObj;

    localStorage.removeItem("transactionHistory");
    localStorage.setItem('transactionHistory', JSON.stringify(transactionArr))
    addDetail()
    realTimeTracking()
    editTransaction.style.display = "none"
})
function chartGraph(totalIn, totalEx) {
    if (myChart === null) {
        myChart = new Chart(barChart, {
            type: "bar",
            data: {
                labels: ['Income vs Expenses'],
                datasets: [
                    {
                        label: "Income",
                        data: [totalIn],
                        backgroundColor: "Green"
                    },
                    {
                        label: "Expenses",
                        data: [totalEx],
                        backgroundColor: "red"
                    }
                ],

            }
        })
    } else {
        myChart.data.datasets[0].data = [totalIn];
        myChart.data.datasets[1].data = [totalEx];
        myChart.update();
    }
}

