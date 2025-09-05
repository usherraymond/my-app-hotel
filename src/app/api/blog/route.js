//import { ConnectDB } from "@/lib/config/db";
import blogModel from "@/lib/models/blog.model";
const { NextResponse } = require("next/server")
import { writeFile } from 'fs/promises'
const ConnectDB = require('../../../lib/config/db')
const fs = require('fs')

const LoadDB = async () =>{
    await ConnectDB();
}

LoadDB();

//API Endpoint to get all blogs
export async function GET(request){
    const blogId = request.nextUrl.searchParams.get("id");
    if(blogId){
        const blog = await blogModel.findById(blogId);
        return NextResponse.json(blog);
    }
    else{
        const blogs = await blogModel.find({});
        console.log(blogs);
        return NextResponse.json({blogs})
    }
    
}

//API Endpoint For Uploading Blogs
export async function POST(request){
    const formData = await request.formData();
    const timestamp = Date.now();

    const image = formData.get("image");
    const imageByteData = await image.arrayBuffer();
    const buffer = Buffer.from(imageByteData);
    const path = `./public/${timestamp}_${image.name}`;
    await writeFile(path,buffer);
    const imgUrl = `/${timestamp}_${image.name}`;
    const blogData = {
        title:`${formData.get('title')}`,
        description:`${formData.get('description')}`,
        category:`${formData.get('category')}`,
        author:`${formData.get('author')}`,
        image:`${imgUrl}`,
        author_img:`${formData.get('author_img')}`,
    }
    await blogModel.create(blogData);
    console.log("blog saved");

    return NextResponse.json({success:true,msg:"Blog Added"})
}

// Creating API Endpoint to delete blog
export async function DELETE(request){
    const id = await request.nextUrl.searchParams.get('id');
    const blog= await blogModel.findById(id);
    fs.unlink(`./public${blog.image}`,()=>{});
    await blogModel.findByIdAndDelete(id);
    return NextResponse.json({msg:"Blog Deleted"})
}