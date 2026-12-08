import { Table, Column, Model, DataType, ForeignKey, BelongsTo, HasMany,  }from 'sequelize-typescript';
import { User } from './User.js';
import { Post } from './Post.js';
import type { NonAttribute } from 'sequelize';

@Table({
  tableName: 'Comment',
  timestamps: true
})
export class Comment extends Model<Comment> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true
  })
  declare id: number;

  @Column({
    type: DataType.TEXT,
    allowNull: false
  })
  declare content: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false
  })
  declare userId: number;

  @ForeignKey(() => Post)
  @Column({
    type: DataType.INTEGER,
    allowNull: false
  })
  declare postId: number;

  @BelongsTo(() => User)
  declare user?: NonAttribute<User>;

  @BelongsTo(() => Post)
  declare post?: NonAttribute<Post>;
}
