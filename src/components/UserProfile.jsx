import React from "react";

const UserProfile = ({ user }) => {
  return (
    <div className="mx-auto mt-10 max-w-md rounded-xl bg-white p-6 shadow-md">
      <h1 className="mb-5 text-2xl font-bold">User Profile</h1>

      <div className="space-y-3">
        <p>
          <span className="font-semibold">Name:</span> {user.name}
        </p>

        <p>
          <span className="font-semibold">Email:</span> {user.email}
        </p>
      </div>
    </div>
  );
};

export default UserProfile;