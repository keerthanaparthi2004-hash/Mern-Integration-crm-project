const handleEdit = async (user) => {
  const name = prompt("New Name:", user.name);
  if (!name) return;

  const email = prompt("New Email:", user.email);
  if (!email) return;

  const phone = prompt("New Phone:", user.phone);
  if (!phone) return;

  const company = prompt("New Company:", user.company);
  if (!company) return;

  try {
    const token = localStorage.getItem("token");
    await axios.put(
      `https://crm-backend-x8p5.onrender.com/api/users/update/${user._id}`,
      { name, email, phone, company },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchUsers();
  } catch (err) {
    alert("Update failed");
  }
};