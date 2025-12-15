import { useState, useEffect } from 'react';
import './App.css'; 
import ContactList from './Components/ContactList';
import Filter from './Components/Filter';
import ContactForm from './Components/ContactForm';

function App() {
  const [contacts, setContacts] = useState(() => {
    const saved = localStorage.getItem('contacts');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
      { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
      { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
      { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' },
    ];
  });

  const [filter, setFilter] = useState('');

  useEffect(() => {
    localStorage.setItem('contacts', JSON.stringify(contacts));
  }, [contacts]);

  const addContact = async (name, number) => {
    const normalizedName = name.toLowerCase();
    if (contacts.some(contact => contact.name.toLowerCase() === normalizedName)) {
      alert(`${name} is already in contacts.`);
      return;
    }

    const { nanoid } = await import('nanoid');
    const newContact = { id: nanoid(), name: name.trim(), number: number.trim() };
    setContacts(prev => [...prev, newContact]);
  };

  const deleteContact = (id) => {
    setContacts(prev => prev.filter(contact => contact.id !== id));
  };

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="title">Phonebook</h1>
      <ContactForm onAdd={addContact} />

      <h2 className="subtitle">Contacts</h2>
      {contacts.length > 0 ? (
        <>
          <Filter  value={filter} onChange={setFilter} />
          <ContactList contacts={filteredContacts} onDelete={deleteContact} />
        </>
      ) : (
        <p className="empty-message">Your phonebook is empty.</p>
      )}
    </div>
  );
}

export default App;