import React, { useEffect, useState } from 'react'

const [articles, setArticles] = useState([])

useEffect(() => {
    let url = `https://newsdata.io/api/1/latest?apikey=${import.meta.env.VITE_API_KEY}`
}, [])

const NewsBoard = () => {
    return (
        <div>
            <h2 className='text-center'>Latest <span className='badge bg-primary '>News</span> </h2>
        </div>
    )
}

export default NewsBoard
