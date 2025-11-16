import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StudentForm } from '@/components/StudentForm'
import { getStudentById, updateStudent } from '@/lib/actions/students'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default async function EditStudentPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const student = await getStudentById(id)

  if (!student) {
    redirect('/students')
  }

  async function handleSubmit(data: Parameters<typeof updateStudent>[1]) {
    'use server'
    await updateStudent(id, data)
    redirect('/students')
  }

  return (
    <div className="container mx-auto py-8">
      <div className="mb-4">
        <Link href="/students">
          <Button variant="outline">← Back to Students</Button>
        </Link>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Edit Student</CardTitle>
        </CardHeader>
        <CardContent>
          <StudentForm student={student} onSubmit={handleSubmit} />
        </CardContent>
      </Card>
    </div>
  )
}

