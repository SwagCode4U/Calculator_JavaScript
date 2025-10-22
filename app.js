// Import the Express framework
const express = require('express');
// Create an instance of an Express application
const app = express();
// Import the path module for handling file paths
const path = require('path');

// Serve static files from the 'public' directory
app.use(express.static('public'));
// Parse incoming JSON requests
app.use(express.json());

// Define a POST route to handle calculations
app.post('/calculate', (req, res) => {
    // Destructure num1, num2, and operation from the request body
    const { num1, num2, operation } = req.body;
    let result;

    // Use a switch statement to determine which operation to perform
    switch (operation) {
        case 'add':
            // Perform addition
            result = parseFloat(num1) + parseFloat(num2);
            break;
        case 'subtract':
            // Perform subtraction
            result = parseFloat(num1) - parseFloat(num2);
            break;
        case 'multiply':
            // Perform multiplication
            result = parseFloat(num1) * parseFloat(num2);
            break;
        case 'divide':
            // Perform division, check if num2 is not zero to avoid division by zero
            result = parseFloat(num2) !== 0 ? parseFloat(num1) / parseFloat(num2) : 'Error';
            break;
        default:
            // Handle invalid operations
            result = 'Invalid operation';
    }

    // Send the result back as a JSON response
    res.json({ result });
});

// Define a GET route for the home page
app.get('/', (req, res) => {
    // Send the index.html file located in the 'public' directory
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Set the port to either the environment variable PORT or 3000
const PORT = process.env.PORT || 3010;
// Start the server and listen on the specified port
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});