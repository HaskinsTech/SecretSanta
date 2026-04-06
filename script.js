//        <script src="script.js"></script>
const names = [];
let assignments = {};
const usedGiftees = new Set();

function addName() {
    const nameInput = document.getElementById("nameInput");
    const name = nameInput.value.trim();
    if (!name) {
        alert("Name cannot be empty.");
        return;
    }
    if (names.includes(name)) {
        alert("This name is already in the list.");
        return;
    }
    names.push(name);
    displayNames();
    nameInput.value = "";
}

function displayNames() {
    const nameList = document.getElementById("nameList");
    nameList.innerHTML = "";
    names.forEach((name, index) => {
        const li = document.createElement("li");
        li.textContent = `${index + 1}) ${name}`;
        if (usedGiftees.has(index)) {
            li.classList.add("crossed");
        }
        nameList.appendChild(li);
    });
}

function rollAssignments() {
    if (names.length < 2) {
        alert("You need at least two participants.");
        return;
    }

    // Create a valid shuffle ensuring no one gets themselves
    const shuffled = [...names];
    let isValidShuffle = false;

    while (!isValidShuffle) {
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }

        isValidShuffle = names.every((name, i) => name !== shuffled[i]);
    }

    // Assign names based on valid shuffle
    assignments = {};
    names.forEach((name, i) => {
        assignments[name] = shuffled[i];
    });

    // Notify user that assignments are ready
    alert("Assignments created! You can now use Master or Manual options.");

    // Optional: Display the assignments in the Participants section
    const participantList = Object.entries(assignments)
        .map(([giver, receiver]) => `${giver} ➡ ${receiver}`)
        .join("<br>");
    
}

function assignMaster() {
    if (Object.keys(assignments).length === 0) {
        alert("Please roll assignments first.");
        return;
    }

    document.getElementById("manualSection").style.display = "none";
    const masterSection = document.getElementById("Master");
    masterSection.style.display = "block";
    const masterList = Object.entries(assignments)
        .map(([giver, receiver]) => `${giver} ➡ ${receiver}`)
        .join("<br>");
    document.getElementById("MasterContent").innerHTML = masterList;
}

function showManual() {
    if (Object.keys(assignments).length === 0) {
        alert("Please roll assignments first.");
        return;
    }
    document.getElementById("Master").style.display = "none";
    document.getElementById("manualSection").style.display = "block";
}

function findGiftee() {
    const manualInput = document.getElementById("manualInput");
    const num = parseInt(manualInput.value, 10);
    if (isNaN(num) || num < 1 || num > names.length) {
        alert("Invalid number.");
        return;
    }
    if (usedGiftees.has(num - 1)) {
        alert("This person has already found their giftee.");
        return;
    }

    const currentName = names[num - 1];
    if (!assignments[currentName]) {
        const availableGiftees = names.filter(
            (_, index) => !usedGiftees.has(index) && names[index] !== currentName
        );
        if (availableGiftees.length === 0) {
            alert("No more giftees available.");
            return;
        }
        const giftee = availableGiftees[Math.floor(Math.random() * availableGiftees.length)];
        assignments[currentName] = giftee;
    }

    const gifteeName = assignments[currentName];
    document.getElementById("gifteeResult").textContent = `Your giftee is: ${gifteeName}`;
    const gifteeIndex = names.indexOf(gifteeName);
    usedGiftees.add(gifteeIndex);
    displayNames();
}

function resetList() {
    assignments = {};
    usedGiftees.clear();
    displayNames();
    document.getElementById("gifteeResult").textContent = "";
    document.getElementById("manualInput").value = "";
}
