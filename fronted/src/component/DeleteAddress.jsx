import axios from "axios";

export default function DeleteAddress({ id, refresh }) {

    const handleDelete = async () => {
        try {
            await axios.delete(`http://localhost:3000/api/address/${id}`, {
                withCredentials: true
            });
            alert("Deleted");
            refresh();
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <button
            onClick={handleDelete}
            className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-white mt-2"
        >
            Delete
        </button>
    );
}