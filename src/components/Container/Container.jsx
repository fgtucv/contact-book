export const Container = ({children, className}) => {
    return (
        <div className={`mx-auto px-10 max-w-[1200px] flex  ${className || ""}`}>
            { children }
        </div>
    )
};