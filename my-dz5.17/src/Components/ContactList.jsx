import ContactItem from './ContactItem';
import { usePhonebook } from '../context/PhonebookContext';

export default function ContactList() {
  const { filteredContacts, deleteContact } = usePhonebook();

  if (filteredContacts.length === 0) {
    return <p className="empty-message">No contacts found.</p>;
  }

  return (
    <ul>
      {filteredContacts.map(contact => (
        <ContactItem key={contact.id} contact={contact} onDelete={deleteContact} />
      ))}
    </ul>
  );
}