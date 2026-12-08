import { Category } from "../models/Category.js";
import { Post } from "../models/Post.js";
import { PostTags } from "../models/PostTags.js";
import { Tag } from "../models/Tag.js";
import { User } from "../models/User.js";


export const getAllPosts = (filters: {
    categoryId?: number,
    tagId?: number,
    userId?: number
})=>{
    let where: any = {};

    if(filters.categoryId)
        where.categoryId = filters.categoryId;

    if(filters.userId)
        where.userId = filters.userId;

    


    return Post.findAll({
        where,
        include:[

            Category, {
            model: User,
            attributes: {
                exclude: ['password']
            }
        }, 
       {
    model: Tag,
    ...(filters.tagId ? { where: { id: filters.tagId } } : {})
}
    ]
    });
}


export const getPostBySlug = (slug: string)=>{
    return Post.findOne({
        include:[Category],
        where: {
            slug
        }
    });
}


export const addPost = async (title: string, content: string, categoryId: number, userId: number, slug: string)=>{
    const post = new Post();
    post.title = title;
    post.content = content;
    post.categoryId = categoryId;
    post.userId = userId;
    post.slug = slug;

    return post.save();
}

export const getPostById = (id: number)=>{
    return Post.findByPk(id);
}

export const updatePost = async (id: number, title?: string, content?: string, categoryId?: number, slug?: string)=>{
    const post = await getPostById(id);

    if(!post)
        throw new Error("Post not found");

    if(title)
        post.title = title;

    if(content)
        post.content = content;

    if(categoryId)
        post.categoryId = categoryId;

    if(slug)
        post.slug = slug;

    return post.save();
}


export const deletePost = (id: number)=>{
    return Post.destroy({
        where:{
            id
        }
    })
}