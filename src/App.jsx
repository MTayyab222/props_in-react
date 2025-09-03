import Student from "./Student.jsx";
function App() {
  return (
    <>
      <Student name="Tayyab" age={30} isStudent={true} />
      <Student name="Ali" age={24} isStudent={false} />
      <Student name="Taha" age={22} isStudent={false} />
      <Student />
    </>
  );
}

export default App;
