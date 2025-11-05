import Link from "next/link";

const UsersPage = () => {
  return <>
    <h1 className="text-cyan-600">Users page</h1>
    <section className="flex flex-col gap-x-2">
      <div>Users page content 1</div>
      <ul>
        <li><Link href="/dashboard/users/1">User 1</Link></li>
        <li><Link href="/dashboard/users/2">User 2</Link></li>
        <li><Link href="/dashboard/users/3">User 3</Link></li>
      </ul>

    </section>
  </>
}

export default UsersPage