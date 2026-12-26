const Notification = ({ notification }) => {
    if (!notification) {
        return null
    }

    const typeClass =
        notification.type === 'error'
        ? 'notification--error'
        : 'notification--success'

    return (
        <div className={`notification ${typeClass}`}>
            {notification.message}
        </div>
    )
}

export default Notification