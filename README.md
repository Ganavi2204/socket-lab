# Socket Lab

A simple real-time communication application built using **Node.js, Express and Socket.IO**.

## Features

### 1. Welcome
- Detects when a new client connects.
- Maintains online and total visitor counters.
- Sends a welcome message with the visitor number.

### 2. Shout
- Accepts text from the user.
- Converts the text into uppercase.
- Sends the response only to that client.

### 3. Add
- Accepts two numbers from the user.
- Calculates their sum.
- Handles invalid or empty inputs with an error message.

### 4. Disconnect
- Detects when a client disconnects.
- Decreases the online counter.
- Logs the socket ID and disconnect reason.

## Technologies Used
- Node.js
- Express.js
- Socket.IO
- HTML
- JavaScript

## Project Structure

```text
socket-lab/
├── public/
│   └── index.html
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## How to Run

1. Clone the repository:

```bash
git clone <your-repository-link>
```

2. Navigate to the project folder:

```bash
cd socket-lab
```

3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
node --watch index.js
```

5. Open your browser:

```text
http://localhost:3000
```

Open the application in two browser tabs to test multiple client connections.

## Testing

- Tested welcome messages using multiple browser tabs.
- Tested uppercase conversion using the Shout button.
- Tested addition using different number inputs.
- Tested invalid inputs.
- Tested client disconnection and online counter updates.

## What Was the Hardest Part?

Understanding how Socket.IO events work between the client and server was the most challenging part. Learning the difference between `socket.emit()` and `socket.on()`, handling client connections and disconnects, and sending responses to individual clients helped me understand real-time communication better.