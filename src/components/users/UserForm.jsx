const UserForm = ({ newUser, setNewUser, onSubmit }) => {
  return (
    <form className="user-form" onSubmit={onSubmit}>
      <input
        className="user-form-input"
        placeholder="First name"
        value={newUser.firstName}
        onChange={(e) =>
          setNewUser({ ...newUser, firstName: e.target.value })
        }
      />

      <input
        className="user-form-input"
        placeholder="Last name"
        value={newUser.lastName}
        onChange={(e) =>
          setNewUser({ ...newUser, lastName: e.target.value })
        }
      />

      <input
        className="user-form-input"
        placeholder="Email"
        value={newUser.email}
        onChange={(e) =>
          setNewUser({ ...newUser, email: e.target.value })
        }
      />

      <button className="user-form-button" type="submit">
        Add User
      </button>
    </form>
  );
};

export default UserForm;
