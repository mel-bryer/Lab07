// TASK B2: Implement POST with fetch (Send Message)
// Requirements:
// 1) Validate input (if empty → show “Please type a message first.”)
// 2) Show status: “Sending…”
// 3) Send POST request to: https://httpbin.org/post
// 4) Include:
//    - method: "POST"
//    - headers: { "Content-Type": "application/json" }
//    - body: JSON.stringify({ message, createdAt })
// 5) Parse response JSON and display what you sent (echoed JSON)
//
// Output requirements:
// - Show “Sent successfully.” on success
// - Show error message on failure
// - Display JSON nicely formatted: JSON.stringify(obj, null, 2)

// 0) Access HTML elements
const inputMessage = document.getElementById("msg");
const sendBtn = document.getElementById("btnSend");
const statusDiv = document.getElementById("status");
const resultPre = document.getElementById("output");
const clearBtn = document.getElementById("btnClear");

// 1) Add click event listener
sendBtn.addEventListener("click", async () => {
    // 2) Read and trim the input value
    const message = inputMessage.value.trim();

    // 3) Validate input: if empty -> show warning and stop
    if (!message) {
        statusDiv.textContent = "Please type a message first.";
        return;
    }

    // 4) UI: show sending state + disable button + clear previous output
    statusDiv.textContent = "Sending...";
    resultPre.textContent = "";
    sendBtn.disabled = true;

    try {
        // 5) Send POST request using fetch()
        const res = await fetch("https://httpbin.org/post", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message,
                createdAt: new Date().toISOString()
            })
        });

        // 6) Check res.ok
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

        // 7) Parse JSON response
        const data = await res.json();

        // 8) Display echoed JSON (nicely formatted)
        resultPre.textContent = JSON.stringify(data.json, null, 2);

        // 9) Success message
        statusDiv.textContent = "Sent successfully.";
        inputMessage.value = ""; // Clear input on success

    } catch (err) {
        // 10) Error message
        statusDiv.textContent = `Error: ${err.message}`;
    } finally {
        // 11) Re-enable button
        sendBtn.disabled = false;
    }
});

// Bonus: Clear Logic
clearBtn.addEventListener("click", () => {
    statusDiv.textContent = "...";
    resultPre.textContent = "";
    inputMessage.value = "";
});