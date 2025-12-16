import { createContext, useContext, useState, useEffect } from 'react';

const PhonebookContext = createContext();

export function PhonebookProvider({ children }) {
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
    if (contacts.some(c => c.name.toLowerCase() === normalizedName)) {
      alert(`${name} is already in contacts.`);
      return false;
    }
    const { nanoid } = await import('nanoid');
    const newContact = { id: nanoid(), name: name.trim(), number: number.trim() };
    setContacts(prev => [...prev, newContact]);
    return true;
  };

  const deleteContact = (id) => {
    setContacts(prev => prev.filter(c => c.id !== id));
  };

  const filteredContacts = contacts.filter(c =>
    c.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <PhonebookContext.Provider value={{
      contacts,
      filter,
      setFilter,
      addContact,
      deleteContact,
      filteredContacts
    }}>
      {children}
    </PhonebookContext.Provider>
  );
}

export const usePhonebook = () => useContext(PhonebookContext);