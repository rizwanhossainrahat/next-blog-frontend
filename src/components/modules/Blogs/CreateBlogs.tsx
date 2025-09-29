"use client"
import { create } from "@/actions/create";
import Form from "next/form";
import form from "next/form"
import React from 'react';

const CreateBlogs = () => {
    return (
       <div className="flex items-center justify-center min-h-screen bg-gray-50">
  <Form
    action={create}
    className="w-full max-w-lg space-y-4 p-6 border rounded-xl shadow bg-white"
  >
    {/* Title */}
    <div>
      <label className="block mb-1">Title</label>
      <input
        type="text"
        name="title"
        className="w-full border p-2 rounded"
        required
      />
    </div>

    {/* Content */}
    <div>
      <label className="block mb-1">Content</label>
      <textarea
        name="content"
        className="w-full border p-2 rounded"
        rows={4}
        required
      />
    </div>

    {/* Thumbnail */}
    <div>
      <label className="block mb-1">Thumbnail</label>
      <input
        type="text"
        name="thumbnail"
        className="w-full border p-2 rounded"
      />
    </div>

    {/* isFeatured */}
    <div>
      <label className="block mb-1">Is Featured?</label>
      <div className="flex gap-4">
        <label>
          <input type="radio" name="isFeatured" value="true" /> Yes
        </label>
        <label>
          <input type="radio" name="isFeatured" value="false" defaultChecked /> No
        </label>
      </div>
    </div>

    {/* Tags */}
    <div>
      <label className="block mb-1">Tags</label>
      <input
        type="text"
        name="tags"
        className="w-full border p-2 rounded"
        required
      />
    </div>

    <button
      type="submit"
      className="w-full bg-green-600 text-white py-2 rounded"
    >
      Submit
    </button>
  </Form>
</div>

    );
};

export default CreateBlogs;