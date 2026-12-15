import Link from 'next/link'
import { slug } from 'github-slugger'
interface Props {
  text: string
}

const Tag = ({ text }: Props) => {
  return (
    <Link
      href={`/tags/${slug(text)}`}
      className="link-primary mr-3 rounded bg-primary-50 px-1.5 text-sm font-medium uppercase dark:bg-primary-950"
    >
      {text.split(' ').join('-')}
    </Link>
  )
}

export default Tag
