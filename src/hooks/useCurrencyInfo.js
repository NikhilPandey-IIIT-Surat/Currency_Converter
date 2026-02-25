import { useEffect, useState } from "react"

function useCurrencyInfo(currency) {
    const [data, setData] = useState({})

    useEffect(() => {
        if (!currency) return

        const fetchData = async () => {
            try {
                const response = await fetch(
                    `https://api.exchangerate-api.com/v4/latest/${currency.toUpperCase()}`
                )

                const result = await response.json()
                setData(result.rates)

            } catch (error) {
                console.error("Error fetching currency data:", error)
            }
        }

        fetchData()
    }, [currency])

    return data
}

export default useCurrencyInfo