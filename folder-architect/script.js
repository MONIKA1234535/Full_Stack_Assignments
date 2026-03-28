let isProcessing = false;

function handleAction(type, itemName) {
    if (isProcessing) {
        alert("Please wait for the current task to finish!");
        return;
    }

    const statusText = document.getElementById('status');
    isProcessing = true;
    
    // Simulate "Retrieving data..."
    statusText.innerText = `Status: Retrieving data for ${itemName}...`;
    statusText.style.color = "#e67e22";

    // Simulate the "Wait a few seconds" requirement
    setTimeout(() => {
        statusText.innerText = `Status: ${type.toUpperCase()} successful for ${itemName}.`;
        statusText.style.color = "#27ae60";
        isProcessing = false;
        
        console.log(`${type} operation completed for: ${itemName}`);
    }, 2500); // 2.5 second delay
}