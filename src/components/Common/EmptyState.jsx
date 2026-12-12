import { ShoppingBag } from "lucide-react"

const EmptyState = ({title = "Nothing here yet", text="",emptybag,children}) => {
  return (
    <div className="empty-state">
      {emptybag? <div className="empty-state-icon"><ShoppingBag/></div> : children ? undefined: <div className="empty-state-icon">+</div>}
        <h3>{title}</h3>
        {text && <p> {text}</p>}
        {children}
    </div>
  )
}

export default EmptyState