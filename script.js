let transactions = [
  {
    id:1,
    description:"salary",
    amount:30000,
    type:"income"
  },
  {
    id:2,
    description:"Groceries",
    amount:2000,
    type:"expense"
  },
  {
    id:3,
    description:"freelancing",
    amount:5000,
    type:"income"
  }

];
const transactionList = document.querySelector("#transaction-list");
function displayTransaction(){
  let transactionsHTML ='';
  if(transactions.length ===0){
    transactionsHTML+=`<li class="empty-message">No transactions yet</li>`;
  }else{
    for(let i=0;i<transactions.length;i++){
      let transaction = transactions[i];
      let amountClass='';
      if(transaction.type === "income"){
        amountClass = "income-amount";
      }
      else{
        amountClass = "expense-amount"; 
      }
      transactionsHTML += `<li>${transaction.description}
      <span class="${amountClass}">${transaction.amount.toLocaleString("en-IN",{
        style:"currency",
        currency:"INR",
        minimumFractionDigits:2,
        maximumFractionDigits:2
      })}</span>
      <button class="delete-btn" data-id="${transaction.id}">
      Delete
      </button>
      </li>`;
        
    }
  }
  
  transactionList.innerHTML = transactionsHTML;
}

const Balance = document.querySelector("#balance");
const Income = document.querySelector("#income");
const Expenses = document.querySelector("#expenses");

let totalIncome = 0;
for(let i=0;i<transactions.length;i++){
  if(transactions[i].type == "income"){
    totalIncome += transactions[i].amount;
  }
}

let descriptionInput = document.querySelector("#description");
let amountInput = document.querySelector("#amount");
const typeInput = document.querySelector("#type");

const transactionForm = document.querySelector("#transaction-form");

transactionForm.addEventListener("submit",function(event){
  event.preventDefault();
  const description = descriptionInput.value;
  const amount = Number(amountInput.value);
  const type = typeInput.value;
  const newTransaction = {
    id:Date.now(),
    description,
    amount,
    type
  }
  transactions.push(newTransaction);
  saveTransactions();
  displayTransaction();
  descriptionInput.value='';
  amountInput.value='';
  updateSummary();
}); 
function updateSummary(){
  console.log("update summary is working!")
  let totalIncome = 0;
  for(let i=0;i<transactions.length;i++){
    if(transactions[i].type == "income"){
      totalIncome += transactions[i].amount;
    }
  }
  // console.log(totalIncome);
  let totalExpenses = 0;
  for(let j=0;j<transactions.length;j++){
    if(transactions[j].type == "expense"){
      totalExpenses += transactions[j].amount;
    }   
  }
  console.log(transactions);  
  // console.log(totalExpenses);
  let totalBalance  = totalIncome-totalExpenses;
  console.log(totalBalance);

  Balance.textContent = totalBalance.toLocaleString("en-IN",{
    style:"currency",
    currency:"INR",
    minimumFractionDigits:2,
    maximumFractionDigits:2
  });
  Income.textContent = totalIncome.toLocaleString("en-IN",{
    style:"currency",
    currency:"INR",
    minimumFractionDigits:2,
    maximumFractionDigits:2
  });
  Expenses.textContent = totalExpenses.toLocaleString("en-IN",{
    style:"currency",
    currency:"INR",
    minimumFractionDigits:2,
    maximumFractionDigits:2
  });
}

transactionList.addEventListener("click",function(event){
    if(event.target.classList.contains("delete-btn")){
      const id= Number(event.target.dataset.id);
      
      transactions = transactions.filter(function(transaction){
          return transaction.id !==id;
      });
      saveTransactions();
      displayTransaction();
      updateSummary();
     
    
    }
});
function saveTransactions(){
  localStorage.setItem("transaction",JSON.stringify(transactions));
}
function loadTransactions(){
  const savedData =localStorage.getItem("transaction");
  if(savedData){
    transactions = JSON.parse(savedData);
  }
}

loadTransactions();
displayTransaction();
updateSummary();
