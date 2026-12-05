export function ContactListItem({ name, number }) {
    return (
        <li className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-ink p-3">
            <div className="min-w-0 flex-1 wrap-anywhere">
                <p className="text-lg font-medium">{name}</p>
                <p className="text-neutral-600">{number}</p>
            </div>
            <div className="flex shrink-0 gap-2">
                <button className="button button-neutral" type="button">Edit</button>
                <button className="button button-primary" type="button">Delete</button>
            </div>
        </li>
    );
}
