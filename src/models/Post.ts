import { AutoIncrement, BelongsTo, BelongsToMany, Column, ForeignKey, HasMany, Model, PrimaryKey, Table, DataType } from "sequelize-typescript";
import { User } from "./User.js";
import { Comment } from "./Comment.js";
import { Tag } from "./Tag.js";
import { PostTags } from "./PostTags.js";
import { Category } from "./Category.js";
import type { NonAttribute } from 'sequelize';


@Table
export class Post extends Model<Post>{



    @Column({
         type: DataType.STRING,
        allowNull: false
    })
    declare title: string;


    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare content: string;

    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true
    })
    declare slug: string;


    @ForeignKey(()=>User)
    @Column({
        type: DataType.INTEGER,
        allowNull: false
    })
    declare userId: number;

    @ForeignKey(()=>Category)
    @Column({
         type: DataType.INTEGER,
        allowNull: false
    })
    declare categoryId: number;

     @BelongsTo(() => User)
  declare user?: NonAttribute<User>;

  @BelongsTo(() => Category)
  declare category?: NonAttribute<Category>;

  @HasMany(() => Comment)
  declare comments?: NonAttribute<Comment[]>;

  @BelongsToMany(() => Tag, () => PostTags)
  declare tags?: NonAttribute<Tag[]>;
}