const RootLayout = ({children}: {children: React.ReactNode}  ) => {

  return (
    <div>
      <h1>Main Layout Nav bar</h1>
      {children}
    </div>
  )
}

export default RootLayout