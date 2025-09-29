import BlogDetailsCard from '@/components/modules/Blogs/BlogDetailsCard';
import { getBlogById } from '@/services/postServices';
import { IPost } from '@/types';
import React from 'react';

export const generateStaticParams=async()=>{
  const res=await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/post`)
  const {data:blogs}=await res.json()
  return blogs.slice(0,2).map((blog:IPost)=>({
    blogId:String(blog.id)
  }))
}

export const generateMetadata=async({params}:{params:Promise<{blogId:String}>})=>{
     const {blogId}= await params
    // const res=await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/post/${blogId}`)
    // const blog=await res.json()
    const blog=await getBlogById(blogId)
    console.log(blog)

    return {
        title:blog[0]?.title,
        description:blog[0]?.content
    }
}


const BlogDetailsPage =async ({params}:{params:Promise<{blogId:String}>}) => {
    const blogId= (await params).blogId
    // const res=await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/post/${blogId}`)
    // const blog=await res.json()
    const blog=await getBlogById(blogId)
    
    return (
        <div className="py-30 px-4 max-w-7xl mx-auto">
            <BlogDetailsCard blog={blog[0]}/>
        </div>
    );
};

export default BlogDetailsPage;