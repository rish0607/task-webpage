import { useEffect, useState } from "react";
import api from "../services/api";

const Profile = () => {
  const [form, setForm] = useState({ name: "", email: "" });

  useEffect(() => {
    api.get("/profile").then(setForm);
  }, []);

  const save = async () => {
    await api.put("/profile", form);
    alert("Profile updated");
  };

  return (
    <div>
      <h4>Profile</h4>
      <input
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
      />
      <input
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
      />
      <button onClick={save}>Save</button>
    </div>
  );
};

export default Profile;
