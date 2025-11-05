# Node.js MongoDB Connect

This repository demonstrates how to connect a Node.js application to a MongoDB database. It includes sample code and instructions for setting up and running the connection locally.

## Features

- Node.js MongoDB connection example
- Simple codebase for learning and reference
- Instructions for setup and usage

## Prerequisites

- [Node.js](https://nodejs.org/) installed (version 14 or later recommended)
- [MongoDB](https://www.mongodb.com/) running locally or remotely
- npm (comes with Node.js)

## Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/<your-username>/<your-repo>.git
   cd <your-repo>
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

## Usage

1. **Set up MongoDB URI**

   Create a `.env` file in the root directory and add your MongoDB connection string:

   ```
   MONGODB_URI=mongodb://localhost:27017/test
   ```

2. **Run the application**

   ```bash
   node index.js
   ```

   The app will attempt to connect to your MongoDB server. Successful connection will be logged in the console.

## Example Code

```js
const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGODB_URI;

async function main() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    console.log('Connected successfully to MongoDB');
    // Perform database operations here
  } catch (error) {
    console.error('Connection failed', error);
  } finally {
    await client.close();
  }
}

main();
```

## Branch Info

This code is pushed to the branch `nodejs-mongodb-connect` with:

```bash
git push -u origin nodejs-mongodb-connect
```

