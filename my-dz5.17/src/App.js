import { PhonebookProvider } from './context/PhonebookContext';
import './App.css';
import ContactList from './Components/ContactList';
import Filter from './Components/Filter';
import ContactForm from './Components/ContactForm';

function App() {
  return (
    <PhonebookProvider>
      <div className="container">
        <h1 className="title">Phonebook</h1>
        <ContactForm />

        <h2 className="subtitle">Contacts</h2>
        <Filter />
        <ContactList />
      </div>
    </PhonebookProvider>
  );
}

export default App;