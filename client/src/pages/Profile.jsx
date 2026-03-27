import React, { useContext, useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import { UserContext } from "../Components/Context";

const Profile = () => {

  const { user } = useContext(UserContext);
  const [profile, setProfile] = useState(null);

  useEffect(() => {


    const fetchProfile = async () => {
        

      const res = await fetch("http://localhost:5000/api/user/profile?email=" + user);

      const data = await res.json();
      console.log(data);
      

      setProfile(data.data);
    };

    fetchProfile();



  },[]);

  return (
    <>
      <Navbar />

      {profile && (
        <div>
          <h2>Name: {profile.name}</h2>
          <h3>Email: {profile.email}</h3>
        </div>
      )}

    </>
  );
};

export default Profile;
