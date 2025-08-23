import React from 'react'
import Feed from '@/components/Feed'

const Home = () => {
  return (
    <section className='w-full flex-col flex-center'>
        <h1 className='head_text text-center'>
            Discover & Share 
            <br className='max-md:hidden'/>
            <span className='orange_gradient text-center'>
                AI powered prompts
            </span>
        </h1>
        <p className='desc text-center'>
            Prompt-able is a small open-source project which is for generating prompts that can actually make your work more efficient and hastle free. Given the current world scenario Prompt-able becomes a must for everyday use.
        </p>

        <Feed/>
    </section>
  )
}

export default Home
