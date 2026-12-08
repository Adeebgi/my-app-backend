import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { Post } from './Post.js'; 
import { Comment } from './Comment.js';
import { Token} from './Token.js';
import { Category } from './Category.js';
import { Tag } from './Tag.js';
import type { NonAttribute } from 'sequelize';

@Table({
  tableName: 'Users',
  timestamps: true
})
export class User extends Model <User> {
  // Fixed: Added property name 'id', added 'declare', and fixed 'DataType.INTEGER'
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true
  })
  declare id: number;

  // name Column:
  @Column({
    type: DataType.STRING,
    allowNull: false
  })
  declare name: string;

  // email Column:
  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true
    
  })
  declare email: string;

  //status 
  @Column({
    allowNull: false,
    type: DataType.ENUM('active', 'pending')
  })
declare status: string;

  // password Column:
  @Column({
    type: DataType.STRING,
    allowNull: false
  })
  declare password: string;

  // Establish one-to-many relationship
   @HasMany(() => Post)
  declare posts?: NonAttribute<Post[]>;

  @HasMany(() => Comment)
  declare comments?: NonAttribute<Comment[]>;

  @HasMany(() => Token)
  declare tokens?: NonAttribute<Token[]>;

  @HasMany(() => Category)
  declare categories?: NonAttribute<Category[]>;

  @HasMany(() => Tag)
  declare tags?: NonAttribute<Tag[]>;
}
