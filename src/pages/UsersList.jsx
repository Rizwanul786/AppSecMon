
import React, { useCallback, useEffect, useMemo, useState } from "react";
import ScannerSidebar from "../components/ScannerSidebar.jsx";
import "./UsersList.css";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://15.135.70.160";

const API_URL = `${API_BASE_URL}/api/auth/admin/users`;

function formatDate(date) {
  if (!date) return "No expiry";

  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "Invalid date";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getUserId(user) {
  return user.id ?? user.user_id;
}

function isExpired(date) {
  return date ? new Date(date) < new Date() : false;
}

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [success, setSuccess] = useState("");
  const [expiryDates, setExpiryDates] = useState({});

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        method: "GET",
        credentials: "include",
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.detail || `Unable to load users (${response.status})`);
      }

      const data = await response.json();
      const userList = Array.isArray(data) ? data : data.users || [];

      setUsers(userList);

      const dates = {};
      userList.forEach((user) => {
        dates[getUserId(user)] = user.expire_date
          ? String(user.expire_date).slice(0, 10)
          : "";
      });
      setExpiryDates(dates);
    } catch (err) {
      setError(err.message || "Something went wrong while loading users.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const updateUser = async (user, changes) => {
    const userId = getUserId(user);

    if (!userId) {
      setError("User ID is missing.");
      return;
    }

    setUpdatingId(userId);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/${userId}`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(changes),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.detail || `Update failed (${response.status})`);
      }

      setUsers((previous) =>
        previous.map((item) =>
          getUserId(item) === userId ? { ...item, ...data, ...changes } : item
        )
      );

      setSuccess("User updated successfully.");
    } catch (err) {
      setError(err.message || "Unable to update user.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleStatusChange = (user) => {
    const currentlyActive = Boolean(user.is_active);
    const action = currentlyActive ? "deactivate" : "activate";

    if (!window.confirm(`Are you sure you want to ${action} this user?`)) {
      return;
    }

    updateUser(user, { is_active: !currentlyActive });
  };

  const handleExpirySave = (user) => {
    const userId = getUserId(user);
    const selectedDate = expiryDates[userId] || null;

    if (selectedDate && isExpired(selectedDate)) {
      if (!window.confirm("This date is in the past. Set an already-expired date?")) {
        return;
      }
    }

    updateUser(user, { expire_date: selectedDate });
  };

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        !query ||
        String(user.username || "").toLowerCase().includes(query) ||
        String(user.email || "").toLowerCase().includes(query) ||
        String(user.full_name || "").toLowerCase().includes(query);

      const expired = isExpired(user.expire_date);
      const active = Boolean(user.is_active);

      let matchesFilter = true;

      if (filter === "active") matchesFilter = active && !expired;
      if (filter === "inactive") matchesFilter = !active;
      if (filter === "expired") matchesFilter = expired;

      return matchesSearch && matchesFilter;
    });
  }, [users, search, filter]);

  const activeCount = users.filter(
    (user) => user.is_active && !isExpired(user.expire_date)
  ).length;

  const inactiveCount = users.filter((user) => !user.is_active).length;
  const expiredCount = users.filter((user) => isExpired(user.expire_date)).length;

  return (
    <div className="users-page">
        <ScannerSidebar open={sidebarOpen} onToggle={() => setSidebarOpen((p) => !p)} />
          <main
            className={`users-main-content ${
                sidebarOpen ? "sidebar-expanded" : "sidebar-collapsed"
            }`}
            >
      <div className="users-page-header">
        <div>
          <span className="users-eyebrow">ADMINISTRATION</span>
          <h1>Users Management</h1>
          <p>Manage user accounts, access status and account expiry.</p>
        </div>

        <button
          className="users-refresh-btn"
          onClick={fetchUsers}
          disabled={loading}
        >
          <span className={loading ? "refresh-icon spinning" : "refresh-icon"}>
            ↻
          </span>
          Refresh
        </button>
      </div>

      <div className="users-stats">
        <div className="users-stat-card">
          <span className="stat-label">Total Users</span>
          <strong>{users.length}</strong>
          <span className="stat-description">Registered accounts</span>
        </div>

        <div className="users-stat-card">
          <span className="stat-label">Active Users</span>
          <strong className="stat-green">{activeCount}</strong>
          <span className="stat-description">Currently active</span>
        </div>

        <div className="users-stat-card">
          <span className="stat-label">Inactive Users</span>
          <strong className="stat-orange">{inactiveCount}</strong>
          <span className="stat-description">Access disabled</span>
        </div>

        <div className="users-stat-card">
          <span className="stat-label">Expired Users</span>
          <strong className="stat-red">{expiredCount}</strong>
          <span className="stat-description">Expiry date passed</span>
        </div>
      </div>

      {error && (
        <div className="users-alert users-alert-error">
          {error}
          <button onClick={() => setError("")}>×</button>
        </div>
      )}

      {success && (
        <div className="users-alert users-alert-success">
          {success}
          <button onClick={() => setSuccess("")}>×</button>
        </div>
      )}

      <section className="users-table-card">
        <div className="users-toolbar">
          <div>
            <h2>All Users</h2>
            <p>{filteredUsers.length} user(s) found</p>
          </div>

          <div className="users-controls">
            <div className="users-search">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Search name or email..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              aria-label="Filter users"
            >
              <option value="all">All Users</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="expired">Expired</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="users-empty-state">
            <div className="users-loader" />
            <p>Loading users...</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="users-empty-state">
            <span className="empty-icon">♙</span>
            <h3>No users found</h3>
            <p>Try changing your search or filter.</p>
          </div>
        ) : (
          <div className="users-table-wrapper">
            <table className="users-table">
              <thead>
                <tr>
                  <th>USER</th>
                  <th>STATUS</th>
                  <th>EXPIRY DATE</th>
                  <th>ACCOUNT INFO</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => {
                  const userId = getUserId(user);
                  const expired = isExpired(user.expire_date);
                  const active = Boolean(user.is_active);
                  const busy = updatingId === userId;

                  return (
                    <tr key={userId}>
                      <td>
                        <div className="user-identity">
                          <div className="user-avatar">
                            {(user.username || user.email || "U")
                              .charAt(0)
                              .toUpperCase()}
                          </div>
                          <div>
                            <strong>{user.full_name || user.username || "—"}</strong>
                            <span>{user.email || "No email"}</span>
                            {user.username && user.full_name && (
                              <small>@{user.username}</small>
                            )}
                          </div>
                        </div>
                      </td>

                      <td>
                        <span
                          className={`user-status ${
                            !active ? "status-inactive" : expired ? "status-expired" : "status-active"
                          }`}
                        >
                          {!active ? "Inactive" : expired ? "Expired" : "Active"}
                        </span>
                      </td>

                      <td>
                        <div className="expiry-control">
                          <input
                            type="date"
                            value={expiryDates[userId] || ""}
                            onChange={(event) =>
                              setExpiryDates((previous) => ({
                                ...previous,
                                [userId]: event.target.value,
                              }))
                            }
                          />
                          <button
                            className="expiry-save-btn"
                            onClick={() => handleExpirySave(user)}
                            disabled={busy}
                          >
                            Save
                          </button>
                        </div>
                        <span className="expiry-current">
                          Current: {formatDate(user.expire_date)}
                        </span>
                      </td>

                      <td>
                        <span className="account-info">
                          ID: {userId ?? "—"}
                        </span>
                        <span className="account-info">
                          {user.is_admin ? "Administrator" : "Standard user"}
                        </span>
                      </td>

                      <td>
                        <button
                          className={`user-action-btn ${
                            active ? "deactivate-btn" : "activate-btn"
                          }`}
                          onClick={() => handleStatusChange(user)}
                          disabled={busy || (user.is_admin && active)}
                          title={
                            user.is_admin && active
                              ? "Active administrator accounts cannot be deactivated here"
                              : ""
                          }
                        >
                          {busy
                            ? "Updating..."
                            : active
                              ? "Deactivate"
                              : "Activate"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <p className="users-security-note">
        <strong>Security:</strong> User permissions and account changes must be
        validated by the backend. Hiding controls in this page does not replace
        server-side admin authorization.
      </p>
      </main>
    </div>
  );
}
