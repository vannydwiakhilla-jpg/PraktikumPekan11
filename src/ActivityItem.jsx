function ActivityItem({ item, index, deleteActivity }) {
    return (
        <li style={{ marginBottom: "10px" }}>
            {item}
            <button
            onClick={() => deleteActivity(index)}
            style={{ marginLeft: "10px" }}
        >
            Hapus
            </button>
        </li>
    );
}
export default ActivityItem;