import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { SettingsForm } from '@/components/SettingsForm'
import { getSettings } from '@/lib/actions/settings'

export default async function SettingsPage() {
  const settings = await getSettings()

  return (
    <div className="container mx-auto py-4 sm:py-6 md:py-8 px-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl sm:text-2xl">Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <SettingsForm initialSettings={settings} />
        </CardContent>
      </Card>
    </div>
  )
}

