import { useState } from "react";
import "./App.css";

// Load saved users from browser storage when the page opens
function getSavedUsers() {
    const data = localStorage.getItem("registeredUsers");
    if (data) {
        return JSON.parse(data);
    }
    return [];
}

// Get the first letter of a user's name for the avatar badge
function getFirstLetter(name) {
    return name.trim().charAt(0).toUpperCase();
}

function App() {
    // 1. Form input states
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [dob, setDob] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    // 2. Message, search, and stored users list
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const [search, setSearch] = useState("");
    const [users, setUsers] = useState(getSavedUsers);

    // Helper to update both React state and localStorage together
    function updateUsers(newList) {
        localStorage.setItem("registeredUsers", JSON.stringify(newList));
        setUsers(newList);
    }

    // 3. Runs when the user clicks "Register Member"
    function handleSubmit(event) {
        event.preventDefault(); // Stop the page from refreshing

        if (password !== confirmPassword) {
            setMessage("Passwords do not match.");
            setMessageType("error");
            return;
        }

        if (phone.length !== 10 || isNaN(phone)) {
            setMessage("Please enter a valid 10-digit phone number.");
            setMessageType("error");
            return;
        }

        const newUser = {
            name: name.trim(),
            email: email.trim(),
            dob: dob,
            phone: phone
        };

        // Add the new user at the top of the list
        updateUsers([newUser, ...users]);

        setMessage(newUser.name + " has been added to the directory.");
        setMessageType("success");

        // Clear all form boxes
        setName("");
        setEmail("");
        setDob("");
        setPhone("");
        setPassword("");
        setConfirmPassword("");
    }

    // 4. Remove one user from the list
    function deleteUser(userToRemove) {
        const remainingUsers = users.filter((user) => user !== userToRemove);
        updateUsers(remainingUsers);
        setMessage("Member removed from directory.");
        setMessageType("info");
    }

    // 5. Remove all users from the list
    function clearAllUsers() {
        updateUsers([]);
        setSearch("");
        setMessage("All members cleared from directory.");
        setMessageType("info");
    }

    // 6. Filter users based on what is typed in the search box
    const filteredUsers = users.filter((user) => {
        const text = search.toLowerCase();
        return (
            user.name.toLowerCase().includes(text) ||
            user.email.toLowerCase().includes(text) ||
            user.phone.includes(text)
        );
    });

    // 7. What appears on the screen (JSX)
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
                            {users.length} Members Stored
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

                        {message && (
                            <div className={`alert ${messageType}`}>{message}</div>
                        )}
                    </div>
                </section>

                <section className="directory-section">
                    <div className="directory-bar">
                        <div>
                            <h3>Member Directory</h3>
                            <p>All registered accounts stored in this browser.</p>
                        </div>

                        {users.length > 0 && (
                            <div className="directory-controls">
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
                            </div>
                        )}
                    </div>

                    {users.length === 0 && (
                        <div className="empty-box">
                            <p className="empty-title">No members registered yet</p>
                            <p className="empty-sub">
                                Complete the form above to add your first member to the directory.
                            </p>
                        </div>
                    )}

                    {users.length > 0 && filteredUsers.length === 0 && (
                        <div className="empty-box">
                            <p className="empty-title">No matching results</p>
                            <p className="empty-sub">
                                Try searching with a different name, email, or phone number.
                            </p>
                        </div>
                    )}

                    {filteredUsers.length > 0 && (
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
                                    {filteredUsers.map((user, index) => (
                                        <tr key={index}>
                                            <td>
                                                <div className="member-cell">
                                                    <span className="member-avatar">
                                                        {getFirstLetter(user.name)}
                                                    </span>
                                                    <div>
                                                        <div className="member-name">{user.name}</div>
                                                        <div className="member-email">{user.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="mono-cell">{user.dob}</td>
                                            <td className="mono-cell">{user.phone}</td>
                                            <td className="align-right">
                                                <button
                                                    type="button"
                                                    className="row-delete-btn"
                                                    onClick={() => deleteUser(user)}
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
