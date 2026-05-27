import { useState } from "react";

import API from "../services/api";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // email validation
    if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(
        formData.email
      )
    ) {
      alert("Invalid email address");
      return;
    }

    try {
      await API.post("/contacts", formData);

      alert("Form Submitted Successfully");

      setFormData({
        name: "",
        email: "",
        message: ""
      });
    } catch (error) {
      console.log(error);

      alert("Something went wrong");
    }
  };

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <textarea
        name="message"
        placeholder="Enter Message"
        rows="5"
        value={formData.message}
        onChange={handleChange}
        required
      />

      <button type="submit">
        Submit
      </button>
    </form>
  );
}

export default ContactForm;