import {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import Header from '../../components/Header'

const JobDetails = () => {
  const {id} = useParams()

  const [job, setJob] = useState(null)
  const [similar, setSimilar] = useState([])
  const [status, setStatus] = useState('INITIAL')

  const fetchJob = async () => {
    setStatus('LOADING')

    const token = Cookies.get('jwt_token')

    const response = await fetch(`https://apis.ccbp.in/jobs/${id}`, {
      headers: {Authorization: `Bearer ${token}`},
    })

    const data = await response.json()

    if (response.ok) {
      const jd = data.job_details

      setJob({
        companyLogoUrl: jd.company_logo_url,
        title: jd.title,
        rating: jd.rating,
        location: jd.location,
        employmentType: jd.employment_type,
        packagePerAnnum: jd.package_per_annum,
        description: jd.job_description,
        websiteUrl: jd.company_website_url,
        skills: jd.skills,
        life: jd.life_at_company,
      })

      setSimilar(data.similar_jobs)
      setStatus('SUCCESS')
    } else {
      setStatus('FAILURE')
    }
  }

  useEffect(() => {
    fetchJob()
  }, [])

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
        <p>We cannot seem to find the page you are looking for</p>
        <button type="button" onClick={fetchJob}>
          Retry
        </button>
      </div>
    )
  }

  if (!job) return null

  return (
    <>
      <Header />

      <div>
        <img src={job.companyLogoUrl} alt="job details company logo" />
        <h1>{job.title}</h1>
        <p>{job.rating}</p>
        <p>{job.location}</p>
        <p>{job.employmentType}</p>
        <p>{job.packagePerAnnum}</p>

        <h1>Description</h1>
        <a href={job.websiteUrl} target="_blank" rel="noreferrer">
          Visit
        </a>
        <p>{job.description}</p>

        <h1>Skills</h1>
        <ul>
          {job.skills.map(skill => (
            <li key={skill.name}>
              <img src={skill.image_url} alt={skill.name} />
              <p>{skill.name}</p>
            </li>
          ))}
        </ul>

        <h1>Life at Company</h1>
        <p>{job.life.description}</p>
        <img src={job.life.image_url} alt="life at company" />

        <h1>Similar Jobs</h1>
        <ul>
          {similar.map(s => (
            <li key={s.id}>
              <img src={s.company_logo_url} alt="similar job company logo" />
              <h1>{s.title}</h1>
              <p>{s.rating}</p>
              <h1>Description</h1>
              <p>{s.job_description}</p>
              <p>{s.location}</p>
              <p>{s.employment_type}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default JobDetails
