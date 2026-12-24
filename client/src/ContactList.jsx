import React from "react";



const ContactList = ({contacts, onDelete, onEdit})=>{
    return (
        <section className="panel contacts-panel" aria-labelledby="contacts-title">
            <div className="list-heading">
                <div>
                    <p className="eyebrow">Your directory</p>
                    <h2 id="contacts-title">Contacts</h2>
                </div>
                <span className="contact-count">
                    {contacts.length} {contacts.length === 1 ? "contact" : "contacts"}
                </span>
            </div>
            {contacts.length === 0 ? (
                <div className="empty-state">
                    <p className="empty-state-title">No contacts yet</p>
                    <p className="empty-state-description">
                        Add your first contact with the form and it will appear here.
                    </p>
                </div>
            ) : (
                <ul className="contact-list">
                    {contacts.map((c) => (
                        <li className="contact-row" key={c._id}>
                            <div className="contact-info">
                                <strong className="contact-name">{c.name}</strong>
                                <div className="contact-meta">
                                    <span><span className="meta-label">Phone</span>{c.phone}</span>
                                    <span><span className="meta-label">Email</span>{c.email}</span>
                                </div>
                            </div>
                            <div className="contact-actions">
                                <button
                                    className="action-button edit-button"
                                    type="button"
                                    onClick={() => onEdit(c)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="action-button delete-button"
                                    type="button"
                                    onClick={() => onDelete(c._id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
    
export default ContactList;
