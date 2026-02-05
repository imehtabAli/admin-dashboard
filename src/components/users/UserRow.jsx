import { useNavigate } from "react-router-dom";

const UserRow = ({
  user,
  isEditing,
  editData,
  setEditData,
  onEdit,
  onSave,
  onDelete,
}) => {
  const navigate = useNavigate();

  function goToUserDetails() {
    navigate("/user-details", {
      state: { user },
    });
  }

  if (isEditing) {
    return (
      <li className="user-row editing">
        <input
          className="user-row-input"
          value={editData.firstName}
          onChange={(e) =>
            setEditData({ ...editData, firstName: e.target.value })
          }
        />
        <input
          className="user-row-input"
          value={editData.lastName}
          onChange={(e) =>
            setEditData({ ...editData, lastName: e.target.value })
          }
        />
        <input
          className="user-row-input"
          value={editData.email}
          onChange={(e) =>
            setEditData({ ...editData, email: e.target.value })
          }
        />
        <button className="btn save" onClick={() => onSave(user.id)}>
          Save
        </button>
      </li>
    );
  }

  return (
    <li className="user-row">
      <span className="user-info">
        <img src={user.image} alt="" /> <b>{user.firstName} {user.lastName} </b> -- {user.email}
      </span>

      <div className="user-actions">
        <button className="btn view" onClick={goToUserDetails}>
          View
        </button>
        <button className="btn edit" onClick={() => onEdit(user)}>
          Edit
        </button>
        <button className="btn delete" onClick={() => onDelete(user.id)}>
          Delete
        </button>
      </div>
    </li>
  );
};

export default UserRow;
