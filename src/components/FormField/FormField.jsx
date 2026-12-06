export const FormField = ({ placeholder, label = placeholder, type, id, name, value, setValue, disabled, onInvalid }) => {
    return (
        <div className="flex w-full min-w-0 flex-col gap-1">
            <label htmlFor={id}>{label}</label>
            <input
                className="field-input"
                placeholder={placeholder}
                type={type}
                id={id}
                name={name}
                value={value}
                disabled={disabled}
                onInvalid={onInvalid}
                onChange={setValue && ((event) => setValue(event.target.value))}
            />
        </div>
    )
};
