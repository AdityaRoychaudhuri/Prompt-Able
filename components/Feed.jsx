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
  const [filteredPost, setFilteredPost] = useState([])

  useEffect(() => {
    const fetchData = async() => {
      const res = await fetch('/api/prompt');
      const data = await res.json();

      setFilteredPost(data)
      setPost(data)
    }

    fetchData();
  }, [])

  useEffect(() => {
    const filtered = post.filter((item) => {
      const prompt = item.prompt.toLowerCase().includes(search.toLowerCase());
      const tags = item.tag.toLowerCase().includes(search.toLowerCase());
      const userName = item.creator?.userName?.toLowerCase().includes(search.toLowerCase());
      return prompt||tags||userName
    })

    setFilteredPost(filtered);
  }, [search, post])

  const handleSearch = (e) => {
    setSearch(e.target.value);
  }

  console.log(search);

  return (
    <section className='feed'>
      <form className='relative w-full flex-center'>
        <input 
          type="text" 
          onChange={handleSearch}
          value={search}
          placeholder="What's on your mind"
          className='search_input peer'
          />
      </form>

      <PromptCardList
        data={filteredPost}
        handleTagClick={() => {}}
      />
    </section>
  )
}

export default Feed