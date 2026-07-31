const input = document.getElementById("expenseInput");
const amountInput = document.getElementById("amountInput");
const button = document.getElementById("addButton");
const list = document.getElementById("expenseList");
const totalAmount = document.getElementById("totalAmount");
let total = 0;
button.addEventListener("click", function (){
    const expense = input.value;
    const amount = Number(amountInput.value);
    if (expense !== "" && amount > 0) {
        const li = document.createElement("li");
        li.textContent = expense + "-$"+amount +"";
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent= "Delete";
        deleteBtn.onclick = function(){
            total =- amount;
            if (total < 0){
                total = 0;
            }
            totalAmount.textContent = total;
            li.remove();
        };
        li.appendChild(deleteBtn);
        list.appendChild(li);
        total += amount;
        totalAmount.textContent = total;
        input.value = "";
        amountInput.value = "";
    }
});