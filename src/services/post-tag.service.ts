 import { PostTags } from "../models/PostTags.js"; 
 import { Tag } from "../models/Tag.js";


export const addPostTags = async (postId: number, tagIds: number[])=>{
    const data: any = tagIds.map((tagId)=>({
        postId,
        tagId
    }))
    return await PostTags.bulkCreate(data);
}

export const getPostTags = async (postId: number)=>{

    return await PostTags.findAll({
        include:[Tag],
        where:{
            postId
        }
    });
}