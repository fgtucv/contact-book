export const FormField = ({ placeholder, type, id, value, setValue }) => {
    return (
        <div className="flex flex-col gap-1">
            <label className=" text-[18px] font-medium " htmlFor={id}>{placeholder}</label>
            <input
                className="border rounded-[4px] px-2 py-1"
                placeholder={placeholder}
                type={type}
                id={id}
                value={value}
                onChange={(event) => setValue(event.target.value)}
            />
        </div>
    )
};
