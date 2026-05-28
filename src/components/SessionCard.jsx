function SessionCard(props) {
    return (
        <div className="session-card">
            <p>
                {props.session.subject} - {props.session.duration}
            </p>

            <button onClick={props.onDelete}>
                Delete
            </button>
        </div>
    );
}

export default SessionCard;