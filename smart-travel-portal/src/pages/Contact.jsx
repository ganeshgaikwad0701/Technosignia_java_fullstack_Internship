
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    destination: "",
    travelDate: "",
    travelers: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData({
    ...formData,
    [name]: value,
  });

  // Hide success message when user starts editing
  setSuccess("");
};

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.destination) {
      newErrors.destination = "Please select a destination";
    }

    if (!formData.travelDate) {
      newErrors.travelDate = "Travel date is required";
    } else if (
      formData.travelDate < new Date().toLocaleDateString("en-CA")
    ) {
      newErrors.travelDate = "Please select today or a future date";
    }

    if (!formData.travelers || Number(formData.travelers) < 1) {
      newErrors.travelers = "At least one traveler is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSuccess("Your travel inquiry has been submitted successfully!");

      setFormData({
        name: "",
        email: "",
        destination: "",
        travelDate: "",
        travelers: "",
        message: "",
      });
    } else {
      setSuccess("");
    }
  };

  return (
    <div className="page inquiry-page">

      <h1>Plan Your Next Adventure ✈️</h1>
      <p>Tell us about your dream trip. We'll help you plan it!</p>

      <form className="inquiry-form" onSubmit={handleSubmit}>

        {/* Name and Email - Two Columns */}
        <div className="form-row">

          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && (
              <p className="form-error">{errors.name}</p>
            )}
          </div>

          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && (
              <p className="form-error">{errors.email}</p>
            )}
          </div>

        </div>

        {/* Destination */}
        <select
          name="destination"
          value={formData.destination}
          onChange={handleChange}
        >
          <option value="">Select Destination</option>
          <option value="Goa">Goa</option>
          <option value="Manali">Manali</option>
          <option value="Jaipur">Jaipur</option>
          <option value="Kerala">Kerala</option>
        </select>
        {errors.destination && (
          <p className="form-error">{errors.destination}</p>
        )}

        {/* Travel Date */}
        <input
          type="date"
          name="travelDate"
          value={formData.travelDate}
          min={new Date().toLocaleDateString("en-CA")}
          onChange={handleChange}
        />
        {errors.travelDate && (
          <p className="form-error">{errors.travelDate}</p>
        )}

        {/* Number of Travelers */}
        <input
          type="number"
          name="travelers"
          placeholder="Number of Travelers"
          min="1"
          value={formData.travelers}
          onChange={handleChange}
        />
        {errors.travelers && (
          <p className="form-error">{errors.travelers}</p>
        )}

        {/* Message */}
        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
        />
        {errors.message && (
          <p className="form-error">{errors.message}</p>
        )}

        <button type="submit">Submit Inquiry</button>

        {success && (
          <p className="form-success">{success}</p>
        )}

      </form>
    </div>
  );
}

export default Contact;
