// API Configuration
let apiBaseUrl = 'http://localhost:3000/api';

// DOM Elements
const apiUrlInput = document.getElementById('apiUrl');
const testConnectionBtn = document.getElementById('testConnection');
const connectionStatus = document.getElementById('connectionStatus');
const dataInput = document.getElementById('dataInput');
const sendDataBtn = document.getElementById('sendData');
const fetchDataBtn = document.getElementById('fetchData');
const dataStatus = document.getElementById('dataStatus');
const responseDisplay = document.getElementById('responseDisplay');

// Update API base URL when input changes
apiUrlInput.addEventListener('change', (e) => {
    apiBaseUrl = e.target.value.trim();
});

// Initialize API base URL from input
apiBaseUrl = apiUrlInput.value.trim();

// Utility function to show status messages
function showStatus(element, message, type = 'info') {
    element.textContent = message;
    element.className = `status-message ${type}`;
    element.style.display = 'block';
}

// Utility function to display response
function displayResponse(data) {
    responseDisplay.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
}

// Utility function to add loading spinner
function setLoading(button, isLoading) {
    if (isLoading) {
        button.disabled = true;
        const spinner = document.createElement('span');
        spinner.className = 'spinner';
        button.appendChild(spinner);
    } else {
        button.disabled = false;
        const spinner = button.querySelector('.spinner');
        if (spinner) {
            spinner.remove();
        }
    }
}

// Test connection to backend
async function testConnection() {
    setLoading(testConnectionBtn, true);
    showStatus(connectionStatus, 'Testing connection...', 'info');

    try {
        const response = await fetch(`${apiBaseUrl}/health`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (response.ok) {
            const data = await response.json();
            showStatus(connectionStatus, `✓ Connection successful! Status: ${response.status}`, 'success');
            displayResponse(data);
        } else {
            showStatus(connectionStatus, `✗ Connection failed with status: ${response.status}`, 'error');
            displayResponse({ error: 'Connection failed', status: response.status });
        }
    } catch (error) {
        showStatus(connectionStatus, `✗ Error: ${error.message}`, 'error');
        displayResponse({ error: error.message, tip: 'Make sure your backend server is running' });
    } finally {
        setLoading(testConnectionBtn, false);
    }
}

// Send data to backend
async function sendData() {
    const data = dataInput.value.trim();

    if (!data) {
        showStatus(dataStatus, 'Please enter some data first', 'error');
        return;
    }

    setLoading(sendDataBtn, true);
    showStatus(dataStatus, 'Sending data...', 'info');

    try {
        // Try to parse as JSON, otherwise send as plain text
        let payload;
        try {
            payload = JSON.parse(data);
        } catch {
            payload = { data: data };
        }

        const response = await fetch(`${apiBaseUrl}/data`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        if (response.ok) {
            const responseData = await response.json();
            showStatus(dataStatus, '✓ Data sent successfully!', 'success');
            displayResponse(responseData);
        } else {
            showStatus(dataStatus, `✗ Failed to send data: ${response.status}`, 'error');
            const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
            displayResponse(errorData);
        }
    } catch (error) {
        showStatus(dataStatus, `✗ Error: ${error.message}`, 'error');
        displayResponse({ error: error.message });
    } finally {
        setLoading(sendDataBtn, false);
    }
}

// Fetch data from backend
async function fetchData() {
    setLoading(fetchDataBtn, true);
    showStatus(dataStatus, 'Fetching data...', 'info');

    try {
        const response = await fetch(`${apiBaseUrl}/data`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (response.ok) {
            const data = await response.json();
            showStatus(dataStatus, '✓ Data fetched successfully!', 'success');
            displayResponse(data);
        } else {
            showStatus(dataStatus, `✗ Failed to fetch data: ${response.status}`, 'error');
            const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
            displayResponse(errorData);
        }
    } catch (error) {
        showStatus(dataStatus, `✗ Error: ${error.message}`, 'error');
        displayResponse({ error: error.message });
    } finally {
        setLoading(fetchDataBtn, false);
    }
}

// Event listeners
testConnectionBtn.addEventListener('click', testConnection);
sendDataBtn.addEventListener('click', sendData);
fetchDataBtn.addEventListener('click', fetchData);

// Allow Enter key to send data in textarea
dataInput.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
        sendData();
    }
});

// Initial message
console.log('Frontend application loaded successfully!');
console.log('API Base URL:', apiBaseUrl);
