import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { BelongsToMany } from 'sequelize-typescript';
import { Post } from './Post.js'; 
import { Comment } from './Comment.js';
import { PostTags } from './PostTags.js';
import { User } from './User.js';
import { ForeignKey, BelongsTo } from 'sequelize-typescript';
import type { NonAttribute } from 'sequelize';

@Table({
  tableName: 'Tag',
  timestamps: true
})
export class Tag extends Model<Tag> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true
  })
  declare id: number;

  @Column({
    type: DataType.STRING,
    allowNull: false
  })
  declare name: string;
   @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true
  })
  declare slug: string;

   @ForeignKey(() => User)
    @Column({
      type: DataType.INTEGER,
      allowNull: false
    })
    declare userId: number;


      @BelongsToMany(() => Post, () => PostTags)
  declare posts?: NonAttribute<Post[]>;

  @BelongsTo(() => User)
  declare user?: NonAttribute<User>;
}
