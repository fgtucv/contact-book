const baseApi = import.meta.env.VITE_BASE_API;

export async function getContactsService(token) {
    const response = await fetch(`${baseApi}contacts`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` }
    });

    const data = await response.json();

    if (response.ok) return data;
    if (!response.ok) throw new Error(data.message || "Failed to get contacts");
};

export async function postContactsService(token, newContact) {
    const response = await fetch(`${baseApi}contacts`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify(newContact)
    });

    const data = await response.json();

    if (response.ok) return data;
    if (!response.ok) throw new Error(data.message || "Failed to create contact");
};

export async function deleteContactsService(token, contactId) {
    const response = await fetch(`${baseApi}contacts/${contactId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
    });

    if (response.ok) return contactId;

    const data = await response.json().catch(() => null);
    if (!response.ok) throw new Error(data?.message || "Failed to delete contact");
};

export async function patchContactsService(token, contactId, changetParm) {
    const response = await fetch(`${baseApi}contacts/${contactId}`, {
        method: "PATCH",
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify(changetParm)
    });

    if (response.status === 204) return null;

    const data = await response.json();

    if (response.ok) return data;
    throw new Error(data.message || "Failed to update contact");
};