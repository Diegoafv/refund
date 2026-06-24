//Selecting form elements
const form = document.querySelector("form");
const amount = document.querySelector("#amount");
const expense = document.querySelector("#expense");
const category = document.querySelector("#category");

const expensesList = document.querySelector("ul");

const expensesNumber = document.querySelector("#expenses_number");
const totalElement = document.querySelector("#total");


amount.oninput = () => {
  // Remove all non-digit characters
  let value = amount.value.replace(/\D/g, "");
  amount.value = formatCurrency(value);
};

function formatCurrency(value) {
  // Convert to a number and format as currency
  const formattedValue = (Number(value) / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });

  return formattedValue;
}

form.onsubmit = (e) => {
  e.preventDefault();

  const newExpense = {
    //id: Date.now(),
    id: new Date().getTime(),
    expense: expense.value,
    category_id: category.value,
    category_name: category.options[category.selectedIndex].text,
    amount: amount.value,
    created_at: new Date(),
  }

  addExpense(newExpense);
  updateTotal();
  clearForm();
}

function addExpense(newExpense) {
  try {
    const expenseItem = document.createElement("li");
    expenseItem.classList.add("expense");

    const expenseIcon = document.createElement("img");
    expenseIcon.src = `./img/${newExpense.category_id.toLowerCase()}.svg`;
    expenseIcon.alt = `${newExpense.category_name} icon`;

    const expenseInfo = document.createElement("div");
    expenseInfo.classList.add("expense-info");

    const expenseName = document.createElement("strong");
    expenseName.textContent = newExpense.expense;

    const expenseCategory = document.createElement("span");
    expenseCategory.textContent = newExpense.category_name;

    expenseInfo.append(expenseName, expenseCategory);


    const expenseAmount = document.createElement("span");
    expenseAmount.classList.add("expense-amount");

    const expenseAmountSmall = document.createElement("small");
    expenseAmountSmall.textContent = "$";

    expenseAmount.append(expenseAmountSmall, newExpense.amount.replace("$", ""));


    const removeIcon = document.createElement("img");
    removeIcon.src = "./img/remove.svg";
    removeIcon.alt = "remove";
    removeIcon.classList.add("remove-icon");

    removeIcon.onclick = () => {
      expensesList.removeChild(expenseItem);
      updateTotal();
    };

    expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon);

    expensesList.appendChild(expenseItem);

  } catch (error) {
    alert("Error adding expense: " + error.message);
  }
}

function updateTotal() {
  try{
    items = expensesList.children.length;
    let total = 0;

    for (element of expensesList.children) {
      const amountElement = element.querySelector(".expense-amount");
      const amountValue = parseFloat(amountElement.textContent.replace("$", "").replace(",", ""));
      total += amountValue;
    }

    expensesNumber.textContent = `${items} expense${items !== 1 ? "s" : ""}`;
    totalElement.textContent = formatCurrency(total * 100).replace("$", "");


  } catch (error) {
    alert("Error updating total: " + error.message);
  }
}

function clearForm() {
  expense.value = "";
  category.selectedIndex = 0;
  amount.value = "";

  expense.focus();
}
