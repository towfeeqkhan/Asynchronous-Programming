// Synchronous

// In synchronous programming, tasks are executed one after another, in the order they appear in the code.

// Each line waits for the previous one to finish before running.

console.log("task 1");
console.log("task 2");
console.log("task 3");

//

//

// Asynchronous programming
// Long running task happening in the background
// Tasks don’t block each other

console.log("task 1");

setTimeout(() => {
  console.log("task 2");
}, 5000);

console.log("task 3");

//

//

// Callback
// A callback is simply a function passed as an argument to another function
// so that it can be executed later — usually after an asynchronous task finishes.

function greeting(name, callback) {
  setTimeout(() => {
    const greeting = `Hello ${name}`;
    callback(greeting);
  }, 1000);
}

greeting("Towfeeq", (message) => {
  console.log(message);
});

// OR

function logGreeting(message) {
  console.log(message);
}

greeting("Towfeeq", logGreeting);

//

//

// Callback Hell
// Nested callbacks
// When we have multiple async operations that depend on each other,
// callbacks become deeply nested, hard to read, difficult to maintain and Error handling is messy

function getUser(userId, callback) {
  setTimeout(() => {
    console.log("Step 1: Got User");
    // Pass (error, data) to the callback
    callback(null, { id: userId, name: "Towfeeq" });
  }, 500);
}

function getPosts(userId, callback) {
  setTimeout(() => {
    console.log("Step 2: Got Posts");
    callback(null, [
      { id: 1, title: "Post 1" },
      { id: 2, title: "Post 2" },
    ]);
  }, 500);
}

function getComments(postId, callback) {
  setTimeout(() => {
    console.log("Step 3: Got Comments");
    callback(null, [{ text: "Great post!" }, { text: "I agree!" }]);
  }, 500);
}

// --- The "Callback Hell" ---

function fetchAllData(userId) {
  console.log("Starting data fetch...");

  // Get user
  getUser(userId, (err1, user) => {
    if (err1) {
      console.log("error getting user", err1);
      return;
    }

    console.log("User:", user);

    getPosts(user.id, (err2, posts) => {
      if (err2) {
        console.log("error getting posts", err2);
        return;
      }

      console.log("Posts:", posts);

      getComments(userId, (err3, comments) => {
        if (err3) {
          console.error("error getting comments", err3);
          return;
        }

        console.log("Comments found:", comments);
        console.log("--- All data fetched successfully! ---");
      });
    });
  });
}

fetchAllData(7);

//

//

// Promise
// it is an object that represents the future value of async operation
// promise has 3 states [ pending, fulfilled(resolve) and rejected(reject) ]

let promise1 = new Promise((resolve, reject) => {
  setTimeout(() => resolve("Data received✅"), 1000);
});

// handle promise (success)
promise1.then((result) => console.log(result));

// We can use reject and .catch() to handle errors.
let promise2 = new Promise((resolve, reject) => {
  setTimeout(() => reject("Failed to fetch"), 1500);
});

promise2.then((result) => console.log(result)).catch((err) => console.log(err));

// .finally() block runs code whether promise succeeds or fails.

promise1
  .then((result) => console.log(result))
  .catch((err) => console.log(err))
  .finally(() => console.log("Operation finished"));

//

//

// Chaining Promises
// This is how Promises remove “callback hell”
// you can chain multiple .then() calls sequentially instead of nesting.

function getUser(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id: userId, name: "Towfeeq" }), 500);
  });
}

function getPosts(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve([{ title: "post 1" }, { title: "post 2" }]), 700);
  });
}

function fetchAndDisplayData(userId) {
  console.log("Fetching user data...");
  getUser(userId)
    .then((user) => {
      console.log("User:", user);

      console.log("Fetching user posts...");

      return getPosts(user.id);
    })
    .then((posts) => {
      console.log("Posts:", posts);
      console.log("All data fetched successfully");
    })
    .catch((error) => {
      console.log(error);
    });
}

fetchAndDisplayData(7);

//

//

// Promise using Async/Await
// To make async code look even more synchronous, ES8 introduced async/await syntax
// built on top of Promises.

async function fetchData() {
  try {
    let promise = new Promise((resolve, reject) => {
      setTimeout(() => resolve("Data received ✅"), 1000);
    });

    const result = await promise;
    console.log(result);
  } catch (err) {
    console.log(err);
  } finally {
    console.log("Operation finished");
  }
}

fetchData();

//

//

// Chaining Promises using Async/Await

function getUser(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id: userId, name: "Towfeeq" }), 500);
  });
}

function getPosts(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve([{ title: "post 1" }, { title: "post 2" }]), 700);
  });
}

async function fetchAndDisplayData(userId) {
  try {
    console.log("Fetching user data...");
    const user = await getUser(userId);
    console.log("User:", user);

    console.log("Fetching user posts...");
    const posts = await getPosts(user.id);
    console.log("Posts:", posts);

    console.log("All data fetched successfully");
  } catch (error) {
    console.log(error);
  }
}

fetchAndDisplayData(7);

//

//

//

//

//
// Fetch user data from GitHub API
async function fetchUserData(username) {
  try {
    const response = await fetch(`https://api.github.com/users/${username}`);

    const data = await response.json();

    // Log user details
    console.log("✅ User Data:");
    console.log(`👤 Name: ${data.name}`);
    console.log(`📍 Location: ${data.location}`);
    console.log(`📦 Public Repos: ${data.public_repos}`);
    console.log(`🔗 Profile: ${data.html_url}`);
  } catch (error) {
    console.log(error);
  } finally {
    console.log("Operation finished");
  }
}

fetchUserData("towfeeqkhan");
