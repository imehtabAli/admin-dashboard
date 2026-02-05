import { useLocation } from "react-router-dom";

const UserDetails = () => {
  const { state } = useLocation();
  const user = state?.user;

  if (!user) {
    return <p className="error-text">No user data found</p>;
  }

  return (
    <section className="user-details">
      <div className="user-details-card">
        <div className="user-header">
          <img
            className="user-avatar"
            src={user.image}
            alt={user.firstName}
          />

          <div>
            <h2 className="user-name">
              {user.firstName} {user.lastName}
            </h2>
            <p className="user-email">{user.email}</p>
          </div>
        </div>

        <div className="user-info-grid">
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Gender:</strong> {user.gender}</p>
          <p><strong>Blood Group:</strong> {user.bloodGroup}</p>
        </div>

        <div className="user-section">
          <h3>Address</h3>
          <p>
            {user.address?.address}, {user.address?.city},{" "}
            {user.address?.state} - {user.address?.postalCode}
          </p>
        </div>

        <div className="user-section">
          <h3>Company</h3>
          <p>{user.company?.name}</p>
          <p>{user.company?.title}</p>
        </div>
      </div>
    </section>
  );
};

export default UserDetails;
