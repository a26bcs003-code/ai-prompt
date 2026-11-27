
// Generate Prompt Function

function generatePrompt() {

    // Get input values

    let role = document.getElementById("role").value.trim();

    let task = document.getElementById("task").value.trim();

    let context = document.getElementById("context").value.trim();

    let constraints = document.getElementById("constraints").value.trim();

    let format = document.getElementById("format").value;

    // Check required fields

    if (role === "" || task === "") {
        alert("Please enter at least ROLE and TASK!");
        return;
    }

    // Create the prompt

    let prompt = `Act as a ${role}.

Your Task:
${task}

Context:
${context || "No additional context provided."}

Constraints:
${constraints || "No specific constraints."}

Output Format:
${format || "Choose the most suitable format."}

Please provide an accurate, clear, and helpful response.`;

    // Display generated prompt

    document.getElementById("output").value = prompt;

}


// Copy Prompt Function

function copyPrompt() {

    let output = document.getElementById("output");

    if (output.value.trim() === "") {
        alert("Please generate a prompt first!");
        return;
    }

    navigator.clipboard.writeText(output.value)
        .then(function() {
            alert("Prompt copied successfully!");
        })
        .catch(function() {
            output.select();
            document.execCommand("copy");
            alert("Prompt copied!");
        });

}


// Clear All Function

function clearPrompt() {

    document.getElementById("role").value = "";

    document.getElementById("task").value = "";

    document.getElementById("context").value = "";

    document.getElementById("constraints").value = "";

    document.getElementById("format").value = "";

    document.getElementById("output").value = "";

}
