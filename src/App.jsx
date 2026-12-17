import { useCallback, useEffect, useMemo, useState } from 'react';
import SearchBar from './components/SearchBar';
import UserList from './components/UserList';
import './App.css';

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchText, setSearchText] = useState('');

  // Duomenų įkėlimas vieną kartą, kai komponentas prijungiamas
  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        const res = await fetch('/users.json', { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadUsers();
    return () => controller.abort();
  }, []);

  // useCallback: ta pati funkcijos nuoroda tarp atvaizdavimų
  const onSearchChange = useCallback((text) => {
    setSearchText(text);
  }, []);

  // useMemo: filtruojama tik pasikeitus users arba searchText
  const filteredUsers = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    if (!query) return users;
    return users.filter((user) => user.name.toLowerCase().includes(query));
  }, [users, searchText]);

  if (loading) return <p className="status">Kraunami naudotojai…</p>;
  if (error) return <p className="status error">Nepavyko įkelti naudotojų: {error}</p>;

  return (
    <main className="app">
      <h1>Naudotojų katalogas</h1>
      <SearchBar value={searchText} onSearchChange={onSearchChange} />
      <p className="count">
        Rodoma: {filteredUsers.length} iš {users.length}
      </p>
      {filteredUsers.length === 0 ? (
        <p className="status">Naudotojų nerasta.</p>
      ) : (
        <UserList users={filteredUsers} />
      )}
    </main>
  );
}
