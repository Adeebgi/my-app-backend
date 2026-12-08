import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { Post } from './Post.js'; 
import { Comment } from './Comment.js';
import { Tag } from './Tag.js';
import { ForeignKey, BelongsToMany, BelongsTo } from 'sequelize-typescript';
import type { NonAttribute } from 'sequelize';


@Table({
  tableName: 'PostTags',
  timestamps: true
})
export class PostTags extends Model<PostTags> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true
  })
  declare id: number;

  @ForeignKey(() => Post)
  @Column({
    type: DataType.INTEGER,
    allowNull: false
  })
  declare postId: number;

  @ForeignKey(() => Tag)
  @Column({
    type: DataType.INTEGER,
    allowNull: false
  })
  declare tagId: number;

    @BelongsTo(() => Post)
  declare post?: NonAttribute<Post>;

  @BelongsTo(() => Tag)
  declare tag?: NonAttribute<Tag>;
}
