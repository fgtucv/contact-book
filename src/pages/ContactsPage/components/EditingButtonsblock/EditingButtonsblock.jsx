export const EditingButtonsBlock = ({ onContinue, onCancel, isSaving }) => {
    return (
        <>
            <button
                type="button"
                disabled={isSaving}
                onClick={onCancel}
                className="button button-neutral"
            >
                Cancel
            </button>
            <button
                type="button"
                disabled={isSaving}
                onClick={onContinue}
                className="button button-primary"
            >
                {isSaving ? "Saving…" : "Save"}
            </button>
        </>
    )
}; 