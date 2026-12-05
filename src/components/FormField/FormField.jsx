export const FormField = ({ placeholder, type, id }) => {
    return (
        <div>
            <label htmlFor={id}>{placeholder}</label>
            <input placeholder={placeholder} type={type} id={id} />
        </div>
    )
};