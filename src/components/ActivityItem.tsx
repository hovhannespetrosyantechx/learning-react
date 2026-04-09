interface ActivityItem {
    label:string;
    status:string;
    icon:string;

}

export function ActivityItem({label,status,icon}:ActivityItem){
    return(
        <div>
            <span>'*'</span>
            <h3>{label}</h3>
            <span>{status}</span>
            <span>{icon}</span>
        </div>
    )
}