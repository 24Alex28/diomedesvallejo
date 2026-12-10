import { GithubFilled, LinkedinFilled, MailFilled } from '@ant-design/icons'
import Link from 'next/link'
import React from 'react'

const links = [
  { href: 'https://www.linkedin.com/in/diomedes-alexander-vallejo-perez/', label: 'LinkedIn', icon: <LinkedinFilled style={{ fontSize: 40 }} /> },
  { href: 'https://github.com/24Alex28', label: 'GitHub', icon: <GithubFilled style={{ fontSize: 40 }} /> },
  { href: 'https://mail.google.com/mail/?view=cm&fs=1&to=01davp@gmail.com&su=Hello&body=I%20want%20to%20connect!', label: 'Email', icon: <MailFilled style={{ fontSize: 40 }} /> },
]

function Contact() {
  return (
    <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 20, marginTop: 10 }}>
      {links.map(({ href, label, icon }) =>
        <Link key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>{icon}</Link>
      )}
    </div>
  )
}

export default Contact
