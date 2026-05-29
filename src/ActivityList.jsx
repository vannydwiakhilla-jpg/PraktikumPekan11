import ActivityItem from "./ActivityItem";
function ActivityList({ activities, deleteActivity }) {
    return (
        <ul>
            {activities.map((item, index) => (
        <ActivityItem
            key={index}
            item={item}
            index={index}
            deleteActivity={deleteActivity}
        />
        ))}
    </ul>
    );
}
export default ActivityList;