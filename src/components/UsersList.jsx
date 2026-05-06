import React, { use } from "react";

const UsersList = ({ usersPromise }) => {
  const users = use(usersPromise);

  return (
    <div>
      <h2 className="text-lg font-semibold">Users inside users list: {users.length}</h2>
      <div className="grid grid-cols-3 gap-4">
        {
          users.map(user => (
            <div key={user.id} className="p-4 border rounded">
              <h2 className="text-lg font-semibold">{user.name}</h2>  
              <p className="text-gray-600">{user.email}</p>
            </div>
          ))
        }
      </div>
    </div>
  );
};

export default UsersList;