import "./profile.css";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import { useAuth } from "../../context/AuthContext";

export function Profile() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const { user, login, logout } = useAuth();

  const [profileImage, setProfileImage] = useState("");
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    contact: "",
  });

  // Load the signed-in user's details into the editable fields.
  useEffect(() => {
    if (user) {
      setProfile({
        name: user.name ?? "",
        email: user.email ?? "",
        contact: user.contact ?? "",
      });
    }
  }, [user]);

  function updateField(event) {
    const { name, value } = event.target;
    setProfile((current) => ({ ...current, [name]: value }));
  }

  function handleSave() {
    login({ ...user, ...profile });
    setEditing(false);
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <>
      <Header />

      <main className="profile-page">
        <section className="simple-profile-card">
          <h1>User Profile</h1>

          <input
            ref={fileInputRef}
            className="profile-image-input"
            type="file"
            accept="image/*"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) setProfileImage(URL.createObjectURL(file));
            }}
          />

          <button
            type="button"
            className="profile-avatar"
            aria-label="Upload profile picture"
            onClick={() => fileInputRef.current?.click()}
          >
            {profileImage ? (
              <img src={profileImage} alt="Profile" />
            ) : (
              <span aria-hidden="true">👤</span>
            )}
            <span className="avatar-edit-hint">Edit</span>
          </button>

          <div className="profile-fields">
            {[
              ["name", "Name"],
              ["email", "Email"],
              ["contact", "Phone Number"],
            ].map(([field, label]) => (
              <div className="profile-field" key={field}>
                <label htmlFor={`profile-${field}`}>{label}</label>
                {editing ? (
                  <input
                    id={`profile-${field}`}
                    name={field}
                    type={field === "email" ? "email" : "text"}
                    value={profile[field]}
                    onChange={updateField}
                  />
                ) : (
                  <p>{profile[field] || "None"}</p>
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            className="profile-edit-button"
            onClick={editing ? handleSave : () => setEditing(true)}
          >
            {editing ? "Save" : "Edit"}
          </button>

          <button
            type="button"
            className="profile-logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </section>
      </main>

      <Footer />
    </>
  );
}