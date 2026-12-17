import UserCard from './UserCard';

export default function UserList({ users }) {
  return (
    <ul className="user-list">
      {users.map((user) => (
        // Perduodamas tas pats objektas (ne kopija {...user}), kad React.memo veiktų
        <UserCard key={user.id} user={user} />
      ))}
    </ul>
  );
}
