

import Link from "next/link"

const Form = ({ post, handleSubmit, submit, setPost, type }) => {
  return (
    <section className="w-full flex-col flex-start max-w-full">
      <h1 className="head_text text-left">
        <span className="blue_gradient">{type} Prompt</span>
      </h1>
      <p className="desc text-left max-w-md">
        {type} and share your prompts with the community. Promptable lets you easily create and manage your creative ideas.
      </p>
      <form
        onSubmit={handleSubmit}
        className="mt-10 w-full max-w-2xl flex flex-col gap-7 glassmorphism"
      >
        <label htmlFor="">
          <span className="font-satoshi font-semibold text-base text-gray-700">
            Your AI prompt
          </span>
          <textarea
            value={post.prompt}
            onChange={(e) => setPost({...post, prompt: e.target.value})}
            placeholder="Write you prompt here..."
            required
            className="form_textarea"
          />
        </label>
         <label htmlFor="">
          <span className="font-satoshi font-semibold text-base text-gray-700">
            Tags
            <span></span>
          </span>
          <input
            value={post.tag}
            onChange={(e) => setPost({...post, tag: e.target.value})}
            placeholder="#tag_your_prompts"
            required
            className="form_input"
          />
        </label>
        <div className="flex-end mx-3 mb-5 gap-4">
          <Link href="/" className="text-gray-500 text-sm">
            Cancel
          </Link>

          <button
            type="submit"
            disabled={submit}
            className="px-5 py-1.5 text-sm rounded-full bg-primary-orange text-white"
          >
            {submit ? `${type}...` : type}
          </button>
        </div>
      </form>
    </section>
  )
}

export default Form
