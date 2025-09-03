import PropTypes from "prop-types";

function Student(props) {
  console.log("Props received:", props); // Add this for debugging

  return (
    <div className="Student">
      <p>Name: {props.name}</p>
      <p>Age: {props.age}</p>
      <p>Student: {props.isStudent ? "Yes" : "No"}</p>
    </div>
  );
}

Student.defaultProps = {
  name: "Ahmed",
  age: 12,
  isStudent: true,
};

Student.propTypes = {
  name: PropTypes.string,
  age: PropTypes.number,
  isStudent: PropTypes.bool,
};

export default Student;
