import React from "react";

const ProfileSection = ({ title, content }) => {
  return (
    <div>
      <h2 className="mx-4 my-2">{title}</h2>
      {content}
    </div>
  );
};

export default ProfileSection;
