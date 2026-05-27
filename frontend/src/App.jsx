import "./styles/app.css";

import ContactForm from "./components/ContactForm";

function App() {
  return (
    <div className="app">
      <div className="container">
        <h1>She Can Foundation</h1>

        <p className="subtitle">
          Contact / Registration Form
        </p>

        <ContactForm />
      </div>
    </div>
  );
}

export default App;