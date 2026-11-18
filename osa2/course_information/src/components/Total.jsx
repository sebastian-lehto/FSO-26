const Total = (props) => {
  
  return (
    <div>
      <b>Total of exercises {props.parts.reduce((sum, part) => sum + part.exercises, 0)}</b>
    </div>
  )
}

export default Total