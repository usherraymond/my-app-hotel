// app/api/blog/route.js
import { NextResponse } from "next/server";
import blogModel from "@/lib/models/blog.model";
import { ConnectDB } from "@/lib/config/db";
import { writeFile } from 'fs/promises';
import fs from 'fs';

await ConnectDB();  // connexion DB avant toute requête

export async function GET(request){
    const blogId = request.nextUrl.searchParams.get("id");
    if(blogId){
        const blog = await blogModel.findById(blogId);
        return NextResponse.json(blog);
    }
    const blogs = await blogModel.find({});
    return NextResponse.json({blogs});
}

export async function POST(request){
    const formData = await request.formData();
    const timestamp = Date.now();
    const image = formData.get("image");
    const buffer = Buffer.from(await image.arrayBuffer());
    const path = `./public/${timestamp}_${image.name}`;
    await writeFile(path, buffer);
    const imgUrl = `/${timestamp}_${image.name}`;
    
    const blogData = {
        title: formData.get('title'),
        description: formData.get('description'),
        category: formData.get('category'),
        author: formData.get('author'),
        image: imgUrl,
        author_img: formData.get('author_img'),
    };

    await blogModel.create(blogData);
    return NextResponse.json({success:true,msg:"Blog Added"});
}

export async function DELETE(request){
    const id = request.nextUrl.searchParams.get("id");
    const blog = await blogModel.findById(id);
    if(blog?.image) fs.unlink(`./public${blog.image}`,()=>{});
    await blogModel.findByIdAndDelete(id);
    return NextResponse.json({msg:"Blog Deleted"});
}
