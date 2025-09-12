'use client'

import React, { useCallback, useEffect, useState } from "react"
import { useTheme } from 'next-themes'
import { ThemeToggleButton, useThemeTransition } from "@/components/ui/shadcn-io/theme-toggle-button"

type Mode = 'light' | 'dark'

export const ThemeToggler = () => {
    const {resolvedTheme , setTheme , theme } = useTheme()
    const { startTransition } = useThemeTransition()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const handleThemeToggle = useCallback(() => {
        const newMode: Mode = theme === 'light' ? 'dark' : 'light'

        startTransition(() => {
            setTheme(newMode)
        })
    }, [setTheme, startTransition, resolvedTheme])

    if (!mounted) {
        return null
    }
    return (
        <ThemeToggleButton
            theme={theme as Mode}
            onClick={handleThemeToggle}
            variant="circle"
            start="top-right"
        />

    )
}
