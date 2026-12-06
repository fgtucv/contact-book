import { useState } from "react";
import { toast } from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";

import { selectContact } from "../../../../redux/contacts/selectors.js";
import { deleteContactsOperation, patchContactOperation } from "../../../../redux/contacts/operations.js";

import { EditingButtonsBlock } from "../EditingButtonsblock/EditingButtonsblock.jsx";

export function ContactListItem({ id, token }) {
    const dispatch = useDispatch();

    const contact = useSelector((state) => selectContact(state, id));

    const [isEditing, setIsEditing] = useState(false);
    const [newName, setNewName] = useState("");
    const [newNumber, setNewNumber] = useState("");

    if (!contact) return null;

    const { name, number, status } = contact;
    const isSaving = status === "editing";
    const isDeleting = status === "deleting";

    const startEditing = () => {
        setNewName(name);
        setNewNumber(number);
        setIsEditing(true);
    };

    const handleEdit = async () => {
        if (isSaving) return;

        const changedParm = { name: newName.trim(), number: newNumber.trim() };
        if (!changedParm.name || !changedParm.number) {
            toast.error("Enter a name and phone number.");
            return;
        }

        if (changedParm.name === name && changedParm.number === number) {
            toast("No changes to save.");
            return;
        }

        const result = await dispatch(patchContactOperation({ token, contactId: id, changedParm }));
        if (patchContactOperation.fulfilled.match(result)) setIsEditing(false);
    };

    const handleDelete = (contactId) => dispatch(deleteContactsOperation({ token, contactId }));

    return (
        <li className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-ink p-3">
            <div className="min-w-0 flex-1 wrap-anywhere">
                {
                    !isEditing ?
                        <p className="text-lg font-medium">{name}</p> :
                        <input
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            className="field-input"
                            disabled={isSaving}
                            placeholder={name}
                            type="text"
                        />
                }
                {
                    !isEditing ?
                        <p className="text-lg font-medium">{number}</p> :
                        <input
                            value={newNumber}
                            onChange={(e) => setNewNumber(e.target.value)}
                            className="field-input"
                            disabled={isSaving}
                            placeholder={number}
                            type="text"
                        />
                }
            </div>
            <div className="flex shrink-0 gap-2">
                {isEditing ? (
                    <EditingButtonsBlock
                        onCancel={() => setIsEditing(false)}
                        onContinue={handleEdit}
                        isSaving={isSaving}
                    />
                ) : (
                    <>
                        <button
                            className="button button-neutral"
                            onClick={startEditing}
                            disabled={isDeleting}
                            type="button"
                        >
                            Edit
                        </button>
                        <button
                            className="button button-primary"
                            onClick={() => handleDelete(id)}
                            disabled={isDeleting}
                            type="button"
                        >
                            {status === 'deleting' ? 'Deleting...' : 'Delete'}
                        </button>
                    </>
                )}
            </div>
        </li >
    );
}
