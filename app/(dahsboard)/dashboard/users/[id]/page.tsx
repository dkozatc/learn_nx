import Link from "next/link";

const UsersDetails = async ({params}: {params: Promise<{id: string}>}) => {

  const { id } = await params

  return <>
    <h1 className="text-cyan-600">Users details page</h1>
    <section className="flex">
      <div>Users {id} details page content</div>

    </section>
  </>
}

export default UsersDetails