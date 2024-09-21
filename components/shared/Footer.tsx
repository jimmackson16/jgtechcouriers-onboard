import Image from "next/image"
import Link from "next/link"

const Footer = () => {
  return (
    <footer className="border-t">
      <div className="flex-center wrapper flex-between flex flex-col gap-4 p-5 text-center sm:flex-row">
        <Link href='/'>
          <Image 
            src="/assets/images/logo.png"
            alt="logo"
            width={120}
            height={120}
          />
        </Link>

        <p>2024 RW Technology Corporation Limited. All Rights reserved. Company No: 15902602</p>
      </div>
    </footer>
  )
}

export default Footer