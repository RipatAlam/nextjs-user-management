import UsersList from "@/components/UsersList";
import React, { Suspense } from "react";

//const res = await fetch('http://localhost:8000/users');
//const users = await res.json();

const getUsers = async () => {
  const res = await fetch("http://localhost:8000/users");
  const users = await res.json();
  return users;
};
const Users2Page = async () => {
  const usersPromise = getUsers();

  return (
    <div>
      <h1>Users2: with Suspense</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <UsersList usersPromise={usersPromise} />
      </Suspense>
    </div>
  );
};

export default Users2Page;
