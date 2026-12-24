import React, { useEffect, useState } from "react";
 const ContactForm = ({onSubmit, existing}) =>{
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");

    useEffect(() => {
      if(existing) {
        setName(existing.name);
        setPhone(existing.phone);
        setEmail(existing.email);
      }
    }, [existing]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit({name, phone, email});
    setName("");
    setPhone("");
    setEmail("");

  };
  return (
    <section className="panel form-panel" aria-labelledby="form-title">
      <div className="panel-heading">
        <p className="eyebrow">Contact details</p>
        <h2 id="form-title">{existing ? "Edit contact" : "Add a contact"}</h2>
        <p className="panel-description">
          Save a name and the best way to get in touch.
        </p>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label className="form-field" htmlFor="contact-name">
          <span>Full name</span>
          <input
            id="contact-name"
            type="text"
            value={name}
            required
            placeholder="e.g. Alex Morgan"
            autoComplete="name"
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label className="form-field" htmlFor="contact-phone">
          <span>Phone number</span>
          <input
            id="contact-phone"
            type="text"
            value={phone}
            required
            placeholder="e.g. (555) 123-4567"
            autoComplete="tel"
            onChange={(e) => setPhone(e.target.value)}
          />
        </label>

        <label className="form-field" htmlFor="contact-email">
          <span>Email address</span>
          <input
            id="contact-email"
            type="email"
            value={email}
            required
            placeholder="e.g. alex@example.com"
            autoComplete="email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <button className="primary-button" type="submit">
          {existing ? "Update contact" : "Add contact"}
        </button>
      </form>
    </section>
  );

}; 

export default ContactForm;
