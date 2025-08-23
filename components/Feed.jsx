"use client"
import { useState, useEffect } from 'react'

import PromptCard from './PromptCard'

const PromptCardList = ({ data, handleTagClick }) => {
  return (
    <div className='mt-16 prompt_layout'>
      {data.map((posts) => (
        <PromptCard
          key={posts._id}
          post={posts}
          handleTagClick={handleTagClick}
        />
      ))}
    </div>
  )
}


const Feed = () => {

  const [search, setSearch] = useState('');
  const [post, setPost] = useState([])
  const [searchTimeout, setSearchTimeout] = useState(null)
  const [searchResult, setSearchResult] = useState([])

  useEffect(() => {
    const fetchData = async() => {
      const res = await fetch('/api/prompt');
      const data = await res.json();

      // setFilteredPost(data)
      setPost(data)
    }

    fetchData();
  }, [])

  // useEffect(() => {
  //   const filtered = post.filter((item) => {
  //     const prompt = item.prompt.toLowerCase().includes(search.toLowerCase());
  //     const tags = item.tag.toLowerCase().includes(search.toLowerCase());
  //     const userName = item.creator?.userName?.toLowerCase().includes(search.toLowerCase());
  //     return prompt||tags||userName
  //   })

  //   setFilteredPost(filtered);
  // }, [search, post])

  const filterPrompts = (searchText) => {
    const regex = new RegExp(searchText, "i")

    return post.filter((item) => 
      regex.test(item.prompt) ||
      regex.test(item.tag) ||
      regex.test(item.creator.userName)
    )
  }

  const handleSearchChange = (e) => {
    clearTimeout(searchTimeout);
    setSearch(e.target.value)

    setSearchTimeout(
      setTimeout(() => {
        const result = filterPrompts(e.target.value)
        setSearchResult(result)
      }, 500)
    )
  }

  const handleTagClick = (searchText) => {
    setSearch(searchText)

    const result = filterPrompts(searchText)

    setSearchResult(result)

  }

  // const handleSearch = (e) => {
  //   setSearch(e.target.value);
  // }

  return (
    <section className='feed'>
      <form className='relative w-full flex-center'>
        <input 
          type="text" 
          onChange={handleSearchChange}
          value={search}
          placeholder="What's on your mind"
          className='search_input peer'
          />
      </form>

      { search ? (
        <PromptCardList
          data={searchResult}
          handleTagClick={handleTagClick}
        />
      ) : (
        <PromptCardList
          data={post}
          handleTagClick={handleTagClick}
        />
      ) }
    </section>
  )
}

export default Feed