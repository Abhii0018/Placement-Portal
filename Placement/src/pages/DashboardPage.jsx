import React from 'react'
import SummaryCard from '../components/SummaryCard'
import JobCard from '../components/JobCard'

export default function DashboardPage({ student, jobs, appliedIds, onApply, applyingIds = [] }) {
  const totalJobs = jobs.length
  const jobsApplied = appliedIds.length
  const shortlisted = jobs.filter(j=> appliedIds.includes(j.id) && j.shortlisted).length

  const firstName = student && student.name ? student.name.split(' ')[0] : 'Student'

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Welcome back, {firstName}</h2>
        <p className="text-sm text-gray-500">Here's a quick overview of your placement activity.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard title="Total Jobs Available" value={totalJobs} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6m18 0v-6a2 2 0 00-2-2h-2a2 2 0 00-2 2v6M7 21h10"/></svg>} />
        <SummaryCard title="Jobs Applied" value={jobsApplied} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>} />
        <SummaryCard title="Shortlisted Applications" value={shortlisted} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4"/></svg>} />
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold">Job Listings</h3>
          <div className="text-sm text-gray-500">Showing latest {jobs.length} jobs</div>
        </div>
        <div className="flex flex-col gap-3">
          {jobs.map(job => (
            <JobCard key={job.id} job={job} onApply={onApply} applied={appliedIds.includes(job.id)} applying={applyingIds.includes(job.id)} />
          ))}
        </div>
      </div>
    </div>
  )
}
