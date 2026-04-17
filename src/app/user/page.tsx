import { use } from 'react'

type UserListProps = {
	id: number
	name: string
}

async function fetchUsers(): Promise<UserListProps[]> {
	return new Promise(resolve => {
		setTimeout(() => {
			resolve([
				{ id: 1, name: 'Alice' },
				{ id: 2, name: 'Bob' },
				{ id: 3, name: 'Charlie' }
			])
		}, 4000)
	})
}

async function UserList() {
	const userList = await fetchUsers()

	return (
		<div className="mt-20 text-white">
			{userList.map(user => (
				<p key={user.id}>{user.name}</p>
			))}
		</div>
	)
}

export default function UserListPage() {
	return (
		<div>
			<h2>User</h2>
			<UserList />
		</div>
	)
}
