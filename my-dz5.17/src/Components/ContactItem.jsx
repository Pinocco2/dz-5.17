export default function ContactItem({ contact, onDelete }) {
  return (
    <li style={{ marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span>
        {contact.name}: {contact.number}
      </span>
      <button onClick={() => onDelete(contact.id)} style={{ padding: '4px 8px' }}>
        Delete
      </button>
    </li>
  );
}
