import { useState, useRef } from 'react';
import { usePhonebook } from '../context/PhonebookContext';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const { addContact } = usePhonebook();
  const nameInputRef = useRef(null); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !number.trim()) return;

    const added = await addContact(name.trim(), number.trim());
    if (added) {
      setName('');
      setNumber('');
      nameInputRef.current.focus(); 
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        ref={nameInputRef} 
        type="text"
        name="name"
        pattern="^[a-zA-Zа-яА-Я]+(([' -][a-zA-Zа-яА-Я ])?[a-zA-Zа-яА-Я]*)*$"
        title="Name may contain only letters, apostrophe, dash and spaces."
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        type="tel"
        name="number"
        pattern="\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}"
        title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
        required
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Phone number"
      />
      <button type="submit">Add contact</button>
    </form>
  );
}