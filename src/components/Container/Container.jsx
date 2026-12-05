export const Container = ({ children, className = "" }) => (
    <div className={`mx-auto w-[calc(100%-2rem)] max-w-[1440px] sm:w-[calc(100%-3rem)] ${className}`}>
        {children}
    </div>
);
