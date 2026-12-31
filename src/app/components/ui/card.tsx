import { ReactNode } from "react"

const Card = ({children}: {children: ReactNode}) => {
  return (
    <div className="w-fit rounded-[10px] border border-line bg-card p-2">
        {children}
    </div>
  )
}

export default Card