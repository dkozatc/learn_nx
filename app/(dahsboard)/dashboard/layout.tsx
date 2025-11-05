import {ReactNode} from "react";

type DashboardLayoutProps = {
  children: ReactNode
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return <div>
    dashboard layout nav bar
    {children}
  </div>
}

export default DashboardLayout