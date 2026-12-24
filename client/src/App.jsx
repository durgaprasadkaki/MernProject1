import React from "react";
import API from "./api";
import "./App.css";
import { useState, useEffect } from "react";
import ContactForm from "./ContactForm";
import ContactList from "./ContactList";

const App = () => {
  const [contacts, setContacts] = useState([]);
  const [editContact, setEditContact] = useState(null);
  console.log(editContact );
  //Load all contacts
  const fetchContacts = async () => {
    const res = await API.get("/");
    setContacts(res.data);
  };
  

  useEffect(() => {
    fetchContacts();
  }, []);


  //Add new Contact
  const addContact = async (data) => {
    await API.post("/", data);
    fetchContacts(); // Refresh the contact list
  };
  
  //Delete Contact
  const deleteContact = async (id) => {
    await API.delete(`/${id}`);
    fetchContacts(); // Refresh the contact list
  };

  //Update Contact
  const updateContact = async (data) => {
    await API.put(`/${editContact._id}`, data);
    setEditContact(null); // Clear the edit state
    fetchContacts(); // Refresh the contact list
    
  };

    
  return (
    <div className="app-shell">
      <div className="app-container">
        <header className="page-header">
          <p className="eyebrow">Personal directory</p>
          <h1>Contact Manager</h1>
          <p className="page-description">
            Keep the people who matter organized and easy to reach.
          </p>
        </header>
        <main className="contact-layout">
      <ContactForm onSubmit={editContact ? updateContact : addContact} existing = {editContact  } />
      <ContactList contacts={contacts} onDelete = {deleteContact } onEdit = {setEditContact}  />   
        </main>
        <footer className="page-footer">Your contacts, all in one place.</footer>
      </div>
    </div>
  );
};

export default App;
