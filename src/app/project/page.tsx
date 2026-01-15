import Link from 'next/link'


export default function Project() {
  return (
    <div>
        <h1 className='text-7xl justify-center items-center m-6'>Projects</h1>

        <div className='flex flex-col justify-center items-center'>
          <Link href="/project/1"><p className='text-orange-400 text-3xl'>Project details of 1</p></Link>
        <Link href="/project/2"><p className='text-orange-400 text-3xl'>Project details of 2</p></Link>
        <Link href="/project/3"><p className='text-orange-400 text-3xl'>Project details of 3</p></Link>
        <Link href="/project/4"><p className='text-orange-400 text-3xl'>Project details of 4</p></Link>
        </div>
    </div>
  )
}
