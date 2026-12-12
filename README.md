# 🚀 Dev Stack

### Explore Technologies. Build Your Stack. Grow as a Developer.

Dev Stack is a simple and interactive web application that helps developers explore different technologies and build their own technology stack. It provides useful information about programming languages, frontend, backend, databases, styling tools, and more.

Users can explore technology cards, check their difficulty levels and ratings, and add their favorite technologies to a personal stack.

---

## 🌐 Live Website

[Visit Dev Stack](YOUR_LIVE_WEBSITE_LINK)

## 📸 Project Preview

<!-- Add your project screenshot here -->
![Dev Stack Preview](YOUR_SCREENSHOT_LINK)

---

## 🛠️ Technologies Used

The project is built using the following technologies:

- **React.js** – To build reusable and interactive UI components.
- **JavaScript (ES6+)** – To handle application logic and functionality.
- **Tailwind CSS** – To create a clean and responsive design.
- **React-Toastify** – To show notifications and alerts.
- **JSON** – To store and manage technology information.
- **React Hooks** – To manage state and handle side effects.

---

## ✨ Key Features

### 1. Explore Technologies
Browse different technologies through well-designed cards. Each card displays its name, icon, category, description, difficulty level, and rating.

### 2. Build Your Own Stack
Add your favorite technologies to your personal stack. You can remove individual items or clear the entire stack whenever you want. Duplicate items are not allowed.

### 3. Responsive and Interactive Design
Enjoy a clean and user-friendly interface across mobile, tablet, and desktop devices. Toast notifications provide feedback whenever you add or remove technologies.

---

## 📂 Project Structure

```text
Dev-Stack/
│
├── public/
│   └── technologies.json
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── package.json
└── README.md
```

---

## ⚙️ How to Run Locally

Follow these steps to run the project on your computer.

**1. Clone the repository**

```bash
git https://github.com/littlebox1717/Assignment-5
```

**2. Open the project folder**

```bash
cd react-app
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Now open the local URL shown in your terminal to explore Dev Stack.

---

# 📚 React Questions & Answers

### 1. What is JSX, and why is it used in React?

JSX stands for JavaScript XML. It allows us to write HTML-like code inside JavaScript.

We use JSX in React because it makes UI code easier to read, write, and manage.

### 2. What is the difference between props and state?

- **Props:** Props are used to pass data from a parent component to a child component. A child component should not directly change its props.
- **State:** State is data managed inside a component. When state changes, React updates the UI.

In simple words, props pass data between components, while state manages changing data.

### 3. What does the `useState` hook do, and where did you use it in this project?

The `useState` hook allows us to store and update data inside a functional component.

In this project, I used it to manage the selected technologies in the stack. Whenever a user adds or removes a technology, the state changes and React updates the UI.And also create a count by using `useState` hook.

### 4. What does the `useEffect` hook do, and why did you need it to load the JSON data?

The `useEffect` hook is used to perform side effects in a component.

we can use it to fetch technology data from the local JSON file when the application loads. It also helps manage the loading state while the data is being fetched.

### 5. Why does every item in a `.map()` list need a unique `key` prop?

React uses the `key` prop to identify each item in a list.

A unique key helps React understand which items have been added, removed, or updated. It makes UI updates more accurate and efficient.

### 6. What is conditional rendering? Show one place you used it.

Conditional rendering means showing different UI elements based on a condition.

In this project, I used it in the Your Stack section.

- If the stack is empty, an empty message is displayed.
- If technologies are selected, the selected items are displayed instead.

### 7. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?

A parent component passes data to a child using props.

To send information back, the parent can pass a function as a prop. The child calls that function when an event happens.

For example, the technology card can call a function passed by its parent when the user clicks the Add to Stack button.

---

## 👨‍💻 Developer

**Built with ❤️ and React.js**

Dev Stack is a learning project created to practice React fundamentals, component-based development, state management, and responsive web design.

---

⭐ If you find this project useful, feel free to explore the repository and share your feedback!

