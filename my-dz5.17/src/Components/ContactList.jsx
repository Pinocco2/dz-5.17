import ContactItem from './ContactItem';

export default function ContactList({ contacts, onDelete }) {
  if (contacts.length === 0) {
    return <p>No contacts found.</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {contacts.map(contact => (
        <ContactItem key={contact.id} contact={contact} onDelete={onDelete} />
      ))}
    </ul>
  );
}