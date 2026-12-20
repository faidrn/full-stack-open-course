const Total = (props) => {
    
    const total = props.course.parts[0].exercises +
        props.course.parts[1].exercises +
        props.course.parts[2].exercises

    return (
        <div>
            <p>Number of exercises {total}</p>
        </div>
    )
}

export default Total