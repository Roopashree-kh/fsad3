function Experience(props) {
  return (
    <div className="section">
      <h2>Experience</h2>
      {props.jobs.map((job, i) => (
        <p key={i}><b>{job.title}</b>, {job.company} ({job.years})</p>
      ))}
    </div>
  );
}
export default Experience;
