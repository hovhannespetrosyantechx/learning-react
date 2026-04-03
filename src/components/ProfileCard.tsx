type ProfileCardProps = {
  picture: string,
  name: string,
  role: string,
};

const ProfileCard = ({ name, role, picture}: ProfileCardProps) =>{
    
  return (
    <div className="card">
      <img src={picture} alt="member of the team" />
      <h2>{name}</h2>
      <p>{role}</p>
    </div>
  );
};

export default ProfileCard;
