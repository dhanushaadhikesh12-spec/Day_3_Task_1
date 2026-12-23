import { useState } from "react";
import "./App.css";

function getStoredUsers() {
    return JSON.parse(localStorage.getItem("registeredUsers")) || [];
}

function getInitials(fullName) {
    return fullName
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() || "")
        .join("");
}

function App() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [dob, setDob] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [status, setStatus] = useState({ type: "", text: "" });
    const [search, setSearch] = useState("");
    const [users, setUsers] = useState(getStoredUsers);

    function handleSubmit(event) {
        event.preventDefault();

        if (password !== confirmPassword) {
            setStatus({ type: "error", text: "Passwords do not match." });
            return;
        }

        if (phone.length !== 10 || isNaN(phone)) {
            setStatus({ type: "error", text: "Please enter a valid 10-digit phone number." });
            return;
        }

        const newUser = {
            id: Date.now(),
            name: name.trim(),
            email: email.trim(),
            dob,
            phone
        };

        const updatedUsers = [newUser, ...users];
        localStorage.setItem("registeredUsers", JSON.stringify(updatedUsers));
        setUsers(updatedUsers);
        setStatus({ type: "success", text: `${newUser.name} has been added to the directory.` });

        setName("");
        setEmail("");
        setDob("");
        setPhone("");
        setPassword("");
        setConfirmPassword("");
    }

    function deleteUser(idToRemove) {
        const updatedUsers = users.filter((u) => u.id !== idToRemove);
        localStorage.setItem("registeredUsers", JSON.stringify(updatedUsers));
        setUsers(updatedUsers);
        setStatus({ type: "info", text: "Member removed from directory." });
    }

    function deleteUserByIndex(indexToRemove) {
        const updatedUsers = users.filter((_, index) => index !== indexToRemove);
        localStorage.setItem("registeredUsers", JSON.stringify(updatedUsers));
        setUsers(updatedUsers);
        setStatus({ type: "info", text: "Member removed from directory." });
    }

    function clearAllUsers() {
        localStorage.removeItem("registeredUsers");
        setUsers([]);
        setSearch("");
        setStatus({ type: "info", text: "All members cleared from directory." });
    }

    const filteredUsers = users.filter((u) => {
        const q = search.toLowerCase();
        return (
            u.name.toLowerCase().includes(q) ||
            u.email.toLowerCase().includes(q) ||
            u.phone.includes(q)
        );
    });

    return (
        <div className="app-shell">
            <header className="topbar">
                <div className="topbar-inner">
                    <div className="brand">
                        <span className="brand-mark">R</span>
                        <span className="brand-name">RegisFlow</span>
                        <span className="brand-tag">Enterprise</span>
                    </div>
                    <div className="topbar-meta">
                        <span className="member-count">
                            <span className="status-dot" />
                            {users.length} {users.length === 1 ? "Member" : "Members"} Stored
                        </span>
                    </div>
                </div>
            </header>

            <main className="main-content">
                <section className="split-hero">
                    <div className="hero-panel">
                        <div className="hero-badge">Member Onboarding</div>
                        <h1>Onboard your team with clarity and speed.</h1>
                        <p className="hero-description">
                            Register new members in seconds with built-in validation and instant
                            local persistence across sessions.
                        </p>

                        <ul className="feature-list">
                            <li>
                                <span className="feature-check">✓</span>
                                <div>
                                    <strong>Instant Validation</strong>
                                    <span>Verifies 10-digit phone numbers and matching credentials.</span>
                                </div>
                            </li>
                            <li>
                                <span className="feature-check">✓</span>
                                <div>
                                    <strong>Local Persistence</strong>
                                    <span>Automatically syncs registered profiles to browser storage.</span>
                                </div>
                            </li>
                            <li>
                                <span className="feature-check">✓</span>
                                <div>
                                    <strong>Searchable Directory</strong>
                                    <span>Filter, inspect, and manage members in real time below.</span>
                                </div>
                            </li>
                        </ul>

                        <div className="hero-stat-box">
                            <div>
                                <span className="stat-label">Active Directory</span>
                                <strong className="stat-value">{users.length}</strong>
                            </div>
                            <span className="stat-note">Saved in localStorage</span>
                        </div>
                    </div>

                    <div className="form-panel">
                        <div className="form-header">
                            <h2>Create Account</h2>
                            <p>Enter member details to register a new profile.</p>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="field">
                                <label htmlFor="name">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    value={name}
                                    placeholder="Aarav Sharma"
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="field">
                                <label htmlFor="email">Work Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    value={email}
                                    placeholder="aarav@company.com"
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="field-row">
                                <div className="field">
                                    <label htmlFor="dob">Date of Birth</label>
                                    <input
                                        type="date"
                                        id="dob"
                                        value={dob}
                                        onChange={(e) => setDob(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="field">
                                    <label htmlFor="phone">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        value={phone}
                                        placeholder="10-digit number"
                                        onChange={(e) => setPhone(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="field-row">
                                <div className="field">
                                    <label htmlFor="password">Password</label>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="password"
                                        value={password}
                                        placeholder="Min 6 characters"
                                        onChange={(e) => setPassword(e.target.value)}
                                        minLength={6}
                                        required
                                    />
                                </div>

                                <div className="field">
                                    <label htmlFor="confirmPassword">Confirm Password</label>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="confirmPassword"
                                        value={confirmPassword}
                                        placeholder="Repeat password"
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        minLength={6}
                                        required
                                    />
                                </div>
                            </div>

                            <label className="toggle-row">
                                <input
                                    type="checkbox"
                                    checked={showPassword}
                                    onChange={(e) => setShowPassword(e.target.checked)}
                                />
                                <span>Show password characters</span>
                            </label>

                            <button type="submit" className="submit-btn">
                                Register Member
                            </button>
                        </form>

                        {status.text && (
                            <div className={`alert ${status.type}`}>{status.text}</div>
                        )}
                    </div>
                </section>

                <section className="directory-section">
                    <div className="directory-bar">
                        <div>
                            <h3>Member Directory</h3>
                            <p>All registered accounts stored in this browser.</p>
                        </div>

                        <div className="directory-controls">
                            {users.length > 0 && (
                                <>
                                    <input
                                        type="text"
                                        className="search-input"
                                        placeholder="Filter by name, email, or phone..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        className="secondary-danger-btn"
                                        onClick={clearAllUsers}
                                    >
                                        Clear All
                                    </button>
                                </>
                            )}
                        </div>
                    </div>

                    {users.length === 0 ? (
                        <div className="empty-box">
                            <p className="empty-title">No members registered yet</p>
                            <p className="empty-sub">
                                Complete the form above to add your first member to the directory.
                            </p>
                        </div>
                    ) : filteredUsers.length === 0 ? (
                        <div className="empty-box">
                            <p className="empty-title">No matching results</p>
                            <p className="empty-sub">
                                Try searching with a different name, email, or phone number.
                            </p>
                        </div>
                    ) : (
                        <div className="table-wrap">
                            <table className="members-table">
                                <thead>
                                    <tr>
                                        <th>Member</th>
                                        <th>Date of Birth</th>
                                        <th>Phone</th>
                                        <th className="align-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredUsers.map((u, index) => (
                                        <tr key={u.id || index}>
                                            <td>
                                                <div className="member-cell">
                                                    <span className="member-avatar">
                                                        {getInitials(u.name)}
                                                    </span>
                                                    <div>
                                                        <div className="member-name">{u.name}</div>
                                                        <div className="member-email">{u.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="mono-cell">{u.dob}</td>
                                            <td className="mono-cell">{u.phone}</td>
                                            <td className="align-right">
                                                <button
                                                    type="button"
                                                    className="row-delete-btn"
                                                    onClick={() =>
                                                        u.id
                                                            ? deleteUser(u.id)
                                                            : deleteUserByIndex(index)
                                                    }
                                                >
                                                    Remove
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default App;
