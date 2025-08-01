const countDisplay = document.getElementById("countDisplay");
const errorDiv = document.getElementById("error");
const clearBtn = document.getElementById("clearBtn");

let count = 0;

function updateCount() {
  countDisplay.innerText = count;
}

function showError(message) {
  errorDiv.textContent = message;
}

function clearError() {
  errorDiv.textContent = "";
}

document.getElementById("incrementBtn").addEventListener("click", () => {
  count++;
  updateCount();
  clearError();
  clearBtn.style.display = "inline-block";
});

document.getElementById("decrementBtn").addEventListener("click", () => {
    if(count===0){
        showError("Error : Cannot go below 0")
    }
    else{
        count--;
        updateCount();
        clearError();
        if (count === 0) {
          clearBtn.style.display = "none"; // hide clear if count reaches 0
        }
    }
});

clearBtn.addEventListener("click", () => {
      if (count === 0) {
        clearBtn.style.display = "none";
        return;
      }
      count = 0;
      updateCount();
      clearError();
      clearBtn.style.display = "none";
    });
