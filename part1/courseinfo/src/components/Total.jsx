const Total = (props) => {
    const total = props.total[0].exercises1 +
        props.total[0].exercises2 +
        props.total[0].exercises3

    return (
        <div>
            <p>Number of exercises {total}</p>
        </div>
    )
}

export default Total