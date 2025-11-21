
function AlertButton({ message, children }) {
    return (
        <button onClick={() => alert(message)}>{children}</button>
    )
}


export default function Toolbar() {
    return (
        <div>
            <AlertButton message="Playing Movie">Play Movie</AlertButton>
            <AlertButton message="Uploading Image">Upload Image</AlertButton>
        </div>
    )
}