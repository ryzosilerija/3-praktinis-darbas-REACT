import { memo } from 'react';

function UserCard({ user }) {
  // Atkomentuokite, kad konsolėje matytumėte, kurios kortelės persipiešia:
  // console.log('render UserCard', user.id);
  return (
    <li className="user-card">
      <h2>{user.name}</h2>
      <p>✉️ {user.email}</p>
      <p>📍 {user.city}</p>
    </li>
  );
}

// React.memo: kortelė neatvaizduojama iš naujo, jei user nuoroda nepasikeitė
export default memo(UserCard);
