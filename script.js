let transactions =
    JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction() {

    const description =
        document.getElementById("description").value.trim();

    const amount =
        Number(document.getElementById("amount").value);

    const type =
        document.getElementById("type").value;

    if (description === "" || amount <= 0) {
        alert("Please enter valid details");
        return;
    }

    const transaction = {
        description: description,
        amount: amount,
        type: type
    };

    transactions.push(transaction);

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";

    displayTransactions();
}

function displayTransactions() {

    const list =
        document.getElementById("transactionList");

    list.innerHTML = "";

    transactions.forEach((transaction, index) => {

        const li = document.createElement("li");

        const sign =
            transaction.type === "income" ? "+" : "-";

        li.innerHTML = `
            <span>
                ${transaction.description}
                : ₹${sign}${transaction.amount}
            </span>

            <button
                class="delete-btn"
                onclick="deleteTransaction(${index})">
                Delete
            </button>
        `;

        list.appendChild(li);
    });

    calculateSummary();
}

function deleteTransaction(index) {

    transactions.splice(index, 1);

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    displayTransactions();
}

function calculateSummary() {

    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

    });

    const balance = income - expense;

    document.getElementById("income").textContent =
        "₹" + income;

    document.getElementById("expense").textContent =
        "₹" + expense;

    document.getElementById("balance").textContent =
        "₹" + balance;
}

displayTransactions();