import React from 'react';

const UsersPage = async () => {

    const res = await fetch('http://localhost:8000/users');
    const users = await res.json();

    console.log(users, 'users');

    return (
        <div className="p-4">
            <h1 className="text-2xl font-semibold mb-4">Users: {users.length}</h1>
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

export default UsersPage;