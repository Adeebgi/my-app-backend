import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { Post } from './Post.js'; 
import { Comment } from './Comment.js';
import { ForeignKey, BelongsToMany, BelongsTo } from 'sequelize-typescript';
import { User } from './User.js';
import { col } from 'sequelize';
import type { NonAttribute } from 'sequelize';

@Table({
  tableName: 'Token',
  timestamps: true
})
export class Token extends Model<Token> {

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
   declare token: string;


    @Column({
        type: DataType.ENUM('activation', 'reset', 'access', 'refresh'),
        allowNull: false
    })
    declare type: 'activation' | 'reset' | 'access' | 'refresh';


  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false
  })
  declare userId: number;


 @BelongsTo(() => User)
declare user?: NonAttribute<User>;
}
