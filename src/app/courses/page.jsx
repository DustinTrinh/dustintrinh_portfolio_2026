import { CourseList } from '@/components/CourseList'
import { PageTop } from '@/components/PageTop'
import courses from '@/data/courses'
import art from '@/images/art/grad.webp'

export const metadata = {
  title: 'Courses',
  description: `The ${courses.length} courses Dustin Trinh has taken in AI, data, Python, Java and algorithms.`,
}

export default function CoursesPage() {
  return (
    <main id="main">
      <PageTop title="Courses" art={art}>
        {courses.length} so far, in Python, data, Databricks, AI and Java.
      </PageTop>
      <CourseList />
    </main>
  )
}
