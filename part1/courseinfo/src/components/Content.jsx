const Part = (props) => {
  return (
    <p>
      {props.part} {props.exercises}
    </p>
  )
}

const Content = (props) => {
    return (
        <div>
            <Part part={props.content[0].part1} exercises={props.content[0].exercises1} />
            <Part part={props.content[0].part2} exercises={props.content[0].exercises2} />
            <Part part={props.content[0].part3} exercises={props.content[0].exercises3} />
        </div>
    )
}

export default Content