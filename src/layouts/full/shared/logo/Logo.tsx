
import { Link } from 'react-router'
import { SidebarMenuButton } from 'src/components/ui/sidebar'

const Logo = () => {
  return (
    <Link to={'/'} className="w-full flex justify-center py-1">
      <SidebarMenuButton
        size="lg"
        className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground justify-center"
      >
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#ff5500] to-[#e03400] flex items-center justify-center shadow-md shadow-orange-500/20">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="3" width="7" height="7" rx="1.5" fill="white" opacity="0.9"/>
            <rect x="14" y="3" width="7" height="7" rx="1.5" fill="white"/>
            <rect x="3" y="14" width="7" height="7" rx="1.5" fill="white"/>
            <rect x="14" y="14" width="7" height="7" rx="1.5" fill="white" opacity="0.7"/>
          </svg>
        </div>
      </SidebarMenuButton>
    </Link>
  )
}

export default Logo
