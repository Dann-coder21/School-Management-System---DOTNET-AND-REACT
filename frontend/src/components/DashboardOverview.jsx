import { useMemo } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useStudentsQuery, useTeachersQuery } from '../hooks/useSchoolData'
import LoadingState from './LoadingState'

const CHART_COLORS = ['#2563eb', '#0f766e', '#f59e0b', '#7c3aed', '#db2777', '#dc2626']

const buildDistribution = (items, selector, limit = 6) => {
  const counts = items.reduce((accumulator, item) => {
    const key = selector(item)?.trim() || 'Unassigned'
    accumulator[key] = (accumulator[key] || 0) + 1
    return accumulator
  }, {})

  return Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((left, right) => right.value - left.value)
    .slice(0, limit)
}

function EmptyChartState({ message }) {
  return <div className="empty-chart-state">{message}</div>
}

function DashboardOverview({ user }) {
  const {
    data: students = [],
    isLoading: studentsLoading,
    isFetching: studentsFetching,
    error: studentsError,
  } = useStudentsQuery()
  const {
    data: teachers = [],
    isLoading: teachersLoading,
    isFetching: teachersFetching,
    error: teachersError,
  } = useTeachersQuery()

  const isLoading = studentsLoading || teachersLoading
  const isRefreshing = studentsFetching || teachersFetching

  const metrics = useMemo(() => {
    const activeStudents = students.filter((student) => student.isActive).length
    const activeTeachers = teachers.filter((teacher) => teacher.isActive).length
    const studentTeacherRatio = teachers.length ? (students.length / teachers.length).toFixed(1) : '0.0'

    return [
      {
        label: 'Students',
        value: students.length,
        detail: `${activeStudents} active`,
        tone: 'students',
      },
      {
        label: 'Teachers',
        value: teachers.length,
        detail: `${activeTeachers} active`,
        tone: 'teachers',
      },
      {
        label: 'Student / Teacher Ratio',
        value: studentTeacherRatio,
        detail: teachers.length ? 'Current roster balance' : 'Add teachers to calculate',
        tone: 'ratio',
      },
      {
        label: 'Inactive Records',
        value: students.length + teachers.length - activeStudents - activeTeachers,
        detail: 'Students and teachers needing attention',
        tone: 'attention',
      },
    ]
  }, [students, teachers])

  const gradeDistribution = useMemo(
    () => buildDistribution(students, (student) => student.grade),
    [students],
  )
  const teacherSubjects = useMemo(
    () => buildDistribution(teachers, (teacher) => teacher.subject),
    [teachers],
  )
  const activityBreakdown = useMemo(
    () => [
      { name: 'Active students', value: students.filter((student) => student.isActive).length },
      { name: 'Inactive students', value: students.filter((student) => !student.isActive).length },
      { name: 'Active teachers', value: teachers.filter((teacher) => teacher.isActive).length },
      { name: 'Inactive teachers', value: teachers.filter((teacher) => !teacher.isActive).length },
    ].filter((entry) => entry.value > 0),
    [students, teachers],
  )

  const errorMessage = [studentsError?.message, teachersError?.message].filter(Boolean).join(' ')

  if (isLoading) {
    return (
      <div className="main-wrapper">
        <header className="top-banner top-banner-dashboard">
          <div className="banner-title-area">
            <h1>Admin Dashboard</h1>
            <p>Loading operational data for {user?.username || 'your account'}.</p>
          </div>
        </header>
        <main className="main-content">
          <LoadingState message="Pulling students and teachers from the API..." />
        </main>
      </div>
    )
  }

  return (
    <div className="main-wrapper">
      <header className="top-banner top-banner-dashboard">
        <div className="banner-title-area">
          <h1>Admin Dashboard</h1>
          <p>Operational snapshot for {user?.username || 'your account'}.</p>
        </div>

        <div className="dashboard-status-pill">
          <span className={`status-dot${isRefreshing ? ' pulse' : ''}`} />
          {isRefreshing ? 'Refreshing data' : 'Live data ready'}
        </div>
      </header>

      <main className="main-content">
        {errorMessage ? (
          <div className="card dashboard-alert">
            <strong>Some data could not be refreshed.</strong>
            <p>{errorMessage}</p>
          </div>
        ) : null}

        <section className="metric-grid">
          {metrics.map((metric) => (
            <article key={metric.label} className={`metric-card metric-card-${metric.tone}`}>
              <span className="metric-label">{metric.label}</span>
              <strong className="metric-value">{metric.value}</strong>
              <span className="metric-detail">{metric.detail}</span>
            </article>
          ))}
        </section>

        <section className="dashboard-grid">
          <article className="card chart-panel">
            <div className="section-heading">
              <div>
                <h3>Students by Grade</h3>
                <p>Enrollment spread across the current grade labels.</p>
              </div>
            </div>

            {gradeDistribution.length ? (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={gradeDistribution} margin={{ top: 12, right: 12, bottom: 8, left: -12 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#dbe4f0" />
                  <XAxis dataKey="name" tickLine={false} axisLine={false} />
                  <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
                  <Tooltip cursor={{ fill: 'rgba(37, 99, 235, 0.08)' }} />
                  <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                    {gradeDistribution.map((entry, index) => (
                      <Cell key={entry.name} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <EmptyChartState message="Add students to visualize enrollment by grade." />
            )}
          </article>

          <article className="card chart-panel">
            <div className="section-heading">
              <div>
                <h3>Roster Activity Mix</h3>
                <p>Active versus inactive records across students and teachers.</p>
              </div>
            </div>

            {activityBreakdown.length ? (
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={activityBreakdown}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={62}
                    outerRadius={100}
                    paddingAngle={3}
                  >
                    {activityBreakdown.map((entry, index) => (
                      <Cell key={entry.name} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <EmptyChartState message="Activity breakdown appears once records are available." />
            )}
          </article>

          <article className="card chart-panel">
            <div className="section-heading">
              <div>
                <h3>Teaching Capacity</h3>
                <p>Current faculty distribution by subject specialization.</p>
              </div>
            </div>

            {teacherSubjects.length ? (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart
                  data={teacherSubjects}
                  layout="vertical"
                  margin={{ top: 8, right: 12, bottom: 8, left: 18 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#dbe4f0" />
                  <XAxis type="number" allowDecimals={false} tickLine={false} axisLine={false} />
                  <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} width={110} />
                  <Tooltip cursor={{ fill: 'rgba(15, 118, 110, 0.08)' }} />
                  <Bar dataKey="value" radius={[0, 10, 10, 0]} fill="#0f766e" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <EmptyChartState message="Add teachers to visualize subject coverage." />
            )}
          </article>
        </section>
      </main>
    </div>
  )
}

export default DashboardOverview
