import automate from '@/images/art/automate.webp'
import fresh from '@/images/art/fresh.webp'
import letters from '@/images/art/letters.webp'
import move from '@/images/art/move.webp'
import rewrite from '@/images/art/rewrite.webp'
import schedule from '@/images/art/schedule.webp'
import testing from '@/images/art/testing.webp'

// The stops on the timeline, oldest first. The last one is open to begin with.
// Points are strongest first. `more` adds small 3D models under the main one.
export const timeline = [
  {
    id: 'coop',
    year: '2018',
    title: 'Application Developer Co-op',
    company: 'CIBC',
    dates: 'September 2018 to April 2019',
    note: 'My first placement, during my diploma',
    points: [
      'Tested web, Android and iOS apps and reported the bugs I found.',
      'Fixed and updated web pages with XHTML, CSS and JavaScript.',
      'Wrote documentation and application guides for clients.',
    ],
    stack: ['JavaScript', 'XHTML', 'CSS'],
    art: testing,
  },
  {
    id: 'cgi',
    year: '2021',
    title: 'Java Developer Co-op',
    company: 'CGI',
    dates: 'January to August 2021',
    note: 'Internal software for managing staff, teams and schedules',
    points: [
      'Worked on back end services with Spring Boot, Hibernate and REST.',
      'Built and improved Java components and APIs.',
      'Built screens with JSP, HTML, CSS and JavaScript.',
      'Found and fixed defects before release.',
    ],
    stack: ['Java', 'Spring Boot', 'Hibernate', 'REST', 'JSP', 'MySQL'],
    art: schedule,
  },
  {
    id: 'developer',
    year: '2022',
    title: 'Application Developer',
    company: 'CIBC',
    dates: 'January 2022 to December 2025',
    note: 'Full time, straight after my degree',
    points: [
      'Wrote Python and Bash automation that made jobs up to 60% more efficient.',
      'Wrote the PL/SQL procedures and functions behind database applications.',
      'Improved performance across several batch workflows with PL/SQL, Bash and Python.',
      'Tracked down failed jobs, fixed them and got them running again.',
    ],
    stack: ['Python', 'PL/SQL', 'Bash', 'Linux'],
    art: automate,
  },
  {
    id: 'senior',
    year: '2026',
    title: 'Senior Back End Developer',
    company: 'CIBC',
    current: true,
    dates: 'January 2026 to present',
    note: 'Promoted after four years as an application developer',
    points: [
      'Moved data workflows and scripts to newer platforms, and pointed the scheduled jobs at them.',
      'Rewrite legacy batch scripts and SQL to simplify them and cut manual steps.',
      'Deliver month-end customer statements and addendum letters through automated batch jobs.',
      'Keep test data 90 to 95% fresh, so project teams test against current data.',
      'Maintain UAT and production databases: purge old datafiles, add new datafiles, partitions and tablespaces for future data.',
      'Maintain multiple job calendars, so every job runs at the right time.',
    ],
    stack: ['Python', 'SQL', 'PL/SQL', 'Bash', 'Informatica', 'AutoSys'],
    art: move,
    more: [rewrite, letters, fresh],
  },
]
