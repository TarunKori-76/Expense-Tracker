const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const listEl = document.getElementById("list");

const textInput = document.getElementById("text");
const amountInput = document.getElementById("amount");
const addBtn = document.getElementById("addBtn");

// Load transactions from LocalStorage
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Save transactions
function saveTransactions() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Format money nicely
function formatMoney(num) {
  return `₹${Math.abs(num).toFixed(2)}`;
}

// Add Transaction
function addTransaction() {
  const text = textInput.value.trim();
  const amount = Number(amountInput.value);

  if (text === "" || amountInput.value.trim() === "") {
    alert("Please enter description and amount!");
    return;
  }

  if (amount === 0) {
    alert("Amount cannot be 0!");
    return;
  }

  const transaction = {
    id: Date.now(),
    text,
    amount
  };

  transactions.push(transaction);

  saveTransactions();
  updateUI();

  textInput.value = "";
  amountInput.value = "";
}

// Delete Transaction
function deleteTransaction(id) {
  transactions = transactions.filter((t) => t.id !== id);
  saveTransactions();
  updateUI();
}

// Update Totals
function updateTotals() {
  const amounts = transactions.map((t) => t.amount);

  const total = amounts.reduce((acc, val) => acc + val, 0);

  const income = amounts
    .filter((val) => val > 0)
    .reduce((acc, val) => acc + val, 0);

  const expense = amounts
    .filter((val) => val < 0)
    .reduce((acc, val) => acc + val, 0);

  // Balance display
  balanceEl.textContent = `₹${total.toFixed(2)}`;

  // Income & Expense display
  incomeEl.textContent = `₹${income.toFixed(2)}`;
  expenseEl.textContent = `₹${Math.abs(expense).toFixed(2)}`;
}

// Update UI
function updateUI() {
  listEl.innerHTML = "";

  transactions.forEach((t) => {
    const li = document.createElement("li");
    li.classList.add("transaction");
    li.classList.add(t.amount > 0 ? "income" : "expense");

    const leftDiv = document.createElement("div");
    leftDiv.innerHTML = `
      <span>${t.text}</span><br>
      <small>${t.amount > 0 ? "Income" : "Expense"}</small>
    `;

    const rightDiv = document.createElement("div");

    const amountSpan = document.createElement("span");
    amountSpan.textContent = `${t.amount > 0 ? "+" : "-"}${formatMoney(t.amount)}`;

    const delBtn = document.createElement("button");
    delBtn.classList.add("delete-btn");
    delBtn.textContent = "X";

    // IMPORTANT: real event listener (no onclick)
    delBtn.addEventListener("click", () => deleteTransaction(t.id));

    rightDiv.appendChild(amountSpan);
    rightDiv.appendChild(delBtn);

    li.appendChild(leftDiv);
    li.appendChild(rightDiv);

    listEl.appendChild(li);
  });

  updateTotals();
}

// Add button
addBtn.addEventListener("click", addTransaction);

// Enter key support
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTransaction();
  }
});

// Start app
updateUI();
