// SPENDWISE - WEB HOSTING AND DEPLOYMENT PROJECT

let monthlyBudget = 0;
let totalExpenses = 0;
let remainingBalance = 0;

let expenses = [];

const currency = "KES";

// HTML elements
const budgetForm = document.getElementById("budget-form");
const expenseForm = document.getElementById("expense-form");
const clearButton = document.getElementById("clear-button");

const budgetInput = document.getElementById("monthly-budget");
const expenseNameInput = document.getElementById("expense-name");
const expenseCategoryInput = document.getElementById("expense-category");
const expenseAmountInput = document.getElementById("expense-amount");

const budgetDisplay = document.getElementById("budget-display");
const expenseDisplay = document.getElementById("expense-display");
const balanceDisplay = document.getElementById("balance-display");

const expenseList = document.getElementById("expense-list");
const expenseCount = document.getElementById("expense-count");
const budgetMessage = document.getElementById("budget-message");

// Format currency
function formatMoney(amount) {
    return currency + " " + amount.toLocaleString("en-KE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Calculate expenses using a loop
function calculateTotalExpenses() {
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total += expenses[i].amount;
    }

    return total;
}

// Calculate remaining balance
function calculateRemainingBalance() {
    return monthlyBudget - totalExpenses;
}

// Display expenses
function displayExpenses() {
    expenseList.innerHTML = "";

    if (expenses.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 4;
        cell.textContent = "No expenses added yet.";

        row.appendChild(cell);
        expenseList.appendChild(row);
    } else {
        for (let i = 0; i < expenses.length; i++) {
            const expense = expenses[i];

            const row = document.createElement("tr");

            const nameCell = document.createElement("td");
            nameCell.textContent = expense.name;

            const categoryCell = document.createElement("td");
            categoryCell.textContent = expense.category;

            const amountCell = document.createElement("td");
            amountCell.textContent = formatMoney(expense.amount);

            const actionCell = document.createElement("td");

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-button";
            deleteButton.type = "button";

            deleteButton.addEventListener("click", function () {
                deleteExpense(i);
            });

            actionCell.appendChild(deleteButton);

            row.appendChild(nameCell);
            row.appendChild(categoryCell);
            row.appendChild(amountCell);
            row.appendChild(actionCell);

            expenseList.appendChild(row);
        }
    }

    expenseCount.textContent = "Total Records: " + expenses.length;
}

// Budget status messages
function updateBudgetMessage() {
    if (monthlyBudget <= 0) {
        budgetMessage.textContent = "Please set a valid monthly budget.";
    } else if (remainingBalance < 0) {
        budgetMessage.textContent =
            "Warning: You exceeded your budget by " +
            formatMoney(Math.abs(remainingBalance));
    } else if (remainingBalance === 0) {
        budgetMessage.textContent =
            "You have used your entire monthly budget.";
    } else if (totalExpenses >= monthlyBudget * 0.8) {
        budgetMessage.textContent =
            "Warning: You have used 80% or more of your budget.";
    } else {
        budgetMessage.textContent =
            "Good job! You are staying within your budget.";
    }
}

// Update dashboard
function updateDashboard() {
    totalExpenses = calculateTotalExpenses();
    remainingBalance = calculateRemainingBalance();

    budgetDisplay.textContent = formatMoney(monthlyBudget);
    expenseDisplay.textContent = formatMoney(totalExpenses);
    balanceDisplay.textContent = formatMoney(remainingBalance);

    displayExpenses();
    updateBudgetMessage();

    console.log("Monthly Budget:", monthlyBudget);
    console.log("Total Expenses:", totalExpenses);
    console.log("Remaining Balance:", remainingBalance);
    console.table(expenses);
}

// Set budget
budgetForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const newBudget = Number(budgetInput.value);

    if (!Number.isFinite(newBudget) || newBudget <= 0) {
        alert("Please enter a valid budget greater than zero.");
        return;
    }

    monthlyBudget = newBudget;

    updateDashboard();

    budgetForm.reset();

    alert("Your monthly budget has been updated successfully!");
});

// Add expense
expenseForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = expenseNameInput.value.trim();
    const category = expenseCategoryInput.value;
    const amount = Number(expenseAmountInput.value);

    if (name === "") {
        alert("Please enter an expense name.");
        return;
    }

    if (category === "") {
        alert("Please select an expense category.");
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid expense amount.");
        return;
    }

    if (monthlyBudget <= 0) {
        alert("Please set your monthly budget first.");
        return;
    }

    const newExpense = {
        name: name,
        category: category,
        amount: amount
    };

    expenses.push(newExpense);

    updateDashboard();

    expenseForm.reset();
});

// Delete one expense
function deleteExpense(index) {
    expenses.splice(index, 1);
    updateDashboard();
}

// Clear all expenses
clearButton.addEventListener("click", function () {
    if (expenses.length === 0) {
        alert("There are no expenses to clear.");
        return;
    }

    const confirmation = confirm(
        "Are you sure you want to delete all expenses?"
    );

    if (confirmation) {
        expenses = [];
        updateDashboard();
        alert("All expenses have been cleared.");
    }
});

// Initial dashboard
updateDashboard();

console.log("SpendWise application loaded successfully!");
