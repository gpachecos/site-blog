import { useCallback, useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import { CircleX, SearchIcon } from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'

export const Search = () => {
	const inputRef = useRef<HTMLInputElement | null>(null)
	const router = useRouter()
	const searchParams = useSearchParams()
	const query = searchParams?.get('q') ?? ''
	const hasQuery = !!searchParams?.has('q')

	const handleSearch = useCallback(
		(event: React.FormEvent<HTMLFormElement>) => {
			event.preventDefault()

			if (!query.trim()) return
			router.push(`/blog?q=${encodeURIComponent(query)}`)
		},
		[query, router]
	)

	const handleQueryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const newQuery = event.target.value
		router.push(`/blog?q=${encodeURIComponent(newQuery)}`, {
			scroll: true
		})
	}

	const resetSearch = () => {
		router.push('/blog', { scroll: false })
	}

	useEffect(() => {
		if (hasQuery) {
			inputRef.current?.focus()
		}
	}, [hasQuery])

	return (
		<form onSubmit={handleSearch} className="relative group w-full md:w-60">
			<SearchIcon
				className={cn(
					'text-gray-300 absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors duration-200 group-focus-within:text-blue-300',
					{ 'text-blue-300': query }
				)}
			/>
			<input
				ref={inputRef}
				placeholder="Buscar"
				value={query}
				type="text"
				onChange={handleQueryChange}
				className="w-full h-10 md:w-60 bg-transparent border border-gray-400 pl-9 text-gray-100 rounded-md text-body-sm outline-none transition-all duration-200 focus-within:border-blue-300 focus-within:ring-1 focus-within:ring-blue-300 placeholder:text-gray-300 placeholder:text-body-sm"
			/>

			{query && (
				<CircleX
					className="absolute w-4 h-4 top-1/2 -translate-y-1/2 right-3 text-gray-300"
					onClick={resetSearch}
				/>
			)}
		</form>
	)
}
