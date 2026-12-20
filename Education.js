function Education(props) {
  return (
    <div className="section">
      <h2>Education</h2>
      {props.courses.map((c, i) => (
        <p key={i}><b>{c.degree}</b>, {c.college} ({c.year})</p>
      ))}
    </div>
  );
}
export default Education;
