import { useEffect, useState } from "react";

function App() {
  const [listings, setListings] = useState([]);
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState("home");
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ title: "", description: "", price: "", location: "", country: "", image: "" });
  const [authForm, setAuthForm] = useState({ username: "", email: "", password: "" });
  const [user, setUser] = useState(localStorage.getItem("username"));

  const loadListings = () => {
    fetch("/api/listings")
      .then((res) => res.json())
      .then((data) => setListings(data));
  };

  useEffect(loadListings, []);

  const filtered = listings.filter((l) =>
    l.title.toLowerCase().includes(search.toLowerCase()) ||
    l.location.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    const body = {
      title: form.title, description: form.description,
      price: Number(form.price), location: form.location,
      country: form.country,
      image: { url: form.image, filename: "listingimage" },
    };
    if (page === "edit") {
      await fetch(`/api/listings/${selected._id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    } else {
      await fetch("/api/listings", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    }
    loadListings(); setSelected(null); setPage("home");
  };

  const handleDelete = async () => {
    if (!confirm("Delete this listing?")) return;
    await fetch(`/api/listings/${selected._id}`, { method: "DELETE" });
    loadListings(); setSelected(null);
  };

  const openEdit = () => {
    setForm({
      title: selected.title, description: selected.description,
      price: selected.price, location: selected.location,
      country: selected.country, image: selected.image?.url || selected.image,
    });
    setPage("edit");
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    const url = page === "signup" ? "/api/signup" : "/api/login";
    const res = await fetch(url, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(authForm),
    });
    const data = await res.json();
    if (data.error) { alert(data.error); return; }
    localStorage.setItem("token", data.token);
    localStorage.setItem("username", data.username);
    setUser(data.username);
    setPage("home");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setUser(null);
  };

  const inputStyle = { display: "block", width: "100%", padding: "10px", marginBottom: "12px", borderRadius: "8px", border: "1px solid #ccc" };
  const btnStyle = { backgroundColor: "#fe424d", color: "white", border: "none", padding: "10px 25px", borderRadius: "8px", cursor: "pointer", marginRight: "10px" };

  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "left", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <nav style={{
        display: "flex", justifyContent: "space-between", alignItems: "center", gap: "15px",
        padding: "15px 30px", borderBottom: "1px solid #ddd",
        position: "sticky", top: 0, backgroundColor: "white"
      }}>
        <h2 style={{ margin: 0, color: "#fe424d", cursor: "pointer" }} onClick={() => { setSelected(null); setPage("home"); }}>🧭 Wanderlust</h2>
        <input placeholder="Search listings..." value={search} onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "8px 15px", borderRadius: "20px", border: "1px solid #ccc", width: "250px" }} />
        <div style={{ display: "flex", gap: "20px" }}>
          <span style={{ cursor: "pointer" }} onClick={() => { setSelected(null); setPage("home"); }}>Explore</span>
          <span style={{ cursor: "pointer" }} onClick={() => { setForm({ title: "", description: "", price: "", location: "", country: "", image: "" }); setPage("add"); }}>Add Listing</span>
          {user ? (
            <>
              <span><b>{user}</b></span>
              <span style={{ cursor: "pointer" }} onClick={handleLogout}>Log Out</span>
            </>
          ) : (
            <>
              <span style={{ cursor: "pointer" }} onClick={() => setPage("signup")}>Sign Up</span>
              <span style={{ cursor: "pointer" }} onClick={() => setPage("login")}>Log In</span>
            </>
          )}
        </div>
      </nav>

      <div style={{ flex: 1 }}>
        {page === "signup" || page === "login" ? (
          <div style={{ padding: "20px 30px", maxWidth: "400px", margin: "0 auto" }}>
            <h1>{page === "signup" ? "Sign Up" : "Log In"}</h1>
            <form onSubmit={handleAuth}>
              <input style={inputStyle} placeholder="Username" required onChange={(e) => setAuthForm({ ...authForm, username: e.target.value })} />
              {page === "signup" && (
                <input style={inputStyle} placeholder="Email" type="email" required onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })} />
              )}
              <input style={inputStyle} placeholder="Password" type="password" required onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })} />
              <button style={btnStyle}>{page === "signup" ? "Sign Up" : "Log In"}</button>
            </form>
          </div>
        ) : page === "add" || page === "edit" ? (
          <div style={{ padding: "20px 30px", maxWidth: "600px", margin: "0 auto" }}>
            <h1>{page === "edit" ? "Edit Listing" : "Add New Listing"}</h1>
            <form onSubmit={handleSubmit}>
              <input style={inputStyle} placeholder="Title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              <textarea style={inputStyle} placeholder="Description" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              <input style={inputStyle} placeholder="Image URL" required value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
              <input style={inputStyle} placeholder="Price" type="number" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
              <input style={inputStyle} placeholder="Location" required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              <input style={inputStyle} placeholder="Country" required value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
              <button style={btnStyle}>{page === "edit" ? "Save Changes" : "Add"}</button>
            </form>
          </div>
        ) : selected ? (
          <div style={{ padding: "20px 30px", maxWidth: "800px", margin: "0 auto" }}>
            <button onClick={() => setSelected(null)} style={{ marginBottom: "15px", cursor: "pointer" }}>← Back</button>
            <h1>{selected.title}</h1>
            <img src={selected.image?.url || selected.image} alt={selected.title}
              style={{ width: "100%", height: "400px", objectFit: "cover", borderRadius: "16px" }} />
            <p style={{ color: "gray" }}>{selected.location}, {selected.country}</p>
            <p>{selected.description}</p>
            <h3>₹ {selected.price} / night</h3>
            <button style={btnStyle} onClick={openEdit}>Edit</button>
            <button style={{ ...btnStyle, backgroundColor: "black" }} onClick={handleDelete}>Delete</button>
          </div>
        ) : (
          <div style={{ padding: "20px 30px" }}>
            <h1>All Listings</h1>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
              {filtered.map((listing) => (
                <div key={listing._id} style={{ width: "300px", cursor: "pointer" }} onClick={() => setSelected(listing)}>
                  <img src={listing.image?.url || listing.image} alt={listing.title}
                    style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "12px" }} />
                  <h3 style={{ margin: "10px 0 5px" }}>{listing.title}</h3>
                  <p style={{ margin: "0", color: "gray" }}>{listing.location}, {listing.country}</p>
                  <p style={{ margin: "5px 0" }}><b>₹ {listing.price}</b> / night</p>
                </div>
              ))}
            </div>
            {filtered.length === 0 && <p>No listings found.</p>}
          </div>
        )}
      </div>

      <footer style={{ backgroundColor: "#f7f7f7", borderTop: "1px solid #ddd", padding: "20px 30px", textAlign: "center", color: "gray" }}>
        <p style={{ margin: "0 0 8px" }}>© Wanderlust Private Limited</p>
        <p style={{ margin: 0 }}>Privacy · Terms · Sitemap · Company details</p>
      </footer>
    </div>
  );
}

export default App;