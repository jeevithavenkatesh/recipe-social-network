import React from "react";

function Profile() {
  return (
    <div className="container mt-5">

      <div className="card p-4 shadow">

        <h2>User Profile</h2>

        <hr />

        <h4>Demo User</h4>

        <p>Email: demo@gmail.com</p>

        <p>Total Recipes: 3</p>

        <button className="btn btn-primary">
          Edit Profile
        </button>

      </div>

    </div>
  );
}

export default Profile;