const baseApi = import.meta.env.VITE_BASE_API;

export async function registerService(newUser) {
    const response = await fetch(`${baseApi}users/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
    });

    const data = await response.json();

    if (response.ok) return (data);
    if (!response.ok && data.code === "11000") throw new Error("User already exists");
    if (!response.ok) throw new Error(data.message || "Failed to register")
};

export async function loginService(userData) {
    const response = await fetch(`${baseApi}users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (response.ok) return (data);
    if (!response.ok) throw new Error("Failed to log in")
};

export async function logoutService(token) {
    const response = await fetch(`${baseApi}users/logout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) throw new Error(`Failed to logout (${response.status})`);
};

export async function getCurrentUserService(token) {
    const response = await fetch(`${baseApi}users/current`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` }
    });
    
    const data = await response.json();

    if (response.ok) return data;
    if (!response.ok) throw new Error("Failed get current data");
};