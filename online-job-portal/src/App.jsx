import Header from "./components/Navbar/Header"
import Navbar from "./components/Navbar/Navbar"
import SearchBar from "./components/Navbar/SearchBar"
import JobCard from "./components/Navbar/JobCard"
import jobData from "./JobDummyData"
function App() {

  return (
      <div>
        <Navbar/>
        <Header/>
        <SearchBar/>
        {jobData.map((job)=>(
         <JobCard key={job.id} {...job}/>
        ))}
        <JobCard/>

        </div>
  )
}

export default App
