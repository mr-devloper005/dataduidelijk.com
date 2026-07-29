'use client'

import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableFooter() {
  const taskLinks = SITE_CONFIG.tasks.filter((task) => task.enabled)
  const year = new Date().getFullYear()
  const { session, logout } = useEditableLocalAuthSession()

  const linkClass = 'text-sm font-medium text-[var(--editable-footer-text)]/70 transition hover:text-[var(--editable-footer-text)]'
  const headingClass = 'text-[11px] font-bold uppercase tracking-[0.26em] text-[var(--editable-footer-text)]'

  return (
    <footer className="bg-[var(--editable-footer-bg)] text-[var(--editable-footer-text)]">
      <div className="mx-auto grid max-w-[var(--editable-container)] gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Column 1: Brand */}
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center border border-white/20 bg-white/10">
              <img src="/favicon.png?v=20260413" alt={SITE_CONFIG.name} className="h-8 w-8 object-contain" />
            </span>
            <span className="editable-display text-xl font-semibold tracking-[0.01em]">{SITE_CONFIG.name}</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-7 text-[var(--editable-footer-text)]/60">
            {globalContent.footer?.description || SITE_CONFIG.description}
          </p>
        </div>

        {/* Column 2: Site links */}
        <div>
          <h3 className={headingClass}>{SITE_CONFIG.name}</h3>
          <div className="mt-4 grid gap-2.5">
            <Link href="/about" className={linkClass}>About Us</Link>
            <Link href="/contact" className={linkClass}>Contact Us</Link>
            {taskLinks.slice(0, 2).map((task) => (
              <Link key={task.key} href={task.route} className={linkClass}>{task.label}</Link>
            ))}
            {session ? (
              <>
                <Link href="/create" className={linkClass}>Create</Link>
                <button type="button" onClick={logout} className={`text-left ${linkClass}`}>Logout</button>
              </>
            ) : (
              <>
                <Link href="/login" className={linkClass}>Login</Link>
                <Link href="/signup" className={linkClass}>Sign up</Link>
              </>
            )}
          </div>
        </div>

        {/* Column 3: Explore Topics */}
        <div>
          <h3 className={headingClass}>Explore Topics</h3>
          <div className="mt-4 grid gap-2.5">
            {taskLinks.map((task) => (
              <Link key={task.key} href={task.route} className={linkClass}>{task.label}</Link>
            ))}
          </div>
        </div>

        {/* Column 4: Resources */}
        <div>
          <h3 className={headingClass}>Resources</h3>
          <div className="mt-4 grid gap-2.5">
            <Link href="/about" className={linkClass}>About Us</Link>
            <Link href="/contact" className={linkClass}>Contact Us</Link>
            <Link href="/search" className={linkClass}>Search</Link>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs font-medium tracking-[0.12em] text-[var(--editable-footer-text)]/50">
        &copy; {year} {SITE_CONFIG.name}. All rights reserved.
      </div>
    </footer>
  )
}
