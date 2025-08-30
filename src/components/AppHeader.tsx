"use client"

import { Box, Group, Text, Button, ActionIcon, useMantineColorScheme } from '@mantine/core'
import { IconMoon, IconSun } from '@tabler/icons-react'
import { signIn, signOut, useSession } from 'next-auth/react'

export function AppHeader() {
  const { colorScheme, setColorScheme } = useMantineColorScheme()
  const { data: session } = useSession()

  const toggle = () => setColorScheme(colorScheme === 'dark' ? 'light' : 'dark')

  return (
    <Box px="md" style={{ height: 56, display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--mantine-color-default-border)' }}>
      <Group justify="space-between" w="100%">
        <Text fw={700}>Next Mantine Prisma Auth Template</Text>
        <Group>
          {session?.user ? (
            <Group>
              <Text size="sm">{session.user.name ?? session.user.email}</Text>
              <Button variant="light" onClick={() => signOut()}>Logout</Button>
            </Group>
          ) : (
            <Button onClick={() => signIn('google')}>Login</Button>
          )}
          <ActionIcon variant="subtle" onClick={toggle} aria-label="Toggle color scheme">
            {colorScheme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
          </ActionIcon>
        </Group>
      </Group>
    </Box>
  )
}
