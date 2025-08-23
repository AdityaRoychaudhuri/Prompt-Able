"use client"

import { useState, useEffect } from 'react'

import Image from 'next/image'
import { useSession } from 'next-auth/react'
import { usePathname, useRouter } from 'next/navigation'

const PromptCard = ({ post, handleTagClick, handleDelete, handleEdit }) => {

  const pathName = usePathname();
  const router = useRouter();
  const { data: session } = useSession();

  const [copy, setCopy] = useState("")

  const handleCopy = () => {
    setCopy(post.prompt)
    navigator.clipboard.writeText(post.prompt)
    setTimeout(() => setCopy(""), 4000)

  }

  const handleProfileCLick = () => {
    console.log(post.creator._id);
    console.log(session?.user.id);
    if(post.creator._id === session?.user.id){
      router.push("/profile");
      return;
    } 

    router.push(`/profile/${post.creator._id}?name=${post.creator.userName}`)
  }


  return (
    <div className='prompt_card'>
      <div className='flex justify-between items-start gap-5'>
        <div className='flex-1 flex justify-start items-center gap-3 cursor-pointer'>
          <Image
            src={post.creator.image}
            alt='profile_pic'
            width={40}
            height={40}
            className='rounded-full object-contain'
            onClick={handleProfileCLick}
          />
          <div className='flex flex-col'>
            <h3 className='font-satoshi text-sm font-semibold text-gray-500'>
              {post.creator.userName}
            </h3>
            <p className='font-inter text-xs text-gray-500'>
              {post.creator.email}
            </p>
          </div>
        </div>
        
        <div className='copy_btn'
          onClick={handleCopy}
        >
          {/* copy prompt feature */}
          <Image
            src={copy === post.prompt ? 
              '/assets/icons/tick.svg'
              : '/assets/icons/copy.svg'
            }
            width={14}
            height={14}
            alt='copy.svg/tick.svg'
          />
        </div>
      </div>

      <p className='font-satoshi text-gray-700 my-4 text-sm'>
        {post.prompt}
      </p>
      <p className='font-inter text-sm blue_gradient cursor-pointer'
      // this onclick shows that if we have the certain tag or not and if we do we can click the tag and find all the relevant prompts according to it
        onClick={() => handleTagClick && handleTagClick(post.tag)}
      >
        {post.tag}
      </p>

      { session?.user.id === post.creator._id && pathName === '/profile' && (
        <div className='mt-3 flex justify-between gap-4 border-t border-gray-100'>
          <p className='font-inter text-sm green_gradient cursor-pointer'
            onClick={handleEdit}
          >
            Edit
          </p>
          <p className='font-inter text-sm orange_gradient cursor-pointer'
            onClick={handleDelete}
          >
            Delete
          </p>
        </div>
      ) }
    </div>
  )
}

export default PromptCard
