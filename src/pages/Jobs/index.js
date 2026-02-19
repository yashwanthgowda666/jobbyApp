import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import Header from '../../components/Header'

const employmentTypesList = [
  {label: 'Full Time', employmentTypeId: 'FULLTIME'},
  {label: 'Part Time', employmentTypeId: 'PARTTIME'},
  {label: 'Freelance', employmentTypeId: 'FREELANCE'},
  {label: 'Internship', employmentTypeId: 'INTERNSHIP'},
]

const salaryRangesList = [
  {salaryRangeId: '1000000', label: '10 LPA and above'},
  {salaryRangeId: '2000000', label: '20 LPA and above'},
  {salaryRangeId: '3000000', label: '30 LPA and above'},
  {salaryRangeId: '4000000', label: '40 LPA and above'},
]

const Jobs = () => {
  const [jobsList, setJobsList] = useState([])
  const [status, setStatus] = useState('INITIAL')
  const [employmentTypes, setEmploymentTypes] = useState([])
  const [salaryRange, setSalaryRange] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [profile, setProfile] = useState(null)

  const fetchProfile = async () => {
    const token = Cookies.get('jwt_token')

    const response = await fetch('https://apis.ccbp.in/profile', {
      headers: {Authorization: `Bearer ${token}`},
    })

    const data = await response.json()

    if (response.ok) {
      const p = data.profile_details
      setProfile({
        name: p.name,
        imageUrl: p.profile_image_url,
        bio: p.short_bio,
      })
    }
  }

  const fetchJobs = async () => {
    setStatus('LOADING')

    const token = Cookies.get('jwt_token')

    const url = `https://apis.ccbp.in/jobs?employment_type=${employmentTypes.join(
      ',',
    )}&minimum_package=${salaryRange}&search=${searchInput}`

    const response = await fetch(url, {
      headers: {Authorization: `Bearer ${token}`},
    })

    const data = await response.json()

    if (response.ok) {
      const formatted = data.jobs.map(j => ({
        id: j.id,
        title: j.title,
        rating: j.rating,
        companyLogoUrl: j.company_logo_url,
        location: j.location,
        employmentType: j.employment_type,
        packagePerAnnum: j.package_per_annum,
        description: j.job_description,
      }))

      setJobsList(formatted)
      setStatus('SUCCESS')
    } else {
      setStatus('FAILURE')
    }
  }

  useEffect(() => {
    fetchProfile()
    fetchJobs()
  }, [])

  const renderJobs = () => {
    if (status === 'LOADING') {
      return (
        <div data-testid="loader">
          <Loader type="ThreeDots" height={50} width={50} />
        </div>
      )
    }

    if (status === 'FAILURE') {
      return (
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
            alt="failure view"
          />
          <h1>Oops! Something Went Wrong</h1>
          <button type="button" onClick={fetchJobs}>
            Retry
          </button>
        </div>
      )
    }

    if (jobsList.length === 0) {
      return (
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
          />
          <h1>No Jobs Found</h1>
          <p>We could not find any jobs. Try other filters</p>
        </div>
      )
    }

    return (
      <ul>
        {jobsList.map(job => (
          <li key={job.id}>
            <a href={`/jobs/${job.id}`}>
              <img src={job.companyLogoUrl} alt="company logo" />
              <h1>{job.title}</h1>
              <p>{job.rating}</p>
              <p>{job.location}</p>
              <p>{job.employmentType}</p>
              <p>{job.packagePerAnnum}</p>
              <p>{job.description}</p>
            </a>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <>
      <Header />

      <input
        type="search"
        value={searchInput}
        onChange={e => setSearchInput(e.target.value)}
      />

      <button data-testid="searchButton" type="button" onClick={fetchJobs}>
        Search
      </button>

      {profile && (
        <div>
          <img src={profile.imageUrl} alt="profile" />
          <h1>{profile.name}</h1>
          <p>{profile.bio}</p>
        </div>
      )}

      <h1>Type of Employment</h1>
      <ul>
        {employmentTypesList.map(item => (
          <li key={item.employmentTypeId}>
            <label>
              <input
                type="checkbox"
                onChange={() =>
                  setEmploymentTypes(prev =>
                    prev.includes(item.employmentTypeId)
                      ? prev.filter(e => e !== item.employmentTypeId)
                      : [...prev, item.employmentTypeId],
                  )
                }
              />
              {item.label}
            </label>
          </li>
        ))}
      </ul>

      <h1>Salary Range</h1>
      <ul>
        {salaryRangesList.map(item => (
          <li key={item.salaryRangeId}>
            <label>
              <input
                type="radio"
                name="salary"
                onChange={() => setSalaryRange(item.salaryRangeId)}
              />
              {item.label}
            </label>
          </li>
        ))}
      </ul>

      {renderJobs()}
    </>
  )
}

export default Jobs
