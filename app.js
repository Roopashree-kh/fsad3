import "./App.css";
import Header from "./components/Header";
import Experience from "./components/Experience";
import Education from "./components/Education";

function App() {
  const jobs = [
    { title: "Web Developer Intern", company: "ABC Tech", years: "2025" },
    { title: "Junior Developer", company: "XYZ Solutions", years: "2026" }
  ];
  const courses = [
    { degree: "MCA", college: "RVCE, Bengaluru", year: "2027" },
    { degree: "BCA", college: "ABC College", year: "2024" }
  ];

  return (
    <div className="resume">
      <Header name="Roopashree K H" role="Full Stack Developer" email="roopashree@example.com" phone="9876543210" />
      <Experience jobs={jobs} />
      <Education courses={courses} />
    </div>
  );
}
export default App;
