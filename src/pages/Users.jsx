import { useEffect, useState, useMemo, useCallback } from "react";
import axiosApiData from "../api/axios";
import { getErrorMessage } from "../utils/errorHandler";
import SearchInput from "../components/users/SearchInput";
import UserForm from "../components/users/UserForm";
import UserRow from "../components/users/UserRow";

const Users = () => {
  /* -------------------- STATE -------------------- */
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const limit = 10;
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [newUser, setNewUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const [editingUserId, setEditingUserId] = useState(null);
  const [editData, setEditData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  /* -------------------- DEBOUNCE -------------------- */
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  /* -------------------- FETCH USERS -------------------- */
  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      setError(null);

      const skip = (page - 1) * limit;

      try {
        let url = `/users?limit=${limit}&skip=${skip}`;

        if (debouncedSearch.trim()) {
          url = `/users/search?q=${debouncedSearch}&limit=${limit}&skip=${skip}`;
        }

        const response = await axiosApiData.get(url);
        setUsers(response.data.users);
        setTotal(response.data.total);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, [page, debouncedSearch]);

  /* -------------------- useMemo -------------------- */
  const activeCount = useMemo(() => {
    return users.filter((u) => u.age < 50).length;
  }, [users]);

  /* -------------------- HANDLERS -------------------- */
  const handleDelete = useCallback(
    async (userId) => {
      const previousUsers = users;

      setUsers((prev) => prev.filter((u) => u.id !== userId));

      if (userId > 100) {
        return;
      } 
      try {
        await axiosApiData.delete(`/users/${userId || ""}`);
      } catch (err) {
        setUsers(previousUsers);
        alert(getErrorMessage(err));
      }
    },
    [users]
  );

  const handleCreateUser = async (e) => {
    e.preventDefault();

    if (!newUser.firstName || !newUser.email) {
      alert("First name and email required");
      return;
    }

    const tempUser = { id: Date.now(), ...newUser };
    const previousUsers = users;

    setUsers((prev) => [tempUser, ...prev]);

    try {
      const response = await axiosApiData.post("/users/add", newUser);
      setUsers((prev) =>
        prev.map((u) => (u.id === tempUser.id ? response.data : u))
      );
      setNewUser({ firstName: "", lastName: "", email: "" });
    } catch (err) {
      setUsers(previousUsers);
      alert(getErrorMessage(err));
    }
  };

  const startEdit = (user) => {
    setEditingUserId(user.id);
    setEditData({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
    });
  };

  const handleSaveEdit = async (userId) => {
    const previousUsers = users;

    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId ? { ...u, ...editData } : u
      )
    );

    setEditingUserId(null);

    try {
      await axiosApiData.put(`/users/${userId}`, editData);
    } catch (err) {
      setUsers(previousUsers);
      alert(getErrorMessage(err));
    }
  };

  /* -------------------- UI STATES -------------------- */
  if (loading) {
    return (
      <ul className="users-skeleton">
        {Array.from({ length: 10 }).map((_, i) => (
          <li key={i} className="skeleton-row" />
        ))}
      </ul>
    );
  }

  if (error) return <p className="error-text">{error}</p>;

  return (
    <section className="users-page">
      <h2 className="users-title">Users</h2>

      <p className="users-subtitle">
        Active Users: <strong>{activeCount}</strong>
      </p>

      <SearchInput value={search} onChange={setSearch} />

      <UserForm
        newUser={newUser}
        setNewUser={setNewUser}
        onSubmit={handleCreateUser}
      />

      {users.length === 0 ? (
        <p className="empty-text">No users found.</p>
      ) : (
        <ul className="users-list">
          {users.map((user) => (
            <UserRow
              key={user.id}
              user={user}
              isEditing={editingUserId === user.id}
              editData={editData}
              setEditData={setEditData}
              onEdit={startEdit}
              onSave={handleSaveEdit}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}

      <div className="pagination">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
        >
          Prev
        </button>

        <span>Page {page}</span>

        <button
          disabled={page * limit >= total}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </section>
  );
};

export default Users;
