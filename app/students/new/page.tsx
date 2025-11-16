import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StudentForm } from '@/components/StudentForm'
import { createStudent } from '@/lib/actions/students'
import { redirect } from 'next/navigation'

export default function NewStudentPage() {
  async function handleSubmit(data: Parameters<typeof createStudent>[0]) {
    'use server'
    await createStudent(data)
    redirect('/students')
  }

  return (
    <div className="container mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Create New Student</CardTitle>
        </CardHeader>
        <CardContent>
          <StudentForm onSubmit={handleSubmit} />
        </CardContent>
      </Card>
    </div>
  )
}

